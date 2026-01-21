import { z } from 'zod';

const updateSettingsValidationSchema = z.object({
  body: z.object({
    siteName: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    officeHours: z.string().optional(),
    socialLinks: z
      .object({
        facebook: z.string().url().optional(),
        linkedin: z.string().url().optional(),
        instagram: z.string().url().optional(),
        whatsapp: z.string().optional(),
      })
      .optional(),
    copyrightText: z.string().optional(),
  }),
});

export const SettingsValidation = {
  updateSettingsValidationSchema,
};
