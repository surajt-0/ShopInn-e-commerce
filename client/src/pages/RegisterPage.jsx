import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../store/slices/authSlice';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });

  useEffect(() => { if (isAuthenticated) navigate('/'); }, [isAuthenticated]);
  useEffect(() => { return () => dispatch(clearError()); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(form));
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-10 bg-slate-50">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-0 shadow-2xl rounded-2xl overflow-hidden">
        {/* Left panel */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-violet-900 to-purple-950 p-10 text-white">
          <div>
            <div className="text-2xl font-extrabold flex items-center gap-1 mb-2">
              ShopInn<span className="w-2.5 h-2.5 rounded-full bg-brand inline-block ml-0.5 mb-1"></span>
            </div>
            <p className="text-slate-400 text-sm">Join millions of happy shoppers</p>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold leading-tight">Start your<br />shopping journey<br />today.</h2>
            <div className="space-y-3">
              {['🎁 Exclusive member-only deals', '⭐ ShopInn Prime benefits', '💳 0% EMI on premium products', '🔔 Early access to flash sales'].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-xs text-slate-500">Free to join. Cancel anytime.</div>
        </div>

        {/* Right panel */}
        <div className="bg-white p-10 flex flex-col justify-center">
          <div className="mb-8">
            <div className="md:hidden text-2xl font-extrabold text-ink mb-1 flex items-center gap-1">
              ShopInn<span className="w-2.5 h-2.5 rounded-full bg-brand inline-block ml-0.5 mb-1"></span>
            </div>
            <h1 className="text-2xl font-extrabold text-ink">Create your account</h1>
            <p className="text-sm text-slate-400 mt-1">It's free and takes less than a minute</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 font-medium">{error}</div>}

            <div className="grid grid-cols-2 gap-4">
              {[
                { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name', col: 'col-span-2' },
                { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', col: 'col-span-2' },
                { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 00000 00000', col: '' },
                { key: 'password', label: 'Password', type: 'password', placeholder: 'Min. 6 characters', col: '' },
              ].map(f => (
                <div key={f.key} className={f.col}>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{f.label}</label>
                  <input type={f.type} value={form[f.key]} onChange={e => setForm(p => ({...p, [f.key]: e.target.value}))}
                    className="input-field" placeholder={f.placeholder} required={f.key !== 'phone'} />
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 text-xs text-slate-500">
              <input type="checkbox" required className="mt-0.5 accent-brand" />
              <span>I agree to ShopInn's <span className="text-brand-dark font-semibold cursor-pointer">Terms of Service</span> and <span className="text-brand-dark font-semibold cursor-pointer">Privacy Policy</span></span>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 disabled:opacity-60 text-base">
              {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>

            <p className="text-center text-sm text-slate-500 pt-1">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-dark font-bold hover:underline">Sign In</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
