import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import AddProductForm from "./AddProductForm";

function App() {

  const [products, setProducts] = useState([]);

  // Получение товаров (GET)
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((error) => console.log(error));
  }, []);

  // Добавление товара (POST)
  const addProduct = (title, price) => {
    fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title,
        price: price
      })
    })
      .then((res) => res.json())
      .then((newProduct) => {

        // добавляем картинку чтобы не было ошибки
        newProduct.thumbnail = "https://via.placeholder.com/150";

        setProducts([newProduct, ...products]);
      });
  };

  // Удаление товара (DELETE)
  const deleteProduct = (id) => {
    fetch(`https://dummyjson.com/products/${id}`, {
      method: "DELETE"
    }).then(() => {

      setProducts(products.filter((product) => product.id !== id));

    });
  };

  return (
    <div className="container">

      <h1>Products</h1>

      <AddProductForm addProduct={addProduct} />

      <div className="products">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            deleteProduct={deleteProduct}
          />
        ))}

      </div>

    </div>
  );
}

export default App;