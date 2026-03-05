const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Placeholder routes - akan diimplementasikan
router.post('/', auth, (req, res) => {
  res.json({ message: 'Create rating - coming soon' });
});

router.get('/user/:userId', (req, res) => {
  res.json({ message: 'Get user ratings - coming soon' });
});

module.exports = router;
