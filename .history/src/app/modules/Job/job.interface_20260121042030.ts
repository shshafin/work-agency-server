import { Model } from 'mongoose';

export type IJob = {
  title: string;
  category: string; // e.g., Agriculture, Construction, Logistics
  location: string; // e.g., Portugal, Romania, Poland
  jobType: 'Full-time' | 'Temporary' | 'Contract';
  salary: string; // e.g., €800 - €1200 / Month
  description: string; // HTML/Rich text string for job details
  requirements: string[]; // List of requirements
  isFeatured: boolean; // To highlight on home page
  isDeleted: boolean;
};

export interface JobModel extends Model<TJob> {}
