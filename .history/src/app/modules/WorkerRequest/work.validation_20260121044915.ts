import { z } from 'zod';

const createWorkerRequestValidationSchema = z.object({
  body: z.object({
    companyName: z.string({ required_error: 'Company name is required' }),
    contactPerson: z.string({
      required_error: 'Contact person name is required',
    }),
    email: z.string().email('Invalid email address'),
    phone: z.string({ required_error: 'Phone number is required' }),
    industry: z.enum(
      [
        'Agriculture',
        'Construction',
        'Logistics',
        'HoReCa',
        'Production',
        'Others',
      ],
      {
        required_error: 'Industry must be one of the specified categories',
      },
    ),
    workerType: z.string({ required_error: 'Worker type is required' }),
    numberOfWorkers: z.number().min(1, 'At least 1 worker must be requested'),
    description: z.string().optional(),
  }),
});

const updateWorkerRequestStatusSchema = z.object({
  body: z.object({
    status: z.enum(['pending', 'contacted', 'resolved'], {
      required_error: 'Status is required',
    }),
  }),
});

export const WorkerRequestValidation = {
  createWorkerRequestValidationSchema,
  updateWorkerRequestStatusSchema,
};
