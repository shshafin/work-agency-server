import { Model } from 'mongoose';

export type TContact = {
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  isDeleted: boolean;
};

export interface ContactModel extends Model<TContact> {}
