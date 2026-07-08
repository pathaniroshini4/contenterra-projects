import { useState } from "react";
import "./App.css";
import { products } from "./products";

function App() {
  const colors = [
    "#FFE5E5",
    "#E5F9E0",
    "#E0F7FA",
    "#FFF8E1",
    "#EDE7F6",
    "#FCE4EC",
    "#E8F5E9",
    "#FFF3E0"
  ];

  const randomColor =
    colors[Math.floor(Math.random() * colors.length)];

  return (
    <div
      className="container"
      style={{ backgroundColor: randomColor }}
    >
      <h1>Our Products</h1>

      <div className="products-container">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img
              src={product.image}
              alt={product.title}
            />

            <div className="card-content">
              <h3>{product.title}</h3>

              <p className="price">
                ₹{product.price}
              </p>

              <p className="rating">
                ⭐ {product.rating}
              </p>

              <button>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;