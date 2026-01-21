import { Schema, model } from 'mongoose';
import { SettingsModel, TSettings } from './siteSettings.interface';

const settingsSchema = new Schema<TSettings, SettingsModel>(
  {
    siteName: { type: String, required: true, default: 'Work Supply' },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    officeHours: { type: String, required: true },
    socialLinks: {
      facebook: { type: String },
      linkedin: { type: String },
      instagram: { type: String },
      whatsapp: { type: String },
    },
    logoUrl: { type: String },
    copyrightText: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

export const Settings = model<TSettings, SettingsModel>(
  'Settings',
  settingsSchema,
);
