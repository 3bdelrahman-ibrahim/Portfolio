import { z } from 'zod';

export const inquiry = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().trim().max(254),
  company: z.string().trim().max(120),
  message: z.string().trim().min(1).max(4000),
  website: z.string().max(200),
});

export function deliveryConfig() {
  const { RESEND_API_KEY: key, CONTACT_FROM: from, CONTACT_TO: to } = process.env;
  return key && from && to ? { key, from, to } : null;
}
