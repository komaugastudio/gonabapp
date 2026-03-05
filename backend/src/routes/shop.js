const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Placeholder routes - akan diimplementasikan
router.get('/products', auth, (req, res) => {
  res.json({ message: 'Get products - coming soon' });
});

router.post('/order', auth, (req, res) => {
  res.json({ message: 'Place shop order - coming soon' });
});

router.get('/orders', auth, (req, res) => {
  res.json({ message: 'Get user shop orders - coming soon' });
});

module.exports = router;
