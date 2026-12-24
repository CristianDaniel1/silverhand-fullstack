import { http, HttpResponse } from 'msw';
import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';
import { getDb, nextId, saveDb } from '../db/demo-db';
import type { DemoInstrument } from '../interfaces/demo-db.interface';
import { apiPath } from '../utils/api-url.utils';
import { apiError, assertRequired, badRequest, notFound } from '../utils/demo-error.utils';
import { readUploadedImage, toStoredImage } from '../utils/image.utils';
import { toInstrumentResponse } from '../utils/mappers.utils';
import { nowIso, readJson, readPagination, toPage } from '../utils/request.utils';
import { findSessionUser, requireAdmin } from '../utils/session.utils';

type InstrumentSort = 'newest' | 'price_asc' | 'price_desc' | 'name';

const SORTERS: Record<InstrumentSort, (first: DemoInstrument, second: DemoInstrument) => number> = {
  newest: (first, second) => second.createdAt.localeCompare(first.createdAt),
  price_asc: (first, second) => first.price - second.price,
  price_desc: (first, second) => second.price - first.price,
  name: (first, second) => first.name.localeCompare(second.name, 'pt-BR'),
};

const isSort = (value: string | null): value is InstrumentSort =>
  Boolean(value && value in SORTERS);

const CATEGORIES: InstrumentCategoryCode[] = ['GUITARRA', 'CONTRABAIXO', 'VIOLAO'];

const instrumentNotFound = () => notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');

/** Same rule as the API's InstrumentEntity.createSlug. */
const createSlug = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const isAdminSession = () => findSessionUser()?.role === 'ADMIN_ROLE';

const findInstrument = (id: number) => {
  const instrument = getDb().instruments.find((storedInstrument) => storedInstrument.id === id);
  if (!instrument) throw instrumentNotFound();
  return instrument;
};

/** Filters of the catalog, as GET /instruments reads them. Only admins see archived ones. */
const matchesFilters = (url: URL) => {
  const params = url.searchParams;
  const category = params.get('category')?.toUpperCase();
  const stringNum = Number(params.get('stringNum')) || undefined;
  const brand = params.get('brand')?.toLowerCase();
  const search = params.get('search')?.trim().toLowerCase();
  const minPrice = params.has('minPrice') ? Number(params.get('minPrice')) : undefined;
  const maxPrice = params.has('maxPrice') ? Number(params.get('maxPrice')) : undefined;
  const featured = params.get('featured');
  const archived = isAdminSession() ? (params.get('archived') ?? 'exclude') : 'exclude';

  return (instrument: DemoInstrument) => {
    const isArchived = instrument.archivedAt !== null;
    if (archived === 'exclude' && isArchived) return false;
    if (archived === 'only' && !isArchived) return false;
    if (category && instrument.category !== category) return false;
    if (stringNum && instrument.stringNum !== stringNum) return false;
    if (brand && instrument.brand.toLowerCase() !== brand) return false;
    if (minPrice !== undefined && instrument.price < minPrice) return false;
    if (maxPrice !== undefined && instrument.price > maxPrice) return false;
    if (featured && instrument.isFeatured !== (featured === 'true')) return false;
    if (search) {
      const text = `${instrument.name} ${instrument.brand}`.toLowerCase();
      if (!text.includes(search)) return false;
    }
    return true;
  };
};

/** Instrument fields of a create or update body; only the ones sent are returned. */
const readInstrumentFields = (body: Record<string, unknown>): Partial<DemoInstrument> => {
  const category = typeof body.category === 'string' ? body.category.toUpperCase() : undefined;
  if (category !== undefined && !CATEGORIES.some((code) => code === category)) {
    throw badRequest('INVALID_CATEGORY', 'Categoria inválida');
  }

  const fields: Partial<DemoInstrument> = {};
  if (typeof body.name === 'string') fields.name = body.name.trim();
  if (typeof body.brand === 'string') fields.brand = body.brand.trim();
  if (typeof body.price === 'number') fields.price = body.price;
  if (typeof body.stringNum === 'number') fields.stringNum = body.stringNum;
  if (typeof body.stock === 'number') fields.stock = body.stock;
  if (typeof body.isFeatured === 'boolean') fields.isFeatured = body.isFeatured;
  if (category) fields.category = category as InstrumentCategoryCode;
  if ('description' in body) fields.description = (body.description as string | null) ?? null;
  if ('legend' in body) fields.legend = (body.legend as string | null) ?? null;
  if ('specs' in body) fields.specs = (body.specs as Record<string, string> | null) ?? null;
  return fields;
};

