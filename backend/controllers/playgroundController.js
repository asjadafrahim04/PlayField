const db = require('../config/db');

// @desc    Create a new playground
// @route   POST /api/playgrounds
// @access  Private (Owner/Admin only)
const createPlayground = async (req, res) => {
  try {
    const { 
      name, 
      description, 
      address, 
      latitude, 
      longitude, 
      size_sqft, 
      day_price, 
      night_price, 
      opening_time, 
      closing_time 
    } = req.body;

    // 1. Basic validation
    if (!name || !address || !day_price || !night_price) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    // 2. Insert into database
    // Note: req.user.id comes from the JWT token (the owner logged in)
    const [result] = await db.query(
      `INSERT INTO playgrounds 
      (owner_id, name, description, address, latitude, longitude, size_sqft, day_price, night_price, opening_time, closing_time) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.user.id, 
        name, 
        description || null, 
        address, 
        latitude || null, 
        longitude || null, 
        size_sqft || null, 
        day_price, 
        night_price, 
        opening_time || '06:00:00', 
        closing_time || '23:00:00'
      ]
    );

    res.status(201).json({
      message: 'Playground created successfully!',
      playgroundId: result.insertId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating playground' });
  }
};

// @desc    Get all approved playgrounds
// @route   GET /api/playgrounds
// @access  Public
const getPlaygrounds = async (req, res) => {
  try {
    // Fetch all playgrounds that are APPROVED (or PENDING for now so we can see them)
    // For this step, we will fetch all, but later we can filter by APPROVED
    const [playgrounds] = await db.query('SELECT * FROM playgrounds');
    
    res.status(200).json(playgrounds);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching playgrounds' });
  }
};

// @desc    Get single playground by ID
// @route   GET /api/playgrounds/:id
// @access  Public
const getPlaygroundById = async (req, res) => {
  try {
    const [playgrounds] = await db.query('SELECT * FROM playgrounds WHERE id = ?', [req.params.id]);
    
    if (playgrounds.length === 0) {
      return res.status(404).json({ message: 'Playground not found' });
    }

    res.status(200).json(playgrounds[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching playground' });
  }
};

module.exports = { createPlayground, getPlaygrounds, getPlaygroundById };