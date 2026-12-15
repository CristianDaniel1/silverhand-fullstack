/** Query keys of the cart (one per signed-in user, so a single key). */
export const cartKeys = {
  all: ['cart'] as const,
  detail: () => [...cartKeys.all, 'detail'] as const,
};