const assertUniqueName = (name: string | undefined, exceptId?: number) => {
  if (!name) return;
  const isTaken = getDb().instruments.some(
    (instrument) =>
      instrument.id !== exceptId && instrument.name.toLowerCase() === name.toLowerCase(),
  );
  if (isTaken) {
    throw apiError(409, 'INSTRUMENT_EXISTS', `Já existe um instrumento chamado ${name}`);
  }
};

const respond = (instrument: DemoInstrument, status = 200) => {
  saveDb();
  return HttpResponse.json(toInstrumentResponse(instrument), { status });
};

export const instrumentHandlers = [
  http.get(apiPath('/instruments'), ({ request }) => {
    const url = new URL(request.url);
    const sortParam = url.searchParams.get('sort');
    const sort: InstrumentSort = isSort(sortParam) ? sortParam : 'newest';
    const instruments = getDb()
      .instruments.filter(matchesFilters(url))
      .sort((first, second) => SORTERS[sort](first, second) || first.id - second.id);

    return HttpResponse.json(toPage(instruments.map(toInstrumentResponse), readPagination(url)));
  }),

  http.get(apiPath('/instruments/facets'), () => {
    const forSale = getDb().instruments.filter((instrument) => instrument.archivedAt === null);
    const prices = forSale.map((instrument) => instrument.price);

    return HttpResponse.json({
      brands: [...new Set(forSale.map((instrument) => instrument.brand))].sort(),
      minPrice: prices.length ? Math.min(...prices) : 0,
      maxPrice: prices.length ? Math.max(...prices) : 0,
    });
  }),

  http.get(apiPath('/instruments/:idOrSlug'), ({ params }) => {
    const idOrSlug = String(params.idOrSlug);
    const isNumericId = /^\d+$/.test(idOrSlug);
    const instrument = getDb().instruments.find((storedInstrument) =>
      isNumericId ? storedInstrument.id === Number(idOrSlug) : storedInstrument.slug === idOrSlug,
    );
    const isHidden = instrument?.archivedAt !== null && !isAdminSession();
    if (!instrument || isHidden) throw instrumentNotFound();

    return HttpResponse.json(toInstrumentResponse(instrument));
  }),

  http.post(apiPath('/instruments'), async ({ request }) => {
    requireAdmin();
    const body = await readJson(request);
    assertRequired(body, ['name', 'brand', 'price', 'stringNum', 'stock', 'category']);
    const fields = readInstrumentFields(body);
    assertUniqueName(fields.name);

    const name = fields.name ?? '';
    const instrument: DemoInstrument = {
      id: nextId(),
      slug: createSlug(name),
      name,
      brand: fields.brand ?? '',
      description: fields.description ?? null,
      legend: fields.legend ?? null,
      specs: fields.specs ?? null,
      price: fields.price ?? 0,
      stringNum: fields.stringNum ?? 6,
      stock: fields.stock ?? 0,
      category: fields.category ?? 'GUITARRA',
      isFeatured: fields.isFeatured ?? false,
      images: [],
      rating: { average: 0, count: 0 },
      createdAt: nowIso(),
      archivedAt: null,
    };
    getDb().instruments.push(instrument);
    return respond(instrument, 201);
  }),

  http.put(apiPath('/instruments/:id'), async ({ request, params }) => {
    requireAdmin();
    const instrument = findInstrument(Number(params.id));
    const body = await readJson(request);
    const fields = readInstrumentFields(body);
    assertUniqueName(fields.name, instrument.id);

    Object.assign(instrument, fields, fields.name && { slug: createSlug(fields.name) });
    return respond(instrument);
  }),

  http.post(apiPath('/instruments/:id/images'), async ({ request, params }) => {
    requireAdmin();
    const instrument = findInstrument(Number(params.id));
    const image = await readUploadedImage(request);
    if (!image) throw badRequest('IMAGE_REQUIRED', 'Envie uma imagem no campo "image"');

    const url = await toStoredImage(image);
    instrument.images.push({ id: nextId(), url, alt: null });
    return respond(instrument, 201);
  }),

  http.delete(apiPath('/instruments/:id/images/:imageId'), ({ params }) => {
    requireAdmin();
    const instrument = findInstrument(Number(params.id));
    const imageId = Number(params.imageId);
    if (!instrument.images.some((image) => image.id === imageId)) {
      throw notFound('IMAGE_NOT_FOUND', 'Imagem não encontrada');
    }

    instrument.images = instrument.images.filter((image) => image.id !== imageId);
    return respond(instrument);
  }),

  http.delete(apiPath('/instruments/:id'), ({ params }) => {
    requireAdmin();
    const instrument = findInstrument(Number(params.id));
    instrument.archivedAt = nowIso();
    return respond(instrument);
  }),

  http.post(apiPath('/instruments/:id/restore'), ({ params }) => {
    requireAdmin();
    const instrument = findInstrument(Number(params.id));
    instrument.archivedAt = null;
    return respond(instrument);
  }),
];
