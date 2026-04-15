import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchAllOrders } from '../../store/slices/orderSlice';
import { fetchProducts } from '../../store/slices/productSlice';
import Spinner from '../../components/ui/Spinner';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { allOrders, totalRevenue, loading: ordersLoading } = useSelector((s) => s.orders);
  const { total: totalProducts } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchAllOrders());
    dispatch(fetchProducts({ limit: 1 }));
  }, [dispatch]);

  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const pendingOrders = allOrders.filter(o => o.orderStatus === 'pending').length;
  const deliveredOrders = allOrders.filter(o => o.orderStatus === 'delivered').length;

  const stats = [
    { label: 'Total Revenue', value: fp(totalRevenue || 0), icon: '💰', color: 'bg-emerald-50 text-emerald-700', border: 'border-emerald-200' },
    { label: 'Total Orders', value: allOrders.length, icon: '📦', color: 'bg-blue-50 text-blue-700', border: 'border-blue-200' },
    { label: 'Pending Orders', value: pendingOrders, icon: '⏳', color: 'bg-amber-50 text-amber-700', border: 'border-amber-200' },
    { label: 'Total Products', value: totalProducts, icon: '🏷', color: 'bg-violet-50 text-violet-700', border: 'border-violet-200' },
  ];

  const navItems = [
    { label: 'Products', to: '/admin/products', icon: '🏷', desc: 'Manage product catalog' },
    { label: 'Orders', to: '/admin/orders', icon: '📦', desc: 'View & update orders' },
    { label: 'Users', to: '/admin/users', icon: '👥', desc: 'Manage customers' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Admin Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">Welcome back, manage your store</p>
        </div>
        <Link to="/admin/products" className="btn-primary text-xs">+ Add Product</Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className={`card p-5 border-2 ${s.border}`}>
            <div className="text-2xl mb-3">{s.icon}</div>
            <div className={`text-xl font-extrabold ${s.color.split(' ')[1]}`}>{ordersLoading ? '...' : s.value}</div>
            <div className="text-xs text-slate-400 mt-1 font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Nav */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {navItems.map(n => (
          <Link key={n.label} to={n.to} className="card p-5 hover:border-brand hover:-translate-y-0.5 transition-all group">
            <div className="text-3xl mb-3">{n.icon}</div>
            <div className="font-extrabold text-ink group-hover:text-brand transition-colors">{n.label}</div>
            <div className="text-xs text-slate-400 mt-1">{n.desc}</div>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-extrabold text-ink">Recent Orders</h2>
          <Link to="/admin/orders" className="text-xs text-brand-dark font-bold hover:underline">View All →</Link>
        </div>
        {ordersLoading ? <Spinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {allOrders.slice(0, 10).map(order => (
                  <tr key={order._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">#{order._id.slice(-8).toUpperCase()}</td>
                    <td className="px-4 py-3 font-medium text-ink">{order.user?.name || 'N/A'}</td>
                    <td className="px-4 py-3 text-slate-500">{order.orderItems?.length}</td>
                    <td className="px-4 py-3 font-bold text-ink">₹{Number(order.totalPrice).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        order.orderStatus === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                        order.orderStatus === 'pending' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.orderStatus?.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
