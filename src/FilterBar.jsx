
import { SlidersHorizontal, RotateCcw } from "lucide-react";
import FilterDropdown from "./FilterDropdown";
import { useRef } from "react";

const categories = [
  "Phones",
  "Audio",
  "Laptops",
  "Smartwatches",
  "Accessories",
];

const categoryOptions = [
  { value: "All", label: "All categories" },

  ...categories.map((category) => ({
    value: category,
    label: category,
  })),
];

const offerOptions = [
  { value: "All", label: "All offers" },
  { value: "new", label: "New arrivals" },
  { value: "discount", label: "Discounted products" },
];

const sortOptions = [
  { value: "default", label: "Sort by: Default" },
  { value: "price-low", label: "Price: Low to high" },
  { value: "price-high", label: "Price: High to low" },
  { value: "name-az", label: "Name: A–Z" },
  { value: "name-za", label: "Name: Z–A" },
];

export default function FilterBar({
  filters,
  setFilters,
  resetFilters,
  availableProducts = [],
  showCategory = true,
  showOffer = true,
}) {
  const maxPriceRef = useRef(null);

  // GET PRODUCTS FROM THE SELECTED CATEGORY

  const brandProducts = availableProducts.filter(
    (product) =>
      !showCategory ||
      filters.category === "All" ||
      product.category === filters.category
  );

  // GET UNIQUE BRANDS

  const brands = [
    ...new Set(
      brandProducts
        .map((product) => product.brand)
        .filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b));

  // GENERATE BRAND OPTIONS

  const brandOptions = [
    { value: "All", label: "All brands" },

    ...brands.map((brand) => ({
      value: brand,
      label: brand,
    })),
  ];

  function updateFilter(name, value) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,

      // RESET BRAND WHEN CATEGORY CHANGES

      ...(name === "category" ? { brand: "All" } : {}),
    }));
  }

  function handleChange(e) {
    const { name, value } = e.target;

    updateFilter(name, value);
  }

  // MOVE FOCUS TO MAXIMUM PRICE WHEN ENTER IS PRESSED

  function handleMinPriceKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      maxPriceRef.current?.focus();
    }
  }

  return (
    <div className="filter-bar">
      <div className="filter-heading">
        <SlidersHorizontal size={20} />
        <span>Filters</span>
      </div>

      <div className="filter-controls">

        {showCategory && (
          <FilterDropdown
            name="category"
            value={filters.category}
            options={categoryOptions}
            onChange={updateFilter}
            label="Filter by category"
          />
        )}

        <FilterDropdown
          name="brand"
          value={filters.brand}
          options={brandOptions}
          onChange={updateFilter}
          label="Filter by brand"
        />

        <div className="filter-price-range">
          <input
            className="filter-input"
            type="number"
            name="minPrice"
            placeholder="Min ₦"
            min="0"
            value={filters.minPrice}
            onChange={handleChange}
            onKeyDown={handleMinPriceKeyDown}
            aria-label="Minimum price"
          />

          <span className="filter-price-separator">–</span>

          <input
            ref={maxPriceRef}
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
          <FilterDropdown
            name="offer"
            value={filters.offer}
            options={offerOptions}
            onChange={updateFilter}
            label="Filter by offers"
          />
        )}

        <FilterDropdown
          name="sort"
          value={filters.sort}
          options={sortOptions}
          onChange={updateFilter}
          label="Sort products"
        />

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
