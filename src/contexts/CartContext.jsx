import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { getProductById } from '../data/mockData';

// Create the cart context
const CartContext = createContext();

// Custom hook to use the cart context
export const useCart = () => {
  return useContext(CartContext);
};

// Provider component that wraps the app and makes cart object available to any child component that calls useCart()
export function CartProvider({ children }) {
  const { currentUser } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  // Load cart from localStorage on component mount and when user changes
  useEffect(() => {
    if (currentUser) {
      const storedCart = localStorage.getItem(`cart_${currentUser.id}`);
      if (storedCart) {
        const parsedCart = JSON.parse(storedCart);
        setCartItems(parsedCart.items || []);
        calculateTotal(parsedCart.items || []);
      } else {
        setCartItems([]);
        setTotal(0);
      }
    } else {
      // Clear cart if no user is logged in
      setCartItems([]);
      setTotal(0);
    }
  }, [currentUser]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`cart_${currentUser.id}`, JSON.stringify({
        buyer_id: currentUser.id,
        items: cartItems,
        total
      }));
    }
  }, [cartItems, total, currentUser]);

  // Calculate total price
  const calculateTotal = (items) => {
    const sum = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    setTotal(parseFloat(sum.toFixed(2)));
  };

  // Add item to cart
  const addToCart = (productId, quantity = 1) => {
    const product = getProductById(productId);
    if (!product) return;

    setCartItems(prevItems => {
      // Check if product is already in cart
      const existingItemIndex = prevItems.findIndex(item => item.product_id === productId);
      
      let newItems;
      if (existingItemIndex >= 0) {
        // Update quantity if product is already in cart
        newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
      } else {
        // Add new item to cart
        newItems = [...prevItems, {
          product_id: productId,
          quantity,
          price: product.price,
          name: product.name,
          image: product.image
        }];
      }
      
      calculateTotal(newItems);
      return newItems;
    });
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => item.product_id !== productId);
      calculateTotal(newItems);
      return newItems;
    });
  };

  // Update item quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prevItems => {
      const newItems = prevItems.map(item => 
        item.product_id === productId ? { ...item, quantity } : item
      );
      calculateTotal(newItems);
      return newItems;
    });
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    setTotal(0);
  };

  // Value object that will be passed to any consuming components
  const value = {
    cartItems,
    total,
    itemCount: cartItems.reduce((acc, item) => acc + item.quantity, 0),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}