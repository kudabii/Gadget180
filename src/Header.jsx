import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  Heart,
  X,
  Menu,
  UserRound,
  History,
  LogIn,
  LogOut,
  UserPlus,
} from "lucide-react";
import { useStore } from "./StoreContext";
import { useAuth } from "./AuthContext";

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
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const profileRef = useRef(null);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setIsProfileOpen(false);
      }
    }

    function handleEscape(e) {
      if (e.key === "Escape") {
        setIsProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const { cart, wishlist } = useStore();
  const { user, isAuthenticated, logout } = useAuth();

  // COUNT UNIQUE PRODUCTS IN THE CART

  const cartCount = cart.length;

  const navigate = useNavigate();

  function toggleSearch() {
    if (isSearchOpen) {
      setSearchQuery("");
    }

    setIsMenuOpen(false);
    setIsProfileOpen(false);
    setIsSearchOpen(!isSearchOpen);
  }

  function toggleMenu() {
    setIsSearchOpen(false);
    setIsProfileOpen(false);
    setSearchQuery("");
    setIsMenuOpen(!isMenuOpen);
  }

  function toggleProfile() {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery("");
    setIsProfileOpen(!isProfileOpen);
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
    setIsProfileOpen(false);
    setSelectedCategory("All");
  }

  // HANDLE LOGOUT

  function handleLogout() {
    logout();
    resetSearch();
    navigate("/");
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
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `header-link ${isActive ? "header-link-active" : ""}`
          }
          onClick={resetSearch}
        >
          Home
        </NavLink>

        {categories.map((category) => (
          <NavLink
            key={category}
            to={`/category/${category.toLowerCase()}`}
            className={({ isActive }) =>
              `header-link ${isActive ? "header-link-active" : ""}`
            }
            onClick={resetSearch}
          >
            {category}
          </NavLink>
        ))}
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
              setIsProfileOpen(false);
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

        <div className="header-profile" ref={profileRef}>
          <button
            className="header-icon-btn"
            type="button"
            onClick={toggleProfile}
            aria-label="Profile"
            aria-expanded={isProfileOpen}
            aria-controls="profile-dropdown"
          >
            <UserRound size={22} />
          </button>

          {isProfileOpen && (
            <div
              className="profile-dropdown"
              id="profile-dropdown"
            >
              <div className="profile-dropdown-user">
                <strong>
                  {isAuthenticated
                    ? `Hello, ${user.name.split(" ")[0]}`
                    : "Welcome, Guest"}
                </strong>

                <small>
                  {isAuthenticated
                    ? user.email
                    : "Log in or create an account"}
                </small>
              </div>

              {!isAuthenticated && (
                <>
                  <Link
                    className="profile-dropdown-link"
                    to="/login"
                    onClick={resetSearch}
                  >
                    <LogIn size={18} />
                    Log in
                  </Link>

                  <Link
                    className="profile-dropdown-link"
                    to="/signup"
                    onClick={resetSearch}
                  >
                    <UserPlus size={18} />
                    Sign up
                  </Link>
                </>
              )}

              <Link
                className="profile-dropdown-link"
                to="/wishlist"
                onClick={resetSearch}
              >
                <Heart size={18} />
                My Wishlist

                {wishlist.length > 0 && (
                  <span className="profile-wishlist-count">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {isAuthenticated && (
                <>
                  <Link
                    className="profile-dropdown-link"
                    to="/orders"
                    onClick={resetSearch}
                  >
                    <History size={18} />
                    Order History
                  </Link>

                  <button
                    type="button"
                    className="profile-dropdown-link profile-logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={18} />
                    Log out
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}