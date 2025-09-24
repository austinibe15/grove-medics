const express = require('express');
const router = express.Router();
const User = require('../models/User');
const paystack = require('paystack-api');
const { PAYSTACK_SECRET_KEY, REVENUECAT_API_KEY } = process.env;
const axios = require('axios');

const paystackClient = paystack(PAYSTACK_SECRET_KEY);

// POST /api/users/:id/payment (RevenueCat or Paystack)
router.post('/users/:id/payment', async (req, res) => {
  const { id } = req.params;
  const { paymentStatus, transactionId, platform, receiptData } = req.body;

  // Validate platform
  const validPlatforms = ['mobile', 'web'];
  if (!validPlatforms.includes(platform)) {
    return res.status(400).json({ error: 'Invalid platform. Use "mobile" or "web".' });
  }

  // Per-platform validation
  if (platform === 'mobile' && !receiptData) {
    return res.status(400).json({ error: 'Receipt data is required for RevenueCat (mobile)' });
  }
  if (platform === 'web' && (!paymentStatus || !transactionId)) {
    return res.status(400).json({ error: 'paymentStatus and transactionId are required for web payments' });
  }

  try {
    // Fetch user from DB
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Handle RevenueCat (mobile) payment verification
    if (platform === 'mobile' && receiptData) {
      const receiptVerification = await axios.post(
        'https://api.revenuecat.com/v1/receipts/verify',
        { receipt_data: receiptData },
        {
          headers: {
            'Authorization': `Bearer ${REVENUECAT_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (receiptVerification.data && receiptVerification.data.isValid) {
        user.paymentStatus = 'SUCCESS';
        user.transactionId = transactionId;
        await user.save();
        return res.json({ ok: true, user, message: 'Payment verified with RevenueCat' });
      } else {
        return res.status(400).json({ error: 'Invalid receipt data or payment failed' });
      }
    }

    // Handle Paystack/web payment flow
    if (platform === 'web') {
      user.paymentStatus = paymentStatus;
      user.transactionId = transactionId;
      await user.save();
      return res.json({ ok: true, user });
    }

    // Fallback (shouldn't be hit due to platform validation above)
    return res.status(400).json({ error: 'Invalid platform' });

  } catch (err) {
    console.error('Error processing payment:', err);
    res.status(500).json({ error: 'Failed to save payment status' });
  }
});

module.exports = router;
