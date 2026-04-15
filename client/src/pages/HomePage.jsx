import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchFeatured } from '../store/slices/productSlice';
import ProductCard from '../components/product/ProductCard';
import Spinner from '../components/ui/Spinner';

const HERO_SLIDES = [
  { bg: 'from-slate-900 to-blue-950', tag: '⚡ Flash Sale', title: 'Laptops & MacBooks\nUp to 45% Off', sub: 'Top brands. Unbeatable prices. Free delivery.', cta: 'Shop Electronics', cat: 'Electronics', emoji: '💻' },
  { bg: 'from-violet-900 to-purple-950', tag: '🔥 New Season', title: 'Summer Fashion\n2026 Collection', sub: '1000+ new styles. Express delivery in 2hrs.', cta: 'Shop Fashion', cat: 'Fashion', emoji: '👗' },
  { bg: 'from-emerald-900 to-teal-950', tag: '🎁 Best Deals', title: 'Smartphones\nExchange & Save', sub: 'Up to ₹15,000 off on exchange. No cost EMI.', cta: 'Shop Smartphones', cat: 'Electronics', emoji: '📱' },
];

const CATEGORIES = [
  { e: '📱', n: 'Smartphones', c: '2,400+', cat: 'Electronics' },
  { e: '💻', n: 'Laptops', c: '890+', cat: 'Electronics' },
  { e: '👗', n: 'Fashion', c: '15k+', cat: 'Fashion' },
  { e: '🏠', n: 'Home & Kitchen', c: '8,200+', cat: 'Home & Kitchen' },
  { e: '📚', n: 'Books', c: '3,100+', cat: 'Books' },
  { e: '⚽', n: 'Sports', c: '4,500+', cat: 'Sports' },
  { e: '💄', n: 'Beauty', c: '6,000+', cat: 'Beauty' },
  { e: '🧸', n: 'Toys', c: '1,800+', cat: 'Toys' },
  { e: '🎮', n: 'Gaming', c: '720+', cat: 'Gaming' },
  { e: '🌿', n: 'Grocery', c: '5,000+', cat: 'Grocery' },
  { e: '💊', n: 'Health', c: '3,300+', cat: 'Health' },
  { e: '🔧', n: 'Tools', c: '2,100+', cat: 'Tools' },
];

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { featured, loading } = useSelector((s) => s.products);
  const [slide, setSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ h: 4, m: 23, s: 59 });

  useEffect(() => { dispatch(fetchFeatured()); }, [dispatch]);

  // Auto-slide
  useEffect(() => {
    const t = setInterval(() => setSlide((p) => (p + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  // Countdown
  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        let { h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');
  const sl = HERO_SLIDES[slide];

  return (
    <div>
      {/* Ticker */}
      <div className="bg-brand overflow-hidden py-2">
        <div className="flex gap-12 animate-[ticker_20s_linear_infinite] whitespace-nowrap" style={{ animation: 'ticker 20s linear infinite' }}>
          {[...Array(3)].flatMap(() => [
            '⚡ Flash Sale — Up to 70% off',
            '🚀 Free delivery above ₹499',
            '💳 No Cost EMI available',
            '📦 Easy 30-day returns',
            '🔒 100% Secure payments',
            '⭐ 2 Crore+ happy customers',
          ]).map((t, i) => (
            <span key={i} className="text-white text-xs font-bold px-6">• {t}</span>
          ))}
        </div>
      </div>

      {/* Hero Banner */}
      <div className={`relative bg-gradient-to-br ${sl.bg} min-h-[380px] md:min-h-[480px] flex items-center overflow-hidden`}>
        <div className="max-w-7xl mx-auto px-8 py-16 z-10 relative">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 backdrop-blur-sm">
            {sl.tag}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 whitespace-pre-line tracking-tight">
            {sl.title}
          </h1>
          <p className="text-white/70 text-base mb-6">{sl.sub}</p>
          <button
            onClick={() => navigate(`/products?category=${sl.cat}`)}
            className="bg-white text-ink font-bold px-6 py-3 rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm"
          >
            {sl.cta} →
          </button>
        </div>
        <div className="absolute right-8 bottom-0 text-[140px] opacity-10 leading-none select-none">{sl.emoji}</div>
        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)}
              className={`h-1.5 rounded-full transition-all ${i === slide ? 'w-6 bg-white' : 'w-1.5 bg-white/40'}`}
            />
          ))}
        </div>
      </div>

      {/* Deal Timer */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4 flex-wrap">
          <span className="bg-brand text-white text-xs font-extrabold px-4 py-2 rounded-full">🔥 Flash Deals</span>
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-slate-500 font-medium">Ends in</span>
            {[pad(timeLeft.h), pad(timeLeft.m), pad(timeLeft.s)].map((v, i) => (
              <>
                <span key={i} className="bg-ink text-white font-mono font-bold text-sm px-2.5 py-1 rounded-md">{v}</span>
                {i < 2 && <span className="text-ink-3 font-bold">:</span>}
              </>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-6 ml-4 text-xs text-slate-500 font-medium">
            <span>🚀 Free delivery above ₹499</span>
            <span>📦 30-day easy returns</span>
            <span>💳 0% EMI available</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">🗂 Shop by Category</h2>
          <Link to="/products" className="btn-outline text-xs py-1.5">See All →</Link>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-3">
          {CATEGORIES.map((c) => (
            <button key={c.n} onClick={() => navigate(`/products?category=${c.cat}`)}
              className="bg-white rounded-xl py-4 px-2 text-center border-2 border-transparent hover:border-brand hover:-translate-y-1 hover:shadow-md transition-all duration-200 col-span-2 md:col-span-1">
              <div className="text-3xl mb-2">{c.e}</div>
              <div className="text-xs font-bold text-ink leading-tight">{c.n}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{c.c}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">🏆 Best Sellers</h2>
          <Link to="/products" className="btn-outline text-xs py-1.5">View All →</Link>
        </div>
        {loading ? <Spinner /> : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {(featured.length > 0 ? featured : Array(6).fill(null)).map((p, i) =>
              p ? <ProductCard key={p._id} product={p} /> : (
                <div key={i} className="card animate-pulse h-72">
                  <div className="h-44 bg-slate-100 rounded-t-xl" />
                  <div className="p-3 space-y-2">
                    <div className="h-3 bg-slate-100 rounded w-1/2" />
                    <div className="h-3 bg-slate-100 rounded w-3/4" />
                    <div className="h-3 bg-slate-100 rounded w-1/3" />
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {/* Promo Banners */}
      <div className="max-w-7xl mx-auto px-6 pb-10 grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-2xl p-6 cursor-pointer hover:-translate-y-1 transition-transform relative overflow-hidden">
          <h3 className="text-white font-extrabold text-base mb-2">ShopInn Prime</h3>
          <p className="text-white/60 text-xs mb-4 leading-relaxed">Free delivery + early sale access + exclusive member prices</p>
          <button className="bg-white/15 border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-white/25 transition-colors">Try 30 Days Free ⭐</button>
          <div className="absolute right-4 bottom-0 text-6xl opacity-15">⭐</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-900 to-teal-950 rounded-2xl p-6 cursor-pointer hover:-translate-y-1 transition-transform relative overflow-hidden">
          <h3 className="text-white font-extrabold text-base mb-2">Eco-Friendly Store</h3>
          <p className="text-white/60 text-xs mb-4 leading-relaxed">Shop sustainably. We plant one tree for every order you place.</p>
          <button className="bg-white/15 border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-white/25 transition-colors">Shop Green 🌱</button>
          <div className="absolute right-4 bottom-0 text-6xl opacity-15">🌿</div>
        </div>
        <div className="bg-gradient-to-br from-violet-900 to-purple-950 rounded-2xl p-6 cursor-pointer hover:-translate-y-1 transition-transform relative overflow-hidden">
          <h3 className="text-white font-extrabold text-base mb-2">ShopInn Business</h3>
          <p className="text-white/60 text-xs mb-4 leading-relaxed">GST invoices · Bulk pricing · Dedicated account manager</p>
          <button className="bg-white/15 border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-white/25 transition-colors">Register Now 🏢</button>
          <div className="absolute right-4 bottom-0 text-6xl opacity-15">🏢</div>
        </div>
      </div>
    </div>
  );
}
