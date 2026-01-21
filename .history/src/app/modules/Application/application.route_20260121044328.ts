import express, { NextFunction, Request, Response } from 'express';
import { upload } from '../../utils/sendImageToCloudinary';
import { ApplicationController } from './application.controller';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { ApplicationValidation } from './application.validation';

const router = express.Router();

// ১. ক্যান্ডিডেট অ্যাপ্লাই করবে (পাবলিক রুট + ফাইল আপলোড)
router.post(
  '/apply',
  upload.single('file'), // 'file' কি-তে সিভি আসবে
  (req: Request, res: Response, next: NextFunction) => {
    // ফাইল আসার পর বডি ডাটা পার্স করে ভ্যালিডেশন চালানো (ঐচ্ছিক কিন্তু ভালো)
    req.body = JSON.parse(req.body.data);
    next();
  },
  validateRequest(ApplicationValidation.createApplicationValidationSchema),
  ApplicationController.createApplication,
);

// ২. শুধু অ্যাডমিন সব অ্যাপ্লিকেশন দেখবে
router.get(
  '/',
  auth('super_admin', 'admin'),
  ApplicationController.getAllApplications,
);

// ৩. অ্যাডমিন স্ট্যাটাস আপডেট করবে (Shortlisted/Rejected)
router.patch(
  '/:id/status',
  auth('super_admin', 'admin'),
  validateRequest(
    ApplicationValidation.updateApplicationStatusValidationSchema,
  ),
  ApplicationController.updateStatus,
);

export const ApplicationRoutes = router;
