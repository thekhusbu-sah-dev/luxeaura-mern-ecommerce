import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';
import Badge from '../common/Badge';
import './Cart.css';

const CartItem = ({ item, onUpdate, onRemove, compact = false }) => {
  const unitPrice = Number(item.price) || 0;
  const quantity = Number(item.quantity) || 1;
  const lineTotal = unitPrice * quantity;

  const handleDecrement = () => {
    if (quantity <= 1) {
      onRemove(item.key);
    } else {
      onUpdate({ key: item.key, quantity: quantity - 1 });
    }
  };

  return (
    <div className="cart-item" style={compact ? { padding: 12, gap: 12 } : undefined}>
      <Link
        to={`/products/${item.product}`}
        className="cart-item-img"
        style={compact ? { width: 76, height: 86 } : undefined}
      >
        <img src={item.image} alt={item.title} />
      </Link>

      <div className="cart-item-details">
        <div className="cart-item-top">
          <div>
            <Link
              to={`/products/${item.product}`}
              className="cart-item-name"
              style={compact ? { fontSize: 15 } : undefined}
            >
              {item.title}
            </Link>
            <div style={{ marginTop: 4, display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              <Badge variant={item.purchaseType === 'Rent' ? 'info' : 'primary'}>
                {item.purchaseType}
              </Badge>
              <span style={{ fontSize: 12, color: '#666' }}>
                Size: {item.size} • {item.color}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="remove-btn"
            onClick={() => onRemove(item.key)}
            aria-label={`Remove ${item.title}`}
          >
            <i className="fa-solid fa-trash-can" />
          </button>
        </div>

        <div className="cart-item-calc">
          <span>
            {formatCurrency(unitPrice)} &times; {quantity} =
          </span>{' '}
          <strong className="cart-item-price" style={compact ? { fontSize: 15 } : undefined}>
            {formatCurrency(lineTotal)}
          </strong>
        </div>

        <div className="cart-item-actions" style={{ marginTop: 'auto', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            {!compact && item.sizes?.length > 0 && (
              <select
                className="cart-select"
                value={item.size}
                onChange={(e) => onUpdate({ key: item.key, size: e.target.value })}
                aria-label="Select size"
              >
                {item.sizes.map((s) => (
                  <option key={s} value={s}>Size: {s}</option>
                ))}
              </select>
            )}
            <div className="qty-control jiffy-qty">
              <button
                type="button"
                onClick={handleDecrement}
                aria-label={quantity === 1 ? `Remove ${item.title}` : 'Decrease quantity'}
              >
                {quantity === 1 ? <i className="fa-solid fa-trash-can" style={{ fontSize: 12 }} /> : '−'}
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => onUpdate({ key: item.key, quantity: quantity + 1 })}
                disabled={quantity >= (item.stock || 99)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
