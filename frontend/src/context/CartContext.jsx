import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product, quantity = 1, size = '', color = '') => {
    setItems(prev => {
      const key = `${product._id}-${size}-${color}`;
      const existing = prev.find(i => `${i.product}-${i.size}-${i.color}` === key);
      if (existing) {
        return prev.map(i =>
          `${i.product}-${i.size}-${i.color}` === key
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, {
        product: product._id,
        name: product.name,
        image: product.images?.[0]?.url || '',
        price: product.discountPrice > 0 ? product.discountPrice : product.price,
        originalPrice: product.price,
        size,
        color,
        quantity,
        stock: product.stock
      }];
    });
  };

  const removeItem = (product, size, color) => {
    const key = `${product}-${size}-${color}`;
    setItems(prev => prev.filter(i => `${i.product}-${i.size}-${i.color}` !== key));
  };

  const updateQuantity = (product, size, color, quantity) => {
    const key = `${product}-${size}-${color}`;
    if (quantity <= 0) {
      setItems(prev => prev.filter(i => `${i.product}-${i.size}-${i.color}` !== key));
      return;
    }
    setItems(prev => prev.map(i =>
      `${i.product}-${i.size}-${i.color}` === key ? { ...i, quantity } : i
    ));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};
