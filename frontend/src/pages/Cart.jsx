import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { shippingAPI } from '../services/api';
import { useTranslation } from 'react-i18next';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';

const Cart = () => {
  const { items, removeItem, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const [rates, setRates] = useState([]);
  const [selectedGov, setSelectedGov] = useState('');
  const [shippingCost, setShippingCost] = useState(0);
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  useEffect(() => {
    shippingAPI.getRates().then(({ data }) => { if (data.success) setRates(data.rates); }).catch(() => {});
  }, []);

  useEffect(() => {
    const rate = rates.find(r => r.governorate === selectedGov);
    setShippingCost(rate ? rate.price : 0);
  }, [selectedGov, rates]);

  if (items.length === 0) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center animate-fade-in">
        <div className="w-24 h-24 rounded-3xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center mx-auto mb-6">
          <FiShoppingBag className="w-10 h-10 text-gray-400 dark:text-gray-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('cart.emptyTitle')}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{t('cart.emptySubtitle')}</p>
        <Link to="/shop" className="btn-primary inline-flex items-center gap-2">{t('cart.startShopping')} <FiArrowRight className={isRTL ? 'rotate-180' : ''} /></Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <section className="relative py-12 bg-gradient-to-b from-primary/10 to-transparent transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white">{t('cart.title')}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{totalItems} {t('cart.itemsInCart')}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, idx) => (
              <div key={`${item.product}-${item.size}-${item.color}`} className="glass p-4 sm:p-6 rounded-2xl flex gap-4 sm:gap-6 animate-fade-in" style={{ animationDelay: `${idx * 0.05}s` }}>
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0 bg-gray-200 dark:bg-dark-100">
                  <img src={item.image || 'https://placehold.co/200x200/1a1a2e/e31b23?text=Product'} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.product}`} className="font-semibold text-gray-900 dark:text-white hover:text-primary transition-colors line-clamp-1">{item.name}</Link>
                  <div className="flex gap-3 mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {item.size && <span>{t('cart.size')}: <span className="text-gray-900 dark:text-white">{item.size}</span></span>}
                    {item.color && <span>{t('cart.color')}: <span className="text-gray-900 dark:text-white">{item.color}</span></span>}
                  </div>
                  <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
                    <div className="flex items-center glass-sm overflow-hidden">
                      <button onClick={() => updateQuantity(item.product, item.size, item.color, item.quantity - 1)} className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-white/5 text-gray-900 dark:text-white transition-all"><FiMinus className="w-4 h-4" /></button>
                      <span className="px-4 py-2 font-semibold text-gray-900 dark:text-white text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product, item.size, item.color, Math.min(item.stock, item.quantity + 1))} className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-white/5 text-gray-900 dark:text-white transition-all"><FiPlus className="w-4 h-4" /></button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-primary text-lg">{(item.price * item.quantity).toLocaleString()} EGP</span>
                      <button onClick={() => removeItem(item.product, item.size, item.color)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-all">
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <button onClick={clearCart} className="text-sm text-red-600 dark:text-red-400 hover:text-red-500 dark:hover:text-red-300 transition-colors mt-2">{t('cart.clearCart')}</button>
          </div>

          <div className="lg:col-span-1">
            <div className="glass p-6 rounded-2xl sticky top-24 space-y-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('cart.orderSummary')}</h3>
              <div>
                <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">{t('cart.shippingGovernorate')}</label>
                <select value={selectedGov} onChange={(e) => setSelectedGov(e.target.value)} className="input-dark cursor-pointer text-gray-900 dark:text-white">
                  <option value="">{t('cart.selectGovernorate')}</option>
                  {rates.map(r => <option key={r._id} value={r.governorate}>{r.governorate} — {r.price} EGP</option>)}
                </select>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>{t('cart.subtotal')} ({totalItems})</span><span className="text-gray-900 dark:text-white">{totalPrice.toLocaleString()} EGP</span></div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>{t('cart.shipping')}</span><span className="text-gray-900 dark:text-white">{selectedGov ? `${shippingCost} EGP` : t('cart.selectGovFirst')}</span></div>
                <div className="border-t border-gray-200 dark:border-white/10 pt-3 flex justify-between"><span className="font-semibold text-gray-900 dark:text-white text-lg">{t('cart.total')}</span><span className="font-black text-primary text-xl">{(totalPrice + shippingCost).toLocaleString()} EGP</span></div>
              </div>
              <Link to="/checkout" state={{ shippingCost, governorate: selectedGov }} className="btn-primary w-full text-center flex items-center justify-center gap-2">
                {t('cart.proceedCheckout')} <FiArrowRight className={isRTL ? 'rotate-180' : ''} />
              </Link>
              <Link to="/shop" className="block text-center text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{t('cart.continueShopping')}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
