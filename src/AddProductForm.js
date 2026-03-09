import React, { useState } from "react";

function AddProductForm({ addProduct }) {

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !price) return;

    addProduct(title, price);

    setTitle("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">

      <input
        type="text"
        placeholder="Product name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">
        Add
      </button>

    </form>
  );
}

export default AddProductForm;