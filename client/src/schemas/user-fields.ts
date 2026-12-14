import { z } from 'zod';

/** Field rules shared by the registration and profile forms. */
export const userFields = {
  name: z.string().min(4, 'Nome precisa ter pelo menos 4 caracteres'),
  email: z.email('E-mail inválido'),
  cpf: z.string({ error: 'CPF é obrigatório' }).length(11, 'CPF tem que ter exatamente 11 digitos'),
  phoneNumber: z
    .string()
    .min(8, 'Telefone/celular tem que ter pelo menos 8 digitos')
    .or(z.literal(''))
    .optional(),
  zipCode: z
    .string({ error: 'CEP é obrigatório' })
    .length(8, 'CEP tem que ter exatamente 8 digitos'),
  address: z.string().min(1, 'Endereço é obrigatório').max(255),
  profilePic: z.url('A foto precisa ser uma URL válida').optional(),
};

export const passwordField = z
  .string()
  .min(6, 'Senha precisa ter pelo menos 6 dígitos')
  .max(40, 'Senha muito longa');
