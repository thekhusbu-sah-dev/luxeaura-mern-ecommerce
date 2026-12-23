import ProductCard from './ProductCard';
import Loader from '../common/Loader';
import EmptyState from '../common/EmptyState';
import './Product.css';

const ProductGrid = ({
  products = [],
  loading = false,
  error = null,
  wishlistIds = new Set(),
  onAddToCart,
  onToggleWishlist,
  onQuickView,
  onRetry,
  skeletonCount = 8,
}) => {
  if (loading) {
    return <Loader variant="skeleton" count={skeletonCount} />;
  }

  if (error) {
    return (
      <EmptyState
        icon="fa-solid fa-triangle-exclamation"
        title="Unable to load products"
        description={error}
        actionLabel={onRetry ? 'Try Again' : 'Back to Home'}
        onAction={onRetry}
        actionTo={onRetry ? undefined : '/'}
      />
    );
  }

  if (!products.length) {
    return (
      <EmptyState
        icon="fa-solid fa-magnifying-glass"
        title="No matching styles found"
        description="Try clearing a filter or searching with different keywords."
        actionLabel="View All Products"
        onAction={onRetry}
      />
    );
  }

  return (
    <div className="lux-grid">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          isWishlisted={wishlistIds.has(product._id)}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
