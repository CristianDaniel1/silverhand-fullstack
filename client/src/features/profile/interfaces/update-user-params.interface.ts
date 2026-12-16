import type { AddressFormValues, PersonalDataFormValues } from '../schemas/profile.schema';

export interface UpdateUserParams {
  id: string;
  /** Only the changed section is sent; the API keeps the other fields. */
  user: Partial<PersonalDataFormValues & AddressFormValues>;
}
