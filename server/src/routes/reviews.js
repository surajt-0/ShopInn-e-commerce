const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

router.get('/:productId', asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.productId).populate('reviews.user', 'name avatar');
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ success: true, reviews: product.reviews, ratings: product.ratings, numReviews: product.numReviews });
}));

module.exports = router;
