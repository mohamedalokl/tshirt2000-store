import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useTranslation } from 'react-i18next';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';
import ProductCard from '../components/product/ProductCard';

const Wishlist = () => {
  const { items } = useWishlist();
  const { t } = useTranslation();

  if (items.length === 0) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center animate-fade-in">
        <div className="w-24 h-24 rounded-3xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center mx-auto mb-6">
          <FiHeart className="w-10 h-10 text-gray-400 dark:text-gray-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('wishlist.empty')}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{t('wishlist.emptySubtitle')}</p>
        <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
          <FiShoppingBag /> {t('wishlist.browseShop')}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <section className="relative py-12 bg-gradient-to-b from-primary/10 to-transparent transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white">{t('wishlist.title')}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{items.length} {t('wishlist.title')}</p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map(product => <ProductCard key={product._id} product={product} />)}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
