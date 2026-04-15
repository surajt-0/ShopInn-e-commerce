import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchMyOrders } from '../store/slices/orderSlice';
import Spinner from '../components/ui/Spinner';

const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-700 border border-amber-200',
  processing: 'bg-blue-50 text-blue-700 border border-blue-200',
  shipped: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
  out_for_delivery: 'bg-violet-50 text-violet-700 border border-violet-200',
  delivered: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  cancelled: 'bg-red-50 text-red-700 border border-red-200',
};

export default function OrdersPage() {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((s) => s.orders);

  useEffect(() => { dispatch(fetchMyOrders()); }, [dispatch]);

  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');

  if (loading) return <Spinner />;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="section-title mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="text-5xl mb-4">📦</div>
          <h2 className="font-bold text-ink mb-2">No orders yet</h2>
          <p className="text-sm text-slate-400 mb-4">Start shopping to see your orders here</p>
          <Link to="/products" className="btn-primary inline-block">Shop Now →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-xs font-bold text-slate-400">ORDER #{order._id.slice(-8).toUpperCase()}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_STYLES[order.orderStatus] || 'bg-slate-100 text-slate-500'}`}>
                  {order.orderStatus?.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                </span>
              </div>

              {order.orderItems?.slice(0, 2).map(item => (
                <div key={item._id} className="flex items-center gap-3 py-3 border-t border-slate-100">
                  <div className="w-12 h-12 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-center overflow-hidden">
                    {item.image ? <img src={item.image} alt="" className="w-full h-full object-contain p-1" /> : <span className="text-xl">📦</span>}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-ink line-clamp-1">{item.name}</div>
                    <div className="text-xs text-slate-400">Qty: {item.quantity}</div>
                  </div>
                  <div className="text-sm font-bold text-ink">{fp(item.price)}</div>
                </div>
              ))}

              {order.orderItems?.length > 2 && (
                <div className="text-xs text-slate-400 py-2 border-t border-slate-100">+{order.orderItems.length - 2} more item(s)</div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-1">
                <div className="font-extrabold text-sm text-ink">Total: {fp(order.totalPrice)}</div>
                <Link to={`/orders/${order._id}`} className="btn-outline text-xs py-1.5">View Details →</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
