// src/app/errors/handleZodError.ts
import { ZodError } from 'zod';
import { TErrorResponse } from '../interface/error';
import httpStatus from 'http-status';

const handleZodError = (err: ZodError): TErrorResponse => {
  const errorMessage = err.issues
    .map((issue) => `${issue.path[issue.path.length - 1]} is ${issue.message}`)
    .join('. ');

  return {
    statusCode: httpStatus.BAD_REQUEST,
    message: 'Validation Error',
    errorMessage,
  };
};

export default handleZodError;

// src/app/errors/handleCastError.ts
import mongoose from 'mongoose';
import { TErrorResponse } from '../interface/error';
import httpStatus from 'http-status';

const handleCastError = (err: mongoose.Error.CastError): TErrorResponse => {
  return {
    statusCode: httpStatus.BAD_REQUEST,
    message: 'Invalid ID',
    errorMessage: `${err.value} is not a valid ID!`,
  };
};

export default handleCastError;