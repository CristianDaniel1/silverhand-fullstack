import type { CatalogFacets } from '../interfaces/catalog-facets.interface.ts';
import type { Page } from '../../shared/interfaces/page.interface.ts';
import type { InstrumentEntity } from '../entities/instrument.entity.ts';
import type { InstrumentData } from '../interfaces/instrument-data.interface.ts';
import type { InstrumentFilters } from '../interfaces/instrument-filters.interface.ts';
import type { NewInstrumentImage } from '../interfaces/new-instrument-image.interface.ts';

export abstract class InstrumentRepository {
  abstract findMany(filters: InstrumentFilters): Promise<Page<InstrumentEntity>>;
  abstract findById(id: number): Promise<InstrumentEntity | null>;
  abstract findBySlug(slug: string): Promise<InstrumentEntity | null>;
  abstract findFacets(): Promise<CatalogFacets>;
  /** Whether another instrument uses the name (ignoring case) or the slug made from it. */
  abstract isNameTaken(name: string, slug: string, exceptId?: number): Promise<boolean>;
  abstract create(data: InstrumentData, images: NewInstrumentImage[]): Promise<InstrumentEntity>;
  abstract update(id: number, data: Partial<InstrumentData>): Promise<InstrumentEntity>;
  abstract addImage(id: number, image: NewInstrumentImage): Promise<InstrumentEntity>;
  abstract removeImage(id: number, imageId: number): Promise<InstrumentEntity>;
  /** Instruments for sale with stock at or below the threshold, lowest stock first. */
  abstract findLowStock(threshold: number, limit: number): Promise<InstrumentEntity[]>;
  abstract setArchived(id: number, archivedAt: Date | null): Promise<InstrumentEntity>;
  /**
   * Removes `quantity` units only if enough stock remains (atomic check-and-decrement).
   *
   * @returns Whether the stock was decremented.
   */
  abstract decrementStock(id: number, quantity: number): Promise<boolean>;
  abstract incrementStock(id: number, quantity: number): Promise<void>;
}
