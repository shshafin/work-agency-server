import { Schema, model } from 'mongoose';
import { NewsletterModel, TNewsletter } from './newsletter.interface';

const newsletterSchema = new Schema<TNewsletter, NewsletterModel>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    isSubscribed: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  },
);

export const Newsletter = model<TNewsletter, NewsletterModel>(
  'Newsletter',
  newsletterSchema,
);
