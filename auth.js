import jwt from 'jsonwebtoken';
import cookie from 'cookie';

const JWT_SECRET = process.env.JWT_SECRET || 'replace-this-with-a-strong-secret';

export function signAdminToken(admin) {
  return jwt.sign({ id: admin._id, email: admin.email, role: admin.role }, JWT_SECRET, {
    expiresIn: '12h'
  });
}

export function verifyAdminToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

export function getTokenFromRequest(req) {
  const cookies = req.headers.cookie ? cookie.parse(req.headers.cookie) : {};
  return cookies.admin_token || null;
}

export function adminAuthGuard(req, res) {
  const token = getTokenFromRequest(req);
  if (!token) {
    res.status(401).json({ message: 'Authentication required' });
    return null;
  }

  try {
    const payload = verifyAdminToken(token);
    if (payload.role !== 'SUPER_ADMIN') {
      throw new Error('Unauthorized');
    }
    return payload;
  } catch (error) {
    res.status(403).json({ message: 'Invalid or expired admin session' });
    return null;
  }
}
