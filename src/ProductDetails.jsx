import { useParams, Link } from "react-router-dom";
import { products } from "./products";
import { ChevronRight, Check, ShoppingCart, Heart } from "lucide-react";
import ProductCard from "./ProductCard";
import { useEffect } from "react";
import { useStore } from "./StoreContext";

export default function ProductDetails() {
  const { slug } = useParams();

  const { wishlist, addToCart, toggleWishlist } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const product = products.find(
    (product) => product.slug === slug
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  // CHECK WISHLIST STATUS

  const liked = wishlist.some(
    (item) => item.id === product.id
  );

  // CHECK FOR DISCOUNT

  const hasDiscount = product.oldPrice > product.price;

  const discount = hasDiscount
    ? Math.round(
        ((product.oldPrice - product.price) / product.oldPrice) * 100
      )
    : 0;

  // RELATED PRODUCTS

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4);

  return (
    <div className="product-details">

      {/* BREADCRUMB NAVIGATION */}

      <div className="product-breadcrumb">
        <Link to="/">Home</Link>

        <ChevronRight size={14} />

        <Link to={`/category/${product.category.toLowerCase()}`}>
          {product.category}
        </Link>

        <ChevronRight size={14} />

        <span>{product.name}</span>
      </div>

      {/* MAIN PRODUCT LAYOUT */}

      <div className="product-details-layout">

        {/* PRODUCT IMAGE */}

        <div className="details-image-container">

          <div className="product-badges">
            {product.isNew && (
              <span className="new-badge">NEW</span>
            )}

            {hasDiscount && (
              <span className="discount-badge">-{discount}%</span>
            )}
          </div>

          <img
            className="details-image"
            src={product.image}
            alt={product.name}
          />

        </div>

        {/* PRODUCT INFORMATION */}

        <div className="details-info">

          <h1 className="details-name">
            {product.name}
          </h1>

          <div className="details-pricing">

            <p className="details-price">
              ₦{product.price.toLocaleString()}
            </p>

            {hasDiscount && (
              <p className="details-old-price">
                ₦{product.oldPrice.toLocaleString()}
              </p>
            )}

          </div>

          <hr className="details-divider" />

          {/* DESCRIPTION */}

          <h3>Product description</h3>

          <p className="details-description">
            {product.description}
          </p>

          {/* SPECIFICATIONS */}

          <div className="details-specifications">

            <h3>Specifications</h3>

            <ul className="specifications-list">
              {product.specs.map((spec, index) => (
                <li key={index}>
                  <Check size={16} />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

          </div>

          {/* PRODUCT ACTIONS */}

          <div className="details-actions">

            <button
              className="details-cart-btn"
              type="button"
              onClick={() => addToCart(product)}
            >
              <ShoppingCart size={20} />
              Add to cart
            </button>

            <button
              className={
                liked
                  ? "details-wishlist-btn details-wishlist-active"
                  : "details-wishlist-btn"
              }
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={
                liked
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              aria-pressed={liked}
            >
              <Heart
                size={22}
                fill={liked ? "currentColor" : "none"}
              />
            </button>

          </div>

        </div>
      </div>

      {/* RELATED PRODUCTS */}

      {relatedProducts.length > 0 && (
        <section className="related-products">

          <div className="category-header">
            <h2 className="category-title">
              Related Products
            </h2>

            <Link
              to={`/category/${product.category.toLowerCase()}`}
              className="see-all-btn"
            >
              See all
            </Link>
          </div>

          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>

        </section>
      )}

    </div>
  );
}