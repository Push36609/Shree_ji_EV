import express from 'express';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/verify', requireAdmin, (req, res) => {
  res.json({ success: true, message: 'Admin verified' });
});

export default router;

