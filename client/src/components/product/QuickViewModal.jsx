import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';
import Modal from '../common/Modal';
import Button from '../common/Button';
import RatingStars from '../common/RatingStars';

const QuickViewModal = ({ product, isOpen, onClose, onAddToCart, onToggleWishlist, isWishlisted }) => {
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [purchaseType, setPurchaseType] = useState('Buy');

  useEffect(() => {
    if (product) {
      setActiveImg(0);
      setSelectedSize(product.sizes?.[0] || 'M');
      setPurchaseType('Buy');
    }
  }, [product]);

  if (!product) return null;

  const images = product.images?.length ? product.images : ['/assets/images/women.jpg'];
  const activePrice =
    purchaseType === 'Rent' && product.rentalPrice > 0 ? product.rentalPrice : product.price;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth={860}>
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
          <Link to={`/products/${product._id}`} onClick={onClose} style={{ fontSize: 22, fontWeight: 700 }}>
            {product.title}
          </Link>
          <div style={{ margin: '6px 0 12px' }}>
            <RatingStars rating={product.rating} count={product.numReviews} />
          </div>

          <p style={{ fontSize: 24, fontWeight: 700, color: '#ff3366', marginBottom: 14 }}>
            {formatCurrency(activePrice)}
            {purchaseType === 'Rent' && (
              <span style={{ fontSize: 13, color: '#666', marginLeft: 8 }}>(3-Day Rental)</span>
            )}
          </p>

          {product.rentalPrice > 0 && (
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <Button
                variant={purchaseType === 'Buy' ? 'dark' : 'outline'}
                size="sm"
                onClick={() => setPurchaseType('Buy')}
              >
                Buy {formatCurrency(product.price)}
              </Button>
              <Button
                variant={purchaseType === 'Rent' ? 'dark' : 'outline'}
                size="sm"
                onClick={() => setPurchaseType('Rent')}
              >
                Rent {formatCurrency(product.rentalPrice)}
              </Button>
            </div>
          )}

          <div>
            <span style={{ fontWeight: 600, fontSize: 14 }}>Select Size</span>
            <div className="lux-sizes">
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

          <div style={{ display: 'flex', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
            <Button
              variant="dark"
              onClick={() => {
                onAddToCart?.(product, { size: selectedSize, purchaseType });
                onClose();
              }}
              style={{ flex: 1 }}
            >
              Add to Bag
            </Button>
            <Button
              variant={isWishlisted ? 'accent' : 'outline'}
              onClick={() => onToggleWishlist?.(product)}
            >
              <i className={`${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart`} /> Wishlist
            </Button>
          </div>

          <p style={{ fontSize: 14, color: '#444', lineHeight: 1.65 }}>{product.description}</p>
          <Link
            to={`/products/${product._id}`}
            onClick={onClose}
            style={{ display: 'inline-block', marginTop: 14, color: '#ff3366', fontWeight: 600, fontSize: 14 }}
          >
            View Full Details &rarr;
          </Link>
        </div>
      </div>
    </Modal>
  );
};

export default QuickViewModal;
