import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { shippingAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const ManageShipping = () => {
  const toast = useToast();
  const { t } = useTranslation();
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ governorate: '', price: '' });

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { const { data } = await shippingAPI.getAllRates(); setRates(data.rates); } catch (err) {}
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.governorate || !form.price) return;
    try {
      await shippingAPI.createOrUpdate({ governorate: form.governorate, price: Number(form.price) });
      toast.success(t('admin.saveChanges'));
      setForm({ governorate: '', price: '' });
      load();
    } catch (err) { toast.error(t('admin.failed')); }
  };

  const handleDelete = async (id) => {
    if (!confirm(t('admin.deleteConfirm'))) return;
    try { await shippingAPI.delete(id); toast.success(t('admin.deleted')); load(); } catch (err) { toast.error(t('admin.failed')); }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">{t('admin.shippingRates')}</h1>
        <p className="text-gray-400 mt-1">{t('admin.shipping')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass p-6 rounded-2xl space-y-4 sticky top-8">
            <h3 className="font-semibold text-white">{t('admin.addRate')}</h3>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">{t('admin.governorate')}</label>
              <input type="text" value={form.governorate} onChange={e => setForm(p => ({...p, governorate: e.target.value}))} placeholder="e.g. القاهرة" className="input-dark" required />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">{t('admin.shippingCost')}</label>
              <input type="number" value={form.price} onChange={e => setForm(p => ({...p, price: e.target.value}))} placeholder="e.g. 70" className="input-dark" required />
            </div>
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2"><FiPlus /> {t('admin.saveChanges')}</button>
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="glass rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead><tr className="border-b border-white/5">
                <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('admin.governorate')}</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('admin.price')}</th>
                <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('admin.actions')}</th>
              </tr></thead>
              <tbody>
                {rates.map(r => (
                  <tr key={r._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4 text-sm text-white">{r.governorate}</td>
                    <td className="p-4 text-sm font-semibold text-primary">{r.price} EGP</td>
                    <td className="p-4"><div className="flex gap-2">
                      <button onClick={() => setForm({ governorate: r.governorate, price: r.price })} className="text-xs text-blue-400 hover:underline">{t('admin.editProduct').split(' ')[0]}</button>
                      <button onClick={() => handleDelete(r._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-all"><FiTrash2 className="w-4 h-4" /></button>
                    </div></td>
                  </tr>
                ))}
                {rates.length === 0 && <tr><td colSpan="3" className="p-8 text-center text-gray-500">{t('admin.noOrdersFound')}</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageShipping;
