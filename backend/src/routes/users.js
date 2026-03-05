const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Placeholder routes - akan diimplementasikan
router.get('/:userId', (req, res) => {
  res.json({ message: 'Get user profile - coming soon' });
});

router.put('/:userId', auth, (req, res) => {
  res.json({ message: 'Update user profile - coming soon' });
});

router.post('/:userId/verify-driver', auth, (req, res) => {
  res.json({ message: 'Verify driver - coming soon' });
});

module.exports = router;
