import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../store/slices/authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const from = location.state?.from?.pathname || '/';

  useEffect(() => { if (isAuthenticated) navigate(from, { replace: true }); }, [isAuthenticated]);
  useEffect(() => { return () => dispatch(clearError()); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-10 bg-slate-50">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-0 shadow-2xl rounded-2xl overflow-hidden">
        {/* Left panel */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-slate-900 to-blue-950 p-10 text-white">
          <div>
            <div className="text-2xl font-extrabold flex items-center gap-1 mb-2">
              ShopInn<span className="w-2.5 h-2.5 rounded-full bg-brand inline-block ml-0.5 mb-1"></span>
            </div>
            <p className="text-slate-400 text-lg">India's favourite online shopping destination</p>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold leading-tight">Millions of products,<br />one great platform.</h2>
            <div className="space-y-3">
              {['⚡ Flash deals up to 70% off', '🚀 Free delivery above ₹499', '📦 Easy 30-day returns', '🔒 100% secure payments'].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-lg text-slate-500">Trusted by 2 Crore+ happy customers</div>
        </div>

        {/* Right panel */}
        <div className="bg-white p-10 flex flex-col justify-center">
          <div className="mb-8">
            <div className="md:hidden text-2xl font-extrabold text-ink mb-1 flex items-center gap-1">
              ShopInn<span className="w-2.5 h-2.5 rounded-full bg-brand inline-block ml-0.5 mb-1"></span>
            </div>
            <h1 className="text-2xl font-extrabold text-ink">Welcome back</h1>
            <p className="text-lg text-slate-400 mt-1">Sign in to your account to continue shopping</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-lg rounded-lg p-3 font-medium">{error}</div>}

            <div>
              <label className="block text-lg font-bold text-slate-500 uppercase tracking-wide mb-1.5">Email Address</label>
              <input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))}
                className="input-field" placeholder="you@example.com" required />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-lg font-bold text-slate-500 uppercase tracking-wide">Password</label>
                <Link to="/forgot-password" className="text-lg text-brand-dark font-semibold hover:underline">Forgot password?</Link>
              </div>
              <input type="password" value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))}
                className="input-field" placeholder="Enter your password" required />
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 disabled:opacity-60 text-base">
              {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
              {loading ? 'Signing In...' : 'Sign In →'}
            </button>

            <div className="relative text-center text-lg text-slate-400 my-2">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
              <span className="relative bg-white px-3">or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button type="button" className="flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-3 text-lg font-semibold hover:bg-slate-50 transition-colors">
                🇬 Google
              </button>
              <button type="button" className="flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-3 text-lg font-semibold hover:bg-slate-50 transition-colors">
                📘 Facebook
              </button>
            </div>

            <p className="text-center text-lg text-slate-500 pt-2">
              New to ShopInn?{' '}
              <Link to="/register" className="text-brand-dark font-bold hover:underline">Create Account</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
