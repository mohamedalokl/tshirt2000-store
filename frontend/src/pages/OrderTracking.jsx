import { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';
import { useTranslation } from 'react-i18next';
import { FiPackage, FiClock, FiCheck, FiTruck, FiXCircle } from 'react-icons/fi';

const steps = ['pending', 'confirmed', 'shipped', 'delivered'];

const OrderTracking = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const { t } = useTranslation();

  const statusConfig = {
    pending:   { color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20',  icon: FiClock,   label: t('orderStatus.pending') },
    confirmed: { color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20',      icon: FiCheck,   label: t('orderStatus.confirmed') },
    shipped:   { color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20',  icon: FiTruck,   label: t('orderStatus.shipped') },
    delivered: { color: 'text-emerald-400',bg: 'bg-emerald-500/10 border-emerald-500/20',icon: FiCheck,   label: t('orderStatus.delivered') },
    rejected:  { color: 'text-red-400',    bg: 'bg-red-500/10 border-red-500/20',        icon: FiXCircle, label: t('orderStatus.rejected') },
  };

  useEffect(() => {
    orderAPI.getMy().then(({ data }) => { if (data.success) setOrders(data.orders); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div></div>;

  return (
    <div className="min-h-screen">
      <section className="relative py-12 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl font-black text-white">{t('orders.title')}</h1>
          <p className="text-gray-400 mt-1">{orders.length} {t('orders.title')}</p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {orders.length === 0 ? (
          <div className="text-center py-20 glass rounded-2xl">
            <FiPackage className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">{t('orders.noOrders')}</h3>
            <p className="text-gray-400">{t('orders.startShopping')}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => {
              const sc = statusConfig[order.status] || statusConfig.pending;
              const Icon = sc.icon;
              const isOpen = selected === order._id;
              const currentStep = steps.indexOf(order.status);
              return (
                <div key={order._id} className="glass rounded-2xl overflow-hidden animate-fade-in">
                  <button onClick={() => setSelected(isOpen ? null : order._id)} className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${sc.bg} border flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${sc.color}`} />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{order.orderNumber}</p>
                        <p className="text-sm text-gray-400">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`badge ${sc.bg} ${sc.color} border`}>{sc.label}</span>
                      <p className="text-lg font-bold text-primary mt-1">{order.grandTotal?.toLocaleString()} EGP</p>
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 border-t border-white/5 pt-6 space-y-6 animate-slide-down">
                      {order.status !== 'rejected' && (
                        <div className="flex items-center justify-between max-w-lg mx-auto">
                          {steps.map((step, i) => (
                            <div key={step} className="flex items-center">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${i <= currentStep ? 'bg-primary text-white' : 'bg-white/10 text-gray-500'}`}>{i + 1}</div>
                              {i < steps.length - 1 && <div className={`w-12 sm:w-20 h-1 mx-1 rounded ${i < currentStep ? 'bg-primary' : 'bg-white/10'}`}></div>}
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="space-y-3">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-4 glass-sm p-3 rounded-xl">
                            <div className="w-14 h-14 rounded-lg overflow-hidden bg-dark-100 flex-shrink-0">
                              <img src={item.image || 'https://placehold.co/100/1a1a2e/e31b23?text=P'} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-white truncate">{item.name}</p>
                              <p className="text-xs text-gray-400">{item.size} × {item.quantity}</p>
                            </div>
                            <span className="text-sm font-semibold text-primary">{(item.price * item.quantity).toLocaleString()} EGP</span>
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="glass-sm p-4 rounded-xl">
                          <p className="text-gray-400 mb-1">{t('orders.shipping')}</p>
                          <p className="text-white">{order.shippingAddress?.governorate}</p>
                          <p className="text-gray-400 text-xs">{order.shippingAddress?.street}</p>
                        </div>
                        <div className="glass-sm p-4 rounded-xl">
                          <p className="text-gray-400 mb-1">{t('orders.payment')}</p>
                          <p className="text-white">{order.paymentMethod === 'vodafone_cash' ? t('orders.vodafoneCash') : t('orders.instaPay')}</p>
                          <p className="text-gray-400 text-xs">{t('orders.subtotal')}{order.totalPrice?.toLocaleString()} + {t('orders.shippingLabel')}{order.shippingCost} EGP</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
