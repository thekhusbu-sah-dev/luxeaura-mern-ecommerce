import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import useAuth from '../hooks/useAuth';
import {
  fetchCart,
  applyCoupon,
  removeFromCart,
  selectCartSubtotal,
  updateCartItem,
} from '../store/cartSlice';
import CartItem from '../components/cart/CartItem';
import OrderSummary from '../components/cart/OrderSummary';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import '../components/cart/Cart.css';

const Cart = () => {
  const { isAuthenticated } = useAuth();
  const { items, couponCode, discountRate, loading, error } = useSelector((state) => state.cart);
  const subtotal = useSelector(selectCartSubtotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCart());
    }
  }, [dispatch, isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <main className="page-offset container" style={{ paddingBottom: 70 }}>
        <h1 style={{ fontSize: 32, marginBottom: 16 }}>Shopping Bag</h1>
        <EmptyState
          icon="fa-solid fa-lock"
          title="Login to view your shopping bag"
          description="Your cart is securely stored in your account across all devices."
          actionLabel="Login Now"
          onAction={() =>
            navigate('/login', {
              state: {
                from: '/cart',
                authMessage: 'Please log in to view and manage your cart.',
              },
            })
          }
        />
      </main>
    );
  }

  return (
    <main className="page-offset container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ fontSize: 32 }}>Shopping Bag</h1>
        <Link to="/shop" style={{ color: '#ff3366', fontWeight: 600 }}>
          <i className="fa-solid fa-arrow-left" style={{ marginRight: 6 }} />
          Continue Shopping
        </Link>
      </div>

      {error && <div className="alert alert-error" style={{ marginTop: 16 }}>{error}</div>}

      {loading ? (
        <Loader text="Loading your shopping bag…" />
      ) : items.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-cart-shopping"
          title="Your bag is empty"
          description="Explore our designer gowns, jewellery, and accessories to fill your bag."
          actionLabel="Explore Collections"
          actionTo="/shop"
        />
      ) : (
        <div className="cart-main-wrapper">
          <div className="cart-items-wrapper">
            {items.map((item) => (
              <CartItem
                key={item.key}
                item={item}
                onUpdate={(payload) => dispatch(updateCartItem(payload))}
                onRemove={(key) => dispatch(removeFromCart(key))}
              />
            ))}
          </div>

          <OrderSummary
            subtotal={subtotal}
            couponCode={couponCode}
            discountRate={discountRate}
            onApplyCoupon={(payload) => dispatch(applyCoupon(payload))}
            onCtaClick={() => navigate('/checkout')}
          />
        </div>
      )}
    </main>
  );
};

export default Cart;
