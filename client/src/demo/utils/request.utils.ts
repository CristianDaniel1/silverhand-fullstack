const DEFAULT_PAGE_SIZE = 12;
const MAX_PAGE_SIZE = 50;

/** Page and page size of a list request, with the API's defaults and limits. */
export const readPagination = (url: URL) => {
  const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
  const requestedLimit = Number(url.searchParams.get('limit')) || DEFAULT_PAGE_SIZE;
  return { page, limit: Math.min(MAX_PAGE_SIZE, Math.max(1, requestedLimit)) };
};

/** A page of `items` in the API's format. */
export const toPage = <Item>(items: Item[], { page, limit }: { page: number; limit: number }) => {
  const lastPage = Math.max(1, Math.ceil(items.length / limit));
  return {
    items: items.slice((page - 1) * limit, page * limit),
    page,
    limit,
    total: items.length,
    lastPage,
    hasNextPage: page < lastPage,
    hasPreviousPage: page > 1,
  };
};

/** JSON body of a request; an empty or broken body reads as `{}`. */
export const readJson = async (request: Request): Promise<Record<string, unknown>> => {
  try {
    const body: unknown = await request.json();
    return typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
};

export const nowIso = () => new Date().toISOString();
