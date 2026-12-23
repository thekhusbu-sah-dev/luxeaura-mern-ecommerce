import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import useAuth from '../hooks/useAuth';
import { clearCart, selectCartSubtotal, applyCoupon } from '../store/cartSlice';
import { orderService } from '../services/orderService';
import { validateShippingForm } from '../utils/validators';
import { formatCurrency } from '../utils/formatters';
import Input from '../components/common/Input';
import OrderSummary from '../components/cart/OrderSummary';
import EmptyState from '../components/common/EmptyState';
import '../components/cart/Cart.css';
import './Dashboard/Dashboard.css';

const Checkout = () => {
  const { user } = useAuth();
  const { items, couponCode, discountRate } = useSelector((state) => state.cart);
  const subtotal = useSelector(selectCartSubtotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    postalCode: user?.address?.postalCode || '',
    country: 'India',
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <main className="page-offset container">
        <EmptyState
          icon="fa-solid fa-bag-shopping"
          title="No items to checkout"
          description="Add your favorite couture pieces before proceeding to checkout."
          actionLabel="Browse Shop"
          actionTo="/shop"
        />
      </main>
    );
  }

  const handleChange = (e) => {
    setShipping((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = async () => {
    setApiError('');
    const validationErrors = validateShippingForm(shipping);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const payload = {
        orderItems: items.map((item) => ({
          product: item.product,
          title: item.title,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
          purchaseType: item.purchaseType,
        })),
        shippingAddress: shipping,
        paymentMethod,
        couponCode,
      };

      await orderService.createOrder(payload);
      dispatch(clearCart());
      navigate('/orders', { state: { orderSuccess: true } });
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-offset container" style={{ paddingBottom: 70 }}>
      <h1 style={{ fontSize: 32, marginBottom: 22 }}>Checkout</h1>

      {apiError && <div className="alert alert-error">{apiError}</div>}

      <div className="cart-main-wrapper">
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section className="panel-card" style={{ marginBottom: 0 }}>
            <h3 style={{ marginBottom: 18 }}>1. Shipping Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 18px' }}>
              <Input
                label="Full Name"
                name="fullName"
                value={shipping.fullName}
                onChange={handleChange}
                error={errors.fullName}
                required
              />
              <Input
                label="Phone Number"
                name="phone"
                value={shipping.phone}
                onChange={handleChange}
                error={errors.phone}
                required
              />
            </div>
            <Input
              label="Street Address"
              name="street"
              value={shipping.street}
              onChange={handleChange}
              placeholder="House/Flat No., Street, Landmark"
              error={errors.street}
              required
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0 18px' }}>
              <Input
                label="City"
                name="city"
                value={shipping.city}
                onChange={handleChange}
                error={errors.city}
                required
              />
              <Input
                label="State"
                name="state"
                value={shipping.state}
                onChange={handleChange}
                error={errors.state}
                required
              />
              <Input
                label="PIN Code"
                name="postalCode"
                value={shipping.postalCode}
                onChange={handleChange}
                error={errors.postalCode}
                required
              />
            </div>
          </section>

          <section className="panel-card" style={{ marginBottom: 0 }}>
            <h3 style={{ marginBottom: 14 }}>2. Payment Method</h3>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              {[
                { id: 'COD', label: 'Cash on Delivery', icon: 'fa-solid fa-money-bill-wave' },
                { id: 'UPI', label: 'UPI (GPay / PhonePe)', icon: 'fa-solid fa-mobile-screen-button' },
                { id: 'Card', label: 'Credit / Debit Card', icon: 'fa-regular fa-credit-card' },
              ].map((method) => (
                <label
                  key={method.id}
                  style={{
                    flex: '1 1 180px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '14px 16px',
                    borderRadius: 12,
                    border: `2px solid ${paymentMethod === method.id ? '#ff3366' : '#e6e6e6'}`,
                    background: paymentMethod === method.id ? '#fbecec' : '#fff',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <i className={method.icon} style={{ color: '#ff3366' }} />
                  {method.label}
                </label>
              ))}
            </div>
          </section>

          <section className="panel-card" style={{ marginBottom: 0 }}>
            <h3 style={{ marginBottom: 12 }}>3. Order Items ({items.length})</h3>
            {items.map((item) => (
              <div
                key={item.key}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid #f4e6e6',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: 52, height: 60, objectFit: 'cover', borderRadius: 8 }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: '#666' }}>
                      {item.purchaseType} • Size {item.size} × {item.quantity}
                    </div>
                  </div>
                </div>
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
              </div>
            ))}
          </section>
        </div>

        <OrderSummary
          subtotal={subtotal}
          couponCode={couponCode}
          discountRate={discountRate}
          onApplyCoupon={(payload) => dispatch(applyCoupon(payload))}
          ctaLabel="Place Order"
          onCtaClick={handlePlaceOrder}
          loading={submitting}
        />
      </div>
    </main>
  );
};

export default Checkout;
