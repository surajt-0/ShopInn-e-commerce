import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiSearch, FiShoppingCart, FiUser, FiPackage, FiHeart, FiLogOut, FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { logout } from '../../store/slices/authSlice';
import { CartContext } from './Layout';

const CATEGORIES = ['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports', 'Beauty', 'Toys', 'Grocery', 'Gaming', 'Health'];

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { setCartOpen } = useContext(CartContext);
  const { user, isAuthenticated } = useSelector((s) => s.auth);
  const { items, localItems } = useSelector((s) => s.cart);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = isAuthenticated
    ? items.reduce((a, b) => a + b.quantity, 0)
    : localItems.reduce((a, b) => a + b.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?keyword=${encodeURIComponent(search)}${category !== 'All' ? `&category=${category}` : ''}`);
  };

  const handleLogout = async () => {
    await dispatch(logout());
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-ink sticky top-0 z-50 shadow-lg">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-3">
        {/* Logo */}
        <Link to="/" className="text-white font-extrabold text-5xl tracking-tight shrink-0 flex items-center gap-1">
          ShopInn<span className="w-2 h-2 rounded-full bg-brand inline-block ml-0.5 mb-0.5"></span>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 flex bg-white rounded-lg overflow-hidden border-2 border-transparent focus-within:border-brand h-10 transition-all">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-slate-100 border-r border-slate-200 px-2 text-xl font-semibold text-ink-2 outline-none cursor-pointer"
          >
            <option value="All">All</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products, brands and more…"
            className="flex-1 px-3 text-xl outline-none text-ink font-medium"
          />
          <button type="submit" className="bg-brand hover:bg-brand-dark px-4 text-white transition-colors">
            <FiSearch size={20} />
          </button>
        </form>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-1">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-1.5 text-white text-lg font-semibold px-3 py-2 rounded-lg border border-transparent hover:border-brand transition-colors"
              >
                <FiUser size={18} />
                <span>{user?.name?.split(' ')[0]}</span>
                <FiChevronDown size={12} />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50">
                  <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-xl text-ink-2 hover:bg-slate-50 font-medium">
                    <FiUser size={20} /> My Profile
                  </Link>
                  <Link to="/orders" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-xl text-ink-2 hover:bg-slate-50 font-medium">
                    <FiPackage size={20} /> My Orders
                  </Link>
                  <Link to="/wishlist" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-xl text-ink-2 hover:bg-slate-50 font-medium">
                    <FiHeart size={20} /> Wishlist
                  </Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-xl text-brand-dark hover:bg-brand-light font-bold">
                      ⚙️ Admin Panel
                    </Link>
                  )}
                  <hr className="my-1 border-slate-100" />
                  <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2.5 text-xl text-red-600 hover:bg-red-50 font-medium w-full">
                    <FiLogOut size={20} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-1.5 text-white text-xl font-semibold px-3 py-2 rounded-lg border border-transparent hover:border-brand transition-colors">
              <FiUser size={20} /> Sign In
            </Link>
          )}

          <Link to="/wishlist" className="flex items-center gap-1.5 text-white text-xl font-semibold px-3 py-2 rounded-lg border border-transparent hover:border-brand transition-colors">
            <FiHeart size={20} /> Wishlist
          </Link>

          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-1.5 text-white text-xl font-semibold px-3 py-2 rounded-lg border border-transparent hover:border-brand transition-colors"
          >
            <FiShoppingCart size={20} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 right-1 bg-brand text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile menu btn */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Category strip */}
      <div className="bg-slate-800 border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto scrollbar-hide py-0.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => navigate(`/products?category=${cat}`)}
              className="text-slate-300 text-xl font-semibold px-3 py-2 rounded whitespace-nowrap hover:bg-brand hover:text-white transition-colors shrink-0"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700 px-4 py-3 flex flex-col gap-2">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="text-white text-lg font-semibold py-2" onClick={() => setMobileMenuOpen(false)}>👤 Profile</Link>
              <Link to="/orders" className="text-white text-lg font-semibold py-2" onClick={() => setMobileMenuOpen(false)}>📦 Orders</Link>
              <button onClick={handleLogout} className="text-red-400 text-lg font-semibold py-2 text-left">🚪 Sign Out</button>
            </>
          ) : (
            <Link to="/login" className="text-white text-lg font-semibold py-2" onClick={() => setMobileMenuOpen(false)}>👤 Sign In</Link>
          )}
          <button onClick={() => { setCartOpen(true); setMobileMenuOpen(false); }} className="text-white text-lg font-semibold py-2 text-left">🛒 Cart ({cartCount})</button>
        </div>
      )}
    </nav>
  );
}
