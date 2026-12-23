import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import useAuth from '../hooks/useAuth';
import { fetchProducts } from '../store/productSlice';
import { addToCart } from '../store/cartSlice';
import { toggleWishlistItem } from '../store/wishlistSlice';
import useDebounce from '../hooks/useDebounce';
import ProductFilter from '../components/product/ProductFilter';
import ProductGrid from '../components/product/ProductGrid';
import QuickViewModal from '../components/product/QuickViewModal';

const INITIAL_FILTERS = {
  category: 'All',
  occasion: 'All',
  collectionTag: 'All',
  minPrice: '',
  maxPrice: '',
  priceIndex: 0,
  sort: 'newest',
  search: '',
  page: 1,
};

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const [filters, setFilters] = useState(() => ({
    ...INITIAL_FILTERS,
    category: searchParams.get('category') || 'All',
    occasion: searchParams.get('occasion') || 'All',
    collectionTag: searchParams.get('collectionTag') || 'All',
    search: searchParams.get('search') || '',
  }));

  // Debounce search so API is NOT spammed on every keystroke
  const debouncedSearch = useDebounce(filters.search, 400);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { items: products, pagination, loading, error } = useSelector((state) => state.products);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const wishlistIds = useMemo(
    () => new Set(wishlistItems.map((i) => i._id || i.id)),
    [wishlistItems]
  );

  useEffect(() => {
    const query = {
      category: filters.category,
      occasion: filters.occasion,
      collectionTag: filters.collectionTag,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      sort: filters.sort,
      search: debouncedSearch,
      page: filters.page,
      limit: 8,
    };

    dispatch(fetchProducts(query));

    const nextParams = {};
    if (filters.category !== 'All') nextParams.category = filters.category;
    if (filters.occasion !== 'All') nextParams.occasion = filters.occasion;
    if (filters.collectionTag !== 'All') nextParams.collectionTag = filters.collectionTag;
    if (debouncedSearch) nextParams.search = debouncedSearch;
    setSearchParams(nextParams, { replace: true });
  }, [
    dispatch,
    filters.category,
    filters.occasion,
    filters.collectionTag,
    filters.minPrice,
    filters.maxPrice,
    filters.sort,
    filters.page,
    debouncedSearch,
    setSearchParams,
  ]);

  const handleFilterChange = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
  };

  const requireAuth = (message) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/shop', authMessage: message } });
      return false;
    }
    return true;
  };

  const handleAddToCart = async (product, options = {}) => {
    if (!requireAuth('Please log in to add items to your cart.')) return;
    await dispatch(
      addToCart({
        product,
        quantity: options.quantity || 1,
        size: options.size || product.sizes?.[0] || 'M',
        color: options.color || product.colors?.[0] || 'Blush Pink',
        purchaseType: options.purchaseType || 'Buy',
      })
    );
  };

  const handleBuyNow = async (product, options = {}) => {
    const mode = (options.purchaseType || 'Buy').toLowerCase();
    if (!isAuthenticated) {
      navigate('/login', {
        state: {
          from: `/products/${product._id}?mode=${mode}`,
          authMessage: 'Please log in to complete your purchase.',
          pendingSelection: {
            size: options.size || product.sizes?.[0] || 'M',
            color: options.color || product.colors?.[0] || 'Blush Pink',
            quantity: options.quantity || 1,
            purchaseType: options.purchaseType || 'Buy',
          },
        },
      });
      return;
    }

    const res = await dispatch(
      addToCart({
        product,
        quantity: options.quantity || 1,
        size: options.size || product.sizes?.[0] || 'M',
        color: options.color || product.colors?.[0] || 'Blush Pink',
        purchaseType: options.purchaseType || 'Buy',
      })
    );
    if (addToCart.fulfilled.match(res)) {
      navigate('/checkout');
    }
  };

  const handleToggleWishlist = (product) => {
    if (!requireAuth('Please log in to save items to your wishlist.')) return;
    dispatch(toggleWishlistItem(product));
  };

  return (
    <main className="page-offset">
      <div className="container">
        <div className="our-service-heading" style={{ marginTop: 10, marginBottom: 18 }}>
          <h1>
            Shop &amp; <span>Rent</span>
          </h1>
          <p className="services-subtitle">
            Discover luxury couture, handcrafted jewellery, and signature accessories.
          </p>
        </div>

        <ProductFilter
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
            fontSize: 14,
            color: '#555',
          }}
        >
          <span>
            Showing <strong>{products.length}</strong> of <strong>{pagination.total}</strong> styles
          </span>
          {filters.collectionTag !== 'All' && (
            <button
              type="button"
              className="badge badge-primary"
              style={{ border: 'none', cursor: 'pointer' }}
              onClick={() => handleFilterChange({ collectionTag: 'All', page: 1 })}
            >
              {filters.collectionTag} &times;
            </button>
          )}
        </div>

        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          wishlistIds={wishlistIds}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onRetry={handleReset}
          skeletonCount={8}
        />

        {pagination.pages > 1 && (
          <div className="pagination" aria-label="Pagination">
            <button
              type="button"
              className="page-num"
              disabled={pagination.page <= 1}
              onClick={() => handleFilterChange({ page: pagination.page - 1 })}
              aria-label="Previous page"
            >
              &lt;
            </button>
            {Array.from({ length: pagination.pages }).map((_, idx) => {
              const pageNum = idx + 1;
              return (
                <button
                  key={pageNum}
                  type="button"
                  className={`page-num ${pageNum === pagination.page ? 'active' : ''}`}
                  onClick={() => handleFilterChange({ page: pageNum })}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              type="button"
              className="page-num"
              disabled={pagination.page >= pagination.pages}
              onClick={() => handleFilterChange({ page: pagination.page + 1 })}
              aria-label="Next page"
            >
              &gt;
            </button>
          </div>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistIds.has(quickViewProduct._id) : false}
      />
    </main>
  );
};

export default Shop;
