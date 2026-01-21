/* eslint-disable no-unused-vars */
import { ErrorRequestHandler } from 'express';
import httpStatus from 'http-status';
import config from '../config';
import { ZodError } from 'zod';
import AppError from '../errors/appError';
import handleZodError from '../errors/handleZodError';
import handleCastError from '../errors/handleCastError';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const globalErrorHandler: ErrorRequestHandler = (err, req, res, next) => {
  let statusCode: number = httpStatus.INTERNAL_SERVER_ERROR;
  let message: string = 'Something went wrong';
  let errorMessage: string = 'Internal Server Error';

  // ১. Zod Validation Error
  if (err instanceof ZodError) {
    const simplified = handleZodError(err);
    statusCode = simplified.statusCode;
    message = simplified.message;
    errorMessage = simplified.errorMessage;
  }
  // ২. Mongoose Cast Error (Invalid ObjectId)
  else if (err?.name === 'CastError') {
    const simplified = handleCastError(err);
    statusCode = simplified.statusCode;
    message = simplified.message;
    errorMessage = simplified.errorMessage;
  }
  // ৩. Mongoose Duplicate Key Error
  else if (err?.code === 11000) {
    statusCode = httpStatus.BAD_REQUEST;
    message = 'Duplicate Entry';
    const field = Object.keys(err.keyPattern)[0];
    errorMessage = `${field} already exists!`;
  }
  else if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errorMessage = err.errorMessage;
  }
  // ৫. General Error
  else if (err instanceof Error) {
    message = err.message;
    errorMessage = err.message;
  }

  return res.status(statusCode).json({
    success: false,
    message,
    errorMessage,
    errorDetails: config.node_env === 'development' ? err : null,
    stack: config.node_env === 'development' ? err?.stack : null,
  });
};

export default globalErrorHandler;
