import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { wishlistAPI } from '../services/api';

const WishlistContext = createContext();
export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (user) loadWishlist();
    else setWishlist([]);
  }, [user]);

  const loadWishlist = async () => {
    try {
      const { data } = await wishlistAPI.get();
      if (data.success) setWishlist(data.wishlist);
    } catch (err) {
      console.error('Wishlist load error');
    }
  };

  const addToWishlist = async (productId) => {
    try {
      await wishlistAPI.add(productId);
      await loadWishlist();
      return true;
    } catch (err) {
      return false;
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      await wishlistAPI.remove(productId);
      setWishlist(prev => prev.filter(p => p._id !== productId));
      return true;
    } catch (err) {
      return false;
    }
  };

  const isInWishlist = (productId) => wishlist.some(p => p._id === productId);

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, loadWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
