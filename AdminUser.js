import mongoose from 'mongoose';

const AdminUserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, default: 'SUPER_ADMIN' }
}, { timestamps: true });

export default mongoose.models.AdminUser || mongoose.model('AdminUser', AdminUserSchema);
