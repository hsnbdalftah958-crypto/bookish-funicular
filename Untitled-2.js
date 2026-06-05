// seed.js (يمكنك تشغيله مرة واحدة بـ node seed.js)
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

async function createAdmin() {
  await mongoose.connect('mongodb://127.0.0.1:27017/mowq3');
  const hashedPassword = await bcrypt.hash('123456', 10);
  
  // افترضنا أن الموديل موجود في المسار الصحيح
  const AdminUser = require('./models/AdminUser').default || require('./models/AdminUser');
  
  await AdminUser.create({
    name: 'Admin Test',
    email: 'admin@test.com',
    password: hashedPassword,
    role: 'SUPER_ADMIN'
  });
  console.log('Admin created! - Untitled-2.js:18');
  process.exit();
}
createAdmin();
