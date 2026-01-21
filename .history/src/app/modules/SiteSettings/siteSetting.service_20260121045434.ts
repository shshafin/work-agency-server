import { TSettings } from './settings.interface';
import { Settings } from './settings.model';

const getSettingsFromDB = async () => {
  return await Settings.findOne();
};

const updateSettingsIntoDB = async (payload: Partial<TSettings>) => {
  const result = await Settings.findOneAndUpdate(
    {}, // Filter: প্রথম ডকুমেন্টটি ধরবে
    payload,
    {
      new: true,
      upsert: true, // না থাকলে ক্রিয়েট করবে
      runValidators: true,
    },
  );
  return result;
};

export const SettingsService = {
  getSettingsFromDB,
  updateSettingsIntoDB,
};
