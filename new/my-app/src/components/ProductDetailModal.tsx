import React, { useState, useEffect } from "react";
import { Product } from "../types/product";
import "./ProductDetailModal.css";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Close modal when pressing the Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const {
    title,
    description,
    category,
    price,
    discountPercentage,
    rating,
    stock,
    tags,
    brand,
    sku,
    weight,
    dimensions,
    warrantyInformation,
    shippingInformation,
    availabilityStatus,
    reviews,
    returnPolicy,
    meta,
    images,
  } = product;

  // Calculate original price before discount
  const originalPrice = discountPercentage > 0 ? price / (1 - discountPercentage / 100) : price;

  // Formatting date strings into human-readable locale representations
  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return isoString;
    }
  };

  // Generate star rating display
  const renderStars = (ratingVal: number, size = "16px") => {
    const fullStars = Math.floor(ratingVal);
    const hasHalf = ratingVal % 1 >= 0.5;
    
    return (
      <div className="stars-container">
        {Array.from({ length: 5 }).map((_, idx) => {
          if (idx < fullStars) {
            return <span key={idx} className="star" style={{ fontSize: size }}>★</span>;
          } else if (idx === fullStars && hasHalf) {
            return <span key={idx} className="star" style={{ fontSize: size }}>⯪</span>;
          } else {
            return <span key={idx} className="star" style={{ fontSize: size }}>☆</span>;
          }
        })}
      </div>
    );
  };

  const imageList = images && images.length > 0 ? images : [product.thumbnail];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-wrapper" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Modal Scroll Body */}
        <div className="modal-body">
          {/* Left: Gallery */}
          <div className="gallery-section">
            <div className="gallery-main-wrapper">
              <img
                src={imageList[activeImageIdx]}
                alt={title}
                className="gallery-main-image"
              />
            </div>
            {imageList.length > 1 && (
              <div className="gallery-thumbs">
                {imageList.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    className={`gallery-thumb-btn ${idx === activeImageIdx ? "active" : ""}`}
                    onClick={() => setActiveImageIdx(idx)}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="gallery-thumb-img" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div className="info-section">
            <div className="modal-category-brand">
              <span className="badge badge-primary">{category}</span>
              {brand && <span className="badge badge-secondary">{brand}</span>}
              <span
                className={`badge ${
                  stock > 10 ? "badge-success" : "badge-danger"
                }`}
              >
                {availabilityStatus}
              </span>
            </div>

            <h2 className="modal-title">{title}</h2>

            <div className="rating-summary">
              {renderStars(rating, "20px")}
              <span className="rating-avg-num">{rating.toFixed(2)}</span>
              <span className="rating-count">({reviews.length} reviews)</span>
            </div>

            {/* Price Box */}
            <div className="modal-pricing">
              <span className="modal-current-price">${price.toFixed(2)}</span>
              {discountPercentage > 0 && (
                <>
                  <span className="modal-original-price">${originalPrice.toFixed(2)}</span>
                  <span className="badge badge-danger">-{discountPercentage.toFixed(0)}% OFF</span>
                </>
              )}
            </div>

            {/* Description */}
            <div className="modal-description">
              <p>{description}</p>
            </div>

            {/* Specifications Grid */}
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">SKU Code</span>
                <span className="spec-value">{sku}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Warranty</span>
                <span className="spec-value">{warrantyInformation}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Shipping</span>
                <span className="spec-value">{shippingInformation}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Return Policy</span>
                <span className="spec-value">{returnPolicy}</span>
              </div>
              {dimensions && (
                <div className="spec-item">
                  <span className="spec-label">Dimensions (W × H × D)</span>
                  <span className="spec-value">
                    {dimensions.width} × {dimensions.height} × {dimensions.depth} cm
                  </span>
                </div>
              )}
              <div className="spec-item">
                <span className="spec-label">Package Weight</span>
                <span className="spec-value">{weight} kg</span>
              </div>
              {meta && (
                <div className="spec-item">
                  <span className="spec-label">Barcode</span>
                  <span className="spec-value">{meta.barcode}</span>
                </div>
              )}
              <div className="spec-item">
                <span className="spec-label">Product Tags</span>
                <span className="spec-value" style={{ textTransform: "capitalize" }}>
                  {tags.join(", ")}
                </span>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="reviews-section">
              <h3 className="reviews-title">Customer Reviews</h3>
              <div className="reviews-list">
                {reviews.length > 0 ? (
                  reviews.map((rev, idx) => (
                    <div key={idx} className="review-card">
                      <div className="review-header">
                        <span className="reviewer-name">{rev.reviewerName}</span>
                        {renderStars(rev.rating, "12px")}
                        <span className="review-date">{formatDate(rev.date)}</span>
                      </div>
                      <p className="review-comment">"{rev.comment}"</p>
                    </div>
                  ))
                ) : (
                  <span style={{ fontSize: "13px", color: "var(--text-muted)", fontStyle: "italic" }}>
                    No reviews for this product yet.
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
