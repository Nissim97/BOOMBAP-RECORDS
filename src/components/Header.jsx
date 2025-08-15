import { Link } from "react-router-dom";
import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const WTotalItems = wishlist.length;

  return (
    <div className="header border-bottom">
      <header>
        <div className="upper-header bg-dark text-white text-center py-2 fw-bold">
          Create an account and get 10% discount on your first order
        </div>

        <div className="main-header container-fluid d-flex justify-content-between align-items-center py-3 bg-white">
          <div className="d-flex align-items-center">
            <button
              className="btn btn-outline-secondary d-md-none me-3"
              onClick={toggleMenu}
            >
              <i className="bi bi-list fs-4"></i>
            </button>

            <form className="search-container d-none d-md-block">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by artist, album or keyword"
                />
                <button className="btn btn-dark" type="submit">
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </form>
          </div>

          <Link to="/" className="text-decoration-none d-flex align-items-center">
            <img
              src="/images/ChatGPT Image Jul 21, 2025, 07_41_46 PM.png"
              alt="logo"
              className="logo-image me-2"
            />
          </Link>

          <div className="d-flex align-items-center gap-3">
            <button
              className="btn d-md-none p-0"
              onClick={() => setIsSearchOpen((prev) => !prev)}
            >
              <i className="bi bi-search fs-4"></i>
            </button>

            <div className="position-relative">
            <Link to={`/cart`}>
              <i className="bi bi-cart3 fs-4"></i>
              <span className={`position-absolute top-0 start-100 translate-middle badge rounded-pill ${totalItems > 0 ? 'bg-danger' : 'bg-secondary'}`}>
                {totalItems}
              </span>

            </Link>
            </div>

        <div className="position-relative">
          <Link to={`/wishlist`} className="text-dark">
            <i className="bi bi-heart fs-4"></i>
            <span className={`position-absolute top-0 start-100 translate-middle badge rounded-pill ${WTotalItems > 0 ? 'bg-danger' : 'bg-secondary'}`}>
              {WTotalItems}
            </span>
          </Link>
        </div>


            <Link to="/profile" className="text-dark">
              <i className="bi bi-person-circle fs-4"></i>
            </Link>
          </div>
        </div>

        {isSearchOpen && (
          <div className="mobile-search-bar d-md-none px-3 py-2 border-top border-bottom">
            <form className="w-100">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by artist, album or keyword"
                />
                <button className="btn btn-dark" type="submit">
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </form>
          </div>
        )}

        {isMenuOpen && (
          <ul className="nav-list list-group text-center bg-white border-top border-bottom d-md-none">
            <li className="list-group-item">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="nav-link">Home</Link>
            </li>
            <li className="list-group-item"><Link to="#" className="nav-link">Vinyls</Link></li>
            <li className="list-group-item"><Link to="#" className="nav-link">By Artist</Link></li>
            <li className="list-group-item"><Link to="#" className="nav-link">By Category</Link></li>
            <li className="list-group-item"><Link to="#" className="nav-link">Contact Us</Link></li>
            <li className="list-group-item"><Link to="#" className="nav-link">Phonographs</Link></li>
            <li className="list-group-item"><Link to="#" className="nav-link">Accessories</Link></li>
          </ul>
        )}

        <nav className="main-nav d-none d-md-block border-top bg-white">
          <ul className="nav-list-horizontal d-flex justify-content-center gap-4 py-2 mb-0 list-unstyled">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="#" className="nav-link">Vinyls</Link></li>
            <li><Link to="#" className="nav-link">By Artist</Link></li>
            <li><Link to="#" className="nav-link">By Category</Link></li>
            <li><Link to="#" className="nav-link">Contact Us</Link></li>
            <li><Link to="#" className="nav-link">Phonographs</Link></li>
            <li><Link to="#" className="nav-link">Accessories</Link></li>
          </ul>
        </nav>
      </header>
    </div>
  );
}

export default Header;
