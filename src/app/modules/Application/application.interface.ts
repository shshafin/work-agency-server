import { Model, Types } from 'mongoose';

export type TApplication = {
  job: Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  cvUrl: string;
  coverLetter?: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected';
  isDeleted: boolean;
};

export interface ApplicationModel extends Model<TApplication> {}
