import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingCart } from "lucide-react";
import { useStore } from "./StoreContext";
import ProductCard from "./ProductCard";

export default function WishlistPage() {
  const {
    wishlist,
    clearWishlist,
    addAllWishlistToCart,
  } = useStore();

  const navigate = useNavigate();

  function handleAddAllToCart() {
    addAllWishlistToCart();
    navigate("/cart");
  }

  return (
    <div className="category-page">
      <div className="category-header">
        <h2 className="category-title">Wishlist</h2>

        <div className="page-header-actions">
          {wishlist.length > 0 && (
            <>
              <button
                className="add-all-cart-btn"
                type="button"
                onClick={handleAddAllToCart}
              >
                <ShoppingCart size={16} />
                Add all to cart
              </button>

              <button
                className="clear-items-btn"
                type="button"
                onClick={clearWishlist}
              >
                <Trash2 size={16} />
                Clear wishlist
              </button>
            </>
          )}

          <Link className="see-all-btn" to="/">
            ← Back
          </Link>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <p className="empty-message">
          Your wishlist is empty. Tap the heart on any
          product to save it here.
        </p>
      ) : (
        <div className="product-grid">
          {wishlist.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  );
}