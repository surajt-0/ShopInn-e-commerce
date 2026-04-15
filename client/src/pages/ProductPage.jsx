import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct, createReview } from '../store/slices/productSlice';
import { addToCart, addLocalItem } from '../store/slices/cartSlice';
import { toggleWishlist } from '../store/slices/wishlistSlice';
import { CartContext } from '../components/layout/Layout';
import Spinner from '../components/ui/Spinner';
import StarRating from '../components/ui/StarRating';
import toast from 'react-hot-toast';
import { FiHeart, FiShoppingCart, FiZap, FiTruck, FiRefreshCw, FiShield } from 'react-icons/fi';

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { setCartOpen } = useContext(CartContext);
  const { product, loading } = useSelector((s) => s.products);
  const { isAuthenticated } = useSelector((s) => s.auth);
  const { items: wishlistItems } = useSelector((s) => s.wishlist);

  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => { dispatch(fetchProduct(id)); setSelectedImg(0); }, [dispatch, id]);

  if (loading || !product) return <Spinner />;

  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  const isWishlisted = wishlistItems.some(i => (i._id || i) === product._id);

  const handleAddToCart = () => {
    if (isAuthenticated) dispatch(addToCart({ productId: product._id, quantity: qty }));
    else dispatch(addLocalItem({ product, quantity: qty }));
    setCartOpen(true);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => window.location.href = '/checkout', 300);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error('Please login to review'); return; }
    await dispatch(createReview({ productId: product._id, reviewData: reviewForm }));
    dispatch(fetchProduct(id));
    setShowReviewForm(false);
    toast.success('Review submitted!');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Breadcrumb */}
      <div className="text-xs text-slate-400 mb-5 font-medium">
        Home › {product.category} › {product.subcategory || product.brand} › <span className="text-ink">{product.name.substring(0, 40)}...</span>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Images */}
        <div className="md:col-span-2">
          <div className="card p-4 mb-3 flex items-center justify-center h-80 overflow-hidden">
            {product.images?.[0]?.url
              ? <img src={product.images[selectedImg]?.url} alt={product.name} className="max-h-full object-contain hover:scale-105 transition-transform duration-300" />
              : <div className="text-8xl">📦</div>
            }
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImg(i)}
                  className={`w-16 h-16 rounded-lg border-2 overflow-hidden transition-colors ${selectedImg === i ? 'border-brand' : 'border-slate-200'}`}>
                  <img src={img.url} alt="" className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="md:col-span-2 space-y-4">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{product.brand}</div>
            <h1 className="text-2xl font-extrabold text-ink leading-tight">{product.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded">
              {product.ratings?.toFixed(1)} ★
            </div>
            <span className="text-sm text-slate-400">{product.numReviews?.toLocaleString('en-IN')} ratings</span>
          </div>

          {/* Price */}
          <div className="bg-brand-light border border-orange-100 rounded-xl p-4">
            <div className="text-xs font-bold text-brand-dark uppercase tracking-wide mb-2">Lowest Price</div>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-ink">{fp(product.price)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-slate-400 line-through">{fp(product.originalPrice)}</span>
                  <span className="text-sm font-bold text-red-500">-{discount}%</span>
                </>
              )}
            </div>
            <div className="text-xs text-emerald-600 font-semibold mt-1">✓ FREE Delivery Tomorrow</div>
          </div>

          {/* Qty */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-ink-2">Qty:</span>
            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-slate-50 font-bold text-ink-2">−</button>
              <span className="px-4 py-2 font-bold text-ink border-x border-slate-200">{qty}</span>
              <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-3 py-2 hover:bg-slate-50 font-bold text-ink-2">+</button>
            </div>
            <span className="text-xs text-slate-400">{product.stock} in stock</span>
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <button onClick={handleAddToCart} className="flex-1 flex items-center justify-center gap-2 btn-primary py-3">
              <FiShoppingCart size={15} /> Add to Cart
            </button>
            <button onClick={handleBuyNow} className="flex-1 flex items-center justify-center gap-2 btn-dark py-3">
              <FiZap size={15} /> Buy Now
            </button>
          </div>
          <button onClick={() => isAuthenticated ? dispatch(toggleWishlist(product._id)) : toast.error('Login to wishlist')}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 text-sm font-bold transition-colors ${isWishlisted ? 'border-red-300 bg-red-50 text-red-600' : 'border-slate-200 hover:border-red-300 text-slate-500'}`}>
            <FiHeart size={15} className={isWishlisted ? 'fill-red-500 text-red-500' : ''} />
            {isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
          </button>

          {/* Description */}
          <div className="card p-4">
            <h3 className="font-bold text-sm text-ink mb-2">Description</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{product.description}</p>
          </div>
        </div>

        {/* Right: Delivery & Offers */}
        <div className="space-y-4">
          <div className="card p-4">
            <h3 className="font-bold text-sm text-ink mb-3">📦 Delivery & Services</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <FiTruck className="text-brand mt-0.5 shrink-0" size={14} />
                <div><div className="font-semibold text-ink">FREE Delivery Tomorrow</div><div className="text-xs text-slate-400">Order within 4hrs</div></div>
              </div>
              <div className="flex items-start gap-2">
                <FiRefreshCw className="text-emerald-500 mt-0.5 shrink-0" size={14} />
                <div><div className="font-semibold text-ink">7 Days Replacement</div><div className="text-xs text-slate-400">Easy hassle-free returns</div></div>
              </div>
              <div className="flex items-start gap-2">
                <FiShield className="text-blue-500 mt-0.5 shrink-0" size={14} />
                <div><div className="font-semibold text-ink">1 Year Warranty</div><div className="text-xs text-slate-400">Manufacturer warranty</div></div>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="font-bold text-sm text-ink mb-3">🏷 Available Offers</h3>
            <div className="space-y-3 text-xs text-slate-500">
              <div className="pb-3 border-b border-slate-100"><strong className="text-ink">Bank Offer:</strong> 10% off with HDFC Card, up to ₹4,000</div>
              <div className="pb-3 border-b border-slate-100"><strong className="text-ink">Exchange:</strong> Up to ₹15,000 off on old phone</div>
              <div><strong className="text-ink">No Cost EMI:</strong> Starting ₹0 interest per month</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">Customer Reviews</h2>
          {isAuthenticated && (
            <button onClick={() => setShowReviewForm(!showReviewForm)} className="btn-outline text-xs py-2">
              Write a Review
            </button>
          )}
        </div>

        {showReviewForm && (
          <form onSubmit={handleReview} className="card p-5 mb-6 max-w-2xl">
            <h3 className="font-bold text-sm mb-3">Your Review</h3>
            <div className="mb-3">
              <label className="text-xs font-bold text-slate-500 block mb-1">Rating</label>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(s => (
                  <button key={s} type="button" onClick={() => setReviewForm(f => ({ ...f, rating: s }))}
                    className={`text-2xl transition-colors ${s <= reviewForm.rating ? 'text-amber-400' : 'text-slate-200'}`}>★</button>
                ))}
              </div>
            </div>
            <input value={reviewForm.title} onChange={e => setReviewForm(f => ({...f, title: e.target.value}))} placeholder="Review title" className="input-field mb-3 text-sm" />
            <textarea value={reviewForm.comment} onChange={e => setReviewForm(f => ({...f, comment: e.target.value}))} placeholder="Share your experience..." rows={4} className="input-field mb-3 text-sm resize-none" required />
            <button type="submit" className="btn-primary text-xs py-2">Submit Review</button>
          </form>
        )}

        {product.reviews?.length === 0 ? (
          <div className="card p-8 text-center text-slate-400 text-sm">No reviews yet. Be the first to review!</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {product.reviews?.map((r) => (
              <div key={r._id} className="card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center">
                    {r.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink">{r.name}</div>
                    <StarRating rating={r.rating} size={10} />
                  </div>
                  <span className="ml-auto text-xs text-slate-400">{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
                {r.title && <div className="text-sm font-semibold text-ink mb-1">{r.title}</div>}
                <p className="text-sm text-slate-500 leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
