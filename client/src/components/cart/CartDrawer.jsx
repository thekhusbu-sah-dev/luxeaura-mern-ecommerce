import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import useAuth from '../../hooks/useAuth';
import {
  removeFromCart,
  setDrawerOpen,
  updateCartItem,
} from '../../store/cartSlice';
import { formatCurrency } from '../../utils/formatters';
import Button from '../common/Button';
import CartItem from './CartItem';
import './Cart.css';

const CartDrawer = () => {
  const { items, drawerOpen, error } = useSelector((state) => state.cart);
  const { isAuthenticated } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!drawerOpen) return null;

  const totalItems = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const grandTotal = items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );

  const close = () => dispatch(setDrawerOpen(false));

  return (
    <>
      <div className="cart-drawer-backdrop" onClick={close} />
      <aside className="cart-drawer" aria-label="Shopping cart drawer">
        <div className="cart-drawer-header">
          <div>
            <h3 style={{ fontSize: 20 }}>Your Bag ({totalItems})</h3>
            {totalItems > 0 && (
              <span style={{ fontSize: 12, color: '#666' }}>
                {items.length} unique {items.length === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button
            type="button"
            className="lux-popup-close"
            style={{ position: 'static' }}
            onClick={close}
            aria-label="Close cart"
          >
            &times;
          </button>
        </div>

        <div className="cart-drawer-body">
          {error && <div className="alert alert-error" style={{ marginBottom: 4 }}>{error}</div>}

          {!isAuthenticated ? (
            <div style={{ textAlign: 'center', margin: 'auto', color: '#666' }}>
              <i className="fa-solid fa-lock" style={{ fontSize: 40, color: '#f1b0b0', marginBottom: 12 }} />
              <p style={{ marginBottom: 14 }}>Log in to view your saved shopping bag.</p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  close();
                  navigate('/login', {
                    state: { from: '/cart', authMessage: 'Please log in to access your saved cart.' },
                  });
                }}
              >
                Login Now
              </Button>
            </div>
          ) : items.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto', color: '#666' }}>
              <i className="fa-solid fa-bag-shopping" style={{ fontSize: 40, color: '#f1b0b0', marginBottom: 12 }} />
              <p style={{ marginBottom: 14 }}>Your bag is currently empty.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  close();
                  navigate('/shop');
                }}
              >
                Start Shopping
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <CartItem
                key={item.key}
                item={item}
                compact
                onUpdate={(payload) => dispatch(updateCartItem(payload))}
                onRemove={(key) => dispatch(removeFromCart(key))}
              />
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="summary-row total" style={{ borderTop: 'none', paddingTop: 0, marginBottom: 12 }}>
              <span>Grand Total</span>
              <span style={{ color: '#ff3366' }}>{formatCurrency(grandTotal)}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Button
                variant="accent"
                fullWidth
                onClick={() => {
                  close();
                  navigate('/checkout');
                }}
              >
                Proceed to Checkout &rarr;
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => {
                  close();
                  navigate('/cart');
                }}
              >
                View Full Cart
              </Button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
