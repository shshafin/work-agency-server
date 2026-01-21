import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { NewsletterValidation } from './newsletter.validation';
import { NewsletterController } from './newsletter.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post(
  '/subscribe',
  validateRequest(NewsletterValidation.createNewsletterValidationSchema),
  NewsletterController.subscribeNewsletter,
);

router.get(
  '/subscribers',
  auth('super_admin', 'admin'),
  NewsletterController.getAllSubscribers,
);

router.delete(
  '/:id',
  auth('super_admin', 'admin'),
  NewsletterController.deleteSubscriber,
);

export const NewsletterRoutes = router;
