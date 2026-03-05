const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Placeholder routes - akan diimplementasikan
router.post('/', auth, (req, res) => {
  res.json({ message: 'Process payment - coming soon' });
});

router.get('/:transactionId', auth, (req, res) => {
  res.json({ message: 'Get payment details - coming soon' });
});

router.get('/user/transactions', auth, (req, res) => {
  res.json({ message: 'Get user transactions - coming soon' });
});

module.exports = router;
