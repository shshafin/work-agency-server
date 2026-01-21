import { Schema, model } from 'mongoose';
import { TWorkerRequest, WorkerRequestModel } from './workerRequest.interface';

const workerRequestSchema = new Schema<TWorkerRequest, WorkerRequestModel>(
  {
    companyName: { type: String, required: true, trim: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String, required: true },
    industry: {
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
    workerType: { type: String, required: true },
    numberOfWorkers: { type: Number, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: ['pending', 'contacted', 'resolved'],
      default: 'pending',
    },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

// Soft delete filter
workerRequestSchema.pre('find', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

export const WorkerRequest = model<TWorkerRequest, WorkerRequestModel>(
  'WorkerRequest',
  workerRequestSchema,
);
