import { useSearchParams } from "react-router-dom";
import { products } from "./products";

const validCategories = [
  "All",
  ...new Set(products.map((product) => product.category)),
];

const validBrands = [
  "All",
  ...new Set(
    products.map((product) => product.brand).filter(Boolean)
  ),
];

const validOffers = ["All", "new", "discount"];

const validSortOptions = [
  "default",
  "price-low",
  "price-high",
  "name-az",
  "name-za",
];

// VALIDATE FILTER VALUES

function validateFilter(key, value, defaultValue) {
  if (value === null) return defaultValue;

  switch (key) {
    case "category":
      return validCategories.includes(value)
        ? value
        : defaultValue;

    case "brand":
      return validBrands.includes(value)
        ? value
        : defaultValue;

    case "offer":
      return validOffers.includes(value)
        ? value
        : defaultValue;

    case "sort":
      return validSortOptions.includes(value)
        ? value
        : defaultValue;

    case "minPrice":
    case "maxPrice":
      return value.trim() !== "" &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0
        ? value
        : defaultValue;

    default:
      return value;
  }
}

export default function useUrlFilters(initialFilters) {
  const [searchParams, setSearchParams] = useSearchParams();

  // GET VALID FILTER VALUES FROM THE URL

  const filters = {};

  Object.keys(initialFilters).forEach((key) => {
    filters[key] = validateFilter(
      key,
      searchParams.get(key),
      initialFilters[key]
    );
  });

  // UPDATE PAGE NUMBER

  function setCurrentPage(page) {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      params.set("page", String(page));

      return params;
    });
  }

  // UPDATE FILTERS IN THE URL

  function updateFilters(newFilters) {
    const updatedFilters =
      typeof newFilters === "function"
        ? newFilters(filters)
        : newFilters;

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      Object.keys(initialFilters).forEach((key) => {
        const value = updatedFilters[key];

        if (
          value === initialFilters[key] ||
          value === "" ||
          value === undefined ||
          value === null
        ) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      // RESET PAGINATION WHEN FILTERS CHANGE

      params.set("page", "1");

      return params;
    });
  }

  // RESET ALL FILTERS

  function resetFilters() {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      Object.keys(initialFilters).forEach((key) => {
        params.delete(key);
      });

      params.set("page", "1");

      return params;
    });
  }

  return {
    filters,
    searchParams,
    setSearchParams,
    setCurrentPage,
    updateFilters,
    resetFilters,
  };
}