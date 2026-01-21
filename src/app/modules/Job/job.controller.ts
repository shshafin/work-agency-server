import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { JobService } from './job.service';

const createJob = catchAsync(async (req, res) => {
  const result = await JobService.createJobIntoDB(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Job posted successfully',
    data: result,
  });
});

const getAllJobs = catchAsync(async (req, res) => {
  const result = await JobService.getAllJobsFromDB(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Jobs retrieved successfully',
    meta: result.meta,
    data: result.result,
  });
});

const getSingleJob = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await JobService.getSingleJobFromDB(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Job details retrieved successfully',
    data: result,
  });
});

const getActiveJobs = catchAsync(async (req, res) => {
  const result = await JobService.getActiveJobsFromDB(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Active jobs retrieved successfully',
    meta: result.meta,
    data: result.result,
  });
});

const updateJob = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await JobService.updateJobIntoDB(id, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Job updated successfully',
    data: result,
  });
});

const deleteJob = catchAsync(async (req, res) => {
  const { id } = req.params;
  await JobService.deleteJobFromDB(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Job deleted successfully',
    data: null,
  });
});

export const JobController = {
  createJob,
  getAllJobs,
  getSingleJob,
  updateJob,
  deleteJob,
  getActiveJobs,
};
