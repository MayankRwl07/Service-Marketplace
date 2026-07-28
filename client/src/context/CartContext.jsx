import { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';

// Lightweight single-item "cart" tailored to a book-a-service flow:
// customers select one service + booking details at a time, then check out.
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [item, setItem] = useState(null);

  const setCartItem = (service) => {
    setItem({ service, bookingDate: '', address: '', notes: '' });
    toast.success(`${service.title} added to cart`);
  };

  const updateBookingDetails = (details) => {
    setItem((prev) => (prev ? { ...prev, ...details } : prev));
  };

  const clearCart = () => setItem(null);

  return (
    <CartContext.Provider value={{ item, setCartItem, updateBookingDetails, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
