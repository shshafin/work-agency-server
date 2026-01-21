import httpStatus from 'http-status';
import AppError from '../../errors/appError';
import { IJobJob } from './job.interface';
import { Job } from './job.model';
import QueryBuilder from '../../builder/QueryBuilder';

const createJobIntoDB = async (payload: TJob) => {
  const result = await Job.create(payload);
  return result;
};

const getAllJobsFromDB = async (query: Record<string, unknown>) => {
  const searchableFields = ['title', 'category', 'location', 'description'];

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
      'Please check the job ID',
    );
  }
  return result;
};

const updateJobIntoDB = async (id: string, payload: Partial<TJob>) => {
  const result = await Job.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, 'Update failed!', 'Job not found');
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
