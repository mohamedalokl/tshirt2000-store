import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productAPI, reviewAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useTranslation } from 'react-i18next';
import ProductCard from '../components/product/ProductCard';
import { FiHeart, FiShoppingCart, FiStar, FiMinus, FiPlus, FiChevronLeft, FiChevronRight, FiZoomIn } from 'react-icons/fi';

const ProductDetails = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const { addItem } = useCart();
  const { user } = useAuth();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const toast = useToast();
  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const isRTL = i18n.language === 'ar';

  useEffect(() => { loadProduct(); window.scrollTo(0, 0); }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const [prodRes, simRes, revRes] = await Promise.all([
        productAPI.getOne(id), productAPI.getSimilar(id), reviewAPI.getForProduct(id)
      ]);
      setProduct(prodRes.data.product);
      setSimilar(simRes.data.products);
      setReviews(revRes.data.reviews);
      setAvgRating(revRes.data.averageRating);
      if (prodRes.data.product.sizes?.length) setSelectedSize(prodRes.data.product.sizes[0]);
      if (prodRes.data.product.colors?.length) setSelectedColor(prodRes.data.product.colors[0].name);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) { toast.warning(t('toast.selectSize')); return; }
    addItem(product, quantity, selectedSize, selectedColor);
    toast.success(t('toast.addedToCart'));
  };

  const handleWishlist = async () => {
    if (!user) { toast.warning(t('toast.loginFirst')); return; }
    if (isInWishlist(product._id)) {
      await removeFromWishlist(product._id);
      toast.info(t('toast.removedFromWishlist'));
    } else {
      await addToWishlist(product._id);
      toast.success(t('toast.addedToWishlist'));
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) { toast.warning(t('toast.loginToReview')); return; }
    setSubmitting(true);
    try {
      await reviewAPI.create({ productId: id, ...reviewForm });
      toast.success(t('toast.reviewSubmitted'));
      setReviewForm({ rating: 5, comment: '' });
      const revRes = await reviewAPI.getForProduct(id);
      setReviews(revRes.data.reviews);
      setAvgRating(revRes.data.averageRating);
    } catch (err) { toast.error(t('toast.reviewFailed')); }
    setSubmitting(false);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div></div>;
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center"><p className="text-5xl mb-4">😔</p><h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('product.productNotFound')}</h2>
        <Link to="/shop" className="btn-primary mt-4 inline-block">{t('product.backToShop')}</Link></div>
    </div>
  );

  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const finalPrice = hasDiscount ? product.discountPrice : product.price;
  const inWishlist = user && isInWishlist(product._id);
  const images = product.images?.length ? product.images : [{ url: 'https://placehold.co/800x800/1a1a2e/e31b23?text=Product' }];

  const tabs = [
    { key: 'description', label: t('product.description') },
    { key: 'reviews', label: `${t('product.reviews')} (${reviews.length})` },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
          <Link to="/" className="hover:text-primary transition-colors">{t('navbar.home')}</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">{t('navbar.shop')}</Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative glass rounded-2xl overflow-hidden aspect-square cursor-zoom-in group" onClick={() => setZoomed(!zoomed)}>
              <img src={images[selectedImage]?.url} alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-500 ${zoomed ? 'scale-150' : 'group-hover:scale-105'}`} />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/40 dark:bg-black/40 backdrop-blur-sm flex items-center justify-center text-gray-800 dark:text-white/70">
                <FiZoomIn className="w-5 h-5" />
              </div>
              {images.length > 1 && (
                <>
                  <button onClick={(e) => { e.stopPropagation(); setSelectedImage(p => p > 0 ? p - 1 : images.length - 1); }}
                    className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/40 dark:bg-black/40 backdrop-blur-sm flex items-center justify-center text-gray-800 dark:text-white hover:bg-primary dark:hover:bg-primary transition-all`}>
                    <FiChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); setSelectedImage(p => p < images.length - 1 ? p + 1 : 0); }}
                    className={`absolute ${isRTL ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/40 dark:bg-black/40 backdrop-blur-sm flex items-center justify-center text-gray-800 dark:text-white hover:bg-primary dark:hover:bg-primary transition-all`}>
                    <FiChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${i === selectedImage ? 'border-primary' : 'border-gray-200 dark:border-white/10 opacity-60 hover:opacity-100'}`}>
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <span className="badge bg-primary/10 text-primary border border-primary/20 mb-3">{product.category}</span>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-3">{product.name}</h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className={`w-5 h-5 ${i < Math.round(avgRating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-600'}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">({reviews.length} {t('product.reviews')})</span>
                <span className="text-sm text-gray-400 dark:text-gray-500">•</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{product.soldCount} {t('product.sold')}</span>
              </div>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-black text-primary">{finalPrice} EGP</span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-gray-500 line-through">{product.price} EGP</span>
                  <span className="badge bg-primary/20 text-primary border border-primary/30">-{Math.round((1 - product.discountPrice / product.price) * 100)}%</span>
                </>
              )}
            </div>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{product.description}</p>

            {product.sizes?.length > 0 && (
              <div>
                <label className="text-sm font-semibold text-gray-900 dark:text-white mb-3 block">{t('product.size')}</label>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(s => (
                    <button key={s} onClick={() => setSelectedSize(s)}
                      className={`w-14 h-14 rounded-xl font-semibold text-sm transition-all ${selectedSize === s ? 'bg-primary text-white glow-red-sm shadow-[0_0_10px_rgba(227,27,35,0.4)]' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-primary/30 hover:text-gray-900 dark:hover:text-white'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors?.length > 0 && (
              <div>
                <label className="text-sm font-semibold text-gray-900 dark:text-white mb-3 block">{t('product.color')}: <span className="text-primary">{selectedColor}</span></label>
                <div className="flex gap-3">
                  {product.colors.map(c => (
                    <button key={c.name} onClick={() => setSelectedColor(c.name)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === c.name ? 'border-primary scale-110 shadow-md shadow-primary/30' : 'border-gray-200 dark:border-white/20 hover:border-gray-400 dark:hover:border-white/40'}`}
                      style={{ backgroundColor: c.hex }} title={c.name} />
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="text-sm font-semibold text-gray-900 dark:text-white mb-3 block">{t('product.quantity')}</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center glass-sm overflow-hidden">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-white/5 text-gray-900 dark:text-white transition-all"><FiMinus /></button>
                  <span className="px-5 py-3 font-semibold text-gray-900 dark:text-white min-w-[50px] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-white/5 text-gray-900 dark:text-white transition-all"><FiPlus /></button>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{product.stock} {t('product.available')}</span>
              </div>
            </div>

            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${product.isAvailable ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20' : 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/20'}`}>
              <span className={`w-2 h-2 rounded-full ${product.isAvailable ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-red-500 dark:bg-red-400'}`}></span>
              {product.isAvailable ? t('product.inStock') : t('product.outOfStock')}
            </div>

            <div className="flex gap-3 pt-4">
              <button onClick={handleAddToCart} disabled={!product.isAvailable}
                className="flex-1 btn-primary flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed">
                <FiShoppingCart className="w-5 h-5" /> {t('product.addToCart')}
              </button>
              <button onClick={handleWishlist}
                className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${inWishlist ? 'bg-primary text-white shadow-[0_0_10px_rgba(227,27,35,0.4)]' : 'glass glass-hover text-gray-600 dark:text-gray-400 hover:text-primary'}`}>
                <FiHeart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex gap-1 border-b border-gray-200 dark:border-white/10 mb-8">
            {tabs.map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-3 text-sm font-semibold transition-all border-b-2 capitalize ${activeTab === tab.key ? 'border-primary text-primary' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}>
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="glass p-8 rounded-2xl"><p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">{product.description}</p></div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="glass p-6 rounded-2xl flex items-center gap-8 flex-wrap">
                <div className="text-center">
                  <p className="text-5xl font-black text-primary">{avgRating}</p>
                  <div className="flex gap-1 mt-1 justify-center">
                    {[...Array(5)].map((_, i) => <FiStar key={i} className={`w-4 h-4 ${i < Math.round(avgRating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-600'}`} />)}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{reviews.length} {t('product.reviews')}</p>
                </div>
              </div>

              {user && (
                <form onSubmit={handleReview} className="glass p-6 rounded-2xl space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{t('product.writeReview')}</h3>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button key={star} type="button" onClick={() => setReviewForm(p => ({ ...p, rating: star }))}>
                        <FiStar className={`w-7 h-7 ${star <= reviewForm.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-600'}`} />
                      </button>
                    ))}
                  </div>
                  <textarea value={reviewForm.comment} onChange={(e) => setReviewForm(p => ({ ...p, comment: e.target.value }))}
                    placeholder={t('product.shareThoughts')} className="input-dark h-24 resize-none" required />
                  <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-50">
                    {submitting ? t('product.submitting') : t('product.submitReview')}
                  </button>
                </form>
              )}

              <div className="space-y-4">
                {reviews.map(r => (
                  <div key={r._id} className="glass p-5 rounded-2xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center font-bold text-primary text-sm">{r.user?.name?.[0] || '?'}</div>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white text-sm">{r.user?.name || 'User'}</p>
                          <p className="text-xs text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => <FiStar key={i} className={`w-4 h-4 ${i < r.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-600'}`} />)}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{r.comment}</p>
                  </div>
                ))}
                {reviews.length === 0 && <p className="text-center text-gray-500 py-8">{t('product.noReviews')}</p>}
              </div>
            </div>
          )}
        </div>

        {similar.length > 0 && (
          <section>
            <h2 className="section-title mb-8">{t('product.similarProducts').split(' ')[0]} <span className="text-primary">{t('product.similarProducts').split(' ').slice(1).join(' ')}</span></h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {similar.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
