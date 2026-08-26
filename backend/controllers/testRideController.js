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

export const getTestRides = async (req, res) => {
  try {
    const bookings = await query(
      `
        SELECT test_rides.*, scooters.name AS scooter_name
        FROM test_rides
        LEFT JOIN scooters ON scooters.id = test_rides.scooter_id
        ORDER BY test_rides.created_at DESC
      `
    );
    res.json({ success: true, data: bookings });
  } catch (error) {
    console.error('Error fetching test rides:', error);
    res.status(500).json({ success: false, message: 'Server error fetching bookings' });
  }
};

export const updateTestRideStatus = async (req, res) => {
  const { status } = req.body;
  const allowedStatuses = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid booking status' });
  }

  try {
    await query('UPDATE test_rides SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ success: true, message: 'Booking status updated' });
  } catch (error) {
    console.error('Error updating test ride status:', error);
    res.status(500).json({ success: false, message: 'Server error updating booking status' });
  }
};
