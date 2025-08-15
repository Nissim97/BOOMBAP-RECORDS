import React, { createContext, useState, useEffect, useContext } from "react";
import { useAlert } from "./AlertContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });


  const { showAlert } = useAlert();

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
      showAlert("Quantity updated in cart 🛒", "success");
    } else {
      setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
      showAlert("Added to cart 🛒", "success");
    }
  };

  const updateQuantity = (id, newQuantity) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showAlert("Removed from cart ❌", "error");
  };

  const clearCart = () => {
    setCart([]);
    showAlert("Cart cleared 🧹", "success");
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
