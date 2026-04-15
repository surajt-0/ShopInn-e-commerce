const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @desc    Get all products (with filter, search, pagination)
// @route   GET /api/v1/products
exports.getProducts = asyncHandler(async (req, res) => {
  const { keyword, category, brand, minPrice, maxPrice, ratings, sort, page = 1, limit = 12 } = req.query;
  const query = {};

  if (keyword) query.$text = { $search: keyword };
  if (category) query.category = category;
  if (brand) query.brand = { $in: brand.split(',') };
  if (minPrice || maxPrice) query.price = { ...(minPrice && { $gte: +minPrice }), ...(maxPrice && { $lte: +maxPrice }) };
  if (ratings) query.ratings = { $gte: +ratings };

  const sortOptions = {
    'price-asc': { price: 1 },
    'price-desc': { price: -1 },
    'rating-desc': { ratings: -1 },
    'newest': { createdAt: -1 },
    'popular': { numReviews: -1 },
  };

  const skip = (page - 1) * limit;
  const total = await Product.countDocuments(query);
  const products = await Product.find(query)
    .sort(sortOptions[sort] || { createdAt: -1 })
    .skip(skip)
    .limit(+limit);

  res.json({
    success: true,
    count: products.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: +page,
    products,
  });
});

// @desc    Get single product
// @route   GET /api/v1/products/:id
exports.getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('reviews.user', 'name avatar');
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ success: true, product });
});

// @desc    Create product
// @route   POST /api/v1/products
exports.createProduct = asyncHandler(async (req, res) => {
  req.body.seller = req.user.id;
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
});

// @desc    Update product
// @route   PUT /api/v1/products/:id
exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ success: true, product });
});

// @desc    Delete product
// @route   DELETE /api/v1/products/:id
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ success: true, message: 'Product deleted' });
});

// @desc    Create review
// @route   POST /api/v1/products/:id/reviews
exports.createReview = asyncHandler(async (req, res) => {
  const { rating, title, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) { res.status(404); throw new Error('Product not found'); }

  const alreadyReviewed = product.reviews.find((r) => r.user.toString() === req.user.id);
  if (alreadyReviewed) { res.status(400); throw new Error('You have already reviewed this product'); }

  product.reviews.push({ user: req.user.id, name: req.user.name, rating: +rating, title, comment });
  product.calcAverageRatings();
  await product.save();
  res.status(201).json({ success: true, message: 'Review added' });
});

// @desc    Get featured products
// @route   GET /api/v1/products/featured
exports.getFeatured = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true }).limit(8).sort({ ratings: -1 });
  res.json({ success: true, products });
});

// @desc    Get products by category
// @route   GET /api/v1/products/category/:category
exports.getByCategory = asyncHandler(async (req, res) => {
  const products = await Product.find({ category: req.params.category }).limit(12).sort({ ratings: -1 });
  res.json({ success: true, products });
});
