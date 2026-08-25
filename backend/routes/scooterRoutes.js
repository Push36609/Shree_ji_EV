import express from 'express';
import { getScooters, getScooterById } from '../controllers/scooterController.js';

const router = express.Router();

router.get('/', getScooters);
router.get('/:id', getScooterById);

export default router;
