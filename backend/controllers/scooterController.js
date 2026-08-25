import { query } from '../config/db.js';

export const getScooters = async (req, res) => {
  try {
    const scooters = await query('SELECT * FROM scooters ORDER BY price ASC');
    res.json({ success: true, data: scooters });
  } catch (error) {
    console.error('Error fetching scooters:', error);
    res.status(500).json({ success: false, message: 'Server error fetching scooters' });
  }
};

export const getScooterById = async (req, res) => {
  try {
    const scooter = await query('SELECT * FROM scooters WHERE id = ?', [req.params.id]);
    if (scooter.length === 0) {
      return res.status(404).json({ success: false, message: 'Scooter not found' });
    }
    res.json({ success: true, data: scooter[0] });
  } catch (error) {
    console.error('Error fetching scooter details:', error);
    res.status(500).json({ success: false, message: 'Server error fetching scooter details' });
  }
};
