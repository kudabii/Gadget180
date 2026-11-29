export default function ProductSkeleton() {
  return (
    <div className="product-skeleton" aria-hidden="true">
      <div className="skeleton-heart skeleton-shimmer"></div>

      <div className="skeleton-image skeleton-shimmer"></div>

      <div className="skeleton-name skeleton-shimmer"></div>

      <div className="skeleton-bottom">
        <div className="skeleton-price skeleton-shimmer"></div>
        <div className="skeleton-cart skeleton-shimmer"></div>
      </div>
    </div>
  );
}