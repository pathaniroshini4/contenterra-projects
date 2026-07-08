import React, { useState, useEffect, useMemo } from "react";
import { Product } from "./types/product";
import { Header } from "./components/Header";
import { FilterSidebar } from "./components/FilterSidebar";
import { ProductCard } from "./components/ProductCard";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { Pagination } from "./components/Pagination";
import "./App.css";

function App() {
  // --- Dynamic API Data States ---
  const [productsState, setProductsState] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Filter and UI States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  // --- Sync theme with document class attribute ---
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
  }, []);

  // --- Fetch Products from API ---
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("https://dummyjson.com/products?limit=0");
      if (!res.ok) {
        throw new Error(`Failed to fetch catalog: ${res.statusText}`);
      }
      const data = await res.json();
      if (data && Array.isArray(data.products)) {
        setProductsState(data.products);
      } else {
        throw new Error("API returned invalid data format");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred while fetching products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // --- Reset page to 1 when filters change ---
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedBrands, priceRange, minRating, sortBy]);

  // --- Dynamic Category Stats calculation ---
  const categoryStats = useMemo(() => {
    const counts: Record<string, number> = {};
    productsState.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count); // sort by product counts descending
  }, [productsState]);

  // --- Dynamic unique brands calculation ---
  const uniqueBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    productsState.forEach((p) => {
      if (p.brand) {
        brandsSet.add(p.brand);
      }
    });
    return Array.from(brandsSet).sort();
  }, [productsState]);

  // --- Price boundary boundaries across all products ---
  const priceBounds = useMemo(() => {
    if (productsState.length === 0) return { min: 0, max: 1000 };
    let min = Infinity;
    let max = -Infinity;
    productsState.forEach((p) => {
      if (p.price < min) min = p.price;
      if (p.price > max) max = p.price;
    });
    return { min: Math.floor(min), max: Math.ceil(max) };
  }, [productsState]);

  // --- Reset helper ---
  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedBrands([]);
    setPriceRange([0, 0]);
    setMinRating(0);
    setSortBy("featured");
    setCurrentPage(1);
  };

  // --- Filter and Sort Logic ---
  const filteredProducts = useMemo(() => {
    let result = [...productsState];

    // 1. Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          (p.brand && p.brand.toLowerCase().includes(query)) ||
          p.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

    // 2. Category filter
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // 3. Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter((p) => p.brand && selectedBrands.includes(p.brand));
    }

    // 4. Price Range filter
    const minPriceLimit = priceRange[0] || priceBounds.min;
    const maxPriceLimit = priceRange[1] || priceBounds.max;
    result = result.filter(
      (p) => p.price >= minPriceLimit && p.price <= maxPriceLimit
    );

    // 5. Rating filter
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // 6. Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "title-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      // Default: sort by ID
      result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [
    productsState,
    searchQuery,
    selectedCategory,
    selectedBrands,
    priceRange,
    minRating,
    sortBy,
    priceBounds,
  ]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  return (
    <div className="App" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Premium Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="container animate-slide-up" style={{ flex: 1, paddingBottom: "40px" }}>
        {loading ? (
          /* Loading State */
          <div className="loader-container">
            <div className="loader-spinner"></div>
            <p style={{ fontWeight: 500, letterSpacing: "0.01em" }}>
              Loading products, please wait...
            </p>
          </div>
        ) : error ? (
          /* Error State */
          <div className="error-container glass">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="error-icon"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <h3 className="error-title">Failed to load catalog</h3>
            <p className="error-desc">{error}</p>
            <button className="btn btn-primary" onClick={fetchProducts} style={{ marginTop: "8px" }}>
              Retry Loading
            </button>
          </div>
        ) : (
          /* Main Layout Area when Loaded */
          <div className="app-main-layout" style={{ marginTop: "24px" }}>
            {/* Mobile Filters Trigger Bar */}
            <div className="mobile-filters-bar">
              <button
                className="btn btn-secondary mobile-filters-trigger"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  style={{ marginRight: "6px", verticalAlign: "middle" }}
                >
                  <line x1="4" y1="21" x2="4" y2="14" />
                  <line x1="4" y1="10" x2="4" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12" y2="3" />
                  <line x1="20" y1="21" x2="20" y2="16" />
                  <line x1="20" y1="12" x2="20" y2="3" />
                  <line x1="1" y1="14" x2="7" y2="14" />
                  <line x1="9" y1="8" x2="15" y2="8" />
                  <line x1="17" y1="16" x2="23" y2="16" />
                </svg>
                Show Filters
              </button>
              {sortBy !== "featured" ||
              selectedCategory ||
              selectedBrands.length > 0 ||
              priceRange[0] !== 0 ||
              priceRange[1] !== 0 ||
              minRating !== 0 ? (
                <button className="clear-btn" onClick={handleClearFilters}>
                  Reset
                </button>
              ) : null}
            </div>

            {/* Collapsible/Responsive Filters Sidebar */}
            <FilterSidebar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedBrands={selectedBrands}
              setSelectedBrands={setSelectedBrands}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              minRating={minRating}
              setMinRating={setMinRating}
              sortBy={sortBy}
              setSortBy={setSortBy}
              categories={categoryStats}
              brands={uniqueBrands}
              minProductPrice={priceBounds.min}
              maxProductPrice={priceBounds.max}
              onClearFilters={handleClearFilters}
              mobileOpen={mobileFiltersOpen}
              setMobileOpen={setMobileFiltersOpen}
            />

            {/* Catalog Products Area */}
            <section className="app-content-area">
              {filteredProducts.length > 0 ? (
                <>
                  <div className="products-grid">
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelectProduct={setSelectedProduct}
                      />
                    ))}
                  </div>
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </>
              ) : (
                /* Empty state when no matches found */
                <div className="empty-state">
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="empty-state-icon"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                  </svg>
                  <h3 className="empty-state-title">No matching products found</h3>
                  <p className="empty-state-desc">
                    Try widening your search terms, adjusting the price boundaries, or
                    selecting another category.
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={handleClearFilters}
                    style={{ marginTop: "8px" }}
                  >
                    Reset Search Filters
                  </button>
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

export default App;
