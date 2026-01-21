import { Schema, model } from 'mongoose';
import { IFaq } from './work.interface';

const FaqSchema = new Schema<IFaq>(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { timestamps: true },
);

export const Faq = model<IFaq>('Faq', FaqSchema);
