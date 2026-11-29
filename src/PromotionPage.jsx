import { products } from "./products";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";

export default function PromotionPage({ type }) {
  const isNewArrivals = type === "new-arrivals";

  const promotionalProducts = products.filter((product) =>
    isNewArrivals
      ? product.isNew === true
      : product.oldPrice > product.price
  );

  return (
    <div className="category-page">
      <div className="category-header">

        <h2 className="category-title">
          {isNewArrivals ? "New Arrivals" : "Special Offers"}
        </h2>

        <Link to="/" className="see-all-btn">
          ← Back to home
        </Link>

      </div>

      {promotionalProducts.length > 0 ? (
        <div className="product-grid">
          {promotionalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p>No promotional products available yet.</p>
      )}
    </div>
  );
}