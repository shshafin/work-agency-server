import { Schema, model } from 'mongoose';
import { IJob, JobModel } from './job.interface';

const jobSchema = new Schema<IJob, JobModel>(
  {
    jobId: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    sector: {
      type: String,
      enum: [
        'Agriculture',
        'Construction',
        'Logistics',
        'HoReCa',
        'Production',
        'Others',
      ],
      required: true,
    },
    location: { type: String, required: true },
    jobType: { type: String, required: true },
    salary: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: [String], required: true },
    benefits: {
      accommodation: { type: Boolean, default: false },
      transport: { type: Boolean, default: false },
      insurance: { type: Boolean, default: false },
      meals: { type: Boolean, default: false },
    },
    isFeatured: { type: Boolean, default: false },
    status: { type: String, enum: ['active', 'closed'], default: 'active' },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Job = model<IJob, JobModel>('Job', jobSchema);
