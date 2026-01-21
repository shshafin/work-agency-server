import express from 'express';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { JobController } from './job.controller';
import { JobValidation } from './job.validation';

const router = express.Router();

// Public route: যে কেউ জব দেখতে পারবে (Demo সাইটের মতো)
router.get('/', JobController.getAllJobs);
router.get('/:id', JobController.getSingleJob);

// Protected routes: শুধু অ্যাডমিন বা সুপার অ্যাডমিন জব ম্যানেজ করবে
router.post(
  '/',
  auth('super_admin', 'admin'),
  validateRequest(JobValidation.createJobValidationSchema),
  JobController.createJob,
);

router.patch(
  '/:id',
  auth('super_admin', 'admin'),
  validateRequest(JobValidation.updateJobValidationSchema),
  JobController.updateJob,
);

router.delete(
  '/:id',
  auth('super_admin', 'admin'),
  JobController.deleteJob,
);

export const JobRoutes = router;