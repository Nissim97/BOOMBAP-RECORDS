import React from "react";
import { Link } from "react-router-dom";

const Carousel = ({ item }) => {
  return (
    <div key={item.id} className="carousel-multi-item">
      <Link to={`/product/${item.id}`} className="carousel-link-wrapper">
        <div className="carousel-image-wrapper">
          <img
            src={item.image}
            alt={item.albumName}
            className="carousel-multi-img"
          />
          {item.originalPrice && item.originalPrice !== "" && (
            <span className="sale-badge">SALE</span>
          )}
          <div className="carousel-overlay-caption">
            <p className="carousel-album">{item.albumName}</p>
            <p className="carousel-artist">{item.artistName}</p>
            <div className="price-box">
              {item.originalPrice && item.originalPrice !== "" ? (
                <>
                  <span className="original-price">{item.originalPrice}</span>
                  <span className="sale-price">{item.productPrice}</span>
                </>
              ) : (
                <span className="sale-price">{item.productPrice}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Carousel;
