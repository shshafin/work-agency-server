// src/app/modules/auth/auth.service.ts
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import httpStatus from 'http-status';
import { TLoginUser, TChangePassword } from './auth.interface';
import { User } from '../user/user.model';
import config from '../../config';
import AppError from '../../errors/appError';

const loginUser = async (payload: TLoginUser) => {
  // ১. চেক ইউজার এক্সিস্ট করে কি না
  const user = await User.findOne({ email: payload.email }).select('+password');

  if (!user || user.isDeleted) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User not found!',
      'No active user found with this email',
    );
  }

  // ২. চেক ইউজার ব্লকড কি না
  if (user.status === 'blocked') {
    throw new AppError(
      httpStatus.FORBIDDEN,
      'User is blocked!',
      'Please contact the super admin',
    );
  }

  // ৩. পাসওয়ার্ড ম্যাচিং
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

  // ৪. টোকেন জেনারেশন
  const jwtPayload = { userId: user._id, email: user.email, role: user.role };

  const accessToken = jwt.sign(jwtPayload, config.jwt_access_secret as string, {
    expiresIn: config.jwt_access_expires_in,
  });

  const refreshToken = jwt.sign(
    jwtPayload,
    config.jwt_refresh_secret as string,
    {
      expiresIn: config.jwt_refresh_expires_in,
    },
  );

  return { accessToken, refreshToken };
};

const changePassword = async (userData: any, payload: TChangePassword) => {
  const user = await User.findOne({ email: userData.email }).select(
    '+password',
  );
  if (!user) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'User not found!',
      'Check your authentication',
    );
  }

  // ওল্ড পাসওয়ার্ড চেক
  const isPasswordMatched = await bcrypt.compare(
    payload.oldPassword,
    user.password,
  );
  if (!isPasswordMatched) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      'Old password mismatch!',
      'Please provide correct old password',
    );
  }

  // নতুন পাসওয়ার্ড সেট
  user.password = payload.newPassword;
  await user.save();

  return null;
};

export const AuthService = {
  loginUser,
  changePassword,
};
