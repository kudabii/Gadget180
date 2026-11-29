import Header from "./Header";
import Hero from "./Hero";
import ProductGrid from "./ProductGrid";
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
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

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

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
      <Header
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <Toast />

      <Routes>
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

        <Route path="/orders" element={<OrderHistory />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;