import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../store/slices/orderSlice';

const STEPS = ['Address', 'Payment', 'Review'];

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, subtotal, discountAmount } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);
  const { loading } = useSelector((s) => s.orders);

  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: user?.name || '', phone: user?.phone || '', line1: '', line2: '', city: '', state: '', pincode: '' });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [coupon, setCoupon] = useState('');

  const fp = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const shipping = subtotal > 499 ? 0 : 49;
  const total = subtotal + shipping - (discountAmount || 0);

  const handlePlaceOrder = async () => {
    const orderData = {
      orderItems: items.map(i => ({ product: i.product._id, quantity: i.quantity })),
      shippingAddress: address,
      paymentMethod,
      couponCode: coupon,
    };
    const result = await dispatch(createOrder(orderData));
    if (result.payload?._id) navigate(`/orders/${result.payload._id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="section-title mb-6">Checkout</h1>

      {/* Step indicators */}
      <div className="flex items-center mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className={`flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-lg transition-colors
              ${i === step ? 'bg-brand text-white' : i < step ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-extrabold
                ${i === step ? 'bg-white/20' : i < step ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-white'}`}>
                {i < step ? '✓' : i + 1}
              </span>
              {s}
            </div>
            {i < STEPS.length - 1 && <div className={`h-0.5 flex-1 mx-2 ${i < step ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left: Steps */}
        <div className="md:col-span-2">
          {/* Step 0: Address */}
          {step === 0 && (
            <div className="card p-6">
              <h2 className="font-extrabold text-ink mb-5">📍 Delivery Address</h2>
              <div className="grid grid-cols-2 gap-4">
                {[['name','Full Name','text'],['phone','Phone Number','tel'],['line1','Address Line 1','text'],['line2','Address Line 2 (Optional)','text'],['city','City','text'],['state','State','text']].map(([k,label,type]) => (
                  <div key={k} className={k === 'line1' || k === 'line2' ? 'col-span-2' : ''}>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
                    <input type={type} value={address[k]} onChange={e => setAddress(p => ({...p, [k]: e.target.value}))}
                      className="input-field" required={k !== 'line2'} />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">PIN Code</label>
                  <input value={address.pincode} onChange={e => setAddress(p => ({...p, pincode: e.target.value}))} className="input-field" required />
                </div>
              </div>
              <button onClick={() => setStep(1)} className="btn-primary mt-5">Continue to Payment →</button>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className="card p-6">
              <h2 className="font-extrabold text-ink mb-5">💳 Payment Method</h2>
              <div className="space-y-3">
                {[
                  { value: 'card', label: '💳 Credit / Debit Card', badge: 'Most Popular' },
                  { value: 'upi', label: '📱 UPI (GPay, PhonePe, BHIM)' },
                  { value: 'netbanking', label: '🏦 Net Banking' },
                  { value: 'cod', label: '💵 Cash on Delivery' },
                ].map(opt => (
                  <label key={opt.value} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors
                    ${paymentMethod === opt.value ? 'border-brand bg-brand-light' : 'border-slate-200 hover:border-slate-300'}`}>
                    <input type="radio" name="payment" value={opt.value} checked={paymentMethod === opt.value}
                      onChange={() => setPaymentMethod(opt.value)} className="accent-brand" />
                    <span className="text-sm font-semibold text-ink flex-1">{opt.label}</span>
                    {opt.badge && <span className="text-[10px] font-bold bg-brand text-white px-2 py-0.5 rounded-full">{opt.badge}</span>}
                  </label>
                ))}
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setStep(0)} className="btn-outline">← Back</button>
                <button onClick={() => setStep(2)} className="btn-primary">Review Order →</button>
              </div>
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className="card p-6">
              <h2 className="font-extrabold text-ink mb-5">📋 Review & Place Order</h2>
              <div className="space-y-3 mb-5">
                {items.map(item => (
                  <div key={item._id} className="flex gap-3 p-3 bg-slate-50 rounded-xl">
                    <div className="w-14 h-14 bg-white rounded-lg border border-slate-200 flex items-center justify-center overflow-hidden">
                      {item.product?.images?.[0]?.url
                        ? <img src={item.product.images[0].url} alt="" className="w-full h-full object-contain p-1" />
                        : <span className="text-2xl">📦</span>}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-slate-400">{item.product?.brand}</div>
                      <div className="text-sm font-semibold text-ink line-clamp-1">{item.product?.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">Qty: {item.quantity}</div>
                    </div>
                    <div className="font-extrabold text-sm text-ink">{fp(item.price * item.quantity)}</div>
                  </div>
                ))}
              </div>
              <div className="border border-slate-200 rounded-xl p-4 mb-5 text-sm space-y-1">
                <div className="font-bold text-ink mb-2">Delivering to:</div>
                <div className="text-slate-500">{address.name} · {address.phone}</div>
                <div className="text-slate-500">{address.line1}, {address.city}, {address.state} - {address.pincode}</div>
                <div className="text-slate-500 mt-1">Payment: <strong className="text-ink capitalize">{paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod.toUpperCase()}</strong></div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-outline">← Back</button>
                <button onClick={handlePlaceOrder} disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-60">
                  {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
                  {loading ? 'Placing Order...' : '🎉 Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div>
          <div className="card p-5 sticky top-20">
            <h3 className="font-extrabold text-ink mb-4 border-b border-slate-100 pb-3">Order Summary</h3>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-slate-500"><span>Subtotal ({items.length} items)</span><span className="font-semibold text-ink">{fp(subtotal)}</span></div>
              <div className="flex justify-between text-emerald-600"><span>Delivery</span><span className="font-semibold">{shipping === 0 ? 'FREE' : fp(shipping)}</span></div>
              {discountAmount > 0 && <div className="flex justify-between text-red-500"><span>Discount</span><span className="font-semibold">−{fp(discountAmount)}</span></div>}
            </div>
            <div className="flex justify-between font-extrabold text-base text-ink border-t border-slate-100 pt-3 mb-4">
              <span>Total</span><span>{fp(total)}</span>
            </div>

            {/* Coupon */}
            <div className="flex gap-2">
              <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code" className="input-field flex-1 py-2 text-xs" />
              <button className="btn-outline text-xs py-2 shrink-0">Apply</button>
            </div>
            <div className="text-[11px] text-slate-400 text-center mt-3">🔒 256-bit SSL encrypted checkout</div>
          </div>
        </div>
      </div>
    </div>
  );
}
