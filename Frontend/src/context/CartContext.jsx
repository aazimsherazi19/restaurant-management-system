/**
 * Cart Context
 * Handles shopping cart state, quantity updates, PKR total calculations, and persistence.
 */

import { createContext, useContext, useState, useEffect, useMemo } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem('desi_zaika_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Persist cart changes
  useEffect(() => {
    try {
      localStorage.setItem('desi_zaika_cart', JSON.stringify(cart));
    } catch (err) {
      console.warn('Unable to persist cart to localStorage', err);
    }
  }, [cart]);

  // Add Item to Cart
  const addToCart = (item, quantity = 1) => {
    if (!item.availability) return false;

    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.item_id === item.item_id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          item_id: item.item_id,
          name: item.name,
          price: parseFloat(item.price),
          category_name: item.category_name,
          quantity: Math.max(1, quantity),
        },
      ];
    });

    return true;
  };

  // Update item quantity
  const updateQuantity = (itemId, change) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.item_id === itemId) {
            const newQty = item.quantity + change;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  // Remove Item
  const removeFromCart = (itemId) => {
    setCart((prev) => prev.filter((item) => item.item_id !== itemId));
  };

  // Clear Entire Cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('desi_zaika_cart');
  };

  // Calculations
  const itemCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const deliveryFee = cart.length > 0 ? 150.00 : 0.00; // Flat standard Rs. 150 delivery fee in Pakistan
  const total = subtotal + deliveryFee;

  const value = {
    cart,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    toggleCart: () => setIsCartOpen((prev) => !prev),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
