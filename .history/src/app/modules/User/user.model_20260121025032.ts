// src/app/modules/user/user.model.ts
import { Schema, model } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser, UserModel } from './user.interface';
import config from '../../config';

const UserSchema = new Schema<IUser, UserModel>(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      select: 0,
    },
    role: {
      type: String,
      enum: ['super_admin', 'admin', 'moderator'],
      default: 'admin',
    },
    status: { type: String, enum: ['active', 'blocked'], default: 'active' },
    isDeleted: { type: Boolean, default: false },
    image: { type: String, default: '' },
  },
  { timestamps: true },
);

// সফট ডিলিট করা ইউজারদের কুয়েরি থেকে বাদ দেওয়ার জন্য মিডেলওয়্যার
UserSchema.pre('find', function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(
    this.password,
    Number(config.bcrypt_salt_rounds) || 12,
  );
  next();
});

export const User = model<IUser, UserModel>('User', UserSchema);
