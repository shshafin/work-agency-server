import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { SettingsService } from './siteSetting.service';
import handleFileUpload from '../../helpers/handleImageUpload';


const getSettings = catchAsync(async (req, res) => {
  const result = await SettingsService.getSettingsFromDB();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Settings retrieved successfully',
    data: result,
  });
});

const updateSettings = catchAsync(async (req, res) => {
  let settingsData = req.body;

  // ১. যদি ফ্রন্টএন্ড থেকে 'data' ফিল্ডে JSON স্ট্রিং পাঠানো হয় (Multipart Form Data এর নিয়ম)
  if (req.body.data) {
    settingsData = JSON.parse(req.body.data);
  }

  // ২. যদি লোগো ফাইল আপলোড করা হয়
  if (req.file) {
    const logoUrl = await handleFileUpload(req);
    if (logoUrl) {
      settingsData.logoUrl = logoUrl;
    }
  }

  const result = await SettingsService.updateSettingsIntoDB(settingsData);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Settings updated successfully',
    data: result,
  });
});

export const SettingsController = {
  getSettings,
  updateSettings,
};
