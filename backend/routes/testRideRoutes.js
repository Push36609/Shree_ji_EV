import express from 'express';
import { bookTestRide } from '../controllers/testRideController.js';

const router = express.Router();

router.post('/', bookTestRide);

export default router;
