import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../../store/productSlice';
import { addToCart, setDrawerOpen } from '../../store/cartSlice';
import { toggleWishlistItem } from '../../store/wishlistSlice';
import { productService } from '../../services/productService';
import useAuth from '../../hooks/useAuth';
import { formatCurrency, formatDate } from '../../utils/formatters';
import ImageGallery from '../../components/product/ImageGallery';
import RatingStars from '../../components/common/RatingStars';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import '../../components/product/Product.css';
import '../../components/cart/Cart.css';
import '../Dashboard/Dashboard.css';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedProduct: product, detailLoading, error } = useSelector((state) => state.products);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const { isAuthenticated } = useAuth();

  const initialMode =
    location.state?.pendingSelection?.purchaseType ||
    (searchParams.get('mode')?.toLowerCase() === 'rent' ? 'Rent' : 'Buy');

  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Blush Pink');
  const [purchaseType, setPurchaseType] = useState(initialMode);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [buyingNow, setBuyingNow] = useState(false);

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (product) {
      const pending = location.state?.pendingSelection;
      setSelectedSize(
        pending?.size && product.sizes?.includes(pending.size)
          ? pending.size
          : product.sizes?.[0] || 'M'
      );
      setSelectedColor(
        pending?.color && product.colors?.includes(pending.color)
          ? pending.color
          : product.colors?.[0] || 'Blush Pink'
      );
      if (pending?.purchaseType === 'Rent' && product.rentalPrice > 0) {
        setPurchaseType('Rent');
      } else if (searchParams.get('mode')?.toLowerCase() === 'rent' && product.rentalPrice > 0) {
        setPurchaseType('Rent');
      } else {
        setPurchaseType('Buy');
      }
      if (pending?.quantity) {
        setQuantity(Math.min(Math.max(1, Number(pending.quantity)), product.stock || 1));
      } else {
        setQuantity(1);
      }
    }
  }, [product, location.state, searchParams]);

  if (detailLoading) {
    return (
      <main className="page-offset container">
        <Loader text="Loading couture details…" />
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="page-offset container">
        <EmptyState
          icon="fa-solid fa-triangle-exclamation"
          title="Product not found"
          description={error || 'This item may have been removed or moved.'}
          actionLabel="Back to Shop"
          actionTo="/shop"
        />
      </main>
    );
  }

  const isWishlisted = wishlistItems.some((item) => (item._id || item.id) === product._id);
  const displayPrice =
    purchaseType === 'Rent' && product.rentalPrice > 0 ? product.rentalPrice : product.price;

  const requireAuth = (message) => {
    if (!isAuthenticated) {
      navigate('/login', {
        state: {
          from: `/products/${id}?mode=${purchaseType.toLowerCase()}`,
          authMessage: message,
          pendingSelection: { size: selectedSize, color: selectedColor, quantity, purchaseType },
        },
      });
      return false;
    }
    return true;
  };

  const handleAddToCart = async () => {
    if (!requireAuth('Please log in to add items to your cart.')) return;
    const res = await dispatch(
      addToCart({
        product,
        quantity,
        size: selectedSize,
        color: selectedColor,
        purchaseType,
      })
    );
    if (addToCart.fulfilled.match(res)) {
      dispatch(setDrawerOpen(true));
    }
  };

  const handleBuyNow = async () => {
    if (!requireAuth('Please log in to proceed to checkout.')) return;
    setBuyingNow(true);
    try {
      const res = await dispatch(
        addToCart({
          product,
          quantity,
          size: selectedSize,
          color: selectedColor,
          purchaseType,
        })
      );
      if (addToCart.fulfilled.match(res)) {
        dispatch(setDrawerOpen(false));
        navigate('/checkout');
      }
    } finally {
      setBuyingNow(false);
    }
  };

  const handleToggleWishlist = () => {
    if (!requireAuth('Please log in to save items to your wishlist.')) return;
    dispatch(toggleWishlistItem(product));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    setReviewSubmitting(true);
    setReviewMsg('');
    try {
      await productService.createReview(product._id, {
        rating: Number(reviewRating),
        comment: reviewComment.trim(),
      });
      setReviewComment('');
      setReviewMsg('Thank you! Your review has been added.');
      dispatch(fetchProductById(product._id));
    } catch (err) {
      setReviewMsg(err.message);
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <main className="page-offset container" style={{ paddingBottom: 70 }}>
      <p style={{ marginBottom: 18, fontSize: 14, color: '#666' }}>
        <Link to="/" style={{ color: '#ff3366' }}>Home</Link> /{' '}
        <Link to="/shop" style={{ color: '#ff3366' }}>Shop</Link> /{' '}
        <span>{product.title}</span>
      </p>

      <ImageGallery images={product.images} title={product.title} />

      <div className="panel-card" style={{ textAlign: 'center', marginBottom: 34 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
          <Badge variant="primary">{product.category}</Badge>
          <Badge variant="info">{product.occasion}</Badge>
          {product.stock > 0 ? (
            <Badge variant="success">In Stock ({product.stock})</Badge>
          ) : (
            <Badge variant="danger">Out of Stock</Badge>
          )}
        </div>

        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: 10 }}>{product.title}</h1>
        <div style={{ marginBottom: 12 }}>
          <RatingStars rating={product.rating} count={product.numReviews} />
        </div>

        <p style={{ fontSize: 30, fontWeight: 700, color: '#ff3366', marginBottom: 16 }}>
          {formatCurrency(displayPrice)}
          {purchaseType === 'Rent' && (
            <span style={{ fontSize: 14, color: '#666', marginLeft: 8 }}>(3-Day Rental)</span>
          )}
        </p>

        {product.rentalPrice > 0 && (
          <div style={{ marginBottom: 20 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#777', textTransform: 'uppercase', letterSpacing: 0.6, display: 'block', marginBottom: 8 }}>
              Choose Option
            </span>
            <div className="mode-toggle-group" role="group" aria-label="Choose Buy or Rent">
              <button
                type="button"
                className={`mode-toggle-btn ${purchaseType === 'Buy' ? 'active' : ''}`}
                onClick={() => setPurchaseType('Buy')}
              >
                <span>Buy • {formatCurrency(product.price)}</span>
                <span className="mode-toggle-sub">(Own Forever)</span>
              </button>
              <button
                type="button"
                className={`mode-toggle-btn ${purchaseType === 'Rent' ? 'active' : ''}`}
                onClick={() => setPurchaseType('Rent')}
              >
                <span>Rent • {formatCurrency(product.rentalPrice)}</span>
                <span className="mode-toggle-sub">(3-Day Rental)</span>
              </button>
            </div>
          </div>
        )}

        <div className="detail-variants-row">
          <div>
            <span style={{ fontSize: 14, fontWeight: 600, display: 'block', marginBottom: 8 }}>Size</span>
            <div className="lux-sizes" style={{ justifyContent: 'center', margin: 0 }}>
              {(product.sizes || ['S', 'M', 'L', 'XL']).map((size) => (
                <button
                  key={size}
                  type="button"
                  className={selectedSize === size ? 'active' : ''}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span style={{ fontSize: 14, fontWeight: 600, display: 'block', marginBottom: 8 }}>Color</span>
            <select
              className="cart-select"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              style={{ minWidth: 150, padding: '10px 14px' }}
            >
              {(product.colors || ['Blush Pink']).map((color) => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>

          <div>
            <span style={{ fontSize: 14, fontWeight: 600, display: 'block', marginBottom: 8 }}>Qty</span>
            <div className="qty-control" style={{ height: 42 }}>
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}>+</button>
            </div>
          </div>
        </div>

        <div className="detail-cta-row">
          <Button
            variant="accent"
            size="lg"
            disabled={product.stock === 0 || buyingNow}
            loading={buyingNow}
            onClick={handleBuyNow}
          >
            <i className="fa-solid fa-bolt" /> {purchaseType === 'Rent' ? 'Rent Now' : 'Buy Now'} • {formatCurrency(displayPrice * quantity)}
          </Button>
          <Button
            variant="primary"
            size="lg"
            disabled={product.stock === 0 || buyingNow}
            onClick={handleAddToCart}
          >
            <i className="fa-solid fa-bag-shopping" /> Add to Cart
          </Button>
          <Button
            variant={isWishlisted ? 'dark' : 'outline'}
            size="lg"
            onClick={handleToggleWishlist}
          >
            <i className={`${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart`} />{' '}
            {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
          </Button>
        </div>
      </div>

      {/* ================= TABS (Preserved Red Pill Style) ================= */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="tab-buttons-wrapper">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
            onClick={() => setActiveTab('specs')}
          >
            Specifications
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews ({product.reviews?.length || 0})
          </button>
        </div>
      </div>

      <div className="panel-card">
        {activeTab === 'description' && (
          <p style={{ fontSize: 16, lineHeight: 1.8, color: '#333' }}>{product.description}</p>
        )}

        {activeTab === 'specs' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {(product.specifications?.length ? product.specifications : [
              { label: 'Category', value: product.category },
              { label: 'Occasion', value: product.occasion },
              { label: 'Collection', value: product.collectionTag },
              { label: 'Care', value: 'Professional Dry Clean Recommended' },
            ]).map((spec) => (
              <div
                key={spec.label}
                style={{ padding: 16, borderRadius: 12, background: '#fdfbfb', border: '1px solid #f1dada' }}
              >
                <div style={{ fontSize: 12, textTransform: 'uppercase', color: '#888' }}>{spec.label}</div>
                <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4 }}>{spec.value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            {product.reviews?.length ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
                {product.reviews.map((rev) => (
                  <div
                    key={rev._id}
                    style={{ padding: 16, borderRadius: 12, background: '#fdfbfb', border: '1px solid #f2e4e4' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <strong>{rev.name}</strong>
                      <span style={{ fontSize: 12, color: '#777' }}>{formatDate(rev.createdAt)}</span>
                    </div>
                    <RatingStars rating={rev.rating} />
                    <p style={{ marginTop: 8, fontSize: 14, color: '#333' }}>{rev.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#666', marginBottom: 20 }}>No customer reviews yet. Be the first to review!</p>
            )}

            {isAuthenticated ? (
              <form onSubmit={handleReviewSubmit} style={{ borderTop: '1px solid #eee', paddingTop: 20 }}>
                <h4 style={{ marginBottom: 12 }}>Write a Review</h4>
                {reviewMsg && (
                  <div className="alert alert-info">{reviewMsg}</div>
                )}
                <div style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'center' }}>
                  <label htmlFor="rating">Rating:</label>
                  <select
                    id="rating"
                    className="cart-select"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(e.target.value)}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{n} Stars</option>
                    ))}
                  </select>
                </div>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Share your thoughts on fit, fabric, and craftsmanship…"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  required
                  style={{ marginBottom: 12 }}
                />
                <Button type="submit" variant="primary" loading={reviewSubmitting}>
                  Submit Review
                </Button>
              </form>
            ) : (
              <p style={{ fontSize: 14 }}>
                Please <Link to="/login" style={{ color: '#ff3366', fontWeight: 600 }}>log in</Link> to leave a review.
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
};

export default ProductDetails;
