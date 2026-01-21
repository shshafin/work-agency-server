import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import httpStatus from 'http-status';
import config from '../../config';
import AppError from '../../errors/appError';
import { User } from '../user/user.model';
import { TChangePassword, TLoginUser } from './auth.interface';

const loginUser = async (payload: TLoginUser) => {
  // ১. ইউজার আছে কি না এবং ডিলিট করা কি না চেক
  const user = await User.findOne({ email: payload.email }).select('+password');

  if (!user || user.isDeleted) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User not found!',
      'No active user found with this email',
    );
  }

  // ২. ইউজার ব্লকড কি না চেক
  if (user.status === 'blocked') {
    throw new AppError(
      httpStatus.FORBIDDEN,
      'User is blocked!',
      'Please contact super admin',
    );
  }

  // ৩. পাসওয়ার্ড চেক
  const isPasswordMatched = await bcrypt.compare(
    payload.password,
    user.password,
  );
  if (!isPasswordMatched) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      'Invalid credentials!',
      'Password does not match',
    );
  }

  // ৪. এক্সেস টোকেন তৈরি
  const jwtPayload = {
    userId: user._id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwt.sign(jwtPayload, config.jwt_access_secret as string, {
    expiresIn: config.jwt_access_expires_in,
  });

  return {
    accessToken,
  };
};

const changePassword = async (userEmail: string, payload: TChangePassword) => {
  const user = await User.findOne({ email: userEmail }).select('+password');

  if (!user) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User not found!',
      'Authentication failed',
    );
  }

  const isPasswordMatched = await bcrypt.compare(
    payload.oldPassword,
    user.password,
  );
  if (!isPasswordMatched) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      'Old password mismatch!',
      'Incorrect old password provided',
    );
  }

  // নতুন পাসওয়ার্ড সেট (মডেলের প্রি-সেভ মিডেলওয়্যার হ্যাশ করে দিবে)
  user.password = payload.newPassword;
  await user.save();

  return null;
};

export const AuthService = {
  loginUser,
  changePassword,
};
