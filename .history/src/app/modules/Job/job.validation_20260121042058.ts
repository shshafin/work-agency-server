import { z } from 'zod';

const createJobValidationSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Job title is required' }),
    category: z.string({ required_error: 'Category is required' }),
    location: z.string({ required_error: 'Location is required' }),
    jobType: z.enum(['Full-time', 'Temporary', 'Contract'], {
      required_error: 'Job type must be Full-time, Temporary or Contract',
    }),
    salary: z.string({ required_error: 'Salary details are required' }),
    description: z.string({ required_error: 'Description is required' }),
    requirements: z
      .array(z.string())
      .nonempty('At least one requirement is needed'),
    isFeatured: z.boolean().optional(),
  }),
});

const updateJobValidationSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    category: z.string().optional(),
    location: z.string().optional(),
    jobType: z.enum(['Full-time', 'Temporary', 'Contract']).optional(),
    salary: z.string().optional(),
    description: z.string().optional(),
    requirements: z.array(z.string()).optional(),
    isFeatured: z.boolean().optional(),
  }),
});

export const JobValidation = {
  createJobValidationSchema,
  updateJobValidationSchema,
};
