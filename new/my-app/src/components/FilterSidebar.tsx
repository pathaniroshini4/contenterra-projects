import React, { useState } from "react";
import "./FilterSidebar.css";

interface CategoryStat {
  name: string;
  count: number;
}

interface FilterSidebarProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedBrands: string[];
  setSelectedBrands: (brands: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  minRating: number;
  setMinRating: (rating: number) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  categories: CategoryStat[];
  brands: string[];
  minProductPrice: number;
  maxProductPrice: number;
  onClearFilters: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedBrands,
  setSelectedBrands,
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  sortBy,
  setSortBy,
  categories,
  brands,
  minProductPrice,
  maxProductPrice,
  onClearFilters,
  mobileOpen,
  setMobileOpen,
}) => {
  const [brandSearch, setBrandSearch] = useState("");

  const handleBrandChange = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    setPriceRange([val, priceRange[1]]);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value) || 0;
    setPriceRange([priceRange[0], val]);
  };

  const filteredBrands = brands.filter((brand) =>
    brand.toLowerCase().includes(brandSearch.toLowerCase())
  );

  return (
    <>
      {/* Backdrop for mobile drawer */}
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar-wrapper glass ${mobileOpen ? "mobile-open" : ""}`}>
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <h2 className="sidebar-title">Filters</h2>
          <button className="clear-btn" onClick={onClearFilters}>
            Reset All
          </button>
          {mobileOpen && (
            <button
              className="icon-btn"
              onClick={() => setMobileOpen(false)}
              style={{ width: "32px", height: "32px", borderRadius: "8px" }}
              title="Close Filters"
            >
              <svg
                width="16"
                height="16"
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
          )}
        </div>

        {/* Sort Section */}
        <div className="sidebar-section">
          <span className="sidebar-section-title">Sort By</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
            <option value="title-asc">Name: A to Z</option>
          </select>
        </div>

        {/* Categories Section */}
        <div className="sidebar-section">
          <span className="sidebar-section-title">Category</span>
          <div className="category-list">
            <div
              className={`category-item ${selectedCategory === "" ? "active" : ""}`}
              onClick={() => setSelectedCategory("")}
            >
              <span>All Categories</span>
            </div>
            {categories.map((cat) => (
              <div
                key={cat.name}
                className={`category-item ${selectedCategory === cat.name ? "active" : ""
                  }`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                <span style={{ textTransform: "capitalize" }}>{cat.name}</span>
                <span className="category-count">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Price Section */}
        <div className="sidebar-section">
          <span className="sidebar-section-title">Price Range</span>
          <div className="price-inputs">
            <div className="price-input-wrapper">
              <span className="price-currency">$</span>
              <input
                type="number"
                placeholder={`${minProductPrice}`}
                value={priceRange[0] === 0 ? "" : priceRange[0]}
                onChange={handleMinPriceChange}
                min="0"
                aria-label="Minimum Price"
              />
            </div>
            <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>to</span>
            <div className="price-input-wrapper">
              <span className="price-currency">$</span>
              <input
                type="number"
                placeholder={`${maxProductPrice}`}
                value={priceRange[1] === 0 ? "" : priceRange[1]}
                onChange={handleMaxPriceChange}
                min="0"
                aria-label="Maximum Price"
              />
            </div>
          </div>
        </div>

        {/* Rating Section */}
        <div className="sidebar-section">
          <span className="sidebar-section-title">Customer Rating</span>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {[0, 4, 3, 2].map((stars) => (
              <div
                key={stars}
                className={`rating-option ${minRating === stars ? "active" : ""}`}
                onClick={() => setMinRating(stars)}
              >
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === stars}
                  onChange={() => setMinRating(stars)}
                  style={{ display: "none" }}
                />
                {stars === 0 ? (
                  <span>All Ratings</span>
                ) : (
                  <>
                    <div className="stars-container">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="star">
                          {i < stars ? "★" : "☆"}
                        </span>
                      ))}
                    </div>
                    <span>& Up</span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Brands Section */}
        {brands.length > 0 && (
          <div className="sidebar-section">
            <span className="sidebar-section-title">Brand</span>
            <div className="brand-search-box">
              <input
                type="text"
                placeholder="Search brands..."
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                style={{ padding: "8px 12px", fontSize: "13px" }}
              />
            </div>
            <div className="brand-list">
              {filteredBrands.map((brand) => (
                <label key={brand} className="checkbox-label">
                  <input
                    type="checkbox"
                    className="checkbox-input"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                  />
                  <span>{brand}</span>
                </label>
              ))}
              {filteredBrands.length === 0 && (
                <span style={{ fontSize: "12px", color: "var(--text-muted)", padding: "4px" }}>
                  No brands match
                </span>
              )}
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
