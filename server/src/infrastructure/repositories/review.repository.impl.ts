import { MAX_RATING, MIN_RATING } from '../../domain/reviews/constants/review.constants.ts';
import type { ReviewEntity } from '../../domain/reviews/entities/review.entity.ts';
import type { AuthoredReview } from '../../domain/reviews/interfaces/authored-review.interface.ts';
import type { NewReview } from '../../domain/reviews/interfaces/new-review.interface.ts';
import type { RatingSummary } from '../../domain/reviews/interfaces/rating-summary.interface.ts';
import type { ReviewData } from '../../domain/reviews/interfaces/review-data.interface.ts';
import type { ReviewFilters } from '../../domain/reviews/interfaces/review-filters.interface.ts';
import type { ReviewRepository } from '../../domain/reviews/repositories/review.repository.ts';
import type { Page } from '../../domain/shared/interfaces/page.interface.ts';
import type { Pagination } from '../../domain/shared/interfaces/pagination.interface.ts';
import type { Prisma, PrismaClient } from '../../generated/prisma/client.ts';
import { AUTHORED_REVIEW_INCLUDE, REVIEW_INCLUDE } from '../constants/prisma-includes.constants.ts';
import { ReviewMapper } from '../mappers/review.mapper.ts';

const RATINGS_HIGH_TO_LOW = Array.from(
  { length: MAX_RATING - MIN_RATING + 1 },
  (_, index) => MAX_RATING - index,
);

/** Rounds an average to the one decimal place stored on the instrument. */
const roundAverage = (average: number) => Math.round(average * 10) / 10;

export class ReviewRepositoryImpl implements ReviewRepository {
  constructor(private readonly db: PrismaClient) {}

  async findPage({ instrumentId, page, limit }: ReviewFilters): Promise<Page<ReviewEntity>> {
    const where = { instrumentId };
    const [rows, total] = await Promise.all([
      this.db.review.findMany({
        where,
        include: REVIEW_INCLUDE,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.db.review.count({ where }),
    ]);
    return { items: rows.map((row) => ReviewMapper.toEntity(row)), total };
  }

  async findPageOfAuthor(
    userId: string,
    { page, limit }: Pagination,
  ): Promise<Page<AuthoredReview>> {
    const where = { userId };
    const [rows, total] = await Promise.all([
      this.db.review.findMany({
        where,
        include: AUTHORED_REVIEW_INCLUDE,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.db.review.count({ where }),
    ]);
    return { items: rows.map((row) => ReviewMapper.toAuthoredReview(row)), total };
  }

  async findByAuthor(userId: string, instrumentId: number): Promise<ReviewEntity | null> {
    const row = await this.db.review.findUnique({
      where: { userId_instrumentId: { userId, instrumentId } },
      include: REVIEW_INCLUDE,
    });
    return row && ReviewMapper.toEntity(row);
  }

  async getSummary(instrumentId: number): Promise<RatingSummary> {
    const groups = await this.db.review.groupBy({
      by: ['rating'],
      where: { instrumentId },
      _count: { _all: true },
    });
    const countByRating = new Map(groups.map((group) => [group.rating, group._count._all]));
    const distribution = RATINGS_HIGH_TO_LOW.map((rating) => ({
      rating,
      count: countByRating.get(rating) ?? 0,
    }));

    const count = distribution.reduce((sum, ratingCount) => sum + ratingCount.count, 0);
    const starSum = distribution.reduce(
      (sum, ratingCount) => sum + ratingCount.rating * ratingCount.count,
      0,
    );
    const average = count ? roundAverage(starSum / count) : 0;

    return { average, count, distribution };
  }

  async create(review: NewReview): Promise<ReviewEntity> {
    const row = await this.writeAndRefreshRating(review.instrumentId, (tx) =>
      tx.review.create({ data: review, include: REVIEW_INCLUDE }),
    );
    return ReviewMapper.toEntity(row);
  }

  async update(id: number, data: ReviewData): Promise<ReviewEntity> {
    const { instrumentId } = await this.db.review.findUniqueOrThrow({ where: { id } });
    const row = await this.writeAndRefreshRating(instrumentId, (tx) =>
      tx.review.update({ where: { id }, data, include: REVIEW_INCLUDE }),
    );
    return ReviewMapper.toEntity(row);
  }

  async delete(id: number): Promise<void> {
    const { instrumentId } = await this.db.review.findUniqueOrThrow({ where: { id } });
    await this.writeAndRefreshRating(instrumentId, (tx) => tx.review.delete({ where: { id } }));
  }

  /**
   * Runs a write and recalculates the instrument's rating in the same transaction.
   * The instrument row is locked first, so concurrent reviews of the same instrument
   * are applied one after the other and the stored average never misses one.
   */
  private async writeAndRefreshRating<Row>(
    instrumentId: number,
    write: (tx: Prisma.TransactionClient) => Promise<Row>,
  ): Promise<Row> {
    return this.db.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT id FROM instruments WHERE id = ${instrumentId} FOR UPDATE`;
      const row = await write(tx);

      const { _avg, _count } = await tx.review.aggregate({
        where: { instrumentId },
        _avg: { rating: true },
        _count: { _all: true },
      });
      await tx.instrument.update({
        where: { id: instrumentId },
        data: {
          ratingAverage: roundAverage(_avg.rating ?? 0).toFixed(1),
          reviewCount: _count._all,
        },
      });

      return row;
    });
  }
}
