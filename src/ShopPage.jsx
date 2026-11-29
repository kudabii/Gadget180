import { products } from "./products";
import ProductCard from "./ProductCard";
import FilterBar from "./FilterBar";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, SearchX } from "lucide-react";

const initialFilters = {
  category: "All",
  minPrice: "",
  maxPrice: "",
  offer: "All",
  sort: "default",
};

export default function ShopPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState(initialFilters);

  const productsPerPage = 15;

  function updateFilters(newFilters) {
    setFilters(newFilters);
    setCurrentPage(1);
  }

  function resetFilters() {
    setFilters(initialFilters);
    setCurrentPage(1);
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      filters.category === "All" ||
      product.category === filters.category;

    const matchesMinPrice =
      filters.minPrice === "" ||
      product.price >= Number(filters.minPrice);

    const matchesMaxPrice =
      filters.maxPrice === "" ||
      product.price <= Number(filters.maxPrice);

    const matchesOffer =
      filters.offer === "All" ||
      (filters.offer === "new" && product.isNew === true) ||
      (filters.offer === "discount" &&
        product.oldPrice > product.price);

    return (
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesOffer
    );
  });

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

  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(
    startIndex,
    endIndex
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="category-page">
      <div className="category-header">
        <h2 className="category-title">All Products</h2>

        <Link to="/" className="see-all-btn">
          ← Back
        </Link>
      </div>

      <FilterBar
        filters={filters}
        setFilters={updateFilters}
        resetFilters={resetFilters}
      />

      <p className="shop-product-count">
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

          <p>Try adjusting your filters to find more products.</p>

          <button
            className="see-all-btn"
            type="button"
            onClick={resetFilters}
          >
            Reset filters
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            <ChevronLeft size={18} />
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              className={
                currentPage === index + 1
                  ? "pagination-btn pagination-active"
                  : "pagination-btn"
              }
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            className="pagination-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}