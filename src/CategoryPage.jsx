import { useParams, Link } from "react-router-dom";
import { products } from "./products";
import ProductCard from "./ProductCard";

export default function CategoryPage() {
  const { name } = useParams();

  const categoryProducts = products.filter(
    (product) => product.category.toLowerCase() === name
  );

  const title = categoryProducts.length > 0 ? categoryProducts[0].category : name;

  return (
    <div className="category-page">
      <div className="category-header">
        <h2 className="category-title">{title}</h2>
        <Link className="see-all-btn" to="/">← Back</Link>
      </div>
      <div className="product-grid">
        {categoryProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}