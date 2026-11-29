import { SlidersHorizontal, RotateCcw } from "lucide-react";

const categories = [
  "Phones",
  "Audio",
  "Laptops",
  "Smartwatches",
  "Accessories",
];

export default function FilterBar({
  filters,
  setFilters,
  resetFilters,
  showCategory = true,
  showOffer = true,
}) {
  function handleChange(e) {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div className="filter-bar">
      <div className="filter-heading">
        <SlidersHorizontal size={20} />
        <span>Filters</span>
      </div>

      <div className="filter-controls">
        {showCategory && (
          <select
            className="filter-select"
            name="category"
            value={filters.category}
            onChange={handleChange}
            aria-label="Filter by category"
          >
            <option value="All">All categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        )}

        <div className="filter-price-range">
          <input
            className="filter-input"
            type="number"
            name="minPrice"
            placeholder="Min ₦"
            min="0"
            value={filters.minPrice}
            onChange={handleChange}
            aria-label="Minimum price"
          />

          <span className="filter-price-separator">–</span>

          <input
            className="filter-input"
            type="number"
            name="maxPrice"
            placeholder="Max ₦"
            min="0"
            value={filters.maxPrice}
            onChange={handleChange}
            aria-label="Maximum price"
          />
        </div>

        {showOffer && (
          <select
            className="filter-select"
            name="offer"
            value={filters.offer}
            onChange={handleChange}
            aria-label="Filter by offers"
          >
            <option value="All">All offers</option>
            <option value="new">New arrivals</option>
            <option value="discount">Discounted products</option>
          </select>
        )}

        <select
          className="filter-select"
          name="sort"
          value={filters.sort}
          onChange={handleChange}
          aria-label="Sort products"
        >
          <option value="default">Sort by: Default</option>
          <option value="price-low">Price: Low to high</option>
          <option value="price-high">Price: High to low</option>
          <option value="name-az">Name: A–Z</option>
          <option value="name-za">Name: Z–A</option>
        </select>

        <button
          className="filter-reset"
          type="button"
          onClick={resetFilters}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>
    </div>
  );
}