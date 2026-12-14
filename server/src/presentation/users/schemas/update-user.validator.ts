import { z } from 'zod';

/** Profile pictures are uploaded as base64 data URIs of common image formats. */
const PROFILE_PICTURE_DATA_URI = /^data:image\/(png|jpe?g|webp);base64,/;

// `role` is intentionally absent: users must not be able to change their own role.
export const UpdateUserSchema = z.object({
  body: z.object({
    name: z.string().min(4, 'Name must have at least 4 characters').optional(),
    email: z.string().email('Invalid email address').optional(),
    cpf: z.string().optional(),
    phoneNumber: z.string().optional(),
    password: z
      .string()
      .min(6, 'Password must have at least 6 characters')
      .max(100, 'Password too long')
      .optional(),
    zipCode: z
      .string()
      .min(8, 'ZIP code must have exactly 8 digits')
      .max(8, 'ZIP code must have exactly 8 digits')
      .optional(),
    address: z.string().min(1, 'Address is required').max(255).optional(),
    profilePic: z
      .string()
      .regex(
        PROFILE_PICTURE_DATA_URI,
        'Profile picture must be a PNG, JPEG or WEBP image'
      )
      .optional(),
  }),
  params: z.object({
    id: z
      .string({ required_error: 'id of user is required' })
      .uuid('UUID inválido. Deve estar no formato padrão'),
  }),
});
