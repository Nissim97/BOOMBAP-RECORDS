import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const { addToCart } = useContext(CartContext);
  const { addToWishlist, removeFromWishlist, wishlist } = useWishlist();
  const isWishlisted = product && wishlist.some((item) => item.id === product.id);



  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => {
        const selected = data.find((item) => item.id === id);
        if (selected) {
            setProduct(selected);
          } else {
            setNotFound(true);
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error loading product:", err);
          setNotFound(true);
          setLoading(false);
        });

      fetch("/categories.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error loading categories:", err));

      

  }, [id]);

  useEffect(() => {
    if (product) {
      document.title = `${product.artistName} - ${product.albumName} | Sound of Vinyl`;
    }
  }, [product]);
  

 if (loading) {
    return <p>Loading product...</p>;
  }

  if (notFound || !product) {
    return (
        <div style={{ padding: "40px", color: "red", textAlign: "center" }}>
          <h2>Error: Product not found</h2>
          <p>The product you're looking for does not exist.</p>
          <Link to="/" style={{ color: "#007BFF" }}>← Back to Home</Link>
        </div>
      );
    }

  const matchedCategory = categories.find(
    (cat) => cat.name.toLowerCase() === product.productCategory.toLowerCase()
  );

  const categoryId = matchedCategory?.id;


  return (
    <>
    <div className="single-product-page">
      <div className="single-product-first-half-page">
        <div className="single-product-image-wrapper">
          <img className="single-product-image" src={product.image} alt="product image" />
        </div>
        <div className="single-product-small-images-wrapper">
          <div className="single-product-small-images">
            <img className="single-product-small-image" src={product.singleProductFirstSmallImage} alt="product small photo 1" />
            <img className="single-product-small-image" src={product.singleProductSecondSmallImage} alt="product small photo 2" />
          </div>
        </div>

        <div className="product-whats-inside w-100 mt-4">
  <div className="custom-accordion border rounded">
    <button
      className={`custom-accordion-button w-100 text-start p-3 fw-bold ${isAccordionOpen ? 'open' : ''}`}
      onClick={() => setIsAccordionOpen(prev => !prev)}
    >
      What's in the box?
      <span className="float-end">{isAccordionOpen ? '-' : '+'}</span>
    </button>

    {isAccordionOpen && (
      <div className="custom-accordion-body p-3 bg-light">
        <ul className="mb-0 ps-3">
          <li>Premium 180g vinyl record</li>
          <li>Exclusive A3-size artist poster</li>
          <li>Digital download code</li>
          <li>Custom artist sticker pack</li>
        </ul>
      </div>
    )}
  </div>
</div>

      </div>

      <div className="single-product-second-half-page">
  <h2 className="product-title display-5 fw-bold mb-3 border-bottom pb-2">
    {product.artistName} – <span className="text-secondary">{product.albumName}</span>
  </h2>

  <div className="product-price-box mb-4">
    <span className="fs-4 fw-semibold text-success me-3">{product.productPrice}</span>
    {product.originalPrice && (
      <span className="fs-5 text-danger text-decoration-line-through">
        {product.originalPrice}
      </span>
    )}
  </div>

  <div className="d-flex flex-column flex-md-row gap-3 justify-content-center my-4">
  <button
  className="single-product-add-to-cart btn btn-dark"
  onClick={() => addToCart(product)}
  >
  <i className="bi bi-cart-plus me-2"></i>
  Add to Cart
  </button>
  <button
  className={`single-product-add-to-wishlist btn btn-outline-danger ${
    isWishlisted ? "active" : ""
  }`}
  onClick={() =>
    isWishlisted
      ? removeFromWishlist(product.id)
      : addToWishlist(product)
  }
>
  <i className={`bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"} me-2`}></i>
  {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
</button>

  </div>


  <h3 className="mt-5 mb-3 border-bottom pb-2">Tracklist</h3>
  <ul className="list-group-flush">
    {product.tracklist.map((track, index) => (
      <li key={index} className="list-group-item ps-3">
        {index + 1}. {track}
      </li>
    ))}
  </ul>
</div>

    </div>
    </>
  );
}

export default Product;
