const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// Wishlist
router.post('/wishlist/:productId', asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  const isWishlisted = user.wishlist.includes(req.params.productId);
  if (isWishlisted) {
    user.wishlist = user.wishlist.filter(id => id.toString() !== req.params.productId);
  } else {
    user.wishlist.push(req.params.productId);
  }
  await user.save();
  res.json({ success: true, wishlisted: !isWishlisted, wishlist: user.wishlist });
}));

router.get('/wishlist', asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).populate('wishlist', 'name price images ratings brand');
  res.json({ success: true, wishlist: user.wishlist });
}));

// Addresses
router.post('/addresses', asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (req.body.isDefault) {
    user.addresses.forEach(a => a.isDefault = false);
  }
  user.addresses.push(req.body);
  await user.save();
  res.status(201).json({ success: true, addresses: user.addresses });
}));

router.delete('/addresses/:addressId', asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  user.addresses = user.addresses.filter(a => a._id.toString() !== req.params.addressId);
  await user.save();
  res.json({ success: true, addresses: user.addresses });
}));

// Admin: all users
router.get('/', authorize('admin'), asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  res.json({ success: true, count: users.length, users });
}));

router.delete('/:id', authorize('admin'), asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'User deleted' });
}));

module.exports = router;
