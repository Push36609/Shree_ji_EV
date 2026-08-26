import { query } from '../config/db.js';

export const getGalleryImages = async (req, res) => {
  try {
    const images = await query(
      'SELECT id, title, category, image_url AS url, created_at FROM gallery_images ORDER BY created_at DESC'
    );
    res.json({ success: true, data: images });
  } catch (error) {
    console.error('Error fetching gallery images:', error);
    res.status(500).json({ success: false, message: 'Server error fetching gallery images' });
  }
};

export const createGalleryImages = async (req, res) => {
  const { images } = req.body;

  if (!Array.isArray(images) || images.length === 0) {
    return res.status(400).json({ success: false, message: 'Please upload at least one image' });
  }

  try {
    const ids = [];
    for (const image of images) {
      if (!image.url) continue;
      const result = await query(
        'INSERT INTO gallery_images (title, category, image_url) VALUES (?, ?, ?)',
        [image.title || 'Scooter image', image.category || 'Scooter', image.url]
      );
      ids.push(result.insertId);
    }

    res.status(201).json({ success: true, ids, message: 'Gallery images uploaded successfully' });
  } catch (error) {
    console.error('Error creating gallery images:', error);
    res.status(500).json({ success: false, message: 'Server error uploading gallery images' });
  }
};

export const deleteGalleryImage = async (req, res) => {
  try {
    await query('DELETE FROM gallery_images WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Gallery image deleted successfully' });
  } catch (error) {
    console.error('Error deleting gallery image:', error);
    res.status(500).json({ success: false, message: 'Server error deleting gallery image' });
  }
};

