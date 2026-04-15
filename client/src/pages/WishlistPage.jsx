import { useEffect, useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchWishlist, toggleWishlist } from '../store/slices/wishlistSlice';
import { addToCart } from '../store/slices/cartSlice';
import { CartContext } from '../components/layout/Layout';
import Spinner from '../components/ui/Spinner';
import { FiHeart, FiShoppingCart, FiTrash2 } from 'react-icons/fi';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const { setCartOpen } = useContext(CartContext);
  const { items, loading } = useSelector((s) => s.wishlist);
  const { isAuthenticated } = useSelector((s) => s.auth);

  useEffect(() => { if (isAuthenticated) dispatch(fetchWishlist()); }, [dispatch, isAuthenticated]);

  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');

  if (!isAuthenticated) return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      <div className="text-5xl mb-4">❤️</div>
      <h2 className="font-extrabold text-ink text-2xl mb-2">Sign in to view wishlist</h2>
      <p className="text-slate-400 text-xl mb-6">Save your favourite items and shop them later</p>
      <Link to="/login" className="  btn-primary text-xl inline-block">Sign In →</Link>
    </div>
  );

  if (loading) return <Spinner />;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title flex items-center gap-2">
          <FiHeart className="text-red-500 fill-red-500" /> Wishlist
          <span className="text-base font-medium text-slate-400">({items.length})</span>
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="text-5xl mb-4">💔</div>
          <h2 className="font-bold text-ink text-lg mb-2">Your wishlist is empty</h2>
          <p className="text-lg text-slate-400 mb-6">Browse products and add your favourites here</p>
          <Link to="/products" className="btn-primary inline-block">Start Shopping →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map(product => (
            <div key={product._id} className="card group hover:-translate-y-1 hover:border-brand hover:shadow-md transition-all duration-200 overflow-hidden">
              <div className="relative">
                <Link to={`/products/${product._id}`}>
                  <div className="h-36 bg-slate-50 flex items-center justify-center overflow-hidden border-b border-slate-100">
                    {product.images?.[0]?.url
                      ? <img src={product.images[0].url} alt={product.name} className="h-full w-full object-contain p-3 group-hover:scale-105 transition-transform duration-300" />
                      : <span className="text-5xl">📦</span>}
                  </div>
                </Link>
                <button
                  onClick={() => dispatch(toggleWishlist(product._id))}
                  className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center border border-red-200 text-red-500 hover:bg-red-50 transition-colors shadow-sm"
                >
                  <FiTrash2 size={12} />
                </button>
              </div>
              <div className="p-3">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{product.brand}</div>
                <Link to={`/products/${product._id}`}>
                  <div className="text-lgfont-semibold text-ink line-clamp-2 mb-2 hover:text-brand transition-colors">{product.name}</div>
                </Link>
                <div className="text-md font-extrabold text-ink mb-2">{fp(product.price)}</div>
                <button
                  onClick={() => { dispatch(addToCart({ productId: product._id, quantity: 1 })); setCartOpen(true); }}
                  className="w-full flex items-center justify-center gap-1.5 bg-brand hover:bg-brand-dark text-white text-lg font-bold py-2 rounded-lg transition-colors"
                >
                  <FiShoppingCart size={15} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
