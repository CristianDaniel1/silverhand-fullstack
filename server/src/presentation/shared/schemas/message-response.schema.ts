import { z } from 'zod';

export const MessageResponseSchema = z.object({ message: z.string() }).meta({ id: 'Message' });
