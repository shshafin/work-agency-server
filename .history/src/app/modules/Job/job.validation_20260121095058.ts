import { z } from 'zod';

const createJobValidationSchema = z.object({
  body: z.object({
    jobId: z.string({ required_error: 'Job ID is required' }),
    title: z.string({ required_error: 'Job title is required' }),
    sector: z.enum(
      [
        'Agriculture',
        'Construction',
        'Logistics',
        'HoReCa',
        'Production',
        'Others',
      ],
      {
        required_error: 'Sector is required and must match our categories',
      },
    ),
    location: z.string({ required_error: 'Job location is required' }),
    jobType: z.enum(['Full-time', 'Temporary', 'Contract'], {
      required_error: 'Job type must be Full-time, Temporary, or Contract',
    }),
    salary: z.string({ required_error: 'Salary details are required' }),
    description: z.string({ required_error: 'Description is required' }),
    requirements: z
      .array(z.string())
      .nonempty('At least one requirement is needed'),
    benefits: z.object({
      accommodation: z.boolean().default(false),
      transport: z.boolean().default(false),
      insurance: z.boolean().default(false),
      meals: z.boolean().default(false),
    }),
    isFeatured: z.boolean().optional(),
    status: z.enum(['active', 'closed']).optional(),
  }),
});

const updateJobValidationSchema = z.object({
  body: z.object({
    jobId: z.string().optional(),
    title: z.string().optional(),
    sector: z
      .enum([
        'Agriculture',
        'Construction',
        'Logistics',
        'HoReCa',
        'Production',
        'Others',
      ])
      .optional(),
    location: z.string().optional(),
    jobType: z.enum(['Full-time', 'Temporary', 'Contract']).optional(),
    salary: z.string().optional(),
    description: z.string().optional(),
    requirements: z.array(z.string()).optional(),
    benefits: z
      .object({
        accommodation: z.boolean().optional(),
        transport: z.boolean().optional(),
        insurance: z.boolean().optional(),
        meals: z.boolean().optional(),
      })
      .optional(),
    isFeatured: z.boolean().optional(),
    status: z.enum(['active', 'closed']).optional(),
  }),
});

export const JobValidation = {
  createJobValidationSchema,
  updateJobValidationSchema,
};
