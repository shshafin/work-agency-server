import express from 'express';
import auth from '../../middlewares/auth';
import { upload } from '../../utils/sendImageToCloudinary';
import validateRequest from '../../middlewares/validateRequest';
import { SettingsValidation } from './siteSetting.validation';
import { SettingsController } from './siteSetting.controller';

const router = express.Router();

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
