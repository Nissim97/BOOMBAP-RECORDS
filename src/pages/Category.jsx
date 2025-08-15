import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard"; 

function Category() {
  const { categoryId } = useParams();

  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/categories.json")
      .then((res) => res.json())
      .then((categories) => {
        const foundCategory = categories.find((cat) => String(cat.id) === categoryId);
        setCategory(foundCategory);
        document.title = foundCategory?.name || "Category";
      });

    fetch("/products.json")
      .then((res) => res.json())
      .then((allProducts) => {
        setProducts(allProducts);
      });
  }, [categoryId]);

  if (!category) return <p>Loading category...</p>;

  const filteredProducts = products.filter(
    (product) => product.productCategory === category.name
  );

  return (
    <main className="category-main">
      <div className="category-page-title">
        <h1>{category.name}</h1>
        
        <p className="category-page-third-title">{category.categoryDescription}</p>
      </div>

      <div className="category-filter">
        <div className="filter-left">
        <i className="bi bi-funnel-fill">filter</i>
        </div>
        <div className="filter-center">
          <h2>1–{filteredProducts.length} out of {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} found</h2>
        </div>
        <div className="filter-right">
          <h2>
            Sort by Relevance <span>▼</span>
          </h2>
        </div>
      </div>

      <section className="products-section">
        <div className="products">
        {filteredProducts.length === 0 ? (
          <p>No products available in this category.</p>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
        </div>
      </section>
    </main>
  );
}

export default Category;
