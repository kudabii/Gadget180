import Header from "./Header";
import Hero from "./Hero";
import ProductGrid from "./ProductGrid";
import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import CategoryPage from "./CategoryPage";
import Toast from "./Toast";
import WishlistPage from "./WishlistPage";
import CartPage from "./CartPage";
import PromotionPage from "./PromotionPage";
import ProductDetails from "./ProductDetails";
import ShopPage from "./ShopPage";
import ShopByCategory from "./ShopByCategory";
import Footer from "./Footer";
import CheckoutPage from "./CheckoutPage";
import OrderHistory from "./OrderHistory";
import ScrollToTop from "./ScrollToTop";
import Login from "./Login";
import Signup from "./Signup";
import { useAuth } from "./AuthContext";

// INFORMATION PAGES

import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import DeliveryPage from "./DeliveryPage";
import ReturnsPage from "./ReturnsPage";
import FAQPage from "./FAQPage";
import PrivacyPage from "./PrivacyPage";
import TermsPage from "./TermsPage";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const { isAuthenticated } = useAuth();

  const location = useLocation();

  // CHECK IF CURRENT PAGE IS AN AUTHENTICATION PAGE

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  const isSearching =
    searchQuery.trim() !== "" &&
    searchQuery !== debouncedQuery;

  useEffect(() => {
    if (!searchQuery.trim()) {
      setDebouncedQuery("");
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 700);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <>
      <ScrollToTop />

      {!isAuthPage && (
        <Header
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      )}

      <Toast />

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={
            <>
              {!searchQuery.trim() && (
                <>
                  <Hero />
                  {selectedCategory === "All" && <ShopByCategory />}
                </>
              )}

              <ProductGrid
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={
                  searchQuery.trim() ? debouncedQuery : ""
                }
                setSearchQuery={setSearchQuery}
                isSearching={isSearching}
              />
            </>
          }
        />

        {/* SHOPPING ROUTES */}

        <Route path="/category/:name" element={<CategoryPage />} />

        <Route path="/wishlist" element={<WishlistPage />} />

        <Route path="/cart" element={<CartPage />} />

        <Route
          path="/new-arrivals"
          element={<PromotionPage type="new-arrivals" />}
        />

        <Route
          path="/deals"
          element={<PromotionPage type="deals" />}
        />

        <Route
          path="/product/:slug"
          element={<ProductDetails />}
        />

        <Route path="/shop" element={<ShopPage />} />

        <Route path="/checkout" element={<CheckoutPage />} />

        {/* PROTECTED ORDER HISTORY ROUTE */}

        <Route
          path="/orders"
          element={
            isAuthenticated
              ? <OrderHistory />
              : <Navigate to="/login" replace />
          }
        />

        {/* INFORMATION ROUTES */}

        <Route path="/about" element={<AboutPage />} />

        <Route path="/contact" element={<ContactPage />} />

        <Route path="/delivery" element={<DeliveryPage />} />

        <Route path="/returns" element={<ReturnsPage />} />

        <Route path="/faq" element={<FAQPage />} />

        <Route path="/privacy" element={<PrivacyPage />} />

        <Route path="/terms" element={<TermsPage />} />

        {/* AUTHENTICATION ROUTES */}

        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : <Login />
          }
        />

        <Route
          path="/signup"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : <Signup />
          }
        />

      </Routes>

      {!isAuthPage && <Footer />}
    </>
  );
}

export default App;