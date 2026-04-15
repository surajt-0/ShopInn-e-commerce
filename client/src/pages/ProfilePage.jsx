import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../store/slices/authSlice';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { FiUser, FiPackage, FiHeart, FiMapPin, FiCreditCard, FiBell, FiSettings } from 'react-icons/fi';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await dispatch(updateProfile(form));
    toast.success('Profile updated!');
    setSaving(false);
  };

  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  const menuItems = [
    { icon: FiPackage, label: 'My Orders', to: '/orders', desc: 'Track & manage orders' },
    { icon: FiHeart, label: 'Wishlist', to: '/wishlist', desc: 'Saved items' },
    { icon: FiMapPin, label: 'Addresses', to: '/profile', desc: 'Manage delivery addresses' },
    { icon: FiCreditCard, label: 'Payment Methods', to: '/profile', desc: 'Cards & UPI' },
    { icon: FiBell, label: 'Notifications', to: '/profile', desc: 'Alerts & updates' },
    { icon: FiSettings, label: 'Settings', to: '/profile', desc: 'Account preferences' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="section-title mb-6">My Account</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="space-y-4">
          {/* Avatar card */}
          <div className="card overflow-hidden">
            <div className="bg-gradient-to-br from-brand to-brand-dark p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 border-3 border-white/40 flex items-center justify-center text-white text-2xl font-extrabold mx-auto mb-3">
                {initials}
              </div>
              <div className="text-white font-extrabold">{user?.name}</div>
              <div className="text-white/70 text-xs mt-1">{user?.email}</div>
              {user?.isPrime && (
                <div className="inline-flex items-center gap-1 bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mt-2 border border-white/25">⭐ Prime Member</div>
              )}
            </div>
            <div className="p-2">
              {menuItems.map(({ icon: Icon, label, to, desc }) => (
                <Link key={label} to={to} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 transition-colors group">
                  <Icon size={15} className="text-slate-400 group-hover:text-brand transition-colors" />
                  <div>
                    <div className="text-sm font-semibold text-ink">{label}</div>
                    <div className="text-xs text-slate-400">{desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="md:col-span-2 space-y-5">
          {/* Edit profile */}
          <div className="card p-6">
            <h2 className="font-extrabold text-ink mb-5 flex items-center gap-2">
              <FiUser className="text-brand" /> Personal Information
            </h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Full Name</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Phone</label>
                  <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="input-field" placeholder="+91 00000 00000" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Email Address</label>
                <input value={user?.email} disabled className="input-field bg-slate-50 text-slate-400 cursor-not-allowed" />
                <p className="text-xs text-slate-400 mt-1">Email cannot be changed</p>
              </div>
              <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-60">
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Total Orders', value: '12', icon: '📦' },
              { label: 'Wishlist Items', value: '8', icon: '❤️' },
              { label: 'Reviews Given', value: '5', icon: '⭐' },
            ].map(stat => (
              <div key={stat.label} className="card p-4 text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-xl font-extrabold text-ink">{stat.value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Change password */}
          <div className="card p-6">
            <h2 className="font-extrabold text-ink mb-4">🔒 Change Password</h2>
            <div className="space-y-3">
              {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                <div key={label}>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
                  <input type="password" className="input-field" placeholder="••••••••" />
                </div>
              ))}
            </div>
            <button className="btn-outline mt-4 text-xs">Update Password</button>
          </div>
        </div>
      </div>
    </div>
  );
}
