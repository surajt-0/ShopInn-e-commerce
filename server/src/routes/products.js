const express = require('express');
const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct, createReview, getFeatured, getByCategory } = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');

router.get('/featured', getFeatured);
router.get('/category/:category', getByCategory);
router.route('/').get(getProducts).post(protect, authorize('admin'), createProduct);
router.route('/:id').get(getProduct).put(protect, authorize('admin'), updateProduct).delete(protect, authorize('admin'), deleteProduct);
router.post('/:id/reviews', protect, createReview);

module.exports = router;
