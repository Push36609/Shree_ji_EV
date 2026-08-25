import { query } from '../config/db.js';

export const bookTestRide = async (req, res) => {
  const { name, phone, scooter_id, date, time } = req.body;

  // Basic validation
  if (!name || !phone || !scooter_id || !date || !time) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    // Check if the scooter exists
    const scooter = await query('SELECT id FROM scooters WHERE id = ?', [scooter_id]);
    if (scooter.length === 0) {
      return res.status(404).json({ success: false, message: 'Selected scooter does not exist' });
    }

    // Insert booking
    const result = await query(
      'INSERT INTO test_rides (name, phone, scooter_id, date, time) VALUES (?, ?, ?, ?, ?)',
      [name, phone, scooter_id, date, time]
    );

    res.status(201).json({
      success: true,
      message: 'Test ride booked successfully!',
      bookingId: result.insertId,
    });
  } catch (error) {
    console.error('Error booking test ride:', error);
    res.status(500).json({ success: false, message: 'Server error processing your booking' });
  }
};
