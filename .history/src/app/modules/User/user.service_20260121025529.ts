import { User } from './user.model';
import { IUser } from './user.interface';
import QueryBuilder from '../../builder/QueryBuilder';
import httpStatus from 'http-status';
import AppError from '../../errors/appError';

const createUserIntoDB = async (payload: IUser) => {
  // ১. চেক করা ইউজার অলরেডি এক্সিস্ট করে কি না (ইমেইল ইউনিক)
  const isUserExists = await User.findOne({ email: payload.email });
  if (isUserExists) {
    throw new AppError(
      httpStatus.CONFLICT,
      'Email already exists!',
      'Please use a different email address',
    );
  }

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
  const meta = await userQuery.countTotal(); // এখন এটা কাজ করবে যেহেতু QueryBuilder আপডেট করেছিস
  return { meta, result };
};

const getSingleUserFromDB = async (id: string) => {
  const result = await User.findById(id);
  if (!result || result.isDeleted) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User not found or has been deleted!',
      'Please check if the user ID is correct',
    );
  }
  return result;
};

const updateUserIntoDB = async (id: string, payload: Partial<IUser>) => {
  // ২. পাসওয়ার্ড আপডেট সাধারণত আলাদা রাউটে হওয়া ভালো, তবে এখানে থাকলে আমরা নিশ্চিত করব
  // যেন ডাইরেক্ট স্ট্রিং হিসেবে সেভ না হয় (মডেলের প্রি-সেভ মিডেলওয়্যার কাজ করবে)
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

  if (!targetUser || targetUser.isDeleted) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User not found!',
      'Cannot delete a user that does not exist or is already deleted',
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
