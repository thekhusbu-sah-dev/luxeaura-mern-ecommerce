import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import useAuth from '../../hooks/useAuth';
import { logoutUser } from '../../store/authSlice';
import { selectCartCount, setDrawerOpen } from '../../store/cartSlice';
import './Header.css';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { user, isAuthenticated, isAdmin } = useAuth();
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const closeOnClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', closeOnClickOutside);
    return () => document.removeEventListener('mousedown', closeOnClickOutside);
  }, []);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    setUserMenuOpen(false);
    setMobileOpen(false);
    navigate('/');
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className="header">
        <nav className="nav-container" aria-label="Main navigation">
          <button
            type="button"
            className="hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            <span />
            <span />
            <span />
          </button>

          <Link to="/" className="logo" aria-label="LuxeAura Home">
            <img src="/assets/images/logo-image.png" alt="LuxeAura Logo" />
          </Link>

          <ul className="menu left-menu">
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about">About Us</NavLink>
            </li>
            <li>
              <NavLink to="/shop">Shop &amp; Rent</NavLink>
            </li>
            <li>
              <NavLink to="/events">Events</NavLink>
            </li>
          </ul>

          <ul className="menu right-menu">
            <li>
              <NavLink to="/contact">Contact Us</NavLink>
            </li>
            <li>
              <button
                type="button"
                className="nav-link-btn nav-icon-link"
                onClick={() => dispatch(setDrawerOpen(true))}
                aria-label="Open shopping cart"
              >
                <i className="fa-solid fa-cart-shopping" />
                {cartCount > 0 && <span className="nav-count-badge">{cartCount}</span>}
              </button>
            </li>
            <li>
              <Link to="/wishlist" className="nav-icon-link" aria-label="Wishlist">
                <i className="fa-regular fa-heart" />
                {wishlistCount > 0 && <span className="nav-count-badge">{wishlistCount}</span>}
              </Link>
            </li>

            {isAuthenticated ? (
              <li className="user-menu-wrapper" ref={dropdownRef}>
                <button
                  type="button"
                  className="signup-btn"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                >
                  <i className="fa-regular fa-user" style={{ marginRight: 6 }} />
                  {user.name.split(' ')[0]}
                </button>
                {userMenuOpen && (
                  <div className="user-dropdown">
                    <Link to="/profile" onClick={() => setUserMenuOpen(false)}>
                      <i className="fa-regular fa-id-card" /> My Profile
                    </Link>
                    <Link to="/orders" onClick={() => setUserMenuOpen(false)}>
                      <i className="fa-solid fa-box" /> My Orders
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setUserMenuOpen(false)}>
                        <i className="fa-solid fa-gauge-high" /> Admin Dashboard
                      </Link>
                    )}
                    <button type="button" onClick={handleLogout}>
                      <i className="fa-solid fa-right-from-bracket" /> Logout
                    </button>
                  </div>
                )}
              </li>
            ) : (
              <li>
                <Link to="/register">
                  <button type="button" className="signup-btn">
                    Sign Up
                  </button>
                </Link>
              </li>
            )}
          </ul>
        </nav>

        {/* Signature Curved Pink Header SVG from website2 */}
        <svg className="header-curve" viewBox="0 0 1440 160" preserveAspectRatio="none">
          <path
            d="M0,0 H520 C600,0 640,120 720,140 C800,120 840,0 920,0 H1440 V160 H0 Z"
            fill="#f1b0b0"
          />
        </svg>
      </header>

      <div className="below-header-for-curve" />

      {mobileOpen && <div className="mobile-backdrop" onClick={closeMobile} />}

      <div className={`mobile-menu ${mobileOpen ? 'active' : ''}`}>
        <ul className="menu">
          <li><NavLink to="/" end onClick={closeMobile}>Home</NavLink></li>
          <li><NavLink to="/about" onClick={closeMobile}>About Us</NavLink></li>
          <li><NavLink to="/shop" onClick={closeMobile}>Shop &amp; Rent</NavLink></li>
          <li><NavLink to="/events" onClick={closeMobile}>Events</NavLink></li>
          <li><NavLink to="/contact" onClick={closeMobile}>Contact Us</NavLink></li>
          <li><NavLink to="/cart" onClick={closeMobile}>Cart ({cartCount})</NavLink></li>
          <li><NavLink to="/wishlist" onClick={closeMobile}>Wishlist ({wishlistCount})</NavLink></li>
          {isAuthenticated ? (
            <>
              <li><NavLink to="/profile" onClick={closeMobile}>Profile</NavLink></li>
              <li><NavLink to="/orders" onClick={closeMobile}>My Orders</NavLink></li>
              {isAdmin && <li><NavLink to="/admin" onClick={closeMobile}>Admin Dashboard</NavLink></li>}
              <li>
                <button type="button" className="signup-btn" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li><NavLink to="/login" onClick={closeMobile}>Login</NavLink></li>
              <li>
                <Link to="/register" onClick={closeMobile}>
                  <button type="button" className="signup-btn">Sign Up</button>
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
