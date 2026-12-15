/** Fields that no two accounts may share. */
export interface UniqueUserFields {
  email?: string;
  cpf?: string;
}

export type UniqueUserField = keyof UniqueUserFields;
