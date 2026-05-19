import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiShoppingBag, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import ProductCard from '../components/product/ProductCard';

const Home = () => {
  const { t, i18n } = useTranslation();
  const [featured, setFeatured] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const isRTL = i18n.language === 'ar';

  const heroSlides = [
    { title: t('hero.slide1.title'), subtitle: t('hero.slide1.subtitle'), desc: t('hero.slide1.desc'), cta: t('hero.slide1.cta'), bg: 'from-primary/90 via-dark-500/80 to-dark-500/90' },
    { title: t('hero.slide2.title'), subtitle: t('hero.slide2.subtitle'), desc: t('hero.slide2.desc'), cta: t('hero.slide2.cta'), bg: 'from-dark-500/90 via-primary/80 to-dark-500/90' },
    { title: t('hero.slide3.title'), subtitle: t('hero.slide3.subtitle'), desc: t('hero.slide3.desc'), cta: t('hero.slide3.cta'), bg: 'from-dark-500/90 via-dark-500/80 to-primary/90' },
  ];

  const categories = [
    { name: t('categories.tshirts'), slug: 't-shirts', icon: '👕', count: t('common.newArrivals') },
    { name: t('categories.hoodies'), slug: 'hoodies', icon: '🧥', count: t('common.bestSellers') },
    { name: t('categories.caps'), slug: 'caps', icon: '🧢', count: t('common.trending') },
    { name: t('categories.sweatshirts'), slug: 'sweatshirts', icon: '👔', count: t('common.popular') },
    { name: t('categories.accessories'), slug: 'accessories', icon: '⚽', count: t('common.new') },
  ];

  useEffect(() => {
    loadProducts();
    const interval = setInterval(() => setCurrentSlide(p => (p + 1) % heroSlides.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const loadProducts = async () => {
    try {
      const [featuredRes, bestRes] = await Promise.all([
        productAPI.getAll({ featured: 'true', limit: 8 }),
        productAPI.getAll({ sort: 'popular', limit: 8 })
      ]);
      setFeatured(featuredRes.data.products);
      setBestSellers(bestRes.data.products);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const slide = heroSlides[currentSlide];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center transition-all duration-1000 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518605368461-1ee7e53f0535?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center bg-no-repeat bg-fixed transform scale-105 animate-[pulse_20s_ease-in-out_infinite]"></div>
        <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg} mix-blend-multiply`}></div>
        <div className="absolute inset-0 bg-dark-500/50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(227,27,35,0.4),transparent_60%)] mix-blend-screen"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/30 rounded-full blur-[100px] animate-pulse mix-blend-screen"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
          <div className="max-w-2xl animate-fade-in" key={currentSlide}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 dark:bg-primary/20 backdrop-blur-md border border-white/20 dark:border-primary/30 text-white text-sm font-medium mb-6 animate-slide-up tracking-wider uppercase shadow-[0_0_15px_rgba(227,27,35,0.5)]">{slide.subtitle}</span>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 animate-slide-up drop-shadow-2xl" style={{animationDelay:'0.1s'}}>
              {slide.title.split(' ').map((w, i) => (
                <span key={i} className={i === slide.title.split(' ').length - 1 ? 'text-primary drop-shadow-[0_0_15px_rgba(227,27,35,0.8)]' : ''}>{w} </span>
              ))}
            </h1>
            <p className="text-lg text-gray-200 dark:text-gray-300 mb-8 max-w-lg animate-slide-up drop-shadow-md font-medium" style={{animationDelay:'0.2s'}}>{slide.desc}</p>
            <div className="flex gap-4 animate-slide-up" style={{animationDelay:'0.3s'}}>
              <Link to="/shop" className="btn-primary flex items-center gap-2 text-lg px-8 py-4 shadow-[0_0_20px_rgba(227,27,35,0.4)]">
                {slide.cta} <FiArrowRight className={isRTL ? 'rotate-180' : ''} />
              </Link>
              <Link to="/about" className="btn-glass flex items-center gap-2 px-8 py-4 bg-white/10 text-white hover:bg-white/20 border-white/20 font-bold">{t('navbar.about')}</Link>
            </div>
          </div>
          <div className="flex gap-2 mt-12">
            {heroSlides.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-500 shadow-md ${i === currentSlide ? 'w-12 bg-primary shadow-[0_0_10px_rgba(227,27,35,0.8)]' : 'w-6 bg-white/40 hover:bg-white/60'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-gray-50 dark:bg-dark-300 border-y border-gray-200 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: FiTruck, key: 'delivery' },
              { icon: FiShield, key: 'payment' },
              { icon: FiRefreshCw, key: 'returns' },
              { icon: FiShoppingBag, key: 'original' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-primary/10 border border-gray-300 dark:border-primary/20 flex items-center justify-center flex-shrink-0 transition-colors">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{t(`features.${f.key}.title`)}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{t(`features.${f.key}.desc`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="section-title mb-3">{t('common.shopByCategory').split(' ')[0]} <span className="text-primary">{t('common.shopByCategory').split(' ').slice(1).join(' ')}</span></h2>
          <p className="text-gray-500 dark:text-gray-400">{t('common.findPerfectGear')}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <Link to={`/shop?category=${cat.slug}`} key={cat.slug}
              className="glass glass-hover p-6 text-center group animate-slide-up" style={{animationDelay:`${i*0.1}s`}}>
              <span className="text-4xl block mb-3 group-hover:scale-125 transition-transform duration-500">{cat.icon}</span>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{cat.name}</h3>
              <span className="text-xs text-primary font-medium">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="section-title mb-2">{t('common.featuredProducts').split(' ')[0]} <span className="text-primary">{t('common.featuredProducts').split(' ').slice(1).join(' ')}</span></h2>
            <p className="text-gray-500 dark:text-gray-400">{t('common.handPicked')}</p>
          </div>
          <Link to="/shop" className="btn-glass flex items-center gap-2 text-sm text-gray-900 dark:text-white">{t('common.viewAll')} <FiArrowRight className={isRTL ? 'rotate-180' : ''} /></Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => <div key={i} className="glass rounded-2xl h-80 loading-skeleton dark:bg-white/5 bg-gray-200"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featured.map(product => <ProductCard key={product._id} product={product} />)}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="relative glass overflow-hidden rounded-3xl p-10 md:p-16 border-primary/20 shadow-[0_0_30px_rgba(227,27,35,0.1)]">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-100 dark:from-dark-400 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574629810360-7efbc5eaddd5?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10 dark:opacity-20 mix-blend-overlay"></div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="relative z-10 max-w-lg">
            <span className="badge bg-primary/10 dark:bg-primary/20 text-primary border border-primary/30 mb-4 text-sm px-4 py-1.5 shadow-[0_0_10px_rgba(227,27,35,0.3)]">🔥 {t('common.limitedOffer')}</span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">{t('common.saleTitle').split(' ')[0]} <span className="text-primary">{t('common.saleTitle').split(' ').slice(1).join(' ')}</span></h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg font-medium">{t('common.saleDesc')}</p>
            <Link to="/shop" className="btn-primary inline-flex items-center gap-2 shadow-[0_0_15px_rgba(227,27,35,0.3)]">{t('common.shopSale')} <FiArrowRight className={isRTL ? 'rotate-180' : ''} /></Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="section-title mb-2">{t('common.bestSellers').split(' ')[0]} <span className="text-primary">{t('common.bestSellers').split(' ').slice(1).join(' ')}</span></h2>
            <p className="text-gray-500 dark:text-gray-400">{t('common.mostLoved')}</p>
          </div>
          <Link to="/shop?sort=popular" className="btn-glass flex items-center gap-2 text-sm text-gray-900 dark:text-white">{t('common.viewAll')} <FiArrowRight className={isRTL ? 'rotate-180' : ''} /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestSellers.map(product => <ProductCard key={product._id} product={product} />)}
        </div>
      </section>
    </div>
  );
};

export default Home;
