import config from '../config';
import { User } from '../modules/User/user.model';


const superUser = {
  name: 'Super Admin',
  email: config.super_admin_email || 'superadmin@gmail.com',
  password: config.super_admin_password || 'superadmin123',
  role: 'super_admin',
  status: 'active',
  isDeleted: false,
};

const seedSuperAdmin = async () => {
  // চেক করো ডাটাবেসে অলরেডি কোনো সুপার অ্যাডমিন আছে কি না
  const isSuperAdminExits = await User.findOne({ role: 'super_admin' });

  if (!isSuperAdminExits) {
    await User.create(superUser);
    console.log('✅ Super admin created successfully!');
  }
};

export default seedSuperAdmin;
