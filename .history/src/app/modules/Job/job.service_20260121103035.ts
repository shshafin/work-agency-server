import httpStatus from 'http-status';
import AppError from '../../errors/appError';
import { TJob } from './job.interface';
import { Job } from './job.model';
import QueryBuilder from '../../builder/QueryBuilder';

const createJobIntoDB = async (payload: TJob) => {
  // ১. চেক করা যে jobId অলরেডি আছে কি না
  const isJobExists = await Job.findOne({ jobId: payload.jobId });
  if (isJobExists) {
    throw new AppError(
      httpStatus.CONFLICT,
      'Job ID already exists!',
      'Please provide a unique reference number for this job',
    );
  }

  const result = await Job.create(payload);
  return result;
};

const getAllJobsFromDB = async (query: Record<string, unknown>) => {
  const searchableFields = ['title', 'location', 'description', 'jobId'];

  const jobQuery = new QueryBuilder(Job.find(), query)
    .search(searchableFields)
    .filter()
    .sort()
    .paginate()
    .fields();

  const result = await jobQuery.modelQuery;
  const meta = await jobQuery.countTotal();
  return { meta, result };
};

const getSingleJobFromDB = async (id: string) => {
  const result = await Job.findById(id);
  if (!result) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Job not found!',
      'Invalid job ID',
    );
  }
  return result;
};

const getActiveJobsFromDB = async (query: Record<string, unknown>) => {
  const searchableFields = ['title', 'location', 'description', 'jobId'];

  // শুধুমাত্র active এবং যেগুলো ডিলিট করা হয়নি সেগুলোই কুয়েরি করবে
  const jobQuery = new QueryBuilder(
    Job.find({ status: 'active', isDeleted: { $ne: true } }),
    query,
  )
    .search(searchableFields)
    .filter()
    .sort()
    .paginate()
    .fields();

  const result = await jobQuery.modelQuery;
  const meta = await jobQuery.countTotal();
  return { meta, result };
};

const updateJobIntoDB = async (id: string, payload: Partial<TJob>) => {
  const result = await Job.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!result) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Update failed!',
      'Job could not be found',
    );
  }
  return result;
};

const deleteJobFromDB = async (id: string) => {
  const result = await Job.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true },
  );
  if (!result) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Deletion failed!',
      'Job not found',
    );
  }
  return result;
};

export const JobService = {
  createJobIntoDB,
  getAllJobsFromDB,
  getSingleJobFromDB,
  updateJobIntoDB,
  deleteJobFromDB,
};
