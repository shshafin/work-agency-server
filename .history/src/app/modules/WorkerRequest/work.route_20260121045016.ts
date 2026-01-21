import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { WorkerRequestValidation } from './workerRequest.validation';
import { WorkerRequestController } from './workerRequest.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

// ১. পাবলিক রুট (কোম্পানিরা রিকোয়েস্ট পাঠাবে)
router.post(
  '/',
  validateRequest(WorkerRequestValidation.createWorkerRequestValidationSchema),
  WorkerRequestController.createWorkerRequest,
);

// ২. অ্যাডমিন রুট (সব রিকোয়েস্ট দেখা)
router.get(
  '/',
  auth('super_admin', 'admin'),
  WorkerRequestController.getAllWorkerRequests,
);

// ৩. অ্যাডমিন রুট (স্ট্যাটাস আপডেট - Contacted/Resolved)
router.patch(
  '/:id/status',
  auth('super_admin', 'admin'),
  validateRequest(WorkerRequestValidation.updateWorkerRequestStatusSchema),
  WorkerRequestController.updateStatus,
);

export const WorkerRequestRoutes = router;