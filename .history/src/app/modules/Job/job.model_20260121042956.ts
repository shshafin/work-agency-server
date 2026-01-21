import { Schema, model } from 'mongoose';
import { JobModel, TJob, TJobBenefits } from './job.interface';

const jobBenefitsSchema = new Schema<TJobBenefits>(
  {
    accommodation: { type: Boolean, default: false },
    transport: { type: Boolean, default: false },
    insurance: { type: Boolean, default: false },
    meals: { type: Boolean, default: false },
  },
  { _id: false },
);

const jobSchema = new Schema<TJob, JobModel>(
  {
    jobId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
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
      index: true,
    },
    location: {
      type: String,
      required: true,
      index: true,
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Temporary', 'Contract'],
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    requirements: {
      type: [String],
      required: true,
    },
    benefits: {
      type: jobBenefitsSchema,
      required: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: ['active', 'closed'],
      default: 'active',
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// Query Middleware: ডিলিট হওয়া জবগুলো অটোমেটিক ফিল্টার করবে
jobSchema.pre('find', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

jobSchema.pre('findOne', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

export const Job = model<TJob, JobModel>('Job', jobSchema);
