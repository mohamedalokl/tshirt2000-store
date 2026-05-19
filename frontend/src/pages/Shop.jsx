import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI } from '../services/api';
import ProductCard from '../components/product/ProductCard';
import { useTranslation } from 'react-i18next';
import { FiFilter } from 'react-icons/fi';

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

const Shop = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ current: 1, pages: 1, total: 0 });
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { value: '', label: t('categories.all') },
    { value: 't-shirts', label: t('categories.tshirts') },
    { value: 'hoodies', label: t('categories.hoodies') },
    { value: 'caps', label: t('categories.caps') },
    { value: 'sweatshirts', label: t('categories.sweatshirts') },
    { value: 'accessories', label: t('categories.accessories') },
  ];

  const sortOptions = [
    { value: 'newest', label: t('sort.newest') },
    { value: 'price_asc', label: t('sort.priceAsc') },
    { value: 'price_desc', label: t('sort.priceDesc') },
    { value: 'popular', label: t('sort.popular') },
  ];

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: searchParams.get('search') || '',
    size: searchParams.get('size') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'newest',
    page: 1,
  });

  useEffect(() => { loadProducts(); }, [filters]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.category) params.category = filters.category;
      if (filters.search) params.search = filters.search;
      if (filters.size) params.size = filters.size;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.sort) params.sort = filters.sort;
      params.page = filters.page;
      params.limit = 12;
      const { data } = await productAPI.getAll(params);
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const updateFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  const clearFilters = () => { setFilters({ category: '', search: '', size: '', minPrice: '', maxPrice: '', sort: 'newest', page: 1 }); setSearchParams({}); };
  const hasActiveFilters = filters.category || filters.size || filters.minPrice || filters.maxPrice;

  return (
    <div className="min-h-screen">
      <section className="relative py-16 bg-gradient-to-b from-primary/10 to-transparent transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-2">{t('shop.title')}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t('shop.subtitle')}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="glass p-6 sticky top-24 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white">{t('shop.filters')}</h3>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="text-xs text-primary hover:underline">{t('shop.clearAll')}</button>
                )}
              </div>

              <div>
                <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">{t('shop.category')}</label>
                <div className="space-y-1">
                  {categories.map(cat => (
                    <button key={cat.value} onClick={() => updateFilter('category', cat.value)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${filters.category === cat.value ? 'bg-primary/10 text-primary border border-primary/20' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'}`}>
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">{t('shop.size')}</label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map(s => (
                    <button key={s} onClick={() => updateFilter('size', filters.size === s ? '' : s)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filters.size === s ? 'bg-primary text-white shadow-md shadow-primary/30' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">{t('shop.priceRange')}</label>
                <div className="flex gap-2">
                  <input type="number" placeholder={t('shop.min')} value={filters.minPrice}
                    onChange={(e) => updateFilter('minPrice', e.target.value)} className="input-dark !py-2 !text-sm" />
                  <input type="number" placeholder={t('shop.max')} value={filters.maxPrice}
                    onChange={(e) => updateFilter('maxPrice', e.target.value)} className="input-dark !py-2 !text-sm" />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">{t('shop.search')}</label>
                <input type="text" placeholder={t('shop.searchProducts')} value={filters.search}
                  onChange={(e) => updateFilter('search', e.target.value)} className="input-dark !py-2 !text-sm" />
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6 gap-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">{pagination.total} {t('shop.productsFound')}</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden btn-glass !py-2 !px-3 text-sm flex items-center gap-2 text-gray-900 dark:text-white">
                  <FiFilter className="w-4 h-4" /> {t('shop.filters')}
                </button>
                <select value={filters.sort} onChange={(e) => updateFilter('sort', e.target.value)}
                  className="input-dark !py-2 !w-auto !text-sm cursor-pointer text-gray-900 dark:text-white">
                  {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => <div key={i} className="glass rounded-2xl h-80 loading-skeleton dark:bg-white/5 bg-gray-200"></div>)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 glass rounded-2xl">
                <p className="text-5xl mb-4">😔</p>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t('shop.noProducts')}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{t('shop.tryFilters')}</p>
                <button onClick={clearFilters} className="btn-primary">{t('shop.clearFilters')}</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {products.map(p => <ProductCard key={p._id} product={p} />)}
                </div>
                {pagination.pages > 1 && (
                  <div className="flex justify-center gap-2 mt-10">
                    {[...Array(pagination.pages)].map((_, i) => (
                      <button key={i} onClick={() => setFilters(p => ({ ...p, page: i + 1 }))}
                        className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${pagination.current === i + 1 ? 'bg-primary text-white shadow-[0_0_15px_rgba(227,27,35,0.4)]' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10'}`}>
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
