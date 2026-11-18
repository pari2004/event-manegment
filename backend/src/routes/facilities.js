const express = require('express');
const router = express.Router();

// @route   GET /api/facilities
// @desc    Get all facilities
// @access  Public
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Facilities endpoint - Coming soon!',
    data: []
  });
});

// @route   POST /api/facilities/book
// @desc    Book a facility
// @access  Private
router.post('/book', (req, res) => {
  res.json({
    success: true,
    message: 'Book facility endpoint - Coming soon!',
    data: null
  });
});

module.exports = router;
