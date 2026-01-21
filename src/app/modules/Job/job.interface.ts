import { Model } from 'mongoose';

export type TJobBenefits = {
  accommodation: boolean;
  transport: boolean;
  insurance: boolean;
  meals: boolean;
};

export type TJob = {
  jobId: string; // Unique Reference (e.g., WS-2026-001)
  title: string;
  sector:
    | 'Agriculture'
    | 'Construction'
    | 'Logistics'
    | 'HoReCa'
    | 'Production'
    | 'Others';
  location: string;
  jobType: 'Full-time' | 'Temporary' | 'Contract';
  salary: string;
  description: string;
  requirements: string[];
  benefits: TJobBenefits;
  isFeatured: boolean;
  status: 'active' | 'closed';
  isDeleted: boolean;
};

// Mongoose Model Interface
export interface JobModel extends Model<TJob> {
  // ভবিষ্যতে কোনো স্ট্যাটিক মেথড লাগলে এখানে অ্যাড করতে পারবি
}
