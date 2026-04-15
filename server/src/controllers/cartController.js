const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get cart
// @route   GET /api/v1/cart
exports.getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate('items.product', 'name images price stock brand');
  res.json({ success: true, cart: cart || { items: [], subtotal: 0, totalItems: 0 } });
});

// @desc    Add to cart
// @route   POST /api/v1/cart
exports.addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  if (product.stock < quantity) { res.status(400); throw new Error('Insufficient stock'); }

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) cart = new Cart({ user: req.user.id, items: [] });

  const existingIndex = cart.items.findIndex((i) => i.product.toString() === productId);
  if (existingIndex > -1) {
    cart.items[existingIndex].quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity, price: product.price });
  }

  await cart.save();
  await cart.populate('items.product', 'name images price stock brand');
  res.json({ success: true, cart });
});

// @desc    Update cart item quantity
// @route   PUT /api/v1/cart/:itemId
exports.updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) { res.status(404); throw new Error('Cart not found'); }

  const item = cart.items.id(req.params.itemId);
  if (!item) { res.status(404); throw new Error('Item not found in cart'); }

  if (quantity <= 0) {
    item.deleteOne();
  } else {
    item.quantity = quantity;
  }

  await cart.save();
  await cart.populate('items.product', 'name images price stock brand');
  res.json({ success: true, cart });
});

// @desc    Remove from cart
// @route   DELETE /api/v1/cart/:itemId
exports.removeFromCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) { res.status(404); throw new Error('Cart not found'); }
  cart.items = cart.items.filter((i) => i._id.toString() !== req.params.itemId);
  await cart.save();
  res.json({ success: true, message: 'Item removed', cart });
});

// @desc    Clear cart
// @route   DELETE /api/v1/cart
exports.clearCart = asyncHandler(async (req, res) => {
  await Cart.findOneAndUpdate({ user: req.user.id }, { items: [], couponCode: null, discountAmount: 0 });
  res.json({ success: true, message: 'Cart cleared' });
});

// @desc    Apply coupon
// @route   POST /api/v1/cart/coupon
exports.applyCoupon = asyncHandler(async (req, res) => {
  const { couponCode } = req.body;
  const validCoupons = { SAVE500: 500, SAVE10: null, PRIME20: null }; // expand as needed
  if (!validCoupons.hasOwnProperty(couponCode)) {
    res.status(400); throw new Error('Invalid coupon code');
  }
  const cart = await Cart.findOneAndUpdate(
    { user: req.user.id },
    { couponCode, discountAmount: validCoupons[couponCode] || 0 },
    { new: true }
  );
  res.json({ success: true, message: 'Coupon applied!', cart });
});
