import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { ContactService } from './contact.service';

const createContact = catchAsync(async (req, res) => {
  const result = await ContactService.createContactIntoDB(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Your message has been sent successfully!',
    data: result,
  });
});

const getAllContacts = catchAsync(async (req, res) => {
  const result = await ContactService.getAllContactsFromDB(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Contact messages retrieved successfully',
    meta: result.meta,
    data: result.result,
  });
});

const getSingleContacts = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await ContactService.getSingleContactFromDB(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Contact message retrieved successfully',
    data: result,
  });
});

const updateStatus = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const result = await ContactService.updateContactStatusInDB(id, status);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Contact status updated',
    data: result,
  });
});

const deleteContact = catchAsync(async (req, res) => {
  const { id } = req.params;
  await ContactService.deleteContactFromDB(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Contact deleted successfully',
    data: null,
  });
});

export const ContactController = {
  createContact,
  getAllContacts,
  updateStatus,
  deleteContact,
  getSingleContacts,
};
