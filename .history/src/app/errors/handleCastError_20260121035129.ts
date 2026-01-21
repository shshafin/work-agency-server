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
