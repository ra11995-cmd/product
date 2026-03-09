import React from "react";

function ProductCard({ product, deleteProduct }) {

  if (!product) return null;

  return (
    <div className="card">

      <img
        src={product.thumbnail || "https://via.placeholder.com/150"}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>Price: ${product.price}</p>

      <button onClick={() => deleteProduct(product.id)}>
        Delete
      </button>

    </div>
  );
}

export default ProductCard;