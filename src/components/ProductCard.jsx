import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

const ProductCard = ({ product }) => {
const { addToCart } = useContext(CartContext);
const { addToWishlist, removeFromWishlist, wishlist } = useContext(WishlistContext);

const isWishlisted = wishlist.some((item) => item.id === product.id);

const handleWishlistClick = () => {
  if (isWishlisted) {
    removeFromWishlist(product.id);
  } else {
    addToWishlist(product);
  }
};

const handleAddToCart = () => {
  addToCart(product);
};


return (
<div className="product-card">
    <Link to={`/product/${product.id}`}>
        <div className="product-image-wrapper">
            <img className="product-image" src={product.image} alt={product.albumName} />

            {product.originalPrice && product.originalPrice !== "" && (
            <span className="sale-badge">SALE</span>
            )}
        </div>
        <p className="product-album-name">{product.albumName}</p>
        <p className="product-artist-name">{product.artistName}</p>
        <div className="price-box">
            {product.originalPrice && product.originalPrice !== "" ? (
            <>
                <span className="original-price">{product.originalPrice}</span>
                <span className="sale-price">{product.productPrice}</span>
            </>
            ) : (
            <span className="sale-price">{product.productPrice}</span>
            )}
        </div>
    </Link>

    <div className="actions d-flex gap-2 mt-2">
    <button
          className={`btn btn-outline-secondary wishlist-btn flex-grow-1 ${
            isWishlisted ? "active" : ""
          }`}
          onClick={handleWishlistClick}
        >
          {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        </button>
        <button className="btn btn-dark flex-grow-1" onClick={handleAddToCart}>
            <i className="bi bi-cart-plus me-2"></i>
                Add to Cart
        </button>
    </div>
</div>
)};

export default ProductCard;