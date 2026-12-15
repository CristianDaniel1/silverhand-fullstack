import type { UniqueUserField } from '../../../domain/users/interfaces/unique-user-fields.interface.ts';

/** Message shown when another account already uses a unique field. */
export const ACCOUNT_CONFLICT_MESSAGES: Record<UniqueUserField, string> = {
  email: 'Já existe uma conta com este e-mail',
  cpf: 'Já existe uma conta com este CPF',
};
