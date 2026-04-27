const crypto = require('crypto');
const Razorpay = require('razorpay');

const getRazorpay = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    const err = new Error('Razorpay keys are not configured (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET)');
    err.statusCode = 500;
    throw err;
  }

  return {
    keyId,
    keySecret,
    instance: new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    }),
  };
};

// @desc    Expose Razorpay public key id
// @route   GET /api/payments/razorpay/key
// @access  Public
const getRazorpayKey = (req, res) => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  if (!keyId) return res.status(500).json({ message: 'RAZORPAY_KEY_ID is not set' });
  res.json({ keyId });
};

// @desc    Create Razorpay order
// @route   POST /api/payments/razorpay/order
// @access  Public
const createOrder = async (req, res) => {
  try {
    const { instance } = getRazorpay();

    const amount = Number(req.body?.amount); // in paise
    const currency = (req.body?.currency || 'INR').toUpperCase();
    const receipt = req.body?.receipt || `rcpt_${Date.now()}`;
    const notes = req.body?.notes && typeof req.body.notes === 'object' ? req.body.notes : undefined;

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: 'amount must be a positive number (in paise)' });
    }

    const order = await instance.orders.create({
      amount: Math.round(amount),
      currency,
      receipt,
      notes,
    });

    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      created_at: order.created_at,
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

// @desc    Verify Razorpay signature
// @route   POST /api/payments/razorpay/verify
// @access  Public
const verifySignature = (req, res) => {
  try {
    const { keySecret } = getRazorpay();

    const orderId = req.body?.orderId;
    const paymentId = req.body?.paymentId;
    const signature = req.body?.signature;

    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({ message: 'orderId, paymentId and signature are required' });
    }

    const body = `${orderId}|${paymentId}`;
    const expected = crypto.createHmac('sha256', keySecret).update(body).digest('hex');

    const expectedBuf = Buffer.from(expected);
    const signatureBuf = Buffer.from(String(signature));

    const isValid =
      expectedBuf.length === signatureBuf.length && crypto.timingSafeEqual(expectedBuf, signatureBuf);

    res.json({ valid: isValid });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

module.exports = {
  getRazorpayKey,
  createOrder,
  verifySignature,
};
