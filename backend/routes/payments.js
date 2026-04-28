const express = require('express');
const { getRazorpayKey, createOrder, verifySignature } = require('../controllers/paymentsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Public route to get key (needed for frontend SDK)
router.get('/razorpay/key', getRazorpayKey);

// Protected routes
router.post('/razorpay/order', protect, createOrder);
router.post('/razorpay/verify', protect, verifySignature);

module.exports = router;
