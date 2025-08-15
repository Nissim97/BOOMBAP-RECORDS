import React, { createContext, useState, useEffect, useContext } from "react";
import { useAlert } from "./AlertContext";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const stored = localStorage.getItem("wishlist");
    return stored ? JSON.parse(stored) : [];
  });

  const { showAlert } = useAlert();

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (product) => {
    const exists = wishlist.find((item) => item.id === product.id);
    if (!exists) {
      setWishlist((prev) => [...prev, product]);
      showAlert("Added to wishlist ❤️", "success");
    } else {
      showAlert("Already in wishlist ❗", "error");
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    showAlert("Removed from wishlist 💔", "error");
  };

  const clearWishlist = () => {
    setWishlist([]);
    showAlert("Wishlist cleared 🧹", "success");
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export function useWishlist() {
  return useContext(WishlistContext);
}
