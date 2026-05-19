import { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { useTranslation } from 'react-i18next';
import { FiPhone, FiMapPin, FiSend, FiUsers, FiFacebook } from 'react-icons/fi';

const ContactUs = () => {
  const toast = useToast();
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(t('contact.successMsg'));
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen">
      <section className="relative py-20 bg-gradient-to-b from-primary/10 to-transparent transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="badge bg-primary/10 text-primary border border-primary/20 mb-4">{t('navbar.contact')}</span>
          <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-4">{t('contact.title').split(' ').slice(0, -1).join(' ')} <span className="text-primary">{t('contact.title').split(' ').at(-1)}</span></h1>
          <p className="text-gray-600 dark:text-gray-400">{t('contact.subtitle')}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="glass p-6 rounded-2xl flex items-start gap-4 group hover:border-primary/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-all">
                <FiPhone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t('contact.phone')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1" dir="ltr">01090996541</p>
              </div>
            </div>
            
            <div className="glass p-6 rounded-2xl flex items-start gap-4 group hover:border-primary/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-all">
                <FiMapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t('contact.address')}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{t('contact.addressValue')}</p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">{t('contact.followUs')}</h3>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/share/g/1a52KqvFWT/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary hover:border-primary/30 transition-all">
                  <FiUsers className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/share/1EG1EDjDir/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary hover:border-primary/30 transition-all">
                  <FiFacebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl space-y-5">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('contact.sendMessage')}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('contact.name')}</label>
                  <input type="text" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} className="input-dark" required />
                </div>
                <div>
                  <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('contact.email')}</label>
                  <input type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} className="input-dark" required />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('contact.subject')}</label>
                <input type="text" value={form.subject} onChange={e => setForm(p => ({...p, subject: e.target.value}))} className="input-dark" required />
              </div>
              <div>
                <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">{t('contact.message')}</label>
                <textarea value={form.message} onChange={e => setForm(p => ({...p, message: e.target.value}))} rows="5" className="input-dark resize-none" required></textarea>
              </div>
              <button type="submit" className="btn-primary flex items-center gap-2"><FiSend /> {t('contact.send')}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
