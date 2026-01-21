import { Schema, model } from 'mongoose';
import { ContactModel, TContact } from './contact.interface';

const contactSchema = new Schema<TContact, ContactModel>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['new', 'read', 'replied'],
      default: 'new',
    },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

contactSchema.pre('find', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

export const Contact = model<TContact, ContactModel>('Contact', contactSchema);
