import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTranslation } from 'react-i18next';
import { FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, FiSearch, FiLogOut, FiPackage, FiSettings, FiSun, FiMoon, FiGlobe } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const { isDarkMode, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  const navLinks = [
    { path: '/', label: t('navbar.home') },
    { path: '/shop', label: t('navbar.shop') },
    { path: '/about', label: t('navbar.about') },
    { path: '/contact', label: t('navbar.contact') },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 dark:bg-dark-500/90 backdrop-blur-xl shadow-2xl shadow-black/5 dark:shadow-black/20 border-b border-gray-200 dark:border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-black text-white text-lg group-hover:glow-red transition-all duration-300">T</div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">T_Shirt 2000</h1>
              <p className="text-[10px] text-primary font-medium -mt-1">ZAMALEK STORE</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link key={link.path} to={link.path}
                className={`text-sm font-medium transition-all duration-300 hover:text-primary ${location.pathname === link.path ? 'text-primary' : 'text-gray-600 dark:text-white/70'}`}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <form onSubmit={handleSearch} className="relative">
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..." className="w-48 lg:w-56 bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-full px-4 py-2 pl-10 text-sm text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 focus:w-64 transition-all duration-300" />
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            </form>

            <button onClick={toggleLanguage} className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-white/70 hover:text-primary transition-all duration-300 relative flex items-center font-bold text-xs uppercase">
              <FiGlobe className="w-4 h-4 mr-1" /> {language === 'en' ? 'AR' : 'EN'}
            </button>

            <button onClick={toggleTheme} className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-white/70 hover:text-primary transition-all duration-300 relative">
              {isDarkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
            </button>

            <Link to="/wishlist" className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-white/70 hover:text-primary transition-all duration-300 relative">
              <FiHeart className="w-5 h-5" />
            </Link>

            <Link to="/cart" className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-white/70 hover:text-primary transition-all duration-300 relative">
              <FiShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[10px] font-bold text-white animate-scale-in">{totalItems}</span>
              )}
            </Link>

            {user ? (
              <div className="relative">
                <button onClick={() => setUserMenu(!userMenu)} className="flex items-center gap-2 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 transition-all duration-300">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">{user.name[0]}</span>
                  </div>
                  <span className="hidden lg:block text-sm text-gray-700 dark:text-white/80">{user.name.split(' ')[0]}</span>
                </button>
                {userMenu && (
                  <div className="absolute right-0 top-full mt-2 w-56 glass rounded-xl shadow-2xl p-2 animate-slide-down">
                    <div className="px-3 py-2 border-b border-gray-200 dark:border-white/10 mb-1">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                    </div>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setUserMenu(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white transition-colors">
                        <FiSettings className="w-4 h-4" /> {t('navbar.admin')}
                      </Link>
                    )}
                    <Link to="/orders" onClick={() => setUserMenu(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white transition-colors">
                      <FiPackage className="w-4 h-4" /> {t('navbar.orders')}
                    </Link>
                    <button onClick={() => { logout(); setUserMenu(false); navigate('/'); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-500/10 text-sm text-red-500 dark:text-red-400 transition-colors">
                      <FiLogOut className="w-4 h-4" /> {t('navbar.logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary !py-2 !px-5 text-sm">{t('navbar.login')}</Link>
            )}
          </div>

          <button className="md:hidden p-2 text-gray-900 dark:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 dark:bg-dark-500/95 backdrop-blur-xl border-t border-gray-200 dark:border-white/5 animate-slide-down">
          <div className="px-4 py-4 space-y-2">
            <div className="flex gap-2 mb-4 justify-center border-b border-gray-200 dark:border-white/10 pb-4">
              <button onClick={toggleLanguage} className="flex-1 py-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white font-bold flex items-center justify-center gap-2 text-sm uppercase">
                <FiGlobe /> {language === 'en' ? 'AR' : 'EN'}
              </button>
              <button onClick={toggleTheme} className="flex-1 py-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white flex items-center justify-center gap-2 text-sm">
                {isDarkMode ? <><FiSun /> Light</> : <><FiMoon /> Dark</>}
              </button>
            </div>
            
            <form onSubmit={handleSearch} className="relative mb-4">
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..." className="input-dark !rounded-full !pl-10" />
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            </form>
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${location.pathname === link.path ? 'bg-primary/10 text-primary' : 'text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/5'}`}>
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-white/10">
              <Link to="/cart" onClick={() => setMobileOpen(false)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-800 dark:text-white/80 text-sm">
                <FiShoppingCart className="w-4 h-4" /> Cart {totalItems > 0 && `(${totalItems})`}
              </Link>
              <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-800 dark:text-white/80 text-sm">
                <FiHeart className="w-4 h-4" /> Wishlist
              </Link>
            </div>
            {user ? (
              <div className="pt-2 border-t border-gray-200 dark:border-white/10 space-y-2">
                {isAdmin && <Link to="/admin" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/5"><FiSettings className="inline w-4 h-4 mr-2" />{t('navbar.admin')}</Link>}
                <Link to="/orders" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/5"><FiPackage className="inline w-4 h-4 mr-2" />{t('navbar.orders')}</Link>
                <button onClick={() => { logout(); navigate('/'); setMobileOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-sm text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10">
                  <FiLogOut className="inline w-4 h-4 mr-2" />{t('navbar.logout')}
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block text-center btn-primary mt-2">{t('navbar.login')}</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
