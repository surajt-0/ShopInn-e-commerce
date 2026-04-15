const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');

// @desc    Create order
// @route   POST /api/v1/orders
exports.createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, couponCode } = req.body;

  if (!orderItems?.length) { res.status(400); throw new Error('No order items'); }

  // Verify prices from DB
  const verifiedItems = await Promise.all(
    orderItems.map(async (item) => {
      const product = await Product.findById(item.product);
      if (!product) throw new Error(`Product ${item.product} not found`);
      if (product.stock < item.quantity) throw new Error(`${product.name} is out of stock`);
      return {
        product: product._id,
        name: product.name,
        image: product.images[0]?.url || '',
        price: product.price,
        quantity: item.quantity,
      };
    })
  );

  const itemsPrice = verifiedItems.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const shippingPrice = itemsPrice > 499 ? 0 : 49;
  const taxPrice = Math.round(itemsPrice * 0.18);
  const discountAmount = couponCode === 'SAVE500' ? 500 : 0;
  const totalPrice = itemsPrice + shippingPrice + taxPrice - discountAmount;

  const order = await Order.create({
    user: req.user.id,
    orderItems: verifiedItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    discountAmount,
    totalPrice,
    couponCode,
    statusHistory: [{ status: 'pending', note: 'Order placed' }],
  });

  // Reduce stock
  await Promise.all(
    verifiedItems.map((item) =>
      Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
    )
  );

  // Clear cart
  await Cart.findOneAndUpdate({ user: req.user.id }, { items: [], couponCode: null, discountAmount: 0 });

  res.status(201).json({ success: true, order });
});

// @desc    Get my orders
// @route   GET /api/v1/orders/my
exports.getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort('-createdAt');
  res.json({ success: true, count: orders.length, orders });
});

// @desc    Get single order
// @route   GET /api/v1/orders/:id
exports.getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) { res.status(404); throw new Error('Order not found'); }
  if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized');
  }
  res.json({ success: true, order });
});

// @desc    Update payment status
// @route   PUT /api/v1/orders/:id/pay
exports.updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }
  order.isPaid = true;
  order.paidAt = Date.now();
  order.orderStatus = 'processing';
  order.paymentResult = { id: req.body.id, status: req.body.status, update_time: req.body.update_time, email_address: req.body.email_address };
  order.statusHistory.push({ status: 'processing', note: 'Payment received' });
  await order.save();
  res.json({ success: true, order });
});

// @desc    Update order status (admin)
// @route   PUT /api/v1/orders/:id/status
exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }
  order.orderStatus = req.body.status;
  order.statusHistory.push({ status: req.body.status, note: req.body.note || '' });
  if (req.body.status === 'delivered') { order.isDelivered = true; order.deliveredAt = Date.now(); }
  await order.save();
  res.json({ success: true, order });
});

// @desc    Get all orders (admin)
// @route   GET /api/v1/orders
exports.getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort('-createdAt');
  const totalRevenue = orders.reduce((acc, o) => (o.isPaid ? acc + o.totalPrice : acc), 0);
  res.json({ success: true, count: orders.length, totalRevenue, orders });
});
