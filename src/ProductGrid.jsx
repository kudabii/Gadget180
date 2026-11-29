import { products } from "./products";
import ProductCard from "./ProductCard";
import CategorySection from "./CategorySection";
import { SearchX } from "lucide-react";
import PromoBanner from "./PromoBanner";
import ProductSkeleton from "./ProductSkeleton";

const categories = [
  "Phones",
  "Audio",
  "Laptops",
  "Smartwatches",
  "Accessories",
];

export default function ProductGrid({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  isSearching,
}) {
  const query = searchQuery.trim().toLowerCase();

  // SEARCH SKELETON LOADER

  if (isSearching) {
    return (
      <div className="search-results" aria-busy="true">
        <div className="category-header">
          <h2 className="category-title">Search results</h2>

          <button
            className="see-all-btn"
            type="button"
            onClick={() => setSearchQuery("")}
          >
            Clear search
          </button>
        </div>

        <p className="search-results-count" role="status">
          Searching products...
        </p>

        <div className="product-grid">
          {Array.from({ length: 10 }, (_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  // SEARCH RESULTS

  if (query) {
    const searchResults = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query),
    );

    return (
      <div className="search-results">
        <div className="category-header">
          <h2 className="category-title">Search results</h2>

          <button
            className="see-all-btn"
            type="button"
            onClick={() => setSearchQuery("")}
          >
            Clear search
          </button>
        </div>

        <p className="search-results-count" role="status">
          {searchResults.length} products found for "{searchQuery}"
        </p>

        {searchResults.length > 0 ? (
          <div className="product-grid">
            {searchResults.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="search-empty">
            <SearchX size={56} strokeWidth={1.5} />

            <h3>No products found</h3>

            <p>Try searching for a different gadget.</p>

            <button
              className="see-all-btn"
              type="button"
              onClick={() => setSearchQuery("")}
            >
              Browse products
            </button>
          </div>
        )}
      </div>
    );
  }

  // SELECTED CATEGORY

  if (selectedCategory !== "All") {
    const categoryProducts = products.filter(
      (product) => product.category === selectedCategory,
    );

    return (
      <div className="category-page">
        <div className="category-header">
          <h2 className="category-title">{selectedCategory}</h2>

          <button
            className="see-all-btn"
            type="button"
            onClick={() => setSelectedCategory("All")}
          >
            ← Back
          </button>
        </div>

        <div className="product-grid">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    );
  }

  // DEFAULT HOMEPAGE

  return (
    <div className="home-sections">

      {/* PRODUCT CATEGORIES */}

      {categories.map((category) => (
        <div key={category}>

          <CategorySection
            category={category}
            products={products.filter(
              (product) => product.category === category
            )}
            onSeeAll={() => setSelectedCategory(category)}
          />

          {/* NEW ARRIVALS PROMOTIONAL BANNER */}

          {category === "Phones" && (
            <PromoBanner
              title="New arrivals"
              description="Explore our latest phones, laptops and accessories."
              image={`${import.meta.env.BASE_URL}new-arrivals.png`}
              buttonText="Shop new arrivals"
              destination="/new-arrivals"
              variant="light"
            />
          )}

          {/* SPECIAL OFFERS PROMOTIONAL BANNER */}

          {category === "Audio" && (
            <PromoBanner
              title="Great sound. Better prices."
              description="Save on selected headphones and more."
              image={`${import.meta.env.BASE_URL}audio-promo.png`}
              buttonText="Shop deals"
              destination="/deals"
              variant="dark"
            />
          )}

        </div>
      ))}

    </div>
  );
}