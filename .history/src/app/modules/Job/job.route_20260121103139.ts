import express from 'express';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { JobController } from './job.controller';
import { JobValidation } from './job.validation';

const router = express.Router();

// Public Routes (No Auth Required)
router.get('/active-jobs', JobController.getActiveJobs); // নতুন পাবলিক রাউট
router.get('/:id', JobController.getSingleJob);
router.get('/', JobController.getAllJobs);
router.get('/:id', JobController.getSingleJob);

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
