const express = require('express');
const router = express.Router();

// @route   GET /api/events
// @desc    Get all events
// @access  Public
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Events endpoint - Coming soon!',
    data: []
  });
});

// @route   POST /api/events
// @desc    Create new event
// @access  Private
router.post('/', (req, res) => {
  res.json({
    success: true,
    message: 'Create event endpoint - Coming soon!',
    data: null
  });
});

module.exports = router;
