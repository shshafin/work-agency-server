import httpStatus from 'http-status';
import AppError from '../../errors/appError';
import { TWorkerRequest } from './work.interface';
import { WorkerRequest } from './work.model';
import QueryBuilder from '../../builder/QueryBuilder';

const createWorkerRequestIntoDB = async (payload: TWorkerRequest) => {
  const result = await WorkerRequest.create(payload);
  return result;
};

const getAllWorkerRequestsFromDB = async (query: Record<string, unknown>) => {
  const workerRequestQuery = new QueryBuilder(WorkerRequest.find(), query)
    .filter()
    .sort()
    .paginate()
    .fields();

  const result = await workerRequestQuery.modelQuery;
  const meta = await workerRequestQuery.countTotal();
  return { meta, result };
};

const updateWorkerRequestStatusInDB = async (id: string, status: string) => {
  const result = await WorkerRequest.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true },
  );
  if (!result) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Request not found!',
      'Invalid ID',
    );
  }
  return result;
};

const deleteWorkerRequestFromDB = async (id: string) => {
  const result = await WorkerRequest.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true },
  );
  return result;
};

export const WorkerRequestService = {
  createWorkerRequestIntoDB,
  getAllWorkerRequestsFromDB,
  updateWorkerRequestStatusInDB,
  deleteWorkerRequestFromDB,
};
