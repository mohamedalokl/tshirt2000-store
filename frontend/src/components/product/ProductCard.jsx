import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { user } = useAuth();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const toast = useToast();
  const { t } = useTranslation();
  
  const inWishlist = user && isInWishlist(product._id);
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const discountPercent = hasDiscount ? Math.round((1 - product.discountPrice / product.price) * 100) : 0;

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { toast.warning('Please login to use wishlist'); return; }
    if (inWishlist) {
      await removeFromWishlist(product._id);
      toast.info('Removed from wishlist');
    } else {
      await addToWishlist(product._id);
      toast.success('Added to wishlist');
    }
  };

  return (
    <Link to={`/product/${product._id}`} className="card-product group block animate-fade-in">
      <div className="relative aspect-square overflow-hidden">
        <img src={product.images?.[0]?.url || 'https://placehold.co/400x400/1a1a2e/e31b23?text=Product'}
          alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 dark:from-dark-500/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-lg">-{discountPercent}%</span>
        )}
        {!product.isAvailable && (
          <div className="absolute inset-0 bg-white/70 dark:bg-dark-500/70 flex items-center justify-center">
            <span className="bg-red-500/20 text-red-500 dark:text-red-400 border border-red-500/30 px-4 py-2 rounded-xl text-sm font-semibold">{t('common.outOfStock')}</span>
          </div>
        )}

        <button onClick={handleWishlist}
          className={`absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${inWishlist ? 'bg-primary text-white' : 'bg-white/40 dark:bg-black/40 backdrop-blur-sm text-gray-700 dark:text-white/70 hover:text-primary dark:hover:text-primary hover:bg-white/80 dark:hover:bg-black/60'}`}>
          <FiHeart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} className={`w-3 h-3 ${i < Math.round(product.averageRating || 0) ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-600'}`} />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.reviewCount || 0})</span>
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">{hasDiscount ? product.discountPrice : product.price} EGP</span>
          {hasDiscount && <span className="text-sm text-gray-500 line-through">{product.price} EGP</span>}
        </div>
        {product.soldCount > 0 && <p className="text-xs text-gray-500 mt-1">{product.soldCount} sold</p>}
      </div>
    </Link>
  );
};

export default ProductCard;
