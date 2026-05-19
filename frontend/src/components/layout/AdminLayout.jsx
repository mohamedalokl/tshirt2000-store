import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { FiGrid, FiPackage, FiShoppingBag, FiTruck, FiCreditCard, FiUsers, FiLogOut, FiArrowLeft } from 'react-icons/fi';

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const links = [
    { path: '/admin', label: t('admin.dashboard'), icon: FiGrid, exact: true },
    { path: '/admin/products', label: t('admin.products'), icon: FiShoppingBag },
    { path: '/admin/orders', label: t('admin.orders'), icon: FiPackage },
    { path: '/admin/shipping', label: t('admin.shipping'), icon: FiTruck },
    { path: '/admin/payment', label: t('admin.payment'), icon: FiCreditCard },
    { path: '/admin/users', label: t('admin.users'), icon: FiUsers },
  ];

  const isActive = (path, exact) => exact ? location.pathname === path : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-dark-500 flex">
      <aside className="w-64 bg-dark-300 border-r border-white/5 fixed top-0 left-0 bottom-0 z-40 flex flex-col">
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-black text-white">T</div>
            <div>
              <h2 className="font-bold text-white text-sm">{t('admin.panel')}</h2>
              <p className="text-[10px] text-gray-400">{user?.name}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {links.map(link => {
            const Icon = link.icon;
            const active = isActive(link.path, link.exact);
            return (
              <Link key={link.path} to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${active ? 'bg-primary/10 text-primary border border-primary/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                <Icon className="w-5 h-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-all">
            <FiArrowLeft className="w-5 h-5" /> {t('admin.backToStore')}
          </Link>
          <button onClick={() => { logout(); navigate('/'); }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all">
            <FiLogOut className="w-5 h-5" /> {t('admin.logout')}
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
