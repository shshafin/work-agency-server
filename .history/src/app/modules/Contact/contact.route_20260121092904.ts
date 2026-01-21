import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { ContactValidation } from './contact.validation';
import { ContactController } from './contact.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post(
  '/',
  validateRequest(ContactValidation.createContactValidationSchema),
  ContactController.createContact,
);

router.get('/', auth('super_admin', 'admin'), ContactController.getAllContacts);
router.get(
  '/:id',
  auth('super_admin', 'admin'),
  ContactController.getSingleContacts,
);

router.patch(
  '/:id/status',
  auth('super_admin', 'admin'),
  ContactController.updateStatus,
);

router.delete(
  '/:id',
  auth('super_admin', 'admin'),
  ContactController.deleteContact,
);

export const ContactRoutes = router;
