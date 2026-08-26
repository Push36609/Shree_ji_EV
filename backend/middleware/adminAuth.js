const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Ambuj@2006';

export const requireAdmin = (req, res, next) => {
  const password = req.headers['x-admin-password'];

  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, message: 'Invalid admin password' });
  }

  next();
};

