import { useState } from 'react';
import { COUPON_CODES } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';
import Button from '../common/Button';
import './Cart.css';

const OrderSummary = ({
  subtotal,
  couponCode,
  discountRate,
  onApplyCoupon,
  ctaLabel = 'Proceed to Checkout',
  onCtaClick,
  showCoupon = true,
  loading = false,
}) => {
  const [inputCode, setInputCode] = useState(couponCode || '');
  const [couponMsg, setCouponMsg] = useState('');

  const discountAmount = Math.round(subtotal * (discountRate || 0));
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shipping = afterDiscount >= 2999 || afterDiscount === 0 ? 0 : 199;
  const tax = Math.round(afterDiscount * 0.05);
  const total = afterDiscount + shipping + tax;

  const handleApply = (e) => {
    e.preventDefault();
    const code = inputCode.trim().toUpperCase();
    if (!code) return;
    if (COUPON_CODES[code]) {
      onApplyCoupon({ code, rate: COUPON_CODES[code] });
      setCouponMsg(`Applied ${code} (${COUPON_CODES[code] * 100}% off)!`);
    } else {
      onApplyCoupon({ code: '', rate: 0 });
      setCouponMsg('Invalid coupon. Try LUXE10, WEDDING15, or FESTIVE20.');
    }
  };

  return (
    <div className="cart-summary">
      <h3>Order Summary</h3>

      {showCoupon && onApplyCoupon && (
        <form onSubmit={handleApply} style={{ marginBottom: 14 }}>
          <div className="coupon-box">
            <input
              type="text"
              className="form-control"
              placeholder="Coupon (e.g. LUXE10)"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              style={{ padding: '9px 12px', fontSize: 14 }}
            />
            <Button type="submit" variant="dark" size="sm">
              Apply
            </Button>
          </div>
          {couponMsg && (
            <p style={{ fontSize: 12, color: discountRate > 0 ? '#166534' : '#b91c1c' }}>
              {couponMsg}
            </p>
          )}
        </form>
      )}

      <div className="summary-row">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      {discountAmount > 0 && (
        <div className="summary-row" style={{ color: '#166534' }}>
          <span>Discount ({couponCode})</span>
          <span>−{formatCurrency(discountAmount)}</span>
        </div>
      )}
      <div className="summary-row">
        <span>Shipping</span>
        <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
      </div>
      <div className="summary-row">
        <span>Estimated GST (5%)</span>
        <span>{formatCurrency(tax)}</span>
      </div>
      <div className="summary-row total">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>

      {onCtaClick && (
        <Button
          variant="accent"
          size="lg"
          fullWidth
          loading={loading}
          onClick={onCtaClick}
          style={{ marginTop: 18 }}
        >
          {ctaLabel}
        </Button>
      )}

      <p style={{ fontSize: 12, color: '#777', textAlign: 'center', marginTop: 12 }}>
        <i className="fa-solid fa-shield-halved" style={{ marginRight: 5 }} />
        100% Secure Checkout • Easy 7-Day Returns
      </p>
    </div>
  );
};

export default OrderSummary;
