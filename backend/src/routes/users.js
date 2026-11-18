const express = require('express');
const router = express.Router();

// @route   GET /api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', (req, res) => {
  res.json({
    success: true,
    message: 'User profile endpoint - Coming soon!',
    data: null
  });
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', (req, res) => {
  res.json({
    success: true,
    message: 'Update profile endpoint - Coming soon!',
    data: null
  });
});

module.exports = router;
