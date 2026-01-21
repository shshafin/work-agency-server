// src/app/modules/user/user.service.ts
import { User } from './user.model';
import { IUser } from './user.interface';
import QueryBuilder from '../../builder/QueryBuilder';
import AppError from '../../errors/AppError';
import httpStatus from 'http-status';

const createUserIntoDB = async (payload: IUser) => {
  const result = await User.create(payload);
  return result;
};

const getAllUsersFromDB = async (query: Record<string, unknown>) => {
  const searchableFields = ['name', 'email'];
  const userQuery = new QueryBuilder(
    User.find({ isDeleted: { $ne: true } }),
    query,
  )
    .search(searchableFields)
    .filter()
    .sort()
    .paginate()
    .fields();

  const result = await userQuery.modelQuery;
  const meta = await userQuery.countTotal();
  return { meta, result };
};

const getSingleUserFromDB = async (id: string) => {
  const result = await User.findById(id);
  if (!result || result.isDeleted) {
    // ৩টি প্যারামিটার: (statusCode, errorMessage, message)
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User not found or has been deleted!',
      'Please check if the user ID is correct',
    );
  }
  return result;
};

const updateUserIntoDB = async (id: string, payload: Partial<IUser>) => {
  const result = await User.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  if (!result) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User update failed!',
      'The requested user could not be found in the database',
    );
  }
  return result;
};

const deleteUserFromDB = async (id: string) => {
  const targetUser = await User.findById(id);
  if (!targetUser) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User not found!',
      'Cannot delete a user that does not exist',
    );
  }

  if (targetUser.role === 'super_admin') {
    throw new AppError(
      httpStatus.FORBIDDEN,
      'Action Denied!',
      'Super Admin account is protected and cannot be deleted',
    );
  }

  const result = await User.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true },
  );
  return result;
};

export const UserService = {
  createUserIntoDB,
  getAllUsersFromDB,
  getSingleUserFromDB,
  updateUserIntoDB,
  deleteUserFromDB,
};
