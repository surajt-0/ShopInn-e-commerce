const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const asyncHandler = require('express-async-handler');
const { protect } = require('../middleware/auth');

// Create payment intent
router.post('/create-payment-intent', protect, asyncHandler(async (req, res) => {
  const { amount } = req.body;
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // paise
    currency: 'inr',
    metadata: { userId: req.user.id.toString() },
  });
  res.json({ success: true, clientSecret: paymentIntent.client_secret });
}));

// Stripe webhook
router.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }
  if (event.type === 'payment_intent.succeeded') {
    console.log('💰 Payment succeeded:', event.data.object.id);
  }
  res.json({ received: true });
});

module.exports = router;
