import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { NewsletterService } from './newsletter.service';

const subscribeNewsletter = catchAsync(async (req, res) => {
  const result = await NewsletterService.subscribeNewsletterIntoDB(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Subscribed to newsletter successfully!',
    data: result,
  });
});

const getAllSubscribers = catchAsync(async (req, res) => {
  const result = await NewsletterService.getAllSubscribersFromDB(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Subscribers retrieved successfully',
    meta: result.meta,
    data: result.result,
  });
});

const deleteSubscriber = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await NewsletterService.deleteSubscriberFromDB(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Subscriber deleted successfully',
    data: result,
  });
});

export const NewsletterController = {
  subscribeNewsletter,
  getAllSubscribers,
  deleteSubscriber,
};
