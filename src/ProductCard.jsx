import { Heart, ShoppingCart } from "lucide-react";
import { useStore } from "./StoreContext";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const liked = wishlist.some((item) => item.id === product.id);

  // CHECK FOR DISCOUNT

  const hasDiscount = product.oldPrice > product.price;

  const discount = hasDiscount
    ? Math.round(
        ((product.oldPrice - product.price) / product.oldPrice) * 100
      )
    : 0;

  return (
    <div className="product-card">

      {/* PROMOTIONAL BADGES */}

      <div className="product-badges">
        {product.isNew && (
          <span className="new-badge">NEW</span>
        )}

        {hasDiscount && (
          <span className="discount-badge">-{discount}%</span>
        )}
      </div>

      {/* WISHLIST BUTTON */}

      <button
        className={liked ? "card-heart card-heart-active" : "card-heart"}
        type="button"
        onClick={() => toggleWishlist(product)}
      >
        <Heart size={18} fill={liked ? "currentColor" : "none"} />
      </button>

      {/* CLICKABLE PRODUCT IMAGE AND NAME */}

      <Link
          to={`/product/${product.slug}`}
          className="product-card-link"
      >
        <img
          className="product-card-image"
          src={product.image}
          alt={product.name}
        />

        <h3 className="product-card-name">{product.name}</h3>
      </Link>

      {/* PRODUCT PRICING AND CART */}

      <div className="product-card-bottom">

        <div className="product-price-group">

          {hasDiscount && (
            <p className="product-old-price">
              ₦{product.oldPrice.toLocaleString()}
            </p>
          )}

          <p className="product-card-price">
            ₦{product.price.toLocaleString()}
          </p>

        </div>

        <button
          className="card-cart-btn"
          type="button"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={18} />
        </button>

      </div>
    </div>
  );
}