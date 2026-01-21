import express from 'express';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { JobController } from './job.controller';
import { JobValidation } from './job.validation';

const router = express.Router();

// ১. পাবলিক রুট (যে কেউ জব দেখতে পারবে)
router.get('/', JobController.getAllJobs);
router.get('/:id', JobController.getSingleJob);

// ২. প্রোটেক্টেড রুট (শুধু সুপার অ্যাডমিন এবং অ্যাডমিন)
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

router.delete('/:id', auth('super_admin', 'admin'), JobController.deleteJob);

export const JobRoutes = router;
