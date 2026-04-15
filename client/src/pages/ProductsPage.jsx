import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../store/slices/productSlice';
import ProductCard from '../components/product/ProductCard';
import Spinner from '../components/ui/Spinner';
import { FiFilter, FiChevronDown } from 'react-icons/fi';

const CATEGORIES = ['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports', 'Beauty', 'Toys', 'Grocery', 'Gaming', 'Health', 'Tools', 'Automotive'];
const SORT_OPTIONS = [
  { label: 'Relevance', value: '' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating-desc' },
  { label: 'Newest First', value: 'newest' },
  { label: 'Most Popular', value: 'popular' },
];

export default function ProductsPage() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, total, totalPages, loading } = useSelector((s) => s.products);
  const [filterOpen, setFilterOpen] = useState(false);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const page = parseInt(searchParams.get('page') || '1');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  useEffect(() => {
    dispatch(fetchProducts({ keyword, category, sort, page, ...(priceRange.min && { minPrice: priceRange.min }), ...(priceRange.max && { maxPrice: priceRange.max }) }));
  }, [dispatch, keyword, category, sort, page]);

  const setParam = (key, val) => {
    const params = new URLSearchParams(searchParams);
    if (val) params.set(key, val); else params.delete(key);
    params.delete('page');
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h1 className="section-title">
            {keyword ? `Results for "${keyword}"` : category || 'All Products'}
          </h1>
          {!loading && <p className="text-sm text-slate-400 mt-0.5">{total.toLocaleString('en-IN')} products found</p>}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setFilterOpen(!filterOpen)} className="flex items-center gap-2 btn-outline text-xs py-2 md:hidden">
            <FiFilter size={13} /> Filters
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium hidden sm:block">Sort:</span>
            <select
              value={sort}
              onChange={(e) => setParam('sort', e.target.value)}
              className="input-field py-2 text-xs w-44"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className={`w-56 shrink-0 space-y-4 ${filterOpen ? 'block' : 'hidden'} md:block`}>
          {/* Category */}
          <div className="card p-4">
            <h3 className="text-sm font-extrabold text-ink mb-3 flex items-center justify-between">
              Category <FiChevronDown size={14} />
            </h3>
            <div className="space-y-1.5">
              <button onClick={() => setParam('category', '')} className={`block w-full text-left text-xs px-2 py-1.5 rounded-lg font-semibold transition-colors ${!category ? 'bg-brand-light text-brand-dark' : 'text-slate-600 hover:bg-slate-50'}`}>All Categories</button>
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => setParam('category', c)} className={`block w-full text-left text-xs px-2 py-1.5 rounded-lg font-semibold transition-colors ${category === c ? 'bg-brand-light text-brand-dark' : 'text-slate-600 hover:bg-slate-50'}`}>{c}</button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="card p-4">
            <h3 className="text-sm font-extrabold text-ink mb-3">Price Range</h3>
            <div className="flex gap-2 mb-3">
              <input type="number" placeholder="Min" value={priceRange.min} onChange={e => setPriceRange(p => ({ ...p, min: e.target.value }))} className="input-field py-1.5 text-xs" />
              <input type="number" placeholder="Max" value={priceRange.max} onChange={e => setPriceRange(p => ({ ...p, max: e.target.value }))} className="input-field py-1.5 text-xs" />
            </div>
            <button onClick={() => dispatch(fetchProducts({ keyword, category, sort, page, minPrice: priceRange.min, maxPrice: priceRange.max }))} className="btn-primary w-full text-xs py-2">Apply</button>
          </div>

          {/* Ratings */}
          <div className="card p-4">
            <h3 className="text-sm font-extrabold text-ink mb-3">Customer Rating</h3>
            {[4, 3, 2].map(r => (
              <button key={r} onClick={() => setParam('ratings', r)} className="flex items-center gap-2 text-xs text-slate-600 hover:text-brand-dark w-full py-1.5 font-medium">
                <span className="text-amber-400">{'★'.repeat(r)}{'☆'.repeat(5 - r)}</span> & Up
              </button>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? <Spinner /> : products.length === 0 ? (
            <div className="card p-16 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h2 className="text-lg font-bold text-ink mb-2">No products found</h2>
              <p className="text-sm text-slate-400">Try different keywords or filters</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map(p => <ProductCard key={p._id} product={p} />)}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-8">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <button key={p} onClick={() => setParam('page', p)}
                      className={`w-9 h-9 rounded-lg text-sm font-bold transition-colors ${p === page ? 'bg-brand text-white' : 'bg-white border border-slate-200 text-ink-2 hover:border-brand'}`}>
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
