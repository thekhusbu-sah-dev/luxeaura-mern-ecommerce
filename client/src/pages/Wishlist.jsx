import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import useAuth from '../hooks/useAuth';
import { addToCart, setDrawerOpen } from '../store/cartSlice';
import {
  fetchWishlist,
  toggleWishlistItem,
  removeWishlistItem,
} from '../store/wishlistSlice';
import ProductCard from '../components/product/ProductCard';
import QuickViewModal from '../components/product/QuickViewModal';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';

const Wishlist = () => {
  const { isAuthenticated } = useAuth();
  const { items: wishlistItems, loading, error } = useSelector((state) => state.wishlist);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [actionError, setActionError] = useState('');
  const [busyId, setBusyId] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchWishlist());
    }
  }, [dispatch, isAuthenticated]);

  const ids = useMemo(
    () => new Set(wishlistItems.map((i) => i._id || i.id)),
    [wishlistItems]
  );

  const buildCartPayload = (product, options = {}) => ({
    product,
    productId: product._id || product.id,
    quantity: Math.max(1, Number(options.quantity) || 1),
    size: options.size || product.sizes?.[0] || 'M',
    color: options.color || product.colors?.[0] || 'Blush Pink',
    purchaseType: options.purchaseType || 'Buy',
  });

  const handleMoveToCart = async (product, options = {}) => {
    if (!product) return;
    const productId = product._id || product.id;
    setActionError('');
    setBusyId(productId);
    try {
      const addRes = await dispatch(addToCart(buildCartPayload(product, options)));
      if (addToCart.rejected.match(addRes)) {
        setActionError(addRes.payload || 'Failed to move item to cart.');
        return;
      }

      if (productId) {
        await dispatch(removeWishlistItem(productId));
      }
      dispatch(setDrawerOpen(true));
    } finally {
      setBusyId(null);
    }
  };

  const handleBuyNow = async (product, options = {}) => {
    if (!product) return;
    const productId = product._id || product.id;
    setActionError('');
    setBusyId(productId);
    try {
      const addRes = await dispatch(addToCart(buildCartPayload(product, options)));
      if (addToCart.rejected.match(addRes)) {
        setActionError(addRes.payload || 'Failed to add item for checkout.');
        return;
      }

      if (productId) {
        await dispatch(removeWishlistItem(productId));
      }
      dispatch(setDrawerOpen(false));
      navigate('/checkout');
    } finally {
      setBusyId(null);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="page-offset container" style={{ paddingBottom: 70 }}>
        <div className="our-service-heading" style={{ marginTop: 10 }}>
          <h1>
            My <span>Wishlist</span>
          </h1>
        </div>
        <EmptyState
          icon="fa-solid fa-lock"
          title="Login to view your wishlist"
          description="Your saved couture items are securely linked to your account."
          actionLabel="Login Now"
          onAction={() =>
            navigate('/login', {
              state: {
                from: '/wishlist',
                authMessage: 'Please log in to view and manage your saved wishlist.',
              },
            })
          }
        />
      </main>
    );
  }

  return (
    <main className="page-offset container" style={{ paddingBottom: 70 }}>
      <div className="our-service-heading" style={{ marginTop: 10 }}>
        <h1>
          My <span>Wishlist</span>
        </h1>
      </div>

      {(actionError || error) && (
        <div className="alert alert-error">{actionError || error}</div>
      )}

      {loading ? (
        <Loader text="Loading your saved wishlist…" />
      ) : wishlistItems.length === 0 ? (
        <EmptyState
          icon="fa-regular fa-heart"
          title="Your wishlist is empty"
          description="Save your favorite gowns, bridal jewellery, and accessories here."
          actionLabel="Browse Collection"
          actionTo="/shop"
        />
      ) : (
        <div className="lux-grid">
          {wishlistItems.map((product) => {
            const id = product._id || product.id;
            return (
              <ProductCard
                key={id}
                product={product}
                isWishlisted={ids.has(id)}
                busy={busyId === id}
                addToCartLabel="Move to Cart"
                onAddToCart={handleMoveToCart}
                onBuyNow={handleBuyNow}
                onQuickView={(p) => setQuickViewProduct(p)}
                onToggleWishlist={(p) => dispatch(toggleWishlistItem(p))}
              />
            );
          })}
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleMoveToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={(p) => dispatch(toggleWishlistItem(p))}
        isWishlisted={
          quickViewProduct ? ids.has(quickViewProduct._id || quickViewProduct.id) : false
        }
      />
    </main>
  );
};

export default Wishlist;
