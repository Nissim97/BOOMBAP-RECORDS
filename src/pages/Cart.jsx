import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const Cart = () => {
  const { cart, removeFromCart, clearCart, updateQuantity } =
    useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);
  const [suggested, setSuggested] = useState([]);

  useEffect(() => {
    const fetchSuggested = async () => {
      try {
        const res = await fetch("/products.json");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();

        const shuffled = [...data].sort(() => 0.5 - Math.random());
        setSuggested(shuffled.slice(0, 4));
      } catch (error) {
        console.error("❌ Error fetching suggested products:", error);
      }
    };

    fetchSuggested();
  }, []);

  const cleanPrice = (price) => parseFloat(price.replace("$", ""));

  const total = cart.reduce(
    (sum, item) => sum + item.quantity * cleanPrice(item.productPrice),
    0
  );

  const moveToWishlist = (item) => {
    addToWishlist(item);
    removeFromCart(item.id);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page empty">
        <h2>Your cart is empty 🛒</h2>
        <p>Here are some items you might like:</p>
        <div className="suggested-products">
          {suggested?.map((product) =>
            product ? <ProductCard key={product.id} product={product} /> : null
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <div
          key={item.id}
          className="cart-item d-flex justify-content-between align-items-center border-bottom py-3"
        >
          <Link
            to={`/product/${item.id}`}
            className="d-flex align-items-center gap-3 flex-grow-1 text-decoration-none text-dark"
          >
            <img src={item.image} alt={item.albumName} />
            <div className="cart-info text-truncate">
              <p className="fw-bold mb-1 cart-album-name">{item.albumName}</p>
              <p className="text-muted mb-1">{item.artistName}</p>
              <p className="mb-0">
                {item.quantity} × {item.productPrice} $
              </p>
            </div>
          </Link>

          <div className="cart-actions d-flex align-items-center ms-3">
            <button
              className="btn btn-outline-secondary btn-sm me-2"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity === 1}
            >
              -
            </button>
            <span className="mx-1">{item.quantity}</span>
            <button
              className="btn btn-outline-secondary btn-sm ms-2 me-3"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              +
            </button>

            <button
              className="btn btn-outline-warning btn-sm me-2"
              onClick={() => moveToWishlist(item)}
              title="Move to Wishlist"
            >
              <i className="bi bi-heart"></i>
            </button>

            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => removeFromCart(item.id)}
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        </div>
      ))}
      <div className="cart-total mt-4">
        <h4>Total: {total.toFixed(2)} $</h4>
        <button className="btn btn btn-danger me-2" onClick={clearCart}>
          Clear Cart
        </button>
        <Link to="/checkout" className="btn btn-success">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;
