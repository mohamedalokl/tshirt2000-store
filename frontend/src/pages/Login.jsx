import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTranslation } from 'react-i18next';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const { t } = useTranslation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      if (data.success) {
        toast.success(`Welcome back, ${data.user.name}!`);
        navigate(data.user.role === 'admin' ? '/admin' : '/');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || t('login.loginFailed'));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(227,27,35,0.15),transparent_60%)]"></div>
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center font-black text-white text-2xl mx-auto mb-4 glow-red">T</div>
          <h1 className="text-3xl font-black text-white">{t('login.title')}</h1>
          <p className="text-gray-400 mt-1">{t('login.subtitle')}</p>
        </div>
        <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl space-y-5 animate-slide-up">
          <div>
            <label className="text-sm text-gray-400 mb-1.5 block">{t('login.email')}</label>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))}
                placeholder="your@email.com" className="input-dark !pl-12" required />
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1.5 block">{t('login.password')}</label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input type={showPass ? 'text' : 'password'} value={form.password}
                onChange={e => setForm(p => ({...p, password: e.target.value}))}
                placeholder="••••••••" className="input-dark !pl-12 !pr-12" required />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                {showPass ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? t('login.signingIn') : t('login.signIn')}
          </button>
          <p className="text-center text-sm text-gray-400">
            {t('login.noAccount')} <Link to="/register" className="text-primary hover:underline font-semibold">{t('login.register')}</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
