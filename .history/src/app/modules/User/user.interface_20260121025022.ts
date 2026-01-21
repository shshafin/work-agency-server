// src/app/modules/user/user.interface.ts
import { Model, Document } from 'mongoose';

export type TUserRole = 'super_admin' | 'admin' | 'moderator';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  image?: string;
  role: TUserRole;
  status: 'active' | 'blocked'; 
  isDeleted: boolean; 
  createdAt: Date;
  updatedAt: Date;
}

export interface UserModel extends Model<IUser> {
}
