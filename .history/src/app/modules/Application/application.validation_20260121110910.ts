import { z } from 'zod';

const createApplicationValidationSchema = z.object({
  body: z.object({
    job: z.string({ required_error: 'Job ID is required' }),
    name: z.string({ required_error: 'Name is required' }),
    email: z.string().email('Invalid email address'),
    phone: z.string({ required_error: 'Phone number is required' }),
    cvUrl: z.string({ required_error: 'CV/Resume is required' }),
    coverLetter: z.string().optional(),
  }),
});

const updateApplicationStatusValidationSchema = z.object({
  body: z.object({
    status: z.enum(['pending', 'reviewed', 'shortlisted', 'rejected'], {
      required_error: 'Status is required',
    }),
  }),
});

export const ApplicationValidation = {
  createApplicationValidationSchema,
  updateApplicationStatusValidationSchema,
};
