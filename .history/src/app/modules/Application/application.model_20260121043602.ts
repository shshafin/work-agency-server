import { Schema, model } from 'mongoose';
import { ApplicationModel, TApplication } from './application.interface';

const applicationSchema = new Schema<TApplication, ApplicationModel>(
  {
    job: {
      type: Schema.Types.ObjectId,
      ref: 'Job', // Job মডেলের সাথে কানেক্টেড
      required: [true, 'Job reference is required'],
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String, required: true },
    cvUrl: { type: String, required: true },
    coverLetter: { type: String },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'shortlisted', 'rejected'],
      default: 'pending',
    },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

// ডিলিট হওয়া অ্যাপ্লিকেশন ফিল্টার করার জন্য মিডেলওয়্যার
applicationSchema.pre('find', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

export const Application = model<TApplication, ApplicationModel>(
  'Application',
  applicationSchema,
);
