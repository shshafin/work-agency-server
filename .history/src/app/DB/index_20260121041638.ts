/* eslint-disable no-console */
import config from '../config';
import { User } from '../modules/user/user.model';

const superUser = {
  name: 'Super Admin',
  email: config.super_admin_email,
  password: config.super_admin_password,
  role: 'super_admin',
  status: 'active',
  isDeleted: false,
};

const seedSuperAdmin = async () => {
  try {
    const isSuperAdminExists = await User.findOne({ role: 'super_admin' });

    if (!isSuperAdminExists) {
      await User.create(superUser);
      console.log('✅ Super admin seeded successfully!');
    }
  } catch (error) {
    console.error('❌ Super admin seeding failed:', error);
  }
};

export default seedSuperAdmin;
