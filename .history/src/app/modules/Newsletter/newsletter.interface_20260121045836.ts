import { Model } from 'mongoose';

export type TNewsletter = {
  email: string;
  isSubscribed: boolean;
};

export interface NewsletterModel extends Model<TNewsletter> {}
