const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function getIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
}

export function loginRateLimiter(req, res) {
  const ip = getIP(req);
  const record = attempts.get(ip) || { count: 0, reset: Date.now() + WINDOW_MS };

  if (Date.now() > record.reset) {
    record.count = 0;
    record.reset = Date.now() + WINDOW_MS;
  }

  record.count += 1;
  attempts.set(ip, record);

  if (record.count > MAX_ATTEMPTS) {
    res.status(429).json({ message: 'Too many login attempts. Try again later.' });
    return false;
  }

  return true;
}
