import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { ContactValidation } from './contact.validation';
import { ContactController } from './contact.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

// ১. পাবলিক রুট (যেকোনো ভিজিটর মেসেজ দিতে পারবে)
router.post(
  '/',
  validateRequest(ContactValidation.createContactValidationSchema),
  ContactController.createContact,
);

// ২. অ্যাডমিন রুট (সব মেসেজ দেখা এবং স্ট্যাটাস চেঞ্জ করা)
router.get('/', auth('super_admin', 'admin'), ContactController.getAllContacts);

router.patch(
  '/:id/status',
  auth('super_admin', 'admin'),
  ContactController.updateStatus,
);

export const ContactRoutes = router;
