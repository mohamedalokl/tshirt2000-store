import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook, FiUsers } from 'react-icons/fi';

const Footer = () => {
  const { t } = useTranslation();

  const categories = [
    { label: t('categories.tshirts'), slug: 't-shirts' },
    { label: t('categories.hoodies'), slug: 'hoodies' },
    { label: t('categories.caps'), slug: 'caps' },
    { label: t('categories.sweatshirts'), slug: 'sweatshirts' },
    { label: t('categories.accessories'), slug: 'accessories' },
  ];

  const quickLinks = [
    { to: '/', label: t('navbar.home') },
    { to: '/shop', label: t('navbar.shop') },
    { to: '/about', label: t('navbar.about') },
    { to: '/contact', label: t('navbar.contact') },
  ];

  return (
    <footer className="bg-gray-100 dark:bg-dark-300 border-t border-gray-200 dark:border-white/5 mt-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-black text-white text-lg">T</div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">T_Shirt 2000</h3>
                <p className="text-[10px] text-primary font-medium -mt-1">ZAMALEK STORE</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              {t('footer.description')}
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/share/g/1a52KqvFWT/" target="_blank" rel="noreferrer" title="Facebook Group" className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-white/5 border border-gray-300 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary hover:border-primary/30 transition-all duration-300">
                <FiUsers className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/share/1EG1EDjDir/" target="_blank" rel="noreferrer" title="Facebook Admin" className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-white/5 border border-gray-300 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary hover:border-primary/30 transition-all duration-300">
                <FiFacebook className="w-4 h-4" />
              </a>
             
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map(l => (
                <li key={l.to}><Link to={l.to} className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">{t('footer.categories')}</h4>
            <ul className="space-y-3">
              {categories.map(c => (
                <li key={c.slug}><Link to={`/shop?category=${c.slug}`} className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{c.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">{t('footer.contactInfo')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{t('contact.addressValue')}</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">01090996541</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-500">&copy; {new Date().getFullYear()} T_Shirt 2000 Store. {t('footer.allRights')}</p>
          <p className="text-xs text-gray-400 dark:text-gray-600">{t('footer.royalClub')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
