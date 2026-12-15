import type { Page } from '../../../domain/shared/interfaces/page.interface.ts';
import type { PaginationDto } from './pagination.dto.ts';

/** Paginated list: the items plus everything a "load more" or page navigation needs. */
export class PaginationResponseDto<Item> {
  private constructor(
    public readonly items: Item[],
    public readonly page: number,
    public readonly limit: number,
    public readonly total: number,
    public readonly lastPage: number,
    public readonly hasNextPage: boolean,
    public readonly hasPreviousPage: boolean,
  ) {}

  /**
   * Builds the response of a page, converting each entity with `toResponse`.
   *
   * @param page - Items of the page and the overall total.
   * @param pagination - Requested page and page size.
   * @param toResponse - Converts an entity into its response DTO.
   */
  static fromPage<Entity, Item>(
    { items, total }: Page<Entity>,
    { page, limit }: PaginationDto,
    toResponse: (entity: Entity) => Item,
  ): PaginationResponseDto<Item> {
    const lastPage = Math.max(1, Math.ceil(total / limit));

    return new PaginationResponseDto(
      items.map(toResponse),
      page,
      limit,
      total,
      lastPage,
      page < lastPage,
      page > 1,
    );
  }
}
