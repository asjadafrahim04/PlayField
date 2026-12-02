const db = require('../config/db');

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private (User)
const createBooking = async (req, res) => {
  try {
    // We receive the sport NAME (e.g., "Football") from the frontend
    const { playground_id, sport, booking_date, start_time, end_time, price } = req.body;
    const user_id = req.user.id; // From JWT token

    // 1. Validate inputs
    if (!playground_id || !sport || !booking_date || !start_time || !end_time || !price) {
      return res.status(400).json({ message: 'Please provide all booking details' });
    }

    // 2. Look up the sport_id based on the sport name
    // (Assuming you have sports like 'Football' and 'Cricket' in your `sports` table)
    const [sports] = await db.query('SELECT id FROM sports WHERE name = ?', [sport]);
    
    if (sports.length === 0) {
      return res.status(400).json({ message: 'Invalid sport selected' });
    }
    const sport_id = sports[0].id;

    // 3. Check for double booking (The Critical Rule!)
    const [existingBookings] = await db.query(
      `SELECT * FROM bookings 
       WHERE playground_id = ? AND booking_date = ? AND start_time = ? AND sport_id = ? AND status != 'CANCELLED'`,
      [playground_id, booking_date, start_time, sport_id]
    );

    if (existingBookings.length > 0) {
      return res.status(400).json({ 
        message: 'This slot is already booked for this sport. Please choose another time or sport.' 
      });
    }

    // 4. Insert the booking (Using 'price' and 'sport_id')
    const [result] = await db.query(
      `INSERT INTO bookings 
      (user_id, playground_id, sport_id, booking_date, start_time, end_time, price, status, payment_status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, 'CONFIRMED', 'UNPAID')`,
      [user_id, playground_id, sport_id, booking_date, start_time, end_time, price]
    );

    res.status(201).json({
      message: 'Booking confirmed successfully!',
      bookingId: result.insertId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during booking' });
  }
};

module.exports = { createBooking };