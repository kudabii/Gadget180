import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";

export default function CategorySection({
  category,
  products,
}) {
  const preview = products.slice(0, 6);

  return (
    <div className="category-section" id={category}>
      <div className="category-header">
        <h2 className="category-title">{category}</h2>

        <Link
          className="see-all-btn"
          to={`/category/${category.toLowerCase()}`}
        >
          See all
        </Link>
      </div>

      <div className="product-grid">
        {preview.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}