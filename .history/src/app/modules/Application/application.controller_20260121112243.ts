import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { ApplicationService } from './application.service';
import handleFileUpload from '../../helpers/handleImageUpload';

const createApplication = catchAsync(async (req, res) => {
  const cvUrl = await handleFileUpload(req);

  if (!cvUrl) {
    throw new Error('CV/Resume upload failed!');
  }

  const applicationData = {
    ...req.body,
    cvUrl,
  };

  const result =
    await ApplicationService.createApplicationIntoDB(applicationData);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Applied successfully! Our team will review your CV.',
    data: result,
  });
});

const getAllApplications = catchAsync(async (req, res) => {
  const result = await ApplicationService.getAllApplicationsFromDB(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Applications retrieved successfully',
    meta: result.meta,
    data: result.result,
  });
});

const getSingleApplication = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await ApplicationService.getSingleApplicationFromDB(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Application retrieved successfully',
    data: result,
  });
});

const updateStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const result = await ApplicationService.updateApplicationStatusInDB(
    id,
    status,
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Application status updated',
    data: result,
  });
});

export const ApplicationController = {
  createApplication,
  getAllApplications,
  updateStatus,
  getSingleApplication,
};
