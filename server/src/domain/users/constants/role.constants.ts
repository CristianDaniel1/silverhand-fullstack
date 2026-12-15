export const ROLES = ['USER_ROLE', 'ADMIN_ROLE'] as const;

export type Role = (typeof ROLES)[number];
