import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { WorkerRequestService } from './work.service';

const createWorkerRequest = catchAsync(async (req, res) => {
  const result = await WorkerRequestService.createWorkerRequestIntoDB(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Worker request submitted successfully! We will contact you soon.',
    data: result,
  });
});

const getAllWorkerRequests = catchAsync(async (req, res) => {
  const result = await WorkerRequestService.getAllWorkerRequestsFromDB(
    req.query,
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Worker requests retrieved successfully',
    meta: result.meta,
    data: result.result,
  });
});

const updateStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const result = await WorkerRequestService.updateWorkerRequestStatusInDB(
    id,
    status,
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Worker request status updated',
    data: result,
  });
});

export const WorkerRequestController = {
  createWorkerRequest,
  getAllWorkerRequests,
  updateStatus,
};
