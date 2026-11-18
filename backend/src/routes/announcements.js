const express = require('express');
const router = express.Router();

// @route   GET /api/announcements
// @desc    Get all announcements
// @access  Public
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Announcements endpoint - Coming soon!',
    data: []
  });
});

// @route   POST /api/announcements
// @desc    Create new announcement
// @access  Private (Admin/Warden)
router.post('/', (req, res) => {
  res.json({
    success: true,
    message: 'Create announcement endpoint - Coming soon!',
    data: null
  });
});

module.exports = router;
