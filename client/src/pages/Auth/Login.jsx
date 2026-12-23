import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginUser, clearAuthError } from '../../store/authSlice';
import useAuth from '../../hooks/useAuth';
import { validateEmail } from '../../utils/validators';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import './Auth.css';

const SLIDER_IMAGES = [
  '/assets/images/formSlider1.png',
  '/assets/images/formSlider2.png',
  '/assets/images/formSlider3.png',
];

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [slideIdx, setSlideIdx] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated } = useAuth();

  const redirectTo = location.state?.from || '/';
  const pendingSelection = location.state?.pendingSelection;

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true, state: pendingSelection ? { pendingSelection } : undefined });
    }
    return () => {
      dispatch(clearAuthError());
    };
  }, [isAuthenticated, navigate, redirectTo, pendingSelection, dispatch]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (!validateEmail(email)) {
      setLocalError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setLocalError('Password is required.');
      return;
    }

    const res = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(res)) {
      navigate(redirectTo, { replace: true, state: pendingSelection ? { pendingSelection } : undefined });
    }
  };

  return (
    <main className="page-offset">
      <div className="login-page">
        <div className="login-form-card">
          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to manage your bag, wishlist &amp; orders</p>

          {(localError || error) && (
            <div className="alert alert-error">{localError || error}</div>
          )}

          {!localError && !error && location.state?.authMessage && (
            <div className="alert alert-info">{location.state.authMessage}</div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="priya@luxeaura.in"
              autoComplete="email"
              required
            />
            <Input
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />

            <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
              Login
            </Button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: 15 }}>
            New to LuxeAura?{' '}
            <Link to="/register" style={{ color: '#ff3366', fontWeight: 700 }}>
              Create an Account
            </Link>
          </p>
        </div>

        <div className="login-right-circle">
          <img src={SLIDER_IMAGES[slideIdx]} alt="LuxeAura Couture Showcase" />
        </div>
      </div>
    </main>
  );
};

export default Login;
