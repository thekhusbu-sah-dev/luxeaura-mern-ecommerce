import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { formatCurrency } from '../../utils/formatters';
import { updateCartItem, removeFromCart } from '../../store/cartSlice';
import RatingStars from '../common/RatingStars';
import './Product.css';

const ProductCard = ({
  product,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onQuickView,
  isWishlisted = false,
  addToCartLabel = 'Add to Cart',
  busy = false,
}) => {
  const dispatch = useDispatch();
  const productId = product?._id || product?.id;

  const cartItem = useSelector((state) =>
    state.cart.items.find(
      (item) =>
        (item.productId === productId || item.product === productId) &&
        item.purchaseType === 'Buy'
    )
  );

  if (!product) return null;

  const title = product.title || product.name || 'LuxeAura Item';
  const images = Array.isArray(product.images)
    ? product.images
    : product.image
      ? [product.image]
      : [];
  const frontImg = images[0] || '/assets/images/women.jpg';
  const backImg = images[1] || frontImg;
  const qty = Number(cartItem?.quantity) || 0;

  const handleDecrement = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!cartItem) return;
    if (qty <= 1) {
      dispatch(removeFromCart(cartItem.key));
    } else {
      dispatch(updateCartItem({ key: cartItem.key, quantity: qty - 1 }));
    }
  };

  const handleIncrement = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!cartItem) return;
    dispatch(updateCartItem({ key: cartItem.key, quantity: qty + 1 }));
  };

  return (
    <article className="lux-card">
      <div className="lux-image">
        {product.collectionTag && (
          <span className="lux-card-tag">{product.collectionTag}</span>
        )}

        <Link to={`/products/${productId}`} aria-label={title}>
          <img src={frontImg} alt={title} className="front" loading="lazy" />
          <img src={backImg} alt={`${title} alternate view`} className="back" loading="lazy" />
        </Link>

        <button
          type="button"
          className={`lux-wishlist ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleWishlist?.(product);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <i className={`${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart`} />
        </button>

        {onQuickView && (
          <button
            type="button"
            className="lux-try"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
          >
            Try It
          </button>
        )}
      </div>

      <div className="lux-info">
        <Link to={`/products/${productId}`} className="lux-title">
          {title}
        </Link>

        <RatingStars rating={product.rating} count={product.numReviews} />

        <div className="lux-price-row">
          <span className="lux-price">{formatCurrency(product.price)}</span>
          {product.rentalPrice > 0 && (
            <span className="lux-rent-price">
              Rent {formatCurrency(product.rentalPrice)}
            </span>
          )}
        </div>

        <div className="lux-card-actions">
          {qty >= 1 && !onBuyNow ? (
            <div className="inline-qty-stepper" aria-label={`Quantity controls for ${title}`}>
              <button
                type="button"
                onClick={handleDecrement}
                aria-label={qty === 1 ? `Remove ${title}` : `Decrease ${title} quantity`}
              >
                {qty === 1 ? <i className="fa-solid fa-trash-can" /> : '−'}
              </button>
              <span className="inline-qty-count">{qty}</span>
              <button
                type="button"
                onClick={handleIncrement}
                disabled={qty >= (product.stock || 99)}
                aria-label={`Increase ${title} quantity`}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="lux-cart"
              disabled={busy}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onAddToCart?.(product);
              }}
            >
              {addToCartLabel}
            </button>
          )}

          {onBuyNow && (
            <button
              type="button"
              className="lux-buy-now"
              disabled={busy}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onBuyNow(product);
              }}
            >
              Buy Now
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
