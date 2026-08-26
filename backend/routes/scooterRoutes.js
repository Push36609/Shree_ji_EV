import express from 'express';
import { createScooter, deleteScooter, getScooters, getScooterById } from '../controllers/scooterController.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/', getScooters);
router.post('/', requireAdmin, createScooter);
router.get('/:id', getScooterById);
router.delete('/:id', requireAdmin, deleteScooter);

export default router;
