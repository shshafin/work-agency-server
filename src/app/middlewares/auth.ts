import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import jwt, { JwtPayload } from 'jsonwebtoken';
import config from '../config';
import AppError from '../errors/appError';
import catchAsync from '../shared/catchAsync';
import { TUserRole } from '../modules/User/user.interface';
import { User } from '../modules/User/user.model';

const auth = (...requiredRoles: TUserRole[]) => {
  return catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization;

    // ১. টোকেন পাঠানো হয়েছে কি না চেক
    if (!token) {
      throw new AppError(
        httpStatus.UNAUTHORIZED,
        'You are not authorized!',
        'Authentication token is missing from the header',
      );
    }

    // ২. টোকেন ভেরিফাই করা
    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(
        token,
        config.jwt_access_secret as string,
      ) as JwtPayload;
    } catch (err) {
      throw new AppError(
        httpStatus.UNAUTHORIZED,
        'Unauthorized Access!',
        'The provided token is invalid or expired',
      );
    }

    const { role, userId } = decoded;

    // ৩. ইউজার ডাটাবেসে আছে কি না চেক
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        'User not found!',
        'The user associated with this token no longer exists',
      );
    }

    // ৪. চেক: ইউজার কি সফট ডিলিটেড? (Security Best Practice)
    if (user.isDeleted) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        'User account deleted!',
        'This account has been deleted. Please contact support.',
      );
    }

    // ৫. চেক: ইউজার কি ব্লকড?
    if (user.status === 'blocked') {
      throw new AppError(
        httpStatus.FORBIDDEN,
        'User is blocked!',
        'Your account has been suspended by the administrator',
      );
    }

    // ৬. রোল পারমিশন চেক
    if (requiredRoles.length && !requiredRoles.includes(role)) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        'Access Denied!',
        'You do not have the necessary permissions to access this resource',
      );
    }

    // রিকোয়েস্ট অবজেক্টে ইউজার ডাটা সেট করা
    req.user = decoded;
    next();
  });
};

export default auth;
