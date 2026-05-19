import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useTranslation } from 'react-i18next';
import { orderAPI, paymentAPI, shippingAPI } from '../services/api';
import { FiUpload, FiCheck, FiCopy } from 'react-icons/fi';

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { t } = useTranslation();
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [screenshot, setScreenshot] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [form, setForm] = useState({
    name: '', phone: '', street: '', city: '',
    governorate: location.state?.governorate || '',
    paymentMethod: 'vodafone_cash'
  });

  const shippingCost = location.state?.shippingCost || 0;

  useEffect(() => {
    if (items.length === 0 && !orderPlaced) navigate('/cart');
    Promise.all([paymentAPI.getInfo(), shippingAPI.getRates()]).then(([pRes, sRes]) => {
      if (pRes.data.success) setPaymentInfo(pRes.data.paymentInfo);
      if (sRes.data.success) setRates(sRes.data.rates);
    }).catch(() => {});
  }, []);

  const currentShipping = rates.find(r => r.governorate === form.governorate)?.price || shippingCost;

  const handleScreenshot = (e) => {
    const file = e.target.files[0];
    if (file) { setScreenshot(file); setScreenshotPreview(URL.createObjectURL(file)); }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success(t('checkout.copied'));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.street || !form.governorate) { toast.error(t('checkout.fillAllFields')); return; }
    if (!screenshot) { toast.error(t('checkout.uploadPaymentProof')); return; }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('items', JSON.stringify(items.map(i => ({ product: i.product, name: i.name, image: i.image, price: i.price, size: i.size, color: i.color, quantity: i.quantity }))));
      formData.append('shippingAddress', JSON.stringify({ name: form.name, phone: form.phone, street: form.street, city: form.city, governorate: form.governorate }));
      formData.append('paymentMethod', form.paymentMethod);
      formData.append('shippingCost', currentShipping);
      formData.append('screenshot', screenshot);
      const { data } = await orderAPI.create(formData);
      if (data.success) {
        setOrderPlaced(true);
        setOrderNumber(data.order.orderNumber);
        clearCart();
        toast.success(t('checkout.orderSuccess'));
      }
    } catch (err) { toast.error(err.response?.data?.message || t('checkout.orderFailed')); }
    setLoading(false);
  };

  if (orderPlaced) return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass p-10 rounded-3xl text-center max-w-md w-full animate-scale-in">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
          <FiCheck className="w-10 h-10 text-emerald-500 dark:text-emerald-400" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2">{t('checkout.orderPlaced')}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{t('checkout.orderReceived')}</p>
        <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl mb-6 border border-gray-200 dark:border-white/10">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('checkout.orderNumber')}</p>
          <p className="text-xl font-bold text-primary">{orderNumber}</p>
        </div>
        <div className="flex gap-3">
          <Link to="/orders" className="flex-1 btn-primary text-center">{t('checkout.trackOrder')}</Link>
          <Link to="/shop" className="flex-1 btn-outline text-center">{t('checkout.continueShopping')}</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <section className="relative py-12 bg-gradient-to-b from-primary/10 to-transparent transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white">{t('checkout.title')}</h1>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Info */}
            <div className="glass p-6 rounded-2xl space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('checkout.shippingInfo')}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('checkout.fullName')}</label>
                  <input type="text" value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} className="input-dark" required /></div>
                <div><label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('checkout.phone')}</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm(p => ({ ...p, phone: e.target.value }))} className="input-dark" required /></div>
                <div className="sm:col-span-2"><label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('checkout.streetAddress')}</label>
                  <input type="text" value={form.street} onChange={(e) => setForm(p => ({ ...p, street: e.target.value }))} className="input-dark" required /></div>
                <div><label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('checkout.city')}</label>
                  <input type="text" value={form.city} onChange={(e) => setForm(p => ({ ...p, city: e.target.value }))} className="input-dark" /></div>
                <div><label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('checkout.governorate')}</label>
                  <select value={form.governorate} onChange={(e) => setForm(p => ({ ...p, governorate: e.target.value }))} className="input-dark cursor-pointer text-gray-900 dark:text-white" required>
                    <option value="">{t('checkout.select')}</option>
                    {rates.map(r => <option key={r._id} value={r.governorate}>{r.governorate} — {r.price} EGP</option>)}
                  </select></div>
              </div>
            </div>

            {/* Payment */}
            <div className="glass p-6 rounded-2xl space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('checkout.payment')}</h3>
              <div className="flex gap-3">
                {[{ val: 'vodafone_cash', label: 'Vodafone Cash' }, { val: 'instapay', label: 'InstaPay' }].map(m => (
                  <button key={m.val} type="button" onClick={() => setForm(p => ({ ...p, paymentMethod: m.val }))}
                    className={`flex-1 p-4 rounded-xl text-sm font-semibold transition-all ${form.paymentMethod === m.val ? 'bg-primary/10 text-primary border-2 border-primary/30 shadow-[0_0_15px_rgba(227,27,35,0.2)]' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-2 border-transparent'}`}>
                    {m.label}
                  </button>
                ))}
              </div>

              {paymentInfo && (
                <div className="bg-gray-50 dark:bg-white/5 p-5 rounded-xl space-y-3 border border-gray-200 dark:border-white/10">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{t('checkout.transferDetails')}</h4>
                  {form.paymentMethod === 'vodafone_cash' ? (
                    <>
                      <div className="flex items-center justify-between"><span className="text-sm text-gray-600 dark:text-gray-400">{t('checkout.number')}</span>
                        <div className="flex items-center gap-2"><span className="font-mono text-gray-900 dark:text-white">{paymentInfo.vodafoneCashNumber}</span>
                          <button type="button" onClick={() => copyToClipboard(paymentInfo.vodafoneCashNumber)} className="text-primary hover:text-primary-400"><FiCopy className="w-4 h-4" /></button></div></div>
                      <div className="flex items-center justify-between"><span className="text-sm text-gray-600 dark:text-gray-400">{t('checkout.name')}</span><span className="text-gray-900 dark:text-white">{paymentInfo.vodafoneCashName}</span></div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between"><span className="text-sm text-gray-600 dark:text-gray-400">{t('checkout.number')}</span>
                        <div className="flex items-center gap-2"><span className="font-mono text-gray-900 dark:text-white">{paymentInfo.instaPayNumber}</span>
                          <button type="button" onClick={() => copyToClipboard(paymentInfo.instaPayNumber)} className="text-primary hover:text-primary-400"><FiCopy className="w-4 h-4" /></button></div></div>
                      <div className="flex items-center justify-between"><span className="text-sm text-gray-600 dark:text-gray-400">{t('checkout.name')}</span><span className="text-gray-900 dark:text-white">{paymentInfo.instaPayName}</span></div>
                    </>
                  )}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-white/10">
                    <span className="text-sm text-gray-600 dark:text-gray-400">{t('checkout.amountToTransfer')}</span>
                    <span className="font-bold text-primary text-lg">{(totalPrice + currentShipping).toLocaleString()} EGP</span>
                  </div>
                </div>
              )}

              <div>
                <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">{t('checkout.uploadScreenshot')}</label>
                <label className="flex flex-col items-center justify-center w-full h-40 bg-gray-50 dark:bg-white/5 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-white/10 transition-all border-2 border-dashed border-gray-300 dark:border-white/10 hover:border-primary/30">
                  {screenshotPreview ? (
                    <img src={screenshotPreview} alt="Screenshot" className="h-full object-contain rounded-lg p-2" />
                  ) : (
                    <div className="text-center"><FiUpload className="w-8 h-8 text-gray-400 dark:text-gray-500 mx-auto mb-2" /><p className="text-sm text-gray-500 dark:text-gray-400">{t('checkout.clickToUpload')}</p></div>
                  )}
                  <input type="file" accept="image/*" onChange={handleScreenshot} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="glass p-6 rounded-2xl sticky top-24 space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('checkout.orderSummary')}</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {items.map(item => (
                  <div key={`${item.product}-${item.size}-${item.color}`} className="flex gap-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200 dark:bg-dark-100">
                      <img src={item.image || 'https://placehold.co/100x100/1a1a2e/e31b23?text=P'} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 dark:text-white truncate">{item.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{item.size} {item.color && `• ${item.color}`} × {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-primary whitespace-nowrap">{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 dark:border-white/10 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>{t('checkout.subtotal')}</span><span className="text-gray-900 dark:text-white">{totalPrice.toLocaleString()} EGP</span></div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>{t('checkout.shipping')}</span><span className="text-gray-900 dark:text-white">{currentShipping} EGP</span></div>
                <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-white/10"><span className="font-bold text-gray-900 dark:text-white text-lg">{t('checkout.total')}</span><span className="font-black text-primary text-xl">{(totalPrice + currentShipping).toLocaleString()} EGP</span></div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> {t('checkout.processing')}</> : <><FiCheck /> {t('checkout.confirmOrder')}</>}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
