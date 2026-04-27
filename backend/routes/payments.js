const express = require('express');
const { getRazorpayKey, createOrder, verifySignature } = require('../controllers/paymentsController');

const router = express.Router();

router.get('/razorpay/key', getRazorpayKey);
router.post('/razorpay/order', createOrder);
router.post('/razorpay/verify', verifySignature);

module.exports = router;
