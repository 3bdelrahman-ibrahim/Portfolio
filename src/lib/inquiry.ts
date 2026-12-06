import { z } from 'zod';

export const messageMaxLength = 3600;

export const inquiry = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().max(254).pipe(z.union([z.literal(''), z.email()])).optional(),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().min(1).max(messageMaxLength),
  website: z.string().max(200),
});
