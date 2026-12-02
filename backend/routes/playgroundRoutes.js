const express = require('express');
const router = express.Router();
const { createPlayground, getPlaygrounds, getPlaygroundById } = require('../controllers/playgroundController');
const { protect } = require('../middleware/authMiddleware');


// Public route (no protect middleware)
router.get('/', getPlaygrounds);

// Private route (requires token)
router.post('/', protect, createPlayground);

router.get('/:id', getPlaygroundById);
module.exports = router;