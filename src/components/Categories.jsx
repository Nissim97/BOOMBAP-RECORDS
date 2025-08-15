import React from "react";
import { Link } from "react-router-dom";


const Categories = ({ cat, idx }) => {
    return (
<div className="category" key={idx}>
<Link to={`/category/${encodeURIComponent(cat.id)}`} className="category-link">
  <img
    src={cat.image}
    alt={cat.name}
    className="category-image"
  />
  <h5 className="category-name">{cat.name}</h5>
</Link>
</div>
);
    };
    
    export default Categories;