import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTranslation } from 'react-i18next';
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error(t('register.passwordMinChars')); return; }
    setLoading(true);
    try {
      const data = await register(form.name, form.email, form.password, form.phone);
      if (data.success) { toast.success(t('register.accountCreated')); navigate('/'); }
    } catch (err) { toast.error(err.response?.data?.message || t('register.registrationFailed')); }
    setLoading(false);
  };

  const fields = [
    { key: 'name', label: t('register.fullName'), type: 'text', icon: FiUser, placeholder: 'John Doe' },
    { key: 'email', label: t('register.email'), type: 'email', icon: FiMail, placeholder: 'your@email.com' },
    { key: 'phone', label: t('register.phone'), type: 'tel', icon: FiPhone, placeholder: '01xxxxxxxxx' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(227,27,35,0.15),transparent_60%)]"></div>
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center font-black text-white text-2xl mx-auto mb-4 glow-red">T</div>
          <h1 className="text-3xl font-black text-white">{t('register.title')}</h1>
          <p className="text-gray-400 mt-1">{t('register.subtitle')}</p>
        </div>
        <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl space-y-4 animate-slide-up">
          {fields.map(f => (
            <div key={f.key}>
              <label className="text-sm text-gray-400 mb-1.5 block">{f.label}</label>
              <div className="relative">
                <f.icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input type={f.type} value={form[f.key]} onChange={e => setForm(p => ({...p, [f.key]: e.target.value}))}
                  placeholder={f.placeholder} className="input-dark !pl-12" required={f.key !== 'phone'} />
              </div>
            </div>
          ))}
          <div>
            <label className="text-sm text-gray-400 mb-1.5 block">{t('register.password')}</label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input type={showPass ? 'text' : 'password'} value={form.password}
                onChange={e => setForm(p => ({...p, password: e.target.value}))}
                placeholder={t('register.minChars')} className="input-dark !pl-12 !pr-12" required />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                {showPass ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? t('register.creating') : t('register.createAccount')}
          </button>
          <p className="text-center text-sm text-gray-400">
            {t('register.alreadyAccount')} <Link to="/login" className="text-primary hover:underline font-semibold">{t('register.signIn')}</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
