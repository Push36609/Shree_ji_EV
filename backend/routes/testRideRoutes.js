import express from 'express';
import { bookTestRide, getTestRides, updateTestRideStatus } from '../controllers/testRideController.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.post('/', bookTestRide);
router.get('/', requireAdmin, getTestRides);
router.patch('/:id/status', requireAdmin, updateTestRideStatus);

export default router;
