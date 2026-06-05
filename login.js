import dbConnect from '../../../lib/mongodb';
import AdminUser from '../../../models/AdminUser';
import bcrypt from 'bcryptjs';
import { signAdminToken } from '../../../utils/auth';
import { sanitizeObject } from '../../../utils/sanitize';
import { loginRateLimiter } from '../../../utils/rateLimit';

export default async function handler(req, res) {
  await dbConnect();
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  if (!loginRateLimiter(req, res)) return;

  const { email, password } = sanitizeObject(req.body);
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const admin = await AdminUser.findOne({ email });
  if (!admin) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const passwordMatches = await bcrypt.compare(password, admin.password);
  if (!passwordMatches) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = signAdminToken(admin);
  res.setHeader('Set-Cookie', `admin_token=${token}; HttpOnly; Path=/; Max-Age=${60 * 60 * 12}; SameSite=Strict; ${process.env.NODE_ENV === 'production' ? 'Secure; ' : ''}`);
  res.status(200).json({ message: 'Authenticated successfully', admin: { name: admin.name, email: admin.email } });
}
