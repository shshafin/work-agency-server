import express from 'express';
import auth from '../../middlewares/auth';
import { upload } from '../../utils/sendImageToCloudinary';
import { SettingsController } from './settings.controller';
import validateRequest from '../../middlewares/validateRequest';
import { SettingsValidation } from './settings.validation';

const router = express.Router();

// পাবলিকলি সেটিংস রিড করা যাবে (ফুটার/হেডারের জন্য)
router.get('/', SettingsController.getSettings);


router.patch(
  '/',
  auth('super_admin'),
  upload.single('file'),
  (req, res, next) => {
    if (req.body.data) {
      req.body = JSON.parse(req.body.data);
    }
    next();
  },
  validateRequest(SettingsValidation.updateSettingsValidationSchema),
  SettingsController.updateSettings,
);

export const SettingsRoutes = router;
