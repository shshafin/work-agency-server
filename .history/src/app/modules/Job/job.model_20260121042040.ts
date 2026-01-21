import { Schema, model } from 'mongoose';
import { IJob, JobModel } from './job.interface';

const jobSchema = new Schema<IJob, JobModel>(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true }, // Index for fast filtering
    location: { type: String, required: true, index: true }, // Index for fast filtering
    jobType: {
      type: String,
      enum: ['Full-time', 'Temporary', 'Contract'],
      required: true,
    },
    salary: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: [String], required: true },
    isFeatured: { type: Boolean, default: false, index: true }, // Index for home page
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

// Query middleware to filter out deleted jobs automatically
jobSchema.pre('find', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

jobSchema.pre('findOne', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

export const Job = model<IJob, JobModel>('Job', jobSchema);
