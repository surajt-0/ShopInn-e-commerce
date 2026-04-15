import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { updateCartItem, removeFromCart, applyCoupon, updateLocalItem, removeLocalItem } from '../store/slices/cartSlice';
import { useState } from 'react';
import { FiTrash2, FiShoppingBag } from 'react-icons/fi';

export default function CartPage() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((s) => s.auth);
  const { items, localItems, subtotal, discountAmount } = useSelector((s) => s.cart);
  const [coupon, setCoupon] = useState('');

  const cartItems = isAuthenticated ? items : localItems;
  const calcSub = isAuthenticated ? subtotal : localItems.reduce((a, b) => a + b.price * b.quantity, 0);
  const shipping = calcSub > 499 ? 0 : 49;
  const total = calcSub + shipping - (discountAmount || 0);
  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');

  const handleQty = (item, delta) => {
    const newQty = item.quantity + delta;
    if (isAuthenticated) dispatch(updateCartItem({ itemId: item._id, quantity: newQty }));
    else dispatch(updateLocalItem({ productId: item.product._id, quantity: newQty }));
  };

  const handleRemove = (item) => {
    if (isAuthenticated) dispatch(removeFromCart(item._id));
    else dispatch(removeLocalItem(item.product._id));
  };

  if (cartItems.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-4">🛒</div>
      <h2 className="font-extrabold text-ink text-xl mb-2">Your cart is empty</h2>
      <p className="text-slate-400 text-sm mb-6">Add products to get started</p>
      <Link to="/products" className="btn-primary inline-block">Continue Shopping →</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="section-title mb-6 flex items-center gap-2">
        <FiShoppingBag className="text-brand" /> Cart
        <span className="text-base font-medium text-slate-400">({cartItems.reduce((a, b) => a + b.quantity, 0)} items)</span>
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Items */}
        <div className="md:col-span-2 space-y-3">
          {cartItems.map(item => {
            const prod = item.product;
            return (
              <div key={item._id || prod?._id} className="card p-4 flex gap-4">
                <Link to={`/products/${prod?._id}`} className="w-24 h-24 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center overflow-hidden shrink-0">
                  {prod?.images?.[0]?.url
                    ? <img src={prod.images[0].url} alt={prod.name} className="w-full h-full object-contain p-2" />
                    : <span className="text-3xl">📦</span>}
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-0.5">{prod?.brand}</div>
                  <Link to={`/products/${prod?._id}`} className="text-sm font-semibold text-ink hover:text-brand transition-colors line-clamp-2">{prod?.name}</Link>
                  <div className="text-xs text-emerald-600 font-semibold mt-1">✓ FREE Delivery</div>
                  <div className="flex items-center gap-4 mt-3">
                    {/* Qty */}
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                      <button onClick={() => handleQty(item, -1)} className="px-2.5 py-1.5 hover:bg-slate-50 font-bold text-ink-2 text-sm">−</button>
                      <span className="px-3 py-1.5 font-bold text-sm text-ink border-x border-slate-200">{item.quantity}</span>
                      <button onClick={() => handleQty(item, 1)} className="px-2.5 py-1.5 hover:bg-slate-50 font-bold text-ink-2 text-sm">+</button>
                    </div>
                    <button onClick={() => handleRemove(item)} className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-semibold transition-colors">
                      <FiTrash2 size={12} /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-extrabold text-base text-ink">{fp(item.price * item.quantity)}</div>
                  {item.quantity > 1 && <div className="text-xs text-slate-400 mt-0.5">{fp(item.price)} each</div>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div>
          <div className="card p-5 sticky top-20">
            <h3 className="font-extrabold text-ink mb-4 pb-3 border-b border-slate-100">Order Summary</h3>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal ({cartItems.reduce((a, b) => a + b.quantity, 0)} items)</span>
                <span className="font-semibold text-ink">{fp(calcSub)}</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>Delivery</span>
                <span className="font-semibold">{shipping === 0 ? 'FREE' : fp(shipping)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-red-500">
                  <span>Discount</span>
                  <span className="font-semibold">−{fp(discountAmount)}</span>
                </div>
              )}
              {calcSub < 499 && (
                <div className="text-xs text-brand-dark font-medium bg-brand-light rounded-lg p-2">
                  Add {fp(499 - calcSub)} more for FREE delivery!
                </div>
              )}
            </div>
            <div className="flex justify-between font-extrabold text-base text-ink border-t border-slate-100 pt-3 mb-4">
              <span>Total</span><span>{fp(total)}</span>
            </div>

            {/* Coupon */}
            <div className="flex gap-2 mb-4">
              <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code" className="input-field flex-1 py-2 text-xs" />
              <button onClick={() => isAuthenticated && dispatch(applyCoupon(coupon))} className="btn-outline text-xs py-2 shrink-0">Apply</button>
            </div>

            <Link to={isAuthenticated ? '/checkout' : '/login'} className="block w-full text-center bg-brand hover:bg-brand-dark text-white font-extrabold py-3.5 rounded-xl text-sm transition-colors">
              {isAuthenticated ? 'Proceed to Checkout →' : 'Sign In to Checkout →'}
            </Link>
            <div className="text-center text-[11px] text-slate-400 mt-2">🔒 Secure SSL checkout</div>
          </div>
        </div>
      </div>
    </div>
  );
}
