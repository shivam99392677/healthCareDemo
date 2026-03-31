import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'uiid-demo-secret';

export const requireConsent = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({ message: 'Missing consent token' });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.consent = payload;
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
