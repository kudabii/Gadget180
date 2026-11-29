import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  Heart,
  X,
  Menu,
  History,
} from "lucide-react";
import { useStore } from "./StoreContext";

const categories = [
  "Phones",
  "Audio",
  "Laptops",
  "Smartwatches",
  "Accessories",
];

export default function Header({
  searchQuery,
  setSearchQuery,
  setSelectedCategory,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const { cart, wishlist } = useStore();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const navigate = useNavigate();

  function toggleSearch() {
    if (isSearchOpen) {
      setSearchQuery("");
    }

    setIsMenuOpen(false);
    setIsSearchOpen(!isSearchOpen);
  }

  function toggleMenu() {
    setIsSearchOpen(false);
    setSearchQuery("");
    setIsMenuOpen(!isMenuOpen);
  }

  function handleSearch(e) {
    setSearchQuery(e.target.value);
    setSelectedCategory("All");
    navigate("/");
  }

  function resetSearch() {
    setSearchQuery("");
    setIsSearchOpen(false);
    setIsMenuOpen(false);
    setSelectedCategory("All");
  }

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>

      <button
        className="header-icon-btn mobile-menu-btn"
        type="button"
        onClick={toggleMenu}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        aria-controls="header-navigation"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <Link to="/" className="header-logo" onClick={resetSearch}>
        Gadget180&deg;
      </Link>

      <nav
        id="header-navigation"
        className={`header-nav
          ${isSearchOpen ? "header-nav-hidden" : ""}
          ${isMenuOpen ? "mobile-nav-open" : ""}
        `}
      >
        <Link className="header-link" to="/" onClick={resetSearch}>
          Home
        </Link>

        {categories.map((category) => (
          <Link
            key={category}
            className="header-link"
            to={`/category/${category.toLowerCase()}`}
            onClick={resetSearch}
          >
            {category}
          </Link>
        ))}

        <Link
          className="header-link mobile-orders-link"
          to="/orders"
          onClick={resetSearch}
        >
          Order history
        </Link>
      </nav>

      <div className={`header-actions ${isSearchOpen ? "search-active" : ""}`}>

        <div
          className={`header-search-wrapper ${isSearchOpen ? "search-expanded" : ""}`}
        >
          <button
            className="header-icon-btn"
            type="button"
            onClick={() => {
              setIsMenuOpen(false);
              setIsSearchOpen(true);
            }}
            aria-label="Open search"
            aria-expanded={isSearchOpen}
          >
            <Search size={22} />
          </button>

          {isSearchOpen && (
            <>
              <input
                type="text"
                className="header-search-input"
                placeholder="Search for gadgets..."
                aria-label="Search for gadgets"
                value={searchQuery}
                onChange={handleSearch}
                autoFocus
              />

              <button
                className="header-icon-btn"
                type="button"
                onClick={toggleSearch}
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </>
          )}
        </div>

        <Link
          className="header-icon-btn header-orders"
          to="/orders"
          aria-label="Order history"
          title="Order history"
          onClick={resetSearch}
        >
          <History size={22} />       
        </Link>

        <Link
          className="header-icon-btn header-cart"
          to="/wishlist"
          aria-label="Wishlist"
          onClick={resetSearch}
        >
          <Heart size={22} />

          {wishlist.length > 0 && (
            <span className="header-cart-count">
              {wishlist.length}
            </span>
          )}
        </Link>

        <Link
          className="header-icon-btn header-cart"
          to="/cart"
          aria-label="Shopping cart"
          onClick={resetSearch}
        >
          <ShoppingCart size={22} />

          {cartCount > 0 && (
            <span className="header-cart-count">
              {cartCount}
            </span>
          )}
        </Link>

      </div>
    </header>
  );
}