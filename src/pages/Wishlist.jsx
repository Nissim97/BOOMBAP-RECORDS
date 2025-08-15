import React, { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";


const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const moveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-page empty container text-center py-5">
        <h2>Your Wishlist is empty 💔</h2>
        <p>Add your favorite albums to see them here.</p>
        <Link to="/" className="btn btn-light mt-3">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <h2>Your Wishlist</h2>
        {wishlist.map((product) => (
        <div 
        key={product.id}
        className="wishlist-item d-flex justify-content-between align-items-center border-bottom py-3"
        >
            <Link to={`/product/${product.id}`} className="d-flex align-items-center gap-3 flex-grow-1 text-decoration-none text-dark">
  <img src={product.image} alt={product.albumName} />
  <div className="wishlist-info text-truncate">
    <p className="fw-bold mb-1 wishlist-album-name">{product.albumName}</p>
    <p className="text-muted mb-1">{product.artistName}</p>
    <p className="mb-0">
      {product.productPrice} $
    </p>
  </div>
</Link>

            <div className="d-flex gap-2 mt-2">
              <button
              className="btn btn-outline-success btn-sm w-100"
              onClick={() => moveToCart(product)}
              >
              <i className="bi bi-cart-plus me-2"></i>
                Move to Cart
              </button>
              <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => removeFromWishlist(product.id)}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
        </div>
        ))}

      <div className="text-end mt-4">
        <button className="btn btn-danger" onClick={clearWishlist}>
          Clear Wishlist
        </button>
      </div>
    </div>
  );
};

export default Wishlist;
