import { z } from 'zod';
import { MAX_PASSWORD_BYTES } from '../constants/password.constants';
import { ZIP_CODE_LENGTH } from '../constants/via-cep.constants';
import { onlyDigits } from '../utils/mask.utils';

/** Text field that must have `length` digits once the mask is removed. */
const digitsField = (length: number, message: string) =>
  z.string().refine((text) => onlyDigits(text).length === length, message);

/**
 * Field rules shared by the registration, profile and checkout forms. Masked values
 * ("123.456.789-09") are accepted: the API keeps only the digits.
 */
export const UserFieldsSchema = {
  name: z.string().trim().min(4, 'Nome precisa ter pelo menos 4 caracteres').max(100),
  email: z.email('E-mail inválido'),
  cpf: digitsField(11, 'CPF precisa ter 11 dígitos'),
  phoneNumber: z
    .string()
    .refine((phone) => {
      const digitCount = onlyDigits(phone).length;
      return digitCount === 0 || (digitCount >= 10 && digitCount <= 11);
    }, 'Telefone com DDD, 10 ou 11 dígitos')
    .optional(),
  zipCode: digitsField(ZIP_CODE_LENGTH, 'CEP precisa ter 8 dígitos'),
  address: z.string().trim().min(5, 'Informe o endereço com número').max(255),
};

export const PasswordFieldSchema = z
  .string()
  .min(6, 'Senha precisa ter pelo menos 6 caracteres')
  .refine(
    (password) => new TextEncoder().encode(password).length <= MAX_PASSWORD_BYTES,
    'Senha muito longa',
  );
