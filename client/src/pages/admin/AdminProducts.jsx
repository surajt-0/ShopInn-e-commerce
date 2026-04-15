import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, deleteProduct, createProduct, updateProduct } from '../../store/slices/productSlice';
import Spinner from '../../components/ui/Spinner';
import toast from 'react-hot-toast';
import { FiEdit, FiTrash2, FiPlus, FiX } from 'react-icons/fi';

const EMPTY_FORM = { name: '', description: '', price: '', originalPrice: '', category: 'Electronics', brand: '', stock: '', badge: '' };
const CATEGORIES = ['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports', 'Beauty', 'Toys', 'Grocery', 'Gaming', 'Health', 'Tools', 'Automotive'];

export default function AdminProducts() {
  const dispatch = useDispatch();
  const { products, total, loading } = useSelector((s) => s.products);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => { dispatch(fetchProducts({ limit: 20 })); }, [dispatch]);

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true); };
  const openEdit = (p) => { setEditing(p._id); setForm({ name: p.name, description: p.description, price: p.price, originalPrice: p.originalPrice || '', category: p.category, brand: p.brand, stock: p.stock, badge: p.badge || '' }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, price: +form.price, originalPrice: +form.originalPrice, stock: +form.stock };
    if (editing) {
      await dispatch(updateProduct({ id: editing, productData: data }));
      toast.success('Product updated!');
    } else {
      await dispatch(createProduct(data));
      toast.success('Product created!');
    }
    setShowModal(false);
    dispatch(fetchProducts({ limit: 20 }));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await dispatch(deleteProduct(id));
    toast.success('Product deleted');
  };

  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Products</h1>
          <p className="text-sm text-slate-400 mt-0.5">{total} total products</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <FiPlus size={14} /> Add Product
        </button>
      </div>

      <div className="card overflow-hidden">
        {loading ? <Spinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {['Product', 'Category', 'Brand', 'Price', 'Stock', 'Badge', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {products.map(p => (
                  <tr key={p._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                          {p.images?.[0]?.url ? <img src={p.images[0].url} alt="" className="w-full h-full object-contain p-1" /> : <div className="w-full h-full flex items-center justify-center text-xl">📦</div>}
                        </div>
                        <div className="font-semibold text-ink line-clamp-1 max-w-[180px]">{p.name}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{p.category}</td>
                    <td className="px-4 py-3 text-slate-500">{p.brand}</td>
                    <td className="px-4 py-3 font-bold text-ink">{fp(p.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.stock > 10 ? 'bg-emerald-100 text-emerald-700' : p.stock > 0 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                        {p.stock > 0 ? p.stock : 'Out of stock'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400 capitalize">{p.badge || '—'}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(p)} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center hover:border-brand hover:text-brand transition-colors">
                          <FiEdit size={12} />
                        </button>
                        <button onClick={() => handleDelete(p._id)} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center hover:border-red-400 hover:text-red-500 transition-colors">
                          <FiTrash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 sticky top-0 bg-white">
              <h2 className="font-extrabold text-ink">{editing ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50"><FiX size={14} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              {[['name','Product Name','text',true],['brand','Brand','text',true],['description','Description','text',true]].map(([k,label,type,req]) => (
                <div key={k}>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
                  {k === 'description'
                    ? <textarea value={form[k]} onChange={e => setForm(f => ({...f, [k]: e.target.value}))} rows={3} className="input-field resize-none" required={req} />
                    : <input type={type} value={form[k]} onChange={e => setForm(f => ({...f, [k]: e.target.value}))} className="input-field" required={req} />}
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Price (₹)</label>
                  <input type="number" value={form.price} onChange={e => setForm(f => ({...f, price: e.target.value}))} className="input-field" required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Original Price (₹)</label>
                  <input type="number" value={form.originalPrice} onChange={e => setForm(f => ({...f, originalPrice: e.target.value}))} className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Stock</label>
                  <input type="number" value={form.stock} onChange={e => setForm(f => ({...f, stock: e.target.value}))} className="input-field" required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Badge</label>
                  <select value={form.badge} onChange={e => setForm(f => ({...f, badge: e.target.value}))} className="input-field">
                    <option value="">None</option>
                    {['deal','new','bestseller','prime'].map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Category</label>
                <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))} className="input-field">
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-outline flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">{editing ? 'Update' : 'Create'} Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
