import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrder } from '../store/slices/orderSlice';
import Spinner from '../components/ui/Spinner';

const STEPS = ['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered'];
const STEP_LABELS = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

export default function OrderDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { order, loading } = useSelector((s) => s.orders);

  useEffect(() => { dispatch(fetchOrder(id)); }, [dispatch, id]);

  if (loading || !order) return <Spinner />;
  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const stepIdx = STEPS.indexOf(order.orderStatus);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/orders" className="text-brand-dark text-sm font-bold hover:underline">← My Orders</Link>
        <span className="text-slate-300">/</span>
        <span className="text-sm text-slate-400 font-medium">Order #{order._id.slice(-8).toUpperCase()}</span>
      </div>

      {/* Tracking */}
      {order.orderStatus !== 'cancelled' && (
        <div className="card p-5 mb-5">
          <h2 className="font-extrabold text-ink mb-4">Order Tracking</h2>
          <div className="flex items-center justify-between mb-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-col items-center text-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-1 transition-colors
                  ${i <= stepIdx ? 'bg-brand text-white' : 'bg-slate-100 text-slate-400'}`}>
                  {i < stepIdx ? '✓' : i + 1}
                </div>
                <div className={`text-[10px] font-bold ${i <= stepIdx ? 'text-ink' : 'text-slate-400'}`}>{STEP_LABELS[i]}</div>
              </div>
            ))}
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1">
            <div className="h-full bg-brand rounded-full transition-all duration-500" style={{ width: `${Math.max(0, (stepIdx / (STEPS.length - 1)) * 100)}%` }} />
          </div>
        </div>
      )}

      {/* Items */}
      <div className="card p-5 mb-5">
        <h2 className="font-extrabold text-ink mb-4">Order Items</h2>
        <div className="space-y-3">
          {order.orderItems.map(item => (
            <div key={item._id} className="flex gap-4 py-3 border-b border-slate-100 last:border-0">
              <div className="w-16 h-16 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-center overflow-hidden">
                {item.image ? <img src={item.image} alt="" className="w-full h-full object-contain p-1" /> : <span className="text-2xl">📦</span>}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-ink">{item.name}</div>
                <div className="text-xs text-slate-400 mt-1">Qty: {item.quantity} × {fp(item.price)}</div>
              </div>
              <div className="font-extrabold text-sm text-ink">{fp(item.price * item.quantity)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Shipping */}
        <div className="card p-5">
          <h3 className="font-bold text-sm text-ink mb-3">📍 Delivery Address</h3>
          <div className="text-sm text-slate-500 space-y-1">
            <div className="font-semibold text-ink">{order.shippingAddress?.name}</div>
            <div>{order.shippingAddress?.phone}</div>
            <div>{order.shippingAddress?.line1}</div>
            <div>{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}</div>
          </div>
        </div>

        {/* Summary */}
        <div className="card p-5">
          <h3 className="font-bold text-sm text-ink mb-3">💰 Price Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-500"><span>Items</span><span>{fp(order.itemsPrice)}</span></div>
            <div className="flex justify-between text-emerald-600"><span>Delivery</span><span>{order.shippingPrice === 0 ? 'FREE' : fp(order.shippingPrice)}</span></div>
            <div className="flex justify-between text-slate-500"><span>Tax (18%)</span><span>{fp(order.taxPrice)}</span></div>
            {order.discountAmount > 0 && <div className="flex justify-between text-red-500"><span>Discount</span><span>−{fp(order.discountAmount)}</span></div>}
            <div className="flex justify-between font-extrabold text-ink border-t border-slate-100 pt-2 mt-2">
              <span>Total</span><span>{fp(order.totalPrice)}</span>
            </div>
          </div>
          <div className={`mt-3 text-xs font-bold px-3 py-1.5 rounded-lg inline-block ${order.isPaid ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
            {order.isPaid ? `✓ Paid on ${new Date(order.paidAt).toLocaleDateString('en-IN')}` : '⏳ Payment Pending'}
          </div>
        </div>
      </div>
    </div>
  );
}
