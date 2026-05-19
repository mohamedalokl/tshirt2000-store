import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiHome, FiShoppingBag, FiShoppingCart, FiHeart, FiUser } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const BottomNav = () => {
  const location = useLocation();
  const { totalItems } = useCart();
  const { user } = useAuth();
  const { t } = useTranslation();

  const navItems = [
    { path: '/', icon: FiHome, label: t('navbar.home') },
    { path: '/shop', icon: FiShoppingBag, label: t('navbar.shop') },
    { path: '/cart', icon: FiShoppingCart, label: t('navbar.cart'), badge: totalItems },
    { path: '/wishlist', icon: FiHeart, label: t('navbar.wishlist') },
    { path: user ? '/orders' : '/login', icon: FiUser, label: user ? t('navbar.orders') : t('navbar.login') },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-dark-500/90 backdrop-blur-xl border-t border-gray-200 dark:border-white/5 pb-safe">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/orders' && location.pathname.startsWith('/admin'));
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-300 ${
                isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
                {item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-primary rounded-full flex items-center justify-center text-[9px] font-bold text-white animate-scale-in">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium truncate w-full text-center px-1">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
