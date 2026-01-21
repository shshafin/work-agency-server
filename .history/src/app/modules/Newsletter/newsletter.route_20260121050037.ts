import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { NewsletterValidation } from './newsletter.validation';
import { NewsletterController } from './newsletter.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

// Public route: Je keu subscribe korte parbe
router.post(
  '/subscribe',
  validateRequest(NewsletterValidation.createNewsletterValidationSchema),
  NewsletterController.subscribeNewsletter,
);

// Protected route: Sudhu admin subscriber list dekhte parbe
router.get(
  '/subscribers',
  auth('super_admin', 'admin'),
  NewsletterController.getAllSubscribers,
);

export const NewsletterRoutes = router;
