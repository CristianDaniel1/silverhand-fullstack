import type { AdminRoutes } from '../../admin/admin.routes.ts';
import type { AuthRoutes } from '../../auth/auth.routes.ts';
import type { CartRoutes } from '../../carts/carts.routes.ts';
import type { InstrumentRoutes } from '../../instruments/instruments.routes.ts';
import type { OrderRoutes } from '../../orders/orders.routes.ts';
import type { UserRoutes } from '../../users/users.routes.ts';

export interface AppRouteModules {
  auth: AuthRoutes;
  users: UserRoutes;
  instruments: InstrumentRoutes;
  cart: CartRoutes;
  orders: OrderRoutes;
  admin: AdminRoutes;
}
