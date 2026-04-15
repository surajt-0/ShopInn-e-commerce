import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { addToCart, addLocalItem } from '../../store/slices/cartSlice';
import { toggleWishlist } from '../../store/slices/wishlistSlice';
import { useContext } from 'react';
import { CartContext } from '../layout/Layout';

const BADGE_STYLES = {
  deal: 'bg-red-500 text-white',
  new: 'bg-emerald-500 text-white',
  bestseller: 'bg-amber-400 text-ink',
  prime: 'bg-violet-600 text-white',
};

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { setCartOpen } = useContext(CartContext);
  const { isAuthenticated } = useSelector((s) => s.auth);
  const { items: wishlistItems } = useSelector((s) => s.wishlist);

  const isWishlisted = wishlistItems.some(
    (i) => (i._id || i) === product._id
  );

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (isAuthenticated) {
      dispatch(addToCart({ productId: product._id, quantity: 1 }));
    } else {
      dispatch(addLocalItem({ product, quantity: 1 }));
    }
    setCartOpen(true);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (isAuthenticated) dispatch(toggleWishlist(product._id));
  };

  const image = product.images?.[0]?.url;
  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');

  return (
    <Link to={`/products/${product._id}`} className="block">
      <div className="card hover:border-brand hover:-translate-y-1 hover:shadow-md transition-all duration-200 overflow-hidden group relative">
        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
          {product.badge && (
            <span className={`badge ${BADGE_STYLES[product.badge] || 'bg-slate-200 text-ink'}`}>
              {product.badge === 'bestseller' ? 'Best Seller' : product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="badge bg-red-50 text-red-600 border border-red-100">{discount}% off</span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center border shadow-sm transition-all
            ${isWishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-slate-200 text-slate-400 hover:border-red-300 hover:text-red-400'}`}
        >
          <FiHeart size={14} className={isWishlisted ? 'fill-red-500' : ''} />
        </button>

        {/* Image */}
        <div className="h-52 bg-slate-50 border-b border-slate-100 flex items-center justify-center overflow-hidden">
          {image ? (
            <img src={image} alt={product.name} className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-300" />
          ) : (
            <div className="text-6xl">📦</div>
          )}
        </div>

        {/* Body */}
        <div className="p-3">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{product.brand}</div>
          <div className="text-sm font-semibold text-ink leading-snug mb-2 line-clamp-2">{product.name}</div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex items-center gap-0.5 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
              <span>{product.ratings?.toFixed(1) || '0.0'}</span>
              <FiStar size={8} className="fill-white" />
            </div>
            <span className="text-[11px] text-slate-400">({Number(product.numReviews || 0).toLocaleString('en-IN')})</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 flex-wrap mb-3">
            <span className="text-base font-extrabold text-ink">{fp(product.price)}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through">{fp(product.originalPrice)}</span>
            )}
          </div>

          <div className="text-[11px] text-emerald-600 font-semibold mb-2">✓ FREE Delivery</div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white text-xs font-bold py-2 rounded-lg transition-colors"
          >
            <FiShoppingCart size={13} />
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
