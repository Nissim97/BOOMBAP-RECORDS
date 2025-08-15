import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard"; 
import Carousel from "../components/Carousel"; 
import Categories from "../components/Categories"; 


const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [carouselItems, setCarouselItems] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true); 
        const productsRes = await fetch("/products.json");
        if (!productsRes.ok) throw new Error("Failed to fetch products");
        const productsData = await productsRes.json();

        const shuffledProducts = [...productsData].sort(() => 0.5 - Math.random());
        setProducts(shuffledProducts);
        setCarouselItems(shuffledProducts.slice(0, 5));

        const categoriesRes = await fetch("/categories.json");
        if (!categoriesRes.ok) throw new Error("Failed to fetch categories");
        const categoriesData = await categoriesRes.json();
        setCategories(categoriesData || []);
      } catch (err) {
        console.error("❌ Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  const updateCarousel = (newIndex) => {
    if (products.length === 0) return;

    const adjustedIndex = (newIndex + products.length) % products.length;
    setStartIndex(adjustedIndex);

    const rotated = [
      ...products.slice(adjustedIndex, adjustedIndex + 5),
      ...products.slice(0, Math.max(0, adjustedIndex + 5 - products.length)),
    ];
    setCarouselItems(rotated);
  };

  const handleNext = () => {
    updateCarousel(startIndex + 1);
  };


  const handlePrev = () => {
    updateCarousel(startIndex - 1);
  };


  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3000);
    return () => clearInterval(interval);
  }, [startIndex, products]);
  
  if (loading){
    return <div className="loading">Loading...</div>; 
  }
  return (
    <div className="home-container">
      <div className="carousel-wrapper">
        <button className="carousel-arrow left" onClick={handlePrev}>
          &#10094;
        </button>

        <div className="carousel-multi-container">
          {carouselItems.map((item) => (
            <Carousel key={item.id} item={item} />
          ))}
        </div>

        <button className="carousel-arrow right" onClick={handleNext}>
          &#10095;
        </button>
      </div>

      <div className="categories-title">
        <h2>Categories</h2>
      </div>

      <div className="categories">
        {categories.map((cat, idx) => (
         <Categories key={idx} cat={cat} /> 
        ))}
      </div>

      <div className="products-title">
        <h2 className="products-title-h2">Recommended Items</h2>
      </div>

      <section className="products-section">
        <div className="products">
          {products.slice(0, 15).map((product) => (
            <ProductCard key={product.id} product={product} /> 
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
