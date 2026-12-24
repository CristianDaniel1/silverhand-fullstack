import { CustomError } from '../../shared/errors/custom.error.ts';
import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { InstrumentCategory } from '../constants/instrument.constants.ts';
import type { InstrumentImage } from '../interfaces/instrument-image.interface.ts';
import type { InstrumentProps } from '../interfaces/instrument-props.interface.ts';
import type { InstrumentRating } from '../interfaces/instrument-rating.interface.ts';
import type { InstrumentSpecs } from '../interfaces/instrument-specs.interface.ts';

/** A string instrument of the catalog. */
export class InstrumentEntity {
  public readonly id: number;
  public readonly slug: string;
  public readonly name: string;
  public readonly brand: string;
  public readonly description: string | null;
  public readonly legend: string | null;
  public readonly specs: InstrumentSpecs | null;
  public readonly price: Money;
  public readonly stringNum: number;
  public readonly stock: number;
  public readonly category: InstrumentCategory;
  public readonly isFeatured: boolean;
  public readonly images: InstrumentImage[];
  public readonly rating: InstrumentRating;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;
  public readonly archivedAt: Date | null;

  constructor(props: InstrumentProps) {
    this.id = props.id;
    this.slug = props.slug;
    this.name = props.name;
    this.brand = props.brand;
    this.description = props.description;
    this.legend = props.legend;
    this.specs = props.specs;
    this.price = props.price;
    this.stringNum = props.stringNum;
    this.stock = props.stock;
    this.category = props.category;
    this.isFeatured = props.isFeatured;
    this.images = props.images;
    this.rating = props.rating;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
    this.archivedAt = props.archivedAt;
  }

  /**
   * Builds a URL slug from a name: lowercase, without accents, words joined by hyphens.
   * It needs a letter: an empty slug has no page and a numeric one would be read as an id.
   *
   * @param name - Instrument name.
   */
  static createSlug(name: string): string {
    const slug = name
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (/[a-z]/.test(slug)) return slug;
    throw CustomError.badRequest('INVALID_NAME', 'O nome precisa ter pelo menos uma letra');
  }

  get isArchived(): boolean {
    return this.archivedAt !== null;
  }

  /** First image of the gallery, used in cards, carts and order snapshots. */
  get coverImage(): string | null {
    return this.images[0]?.url ?? null;
  }

  /**
   * Ensures the instrument can be bought in the given quantity.
   *
   * @param quantity - Total quantity the customer wants.
   */
  assertPurchasable(quantity: number) {
    if (this.isArchived) {
      throw CustomError.businessRule(
        'INSTRUMENT_UNAVAILABLE',
        `${this.name} não está mais à venda`,
      );
    }

    if (quantity <= this.stock) return;

    if (!this.stock) {
      throw CustomError.businessRule('OUT_OF_STOCK', `${this.name} está esgotado`);
    }

    const available = this.stock === 1 ? 'resta 1 unidade' : `restam ${this.stock} unidades`;
    throw CustomError.businessRule(
      'OUT_OF_STOCK',
      `Estoque insuficiente para ${this.name}: ${available}`,
    );
  }
}
