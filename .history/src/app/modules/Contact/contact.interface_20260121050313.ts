import { Model } from 'mongoose';

export type TContact = {
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied'; // অ্যাডমিন ম্যানেজমেন্টের জন্য
  isDeleted: boolean;
};

export interface ContactModel extends Model<TContact> {}
