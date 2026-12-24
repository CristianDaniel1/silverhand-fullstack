import { adminHandlers } from './admin.handlers';
import { authHandlers } from './auth.handlers';
import { cartHandlers } from './cart.handlers';
import { instrumentHandlers } from './instruments.handlers';
import { orderHandlers } from './orders.handlers';
import { reviewHandlers } from './reviews.handlers';
import { userHandlers } from './users.handlers';

/** Every route of the API the store calls, answered in the browser. */
export const demoHandlers = [
  ...authHandlers,
  ...reviewHandlers,
  ...instrumentHandlers,
  ...cartHandlers,
  ...orderHandlers,
  ...userHandlers,
  ...adminHandlers,
];
