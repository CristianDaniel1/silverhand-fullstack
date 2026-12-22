import { getDb } from '../db/demo-db';
import type { DemoUser } from '../interfaces/demo-db.interface';
import { forbidden, notAuthenticated } from './demo-error.utils';

/** The signed-in user, if any (the demo keeps the session in its own data, not in cookies). */
export const findSessionUser = (): DemoUser | undefined => {
  const db = getDb();
  return db.users.find((user) => user.id === db.sessionUserId);
};

/** The signed-in user; otherwise the request fails with 401, as on protected API routes. */
export const requireUser = (): DemoUser => {
  const user = findSessionUser();
  if (!user) throw notAuthenticated();
  return user;
};

export const requireAdmin = (): DemoUser => {
  const user = requireUser();
  if (user.role !== 'ADMIN_ROLE') throw forbidden('Apenas administradores podem fazer isso');
  return user;
};
