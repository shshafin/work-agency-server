import express, { NextFunction, Request, Response } from 'express';
import { upload } from '../../utils/sendImageToCloudinary';
import { ApplicationController } from './application.controller';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { ApplicationValidation } from './application.validation';

const router = express.Router();

router.post(
  '/apply',
  upload.single('file'),
  (req: Request, res: Response, next: NextFunction) => {
    // এখানে স্ট্রিং ডাটাকে অবজেক্টে রূপান্তর করা হচ্ছে
    if (req.body.data) {
       req.body = JSON.parse(req.body.data);
    }
    next();
  },
  validateRequest(ApplicationValidation.createApplicationValidationSchema),
  ApplicationController.createApplication,
);

router.get(
  '/',
  auth('super_admin', 'admin'),
  ApplicationController.getAllApplications,
);

// Shortlisted/Rejected
router.patch(
  '/:id/status',
  auth('super_admin', 'admin'),
  validateRequest(
    ApplicationValidation.updateApplicationStatusValidationSchema,
  ),
  ApplicationController.updateStatus,
);

export const ApplicationRoutes = router;
