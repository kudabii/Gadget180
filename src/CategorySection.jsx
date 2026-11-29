import ProductCard from "./ProductCard";

export default function CategorySection({ category, products, onSeeAll }) {
  const preview = products.slice(0, 6);

  return (
    <div className="category-section" id={category}>
      <div className="category-header">
        <h2 className="category-title">{category}</h2>
        <button className="see-all-btn" type="button" onClick={onSeeAll}>
          See all
        </button>
      </div>
      <div className="product-grid">
        {preview.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
