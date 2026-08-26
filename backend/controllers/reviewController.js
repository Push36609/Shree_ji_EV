import { query } from '../config/db.js';

export const getReviews = async (req, res) => {
  try {
    const reviews = await query('SELECT * FROM reviews ORDER BY created_at DESC');
    res.json({ success: true, data: reviews });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ success: false, message: 'Server error fetching reviews' });
  }
};

export const createReview = async (req, res) => {
  const { customer_name, rating, comment } = req.body;

  if (!customer_name || !rating || !comment) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  const numRating = parseInt(rating);
  if (isNaN(numRating) || numRating < 1 || numRating > 5) {
    return res.status(400).json({ success: false, message: 'Rating must be a number between 1 and 5' });
  }

  try {
    const result = await query(
      'INSERT INTO reviews (customer_name, rating, comment) VALUES (?, ?, ?)',
      [customer_name, numRating, comment]
    );

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully!',
      reviewId: result.insertId,
    });
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ success: false, message: 'Server error submitting review' });
  }
};

export const deleteReview = async (req, res) => {
  try {
    await query('DELETE FROM reviews WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ success: false, message: 'Server error deleting review' });
  }
};
