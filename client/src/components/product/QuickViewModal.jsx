import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';
import Modal from '../common/Modal';
import Button from '../common/Button';
import RatingStars from '../common/RatingStars';
import '../cart/Cart.css';
import './Product.css';

const QuickViewModal = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Blush Pink');
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState('Buy');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImg(0);
      setSelectedSize(product.sizes?.[0] || 'M');
      setSelectedColor(product.colors?.[0] || 'Blush Pink');
      setQuantity(1);
      setPurchaseType('Buy');
      setBusy(false);
    }
  }, [product]);

  if (!product) return null;

  const productId = product._id || product.id;
  const images = product.images?.length ? product.images : ['/assets/images/women.jpg'];
  const maxStock = product.stock > 0 ? product.stock : 0;
  const activePrice =
    purchaseType === 'Rent' && product.rentalPrice > 0 ? product.rentalPrice : product.price;
  const modeParam = purchaseType.toLowerCase();

  const selection = {
    size: selectedSize,
    color: selectedColor,
    quantity,
    purchaseType,
  };

  const handleAdd = async () => {
    if (maxStock === 0) return;
    setBusy(true);
    try {
      await onAddToCart?.(product, selection);
      onClose();
    } finally {
      setBusy(false);
    }
  };

  const handleBuy = async () => {
    if (maxStock === 0) return;
    setBusy(true);
    try {
      if (onBuyNow) {
        await onBuyNow(product, selection);
      } else {
        await onAddToCart?.(product, selection);
      }
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth={880}>
      <div className="quickview-grid">
        <div className="lux-popup-left">
          <div className="lux-thumbs">
            {images.map((img, idx) => (
              <img
                key={`${img}-${idx}`}
                src={img}
                alt={`${product.title} ${idx + 1}`}
                className={idx === activeImg ? 'active' : ''}
                onClick={() => setActiveImg(idx)}
              />
            ))}
          </div>
          <div className="lux-main-img">
            <img src={images[activeImg]} alt={product.title} />
          </div>
        </div>

        <div>
          <Link
            to={`/products/${productId}?mode=${modeParam}`}
            onClick={onClose}
            style={{ fontSize: 22, fontWeight: 700 }}
          >
            {product.title}
          </Link>
          <div style={{ margin: '6px 0 10px' }}>
            <RatingStars rating={product.rating} count={product.numReviews} />
          </div>

          <p style={{ fontSize: 24, fontWeight: 700, color: '#ff3366', marginBottom: 12 }}>
            {formatCurrency(activePrice * quantity)}
            {quantity > 1 && (
              <span style={{ fontSize: 13, color: '#666', marginLeft: 8 }}>
                ({formatCurrency(activePrice)} × {quantity})
              </span>
            )}
            {purchaseType === 'Rent' && (
              <span style={{ fontSize: 13, color: '#666', marginLeft: 8 }}>(3-Day Rental)</span>
            )}
          </p>

          {product.rentalPrice > 0 && (
            <div className="qv-mode-row" role="group" aria-label="Choose Buy or Rent">
              <button
                type="button"
                className={`qv-mode-btn ${purchaseType === 'Buy' ? 'active' : ''}`}
                onClick={() => setPurchaseType('Buy')}
              >
                Buy • {formatCurrency(product.price)}
              </button>
              <button
                type="button"
                className={`qv-mode-btn ${purchaseType === 'Rent' ? 'active' : ''}`}
                onClick={() => setPurchaseType('Rent')}
              >
                Rent • {formatCurrency(product.rentalPrice)}
              </button>
            </div>
          )}

          <div>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Select Size</span>
            <div className="lux-sizes" style={{ margin: '8px 0 14px' }}>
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

          <div className="qv-variants-row">
            <div>
              <span style={{ fontWeight: 600, fontSize: 13, display: 'block', marginBottom: 6 }}>
                Color
              </span>
              <select
                className="cart-select"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                style={{ minWidth: 135, padding: '8px 12px' }}
              >
                {(product.colors || ['Blush Pink', 'Ivory']).map((color) => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
            </div>

            <div>
              <span style={{ fontWeight: 600, fontSize: 13, display: 'block', marginBottom: 6 }}>
                Qty {maxStock > 0 ? `(${maxStock} left)` : '(Out of stock)'}
              </span>
              <div className="qty-control" style={{ height: 36 }}>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(maxStock || 1, q + 1))}
                  disabled={quantity >= maxStock}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="qv-actions-row">
            <Button
              variant="accent"
              disabled={maxStock === 0 || busy}
              loading={busy}
              onClick={handleBuy}
              style={{ flex: 1 }}
            >
              <i className="fa-solid fa-bolt" /> {purchaseType === 'Rent' ? 'Rent Now' : 'Buy Now'}
            </Button>
            <Button
              variant="dark"
              disabled={maxStock === 0 || busy}
              onClick={handleAdd}
              style={{ flex: 1 }}
            >
              Add to Cart
            </Button>
            <Button
              variant={isWishlisted ? 'primary' : 'outline'}
              onClick={() => onToggleWishlist?.(product)}
              aria-label="Toggle wishlist"
            >
              <i className={`${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart`} />
            </Button>
          </div>

          <p style={{ fontSize: 13.5, color: '#444', lineHeight: 1.6 }}>{product.description}</p>
          <Link
            to={`/products/${productId}?mode=${modeParam}`}
            state={{ pendingSelection: selection }}
            onClick={onClose}
            style={{ display: 'inline-block', marginTop: 12, color: '#ff3366', fontWeight: 700, fontSize: 14 }}
          >
            View Full Details &rarr;
          </Link>
        </div>
      </div>
    </Modal>
  );
};

export default QuickViewModal;
