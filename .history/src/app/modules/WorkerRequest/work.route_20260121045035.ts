import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { WorkerRequestValidation } from './work.validation';
import { WorkerRequestController } from './work.controller';
import auth from '../../middlewares/auth';

const router = express.Router();


router.post(
  '/',
  validateRequest(WorkerRequestValidation.createWorkerRequestValidationSchema),
  WorkerRequestController.createWorkerRequest,
);


router.get(
  '/',
  auth('super_admin', 'admin'),
  WorkerRequestController.getAllWorkerRequests,
);


router.patch(
  '/:id/status',
  auth('super_admin', 'admin'),
  validateRequest(WorkerRequestValidation.updateWorkerRequestStatusSchema),
  WorkerRequestController.updateStatus,
);

export const WorkerRequestRoutes = router;