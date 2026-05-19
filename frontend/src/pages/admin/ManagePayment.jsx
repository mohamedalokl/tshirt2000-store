import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { paymentAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { FiSave } from 'react-icons/fi';

const ManagePayment = () => {
  const toast = useToast();
  const { t } = useTranslation();
  const [form, setForm] = useState({ vodafoneCashNumber: '', vodafoneCashName: '', instaPayNumber: '', instaPayName: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    paymentAPI.getInfo().then(({ data }) => {
      if (data.success && data.paymentInfo) setForm({
        vodafoneCashNumber: data.paymentInfo.vodafoneCashNumber || '',
        vodafoneCashName: data.paymentInfo.vodafoneCashName || '',
        instaPayNumber: data.paymentInfo.instaPayNumber || '',
        instaPayName: data.paymentInfo.instaPayName || '',
      });
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try { await paymentAPI.update(form); toast.success(t('admin.updateSettings')); } catch (err) { toast.error(t('admin.failed')); }
    setSaving(false);
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">{t('admin.paymentSettings')}</h1>
        <p className="text-gray-400 mt-1">{t('admin.payment')}</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div className="glass p-6 rounded-2xl space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">📱 Vodafone Cash</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">{t('admin.vodafoneCashNumber')}</label>
              <input type="text" value={form.vodafoneCashNumber} onChange={e => setForm(p => ({...p, vodafoneCashNumber: e.target.value}))} className="input-dark" placeholder="01xxxxxxxxx" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">{t('admin.vodafoneCashName')}</label>
              <input type="text" value={form.vodafoneCashName} onChange={e => setForm(p => ({...p, vodafoneCashName: e.target.value}))} className="input-dark" placeholder="Account holder name" />
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">💳 InstaPay</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">{t('admin.instaPayNumber')}</label>
              <input type="text" value={form.instaPayNumber} onChange={e => setForm(p => ({...p, instaPayNumber: e.target.value}))} className="input-dark" placeholder="01xxxxxxxxx" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">{t('admin.instaPayName')}</label>
              <input type="text" value={form.instaPayName} onChange={e => setForm(p => ({...p, instaPayName: e.target.value}))} className="input-dark" placeholder="Account holder name" />
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 disabled:opacity-50">
          <FiSave /> {saving ? t('admin.saving') : t('admin.saveChanges')}
        </button>
      </form>
    </div>
  );
};

export default ManagePayment;
