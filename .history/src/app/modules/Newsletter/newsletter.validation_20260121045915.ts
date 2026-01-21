import { z } from 'zod';

const createNewsletterValidationSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address'),
  }),
});

export const NewsletterValidation = {
  createNewsletterValidationSchema,
};
