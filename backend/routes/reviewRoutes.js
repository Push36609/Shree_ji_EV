import express from 'express';
import { getReviews, createReview, deleteReview } from '../controllers/reviewController.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/', getReviews);
router.post('/', createReview);
router.delete('/:id', requireAdmin, deleteReview);

export default router;
