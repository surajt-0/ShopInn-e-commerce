import { useSelector, useDispatch } from 'react-redux';
import { FiX, FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { updateCartItem, removeFromCart, updateLocalItem, removeLocalItem } from '../../store/slices/cartSlice';

export default function CartDrawer({ open, onClose }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((s) => s.auth);
  const { items, localItems, subtotal, discountAmount } = useSelector((s) => s.cart);

  const cartItems = isAuthenticated ? items : localItems;
  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');

  const calcSubtotal = isAuthenticated
    ? subtotal
    : localItems.reduce((a, b) => a + b.price * b.quantity, 0);

  const shipping = calcSubtotal > 499 ? 0 : 49;
  const total = calcSubtotal + shipping - (discountAmount || 0);

  const handleQty = (item, delta) => {
    const newQty = item.quantity + delta;
    if (isAuthenticated) {
      dispatch(updateCartItem({ itemId: item._id, quantity: newQty }));
    } else {
      dispatch(updateLocalItem({ productId: item.product._id, quantity: newQty }));
    }
  };

  const handleRemove = (item) => {
    if (isAuthenticated) dispatch(removeFromCart(item._id));
    else dispatch(removeLocalItem(item.product._id));
  };

  return (
    <>
      {/* Overlay */}
      {open && <div className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm" onClick={onClose} />}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-white sticky top-0 z-10">
          <h2 className="text-lg font-extrabold text-ink flex items-center gap-2">
            <FiShoppingBag className="text-brand" />
            Cart
            <span className="bg-brand text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItems.reduce((a, b) => a + b.quantity, 0)}
            </span>
          </h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
            <FiX size={16} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-8">
              <div className="text-6xl mb-4">🛒</div>
              <div className="font-bold text-ink mb-2">Your cart is empty</div>
              <p className="text-sm text-slate-400 mb-6">Add items from the store to get started</p>
              <button onClick={onClose} className="btn-primary">Continue Shopping</button>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => {
                const prod = isAuthenticated ? item.product : item.product;
                const img = prod?.images?.[0]?.url;
                return (
                  <div key={item._id || prod?._id} className="flex gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50">
                    <div className="w-16 h-16 bg-white rounded-lg border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                      {img ? <img src={img} alt={prod?.name} className="w-full h-full object-contain p-1" /> : <span className="text-2xl">📦</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{prod?.brand}</div>
                      <div className="text-xs font-semibold text-ink line-clamp-2 leading-snug mt-0.5">{prod?.name}</div>
                      <div className="text-sm font-extrabold text-brand-dark mt-1">{fp(item.price)}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => handleQty(item, -1)} className="w-6 h-6 rounded border border-slate-200 bg-white flex items-center justify-center hover:border-brand transition-colors text-sm font-bold">−</button>
                        <span className="text-sm font-bold text-ink w-5 text-center">{item.quantity}</span>
                        <button onClick={() => handleQty(item, 1)} className="w-6 h-6 rounded border border-slate-200 bg-white flex items-center justify-center hover:border-brand transition-colors text-sm font-bold">+</button>
                        <button onClick={() => handleRemove(item)} className="ml-auto text-red-400 hover:text-red-600 transition-colors">
                          <FiTrash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-slate-100 p-4 bg-white sticky bottom-0">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Subtotal</span><span className="font-semibold text-ink">{fp(calcSubtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-emerald-600">
                <span>Delivery</span><span className="font-semibold">{shipping === 0 ? 'FREE' : fp(shipping)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-sm text-red-500">
                  <span>Discount</span><span className="font-semibold">−{fp(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between font-extrabold text-base text-ink border-t border-slate-100 pt-2 mt-2">
                <span>Total</span><span>{fp(total)}</span>
              </div>
            </div>
            <Link to="/checkout" onClick={onClose} className="block w-full text-center bg-brand hover:bg-brand-dark text-white font-bold py-3 rounded-xl text-sm transition-colors">
              Proceed to Checkout →
            </Link>
            <div className="text-center text-[11px] text-slate-400 mt-2">🔒 Secure 256-bit SSL checkout</div>
          </div>
        )}
      </div>
    </>
  );
}
