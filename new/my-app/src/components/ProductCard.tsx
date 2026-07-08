import React from "react";
import { Product } from "../types/product";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
}) => {
  const {
    title,
    description,
    category,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    thumbnail,
  } = product;

  // Calculate original price before discount
  const originalPrice = discountPercentage > 0 ? price / (1 - discountPercentage / 100) : price;

  // Determine stock status and class
  let stockLabel = "In Stock";
  let stockClass = "badge-success";
  if (stock === 0) {
    stockLabel = "Out of Stock";
    stockClass = "badge-danger";
  } else if (stock <= 10) {
    stockLabel = "Only Few Left";
    stockClass = "badge-danger";
  } else if (stock <= 50) {
    stockLabel = "Low Stock";
    stockClass = "badge-warning";
  }

  // Generate star rating display
  const renderStars = (ratingVal: number) => {
    const fullStars = Math.floor(ratingVal);
    const hasHalf = ratingVal % 1 >= 0.5;
    
    return (
      <div className="stars-container" title={`Rating: ${ratingVal} / 5`}>
        {Array.from({ length: 5 }).map((_, idx) => {
          if (idx < fullStars) {
            return <span key={idx} className="star">★</span>;
          } else if (idx === fullStars && hasHalf) {
            return <span key={idx} className="star">⯪</span>;
          } else {
            return <span key={idx} className="star">☆</span>;
          }
        })}
        <span style={{ fontSize: "12px", color: "var(--text-muted)", marginLeft: "4px", fontWeight: "600" }}>
          ({ratingVal.toFixed(1)})
        </span>
      </div>
    );
  };

  return (
    <article className="product-card animate-fade-in">
      {/* Product Image Wrapper */}
      <div className="card-image-wrapper">
        {discountPercentage > 0 && (
          <div className="discount-badge">-{discountPercentage.toFixed(0)}% OFF</div>
        )}
        <img
          src={thumbnail || (product.images && product.images[0])}
          alt={title}
          className="card-image"
          loading="lazy"
        />
        <div className="rating-badge">
          <span>★</span> {rating.toFixed(1)}
        </div>
      </div>

      {/* Card Body */}
      <div className="card-content">
        <div className="card-main-info">
          {/* Category & Brand */}
          <div className="card-header-info">
            <span className="card-category">{category}</span>
            {brand && <span className="card-brand">{brand}</span>}
          </div>

          {/* Title */}
          <h3 className="card-title">{title}</h3>

          {/* Description */}
          <p className="card-description">{description}</p>

          {/* Stars display */}
          <div style={{ marginTop: "6px" }}>
            {renderStars(rating)}
          </div>
        </div>

        {/* Action and Pricing Footer */}
        <div className="card-footer">
          {/* Price Box */}
          <div className="price-box">
            {discountPercentage > 0 && (
              <span className="original-price">${originalPrice.toFixed(2)}</span>
            )}
            <span className="current-price">${price.toFixed(2)}</span>
          </div>

          {/* Stock and Button */}
          <div className="stock-status">
            <span className={`badge ${stockClass}`}>{stockLabel}</span>
            <span className="stock-count">{stock} units left</span>
            <button
              className="btn btn-primary"
              style={{ padding: "6px 12px", fontSize: "12px", marginTop: "8px", width: "100%" }}
              onClick={() => onSelectProduct(product)}
            >
              Quick View
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
