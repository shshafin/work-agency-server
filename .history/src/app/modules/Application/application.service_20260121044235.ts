import httpStatus from 'http-status';
import AppError from '../../errors/appError';
import { TApplication } from './application.interface';
import { Application } from './application.model';
import QueryBuilder from '../../builder/QueryBuilder';
import { Job } from '../Job/job.model';

const createApplicationIntoDB = async (payload: TApplication) => {
  // ১. চেক করা যে ওই জবে আইডি ঠিক আছে কি না
  const isJobExists = await Job.findById(payload.job);
  if (!isJobExists) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Job not found!',
      'You are applying to a non-existing job',
    );
  }

  const result = await Application.create(payload);
  return result;
};

const getAllApplicationsFromDB = async (query: Record<string, unknown>) => {
  const applicationQuery = new QueryBuilder(
    Application.find().populate('job'), // জবের ডিটেইলসহ দেখাবে
    query,
  )
    .filter()
    .sort()
    .paginate()
    .fields();

  const result = await applicationQuery.modelQuery;
  const meta = await applicationQuery.countTotal();
  return { meta, result };
};

const getSingleApplicationFromDB = async (id: string) => {
  const result = await Application.findById(id).populate('job');
  if (!result) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Application not found!',
      'Invalid ID',
    );
  }
  return result;
};

const updateApplicationStatusInDB = async (id: string, status: string) => {
  const result = await Application.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true },
  );
  return result;
};

export const ApplicationService = {
  createApplicationIntoDB,
  getAllApplicationsFromDB,
  getSingleApplicationFromDB,
  updateApplicationStatusInDB,
};
