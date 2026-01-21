import { Model } from 'mongoose';

export type TSettings = {
  siteName: string;
  email: string;
  phone: string;
  address: string;
  officeHours: string;
  socialLinks: {
    facebook?: string;
    linkedin?: string;
    instagram?: string;
    whatsapp?: string;
  };
  logoUrl?: string;
  copyrightText: string;
};

export interface SettingsModel extends Model<TSettings> {}
