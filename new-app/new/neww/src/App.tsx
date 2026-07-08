import { useEffect, useState } from "react";
import { fetchProducts } from "./services/ProductServices";
import { PER_PAGE } from "./const/consts"
interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("");
  const totalPages = Math.ceil(total / PER_PAGE);
  useEffect(() => {
    loadProducts();
  }, [page, search, sortBy, order]);

  const loadProducts = async () => {
    try {
      const data = await fetchProducts(page, search, sortBy, order);
      console.log(data);
      setProducts(data.products);
      setTotal(data.total);
    } catch (error) {
      console.error(error);
    }
  };

  //page array
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (page < 5) {
        pages.push(1, 2, 3, 4, 5, "...", totalPages);
      }
      else if (page >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          page - 1,
          page,
          page + 1,
          "...",
          totalPages
        );
      }
    }
    return pages;
  };

  return (
    <div className="app-container">
      <h2>Products</h2>
      <div className="controls">
      <input
        type="text"
        placeholder="Search products"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />
      <select
        value={`${sortBy}-${order}`}
        onChange={(e) => {
          const value = e.target.value;

          if (value === "") {
            setSortBy("");
            setOrder("");
          } else {
            const [sort, ord] = value.split("-");
            setSortBy(sort);
            setOrder(ord);
          }

          setPage(1);
        }}
      >
        <option value="">Sort By</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="title-asc">Title: A-Z</option>
        <option value="title-desc">Title: Z-A</option>
      </select>
      </div>

<div className="product-container">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <img src={product.thumbnail} width={100} alt={product.title} />
          <h4>{product.title}</h4>
          <p>${product.price}</p>
        </div>
      ))}
</div>
      <br />

      <div className="pagination">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        > &lt;
        </button>

        {getPageNumbers().map((item, index) => (
          <button
            key={index}
            disabled={item === "..."}
            className={page === item ? "active" : ""}
            onClick={() => {
              if (typeof item === "number") {
                setPage(item);
              }
            }}
          >
            {item}
          </button>
        ))}

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          &gt;
        </button>
      </div>

    </div>
  );
}

export default App;
