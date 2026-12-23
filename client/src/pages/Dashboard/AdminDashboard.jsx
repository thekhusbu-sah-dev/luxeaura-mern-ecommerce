import { useState, useEffect, useCallback } from 'react';
import { productService } from '../../services/productService';
import { orderService } from '../../services/orderService';
import { authService } from '../../services/authService';
import { CATEGORIES, OCCASIONS, COLLECTION_TAGS, ORDER_STATUSES, STATUS_COLORS } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import './Dashboard.css';
import '../ProductDetails/ProductDetails.css';

const EMPTY_FORM = {
  title: '',
  description: '',
  price: '',
  rentalPrice: '',
  category: 'Women',
  occasion: 'Wedding',
  collectionTag: 'New Arrivals',
  stock: 10,
  images: '/assets/images/women.jpg',
  isFeatured: false,
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [revenue, setRevenue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [prodRes, ordRes, userRes] = await Promise.all([
        productService.getProducts({ limit: 50 }),
        orderService.getAllOrders(),
        authService.getAllUsers(),
      ]);
      setProducts(prodRes.products || []);
      setOrders(ordRes.orders || []);
      setRevenue(ordRes.totalRevenue || 0);
      setUsers(userRes.users || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product._id);
    setForm({
      title: product.title,
      description: product.description,
      price: product.price,
      rentalPrice: product.rentalPrice || '',
      category: product.category,
      occasion: product.occasion,
      collectionTag: product.collectionTag,
      stock: product.stock,
      images: (product.images || []).join(', '),
      isFeatured: Boolean(product.isFeatured),
    });
    setModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        rentalPrice: Number(form.rentalPrice) || Math.round(Number(form.price) * 0.15),
        stock: Number(form.stock),
        images: form.images
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await productService.updateProduct(editingId, payload);
      } else {
        await productService.createProduct(payload);
      }
      setModalOpen(false);
      await loadDashboard();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product permanently?')) return;
    try {
      await productService.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (orderId, orderStatus) => {
    try {
      const res = await orderService.updateOrderStatus(orderId, orderStatus);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, ...res.order } : o)));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <main className="page-offset container">
        <Loader text="Loading admin dashboard…" />
      </main>
    );
  }

  return (
    <main className="page-offset container" style={{ paddingBottom: 70 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
        <h1 style={{ fontSize: 32 }}>Admin Dashboard</h1>
        <Button variant="accent" onClick={openCreateModal}>
          <i className="fa-solid fa-plus" /> Add Product
        </Button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Revenue</h4>
          <div className="stat-value">{formatCurrency(revenue)}</div>
        </div>
        <div className="stat-card">
          <h4>Total Orders</h4>
          <div className="stat-value">{orders.length}</div>
        </div>
        <div className="stat-card">
          <h4>Catalog Products</h4>
          <div className="stat-value">{products.length}</div>
        </div>
        <div className="stat-card">
          <h4>Registered Users</h4>
          <div className="stat-value">{users.length}</div>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div className="tab-buttons-wrapper">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products ({products.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders ({orders.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users ({users.length})
          </button>
        </div>
      </div>

      <div className="panel-card table-scroll">
        {activeTab === 'products' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Rent</th>
                <th>Stock</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img
                      src={p.images?.[0]}
                      alt={p.title}
                      style={{ width: 42, height: 48, objectFit: 'cover', borderRadius: 6 }}
                    />
                    <strong>{p.title}</strong>
                  </td>
                  <td>{p.category}</td>
                  <td>{formatCurrency(p.price)}</td>
                  <td>{formatCurrency(p.rentalPrice)}</td>
                  <td>{p.stock}</td>
                  <td>{p.isFeatured ? <Badge variant="success">Yes</Badge> : 'No'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Button variant="outline" size="sm" onClick={() => openEditModal(p)}>
                        Edit
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDeleteProduct(p._id)}>
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'orders' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td><strong>#{o._id.slice(-8).toUpperCase()}</strong></td>
                  <td>{o.user?.name || o.shippingAddress?.fullName}</td>
                  <td>{formatDate(o.createdAt)}</td>
                  <td><strong>{formatCurrency(o.totalPrice)}</strong></td>
                  <td>{o.paymentMethod}</td>
                  <td>
                    <select
                      className="cart-select"
                      value={o.orderStatus}
                      onChange={(e) => handleStatusChange(o._id, e.target.value)}
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>{' '}
                    <Badge variant={STATUS_COLORS[o.orderStatus] || 'primary'}>{o.orderStatus}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'users' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td><strong>{u.name}</strong></td>
                  <td>{u.email}</td>
                  <td>
                    <Badge variant={u.role === 'admin' ? 'danger' : 'primary'}>{u.role}</Badge>
                  </td>
                  <td>{formatDate(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Product' : 'Add New Product'}
        maxWidth={680}
      >
        <form onSubmit={handleSaveProduct}>
          <Input
            label="Product Title"
            name="title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <Input
            label="Description"
            name="description"
            as="textarea"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
            <Input
              label="Price (₹)"
              name="price"
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
            <Input
              label="Rent Price (₹)"
              name="rentalPrice"
              type="number"
              value={form.rentalPrice}
              onChange={(e) => setForm({ ...form, rentalPrice: e.target.value })}
            />
            <Input
              label="Stock"
              name="stock"
              type="number"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              required
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 16 }}>
            <div className="form-field">
              <label>Category</label>
              <select
                className="form-control"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Occasion</label>
              <select
                className="form-control"
                value={form.occasion}
                onChange={(e) => setForm({ ...form, occasion: e.target.value })}
              >
                {OCCASIONS.filter((o) => o !== 'All').map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Collection</label>
              <select
                className="form-control"
                value={form.collectionTag}
                onChange={(e) => setForm({ ...form, collectionTag: e.target.value })}
              >
                {COLLECTION_TAGS.filter((t) => t !== 'All').map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <Input
            label="Image URLs (comma-separated)"
            name="images"
            value={form.images}
            onChange={(e) => setForm({ ...form, images: e.target.value })}
            required
          />
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, fontSize: 14 }}>
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
            />
            Show in Featured Products on Homepage
          </label>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="accent" loading={saving}>
              {editingId ? 'Save Changes' : 'Create Product'}
            </Button>
          </div>
        </form>
      </Modal>
    </main>
  );
};

export default AdminDashboard;
