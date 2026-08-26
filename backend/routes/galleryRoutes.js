import express from 'express';
import { createGalleryImages, deleteGalleryImage, getGalleryImages } from '../controllers/galleryController.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/', getGalleryImages);
router.post('/', requireAdmin, createGalleryImages);
router.delete('/:id', requireAdmin, deleteGalleryImage);

export default router;

