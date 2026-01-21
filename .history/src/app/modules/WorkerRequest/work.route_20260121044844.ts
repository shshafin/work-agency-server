import express from 'express';
import { FaqController } from './work.controller';
import { FaqValidation } from './work.validation';
import validateRequest from '../../middlewares/validateRequest';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post(
  '/create-faq',
  auth('super_admin', 'admin', 'moderator'),
  validateRequest(FaqValidation.createFaqValidationSchema),
  FaqController.createFaq,
);

router.get('/', FaqController.getAllFaqs);

router.delete(
  '/:id',
  auth('super_admin', 'admin', 'moderator'),
  FaqController.deleteFaq,
);

export const FaqRoutes = router;
