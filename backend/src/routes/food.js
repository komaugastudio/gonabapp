const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Placeholder routes - akan diimplementasikan
router.get('/restaurants', auth, (req, res) => {
  res.json({ message: 'Get restaurants - coming soon' });
});

router.post('/order', auth, (req, res) => {
  res.json({ message: 'Place food order - coming soon' });
});

router.get('/orders', auth, (req, res) => {
  res.json({ message: 'Get user food orders - coming soon' });
});

module.exports = router;
