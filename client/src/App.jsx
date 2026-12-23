import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import useAuth from './hooks/useAuth';
import { fetchCart, resetCartState } from './store/cartSlice';
import { fetchWishlist, resetWishlistState } from './store/wishlistSlice';
import AnnouncementBar from './components/layout/AnnouncementBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/layout/ProtectedRoute';
import CartDrawer from './components/cart/CartDrawer';

import Home from './pages/Home/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Profile from './pages/Dashboard/Profile';
import Orders from './pages/Dashboard/Orders';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import Events from './pages/Events';
import About from './pages/About';
import Contact from './pages/Contact';
import EmptyState from './components/common/EmptyState';
import ScrollToTop from './components/common/ScrollToTop';

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user?._id) {
      dispatch(fetchCart());
      dispatch(fetchWishlist());
    } else {
      dispatch(resetCartState());
      dispatch(resetWishlistState());
    }
  }, [dispatch, isAuthenticated, user?._id]);

  return (
    <>
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />
      <CartDrawer />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/events" element={<Events />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected User Routes */}
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* Protected Admin Route */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <main className="page-offset container">
              <EmptyState
                icon="fa-solid fa-compass"
                title="Page Not Found"
                description="The page you are looking for does not exist."
                actionLabel="Back to Home"
                actionTo="/"
              />
            </main>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
