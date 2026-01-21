/* eslint-disable no-console */
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import multer from 'multer';
import config from '../config';

cloudinary.config({
  cloud_name: config.cloudinary_cloud_name,
  api_key: config.cloudinary_api_key,
  api_secret: config.cloudinary_api_secret,
});

export const sendToCloudinary = (fileName: string, path: string) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      path,
      {
        public_id: fileName.trim(),
        resource_type: 'auto', // ইমেজ, পিডিএফ সব হ্যান্ডেল করবে
      },
      (error, result) => {
        // ফাইল আপলোড হোক বা না হোক, লোকাল 'uploads' ফোল্ডার থেকে ডিলিট করতে হবে
        fs.unlink(path, (err) => {
          if (err) console.error('Error deleting local file:', err);
        });

        if (error) {
          return reject(error);
        }
        resolve(result);
      },
    );
  });
};

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, process.cwd() + '/uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix);
  },
});

export const upload = multer({ storage: storage });
