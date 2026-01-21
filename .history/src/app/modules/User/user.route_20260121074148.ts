import express from 'express';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { UserController } from './user.controller';
import { UserValidation } from './user.validation';

const router = express.Router();

// Create new admin/moderator (Only Super Admin can create)
router.post(
  '/create-user',
  auth('super_admin'),
  validateRequest(UserValidation.createUserValidationSchema),
  UserController.createUser,
);

// Get all users (Admin and Super Admin only)
router.get('/', auth('super_admin', 'admin'), UserController.getAllUsers);

// Get single user details
router.get(
  '/:id',
  auth('super_admin', 'admin', 'moderator'),
  UserController.getSingleUser,
);

// Update user details (Super Admin can update any user)
router.patch(
  '/:id',
  auth('super_admin'),
  validateRequest(UserValidation.updateUserValidationSchema),
  UserController.updateUser,
);

// Delete user (Soft Delete)
router.delete('/:id', auth('super_admin'), UserController.deleteUser);

export const UserRoutes = router;
