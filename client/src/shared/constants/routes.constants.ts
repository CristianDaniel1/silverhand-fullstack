/** Paths of the store's pages, shared by links in every layer. */
export const ROUTES = {
  home: '/',
  catalog: '/instrumentos',
  toneFinder: '/qual-e-o-seu-som',
  checkout: '/checkout',
  login: '/login',
  signUp: '/cadastro',
  forgotPassword: '/esqueci-minha-senha',
  resetPassword: '/reset-senha',
  profile: '/perfil',
  admin: '/admin',
} as const;

/** Path of an instrument page. */
export const instrumentRoute = (slug: string) => `${ROUTES.catalog}/${slug}`;

/** Path of an order page (confirmation and tracking). */
export const orderRoute = (orderId: string) => `/pedidos/${orderId}`;

/** Admin pages (inside /admin). */
export const ADMIN_ROUTES = {
  dashboard: '/admin',
  orders: '/admin/pedidos',
  instruments: '/admin/instrumentos',
  newInstrument: '/admin/instrumentos/novo',
  users: '/admin/usuarios',
} as const;

/** Path of an order in the admin panel. */
export const adminOrderRoute = (orderId: string) => `${ADMIN_ROUTES.orders}/${orderId}`;

/** Path of the form that edits an instrument. */
export const adminInstrumentRoute = (id: number) => `${ADMIN_ROUTES.instruments}/${id}`;

/** Query param with the page of an admin table (?pagina=2). */
export const PAGE_PARAM = 'pagina';

/** Query param of the login with the page to return to after signing in. */
export const RETURN_TO_PARAM = 'voltar';

/** Query param of the profile with the tab to open (?aba=pedidos). */
export const PROFILE_TAB_PARAM = 'aba';

/** Profile page opened on the orders tab. */
export const MY_ORDERS_ROUTE = `${ROUTES.profile}?${PROFILE_TAB_PARAM}=pedidos`;

/** Id of the "Escolhas do Johnny" section of the home page, target of the menu link. */
export const FEATURED_SECTION_ID = 'escolhas-do-johnny';
