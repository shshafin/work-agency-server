/* eslint-disable no-unused-vars */
import { Request } from 'express';
import { sendToCloudinary } from '../utils/sendImageToCloudinary';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const handleFileUpload = async (req: Request, fieldName: string = 'file') => {
  if (req?.file) {
    // কাস্টম নাম দিচ্ছি যাতে ক্লাউডিনারিতে খুঁজে পাওয়া সহজ হয়
    const fileName = `${req.body.name?.replace(/\s+/g, '-') || 'document'}-${Date.now()}`;
    const path = req.file.path;

    const result: any = await sendToCloudinary(fileName, path);
    return result?.secure_url;
  }
  return null;
};

export default handleFileUpload;
