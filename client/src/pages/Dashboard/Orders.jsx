import { useLocation } from 'react-router-dom';
import { orderService } from '../../services/orderService';
import useFetch from '../../hooks/useFetch';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/constants';
import Loader from '../../components/common/Loader';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import './Dashboard.css';

const Orders = () => {
  const location = useLocation();
  const { data, loading, error, refetch } = useFetch(() => orderService.getMyOrders(), []);
  const orders = data?.orders || [];

  return (
    <main className="page-offset container" style={{ paddingBottom: 70 }}>
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>My Orders</h1>

      {location.state?.orderSuccess && (
        <div className="alert alert-success">
          Your order has been placed successfully! We will notify you with dispatch updates.
        </div>
      )}

      {loading && <Loader text="Fetching your order history…" />}

      {error && (
        <EmptyState
          icon="fa-solid fa-triangle-exclamation"
          title="Could not load orders"
          description={error}
          actionLabel="Retry"
          onAction={refetch}
        />
      )}

      {!loading && !error && orders.length === 0 && (
        <EmptyState
          icon="fa-solid fa-box-open"
          title="No orders yet"
          description="Once you place an order, you can track every step right here."
          actionLabel="Start Shopping"
          actionTo="/shop"
        />
      )}

      {!loading && !error && orders.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {orders.map((order) => (
            <article className="panel-card" key={order._id} style={{ marginBottom: 0 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                  paddingBottom: 14,
                  borderBottom: '1px solid #f2e4e4',
                }}
              >
                <div>
                  <strong style={{ fontSize: 16 }}>
                    Order #{order._id.slice(-8).toUpperCase()}
                  </strong>
                  <div style={{ fontSize: 13, color: '#666' }}>
                    Placed on {formatDate(order.createdAt)} • {order.paymentMethod}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Badge variant={STATUS_COLORS[order.orderStatus] || 'primary'}>
                    {order.orderStatus}
                  </Badge>
                  <strong style={{ fontSize: 18, color: '#ff3366' }}>
                    {formatCurrency(order.totalPrice)}
                  </strong>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
                {order.orderItems.map((item, idx) => (
                  <div
                    key={`${order._id}-${idx}`}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: 52, height: 60, objectFit: 'cover', borderRadius: 8 }}
                      />
                      <div>
                        <div style={{ fontWeight: 600 }}>{item.title}</div>
                        <div style={{ fontSize: 12, color: '#666' }}>
                          {item.purchaseType} • Size {item.size} × {item.quantity}
                        </div>
                      </div>
                    </div>
                    <span>{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default Orders;
