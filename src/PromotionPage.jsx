import { products } from "./products";
import ProductCard from "./ProductCard";
import FilterBar from "./FilterBar";
import Pagination from "./Pagination";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { SearchX } from "lucide-react";

const initialFilters = {
  category: "All",
  minPrice: "",
  maxPrice: "",
  sort: "default",
};

export default function PromotionPage({ type }) {
  return <PromotionContent key={type} type={type} />;
}

function PromotionContent({ type }) {
  const [filters, setFilters] = useState(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 15;

  const isNewArrivals = type === "new-arrivals";

  // GET PROMOTIONAL PRODUCTS

  const promotionalProducts = products.filter((product) =>
    isNewArrivals
      ? product.isNew === true
      : product.oldPrice > product.price
  );

  // UPDATE FILTERS

  function updateFilters(newFilters) {
    setFilters(newFilters);
    setCurrentPage(1);
  }

  function resetFilters() {
    setFilters(initialFilters);
    setCurrentPage(1);
  }

  // FILTER PROMOTIONAL PRODUCTS

  const filteredProducts = promotionalProducts.filter(
    (product) => {
      const matchesCategory =
        filters.category === "All" ||
        product.category === filters.category;

      const matchesMinPrice =
        filters.minPrice === "" ||
        product.price >= Number(filters.minPrice);

      const matchesMaxPrice =
        filters.maxPrice === "" ||
        product.price <= Number(filters.maxPrice);

      return (
        matchesCategory &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    }
  );

  // SORT PRODUCTS

  const sortedProducts = [...filteredProducts];

  if (filters.sort === "price-low") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (filters.sort === "price-high") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (filters.sort === "name-az") {
    sortedProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  } else if (filters.sort === "name-za") {
    sortedProducts.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  // PAGINATION

  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(
    startIndex,
    endIndex
  );

  // SCROLL TO TOP

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [currentPage]);

  return (
    <div className="category-page">
      <div className="category-header">
        <h2 className="category-title">
          {isNewArrivals ? "New Arrivals" : "Special Offers"}
        </h2>

        <Link to="/" className="see-all-btn">
          ← Back to home
        </Link>
      </div>

      <FilterBar
        filters={filters}
        setFilters={updateFilters}
        resetFilters={resetFilters}
        showCategory={true}
        showOffer={false}
      />

      <p className="shop-product-count" role="status">
        {sortedProducts.length > 0
          ? `Showing ${startIndex + 1}–${Math.min(
              endIndex,
              sortedProducts.length
            )} of ${sortedProducts.length} products`
          : "0 products found"}
      </p>

      {currentProducts.length > 0 ? (
        <div className="product-grid">
          {currentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="search-empty">
          <SearchX size={56} strokeWidth={1.5} />

          <h3>No matching products</h3>

          <p>
            Try adjusting your filters to find more products.
          </p>

          <button
            className="see-all-btn"
            type="button"
            onClick={resetFilters}
          >
            Reset filters
          </button>
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}