import { TSettings } from './siteSettings.interface';
import { Settings } from './siteSettings.model';

const getSettingsFromDB = async () => {
  return await Settings.findOne();
};

const updateSettingsIntoDB = async (payload: Partial<TSettings>) => {
  const result = await Settings.findOneAndUpdate(
    {}, 
    payload,
    {
      new: true,
      upsert: true, 
      runValidators: true,
    },
  );
  return result;
};

export const SettingsService = {
  getSettingsFromDB,
  updateSettingsIntoDB,
};
