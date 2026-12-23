import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import useAuth from '../../hooks/useAuth';
import { HERO_SLIDES, SERVICES_LIST, GALLERY_IMAGES } from '../../utils/constants';
import { fetchProducts } from '../../store/productSlice';
import { addToCart } from '../../store/cartSlice';
import { toggleWishlistItem } from '../../store/wishlistSlice';
import ProductGrid from '../../components/product/ProductGrid';
import QuickViewModal from '../../components/product/QuickViewModal';
import Button from '../../components/common/Button';
import './Home.css';

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeGallery, setActiveGallery] = useState(2);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { items: products, loading, error } = useSelector((state) => state.products);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const wishlistIds = useMemo(
    () => new Set(wishlistItems.map((i) => i._id || i.id)),
    [wishlistItems]
  );

  useEffect(() => {
    dispatch(fetchProducts({ featured: 'true', limit: 8 }));
  }, [dispatch]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const requireAuth = (message) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/', authMessage: message } });
      return false;
    }
    return true;
  };

  const handleAddToCart = async (product, options = {}) => {
    if (!requireAuth('Please log in to add items to your cart.')) return;
    await dispatch(
      addToCart({
        product,
        quantity: options.quantity || 1,
        size: options.size || product.sizes?.[0] || 'M',
        color: options.color || product.colors?.[0] || 'Blush Pink',
        purchaseType: options.purchaseType || 'Buy',
      })
    );
  };

  const handleBuyNow = async (product, options = {}) => {
    const mode = (options.purchaseType || 'Buy').toLowerCase();
    if (!isAuthenticated) {
      navigate('/login', {
        state: {
          from: `/products/${product._id}?mode=${mode}`,
          authMessage: 'Please log in to complete your purchase.',
          pendingSelection: {
            size: options.size || product.sizes?.[0] || 'M',
            color: options.color || product.colors?.[0] || 'Blush Pink',
            quantity: options.quantity || 1,
            purchaseType: options.purchaseType || 'Buy',
          },
        },
      });
      return;
    }

    const res = await dispatch(
      addToCart({
        product,
        quantity: options.quantity || 1,
        size: options.size || product.sizes?.[0] || 'M',
        color: options.color || product.colors?.[0] || 'Blush Pink',
        purchaseType: options.purchaseType || 'Buy',
      })
    );
    if (addToCart.fulfilled.match(res)) {
      navigate('/checkout');
    }
  };

  const handleToggleWishlist = (product) => {
    if (!requireAuth('Please log in to save items to your wishlist.')) return;
    dispatch(toggleWishlistItem(product));
  };

  const prevGallery = () =>
    setActiveGallery((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  const nextGallery = () =>
    setActiveGallery((prev) => (prev + 1) % GALLERY_IMAGES.length);

  return (
    <main>
      {/* ================= HERO SLIDER ================= */}
      <section className="home-hero-slider-product" aria-label="Featured Collections">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`slide-home-hero ${slide.className} ${idx === activeSlide ? 'active' : ''}`}
          >
            <div className="hero-banner-content">
              <span className="tag">{slide.tag}</span>
              <h1>{slide.title}</h1>
              <p>{slide.description}</p>
              <Link to={slide.link} className="hero-btn">
                {slide.cta}
              </Link>
            </div>
            <div className="hero-image-col">
              <div className="banner-image-box">
                <img src={slide.image} alt={slide.alt} />
              </div>
            </div>
          </div>
        ))}

        <div className="hero-dots" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              className={`hero-dot ${idx === activeSlide ? 'active' : ''}`}
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show slide ${idx + 1}: ${slide.title}`}
            />
          ))}
        </div>
      </section>

      {/* ================= SERVICES (3D FLIP CARDS) ================= */}
      <section className="services-container">
        <div className="our-service-heading" style={{ marginTop: 40, marginBottom: 10 }}>
          <h1>
            Our <span>Services</span>
          </h1>
        </div>
        <p className="services-subtitle">
          Curated luxury rentals, bridal styling, and end-to-end event experiences.
        </p>

        <div className="services-grid">
          {SERVICES_LIST.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="card-inner">
                <div className="card-front">
                  <i className={service.icon} aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <Link to={service.link} className="service-btn">
                    Learn More
                  </Link>
                </div>
                <div className="card-back">
                  <h3>{service.backTitle}</h3>
                  <p>{service.description}</p>
                  <Link to={service.link} className="service-btn">
                    Explore
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= POPULAR PRODUCTS (LIVE API) ================= */}
      <section className="lux-container">
        <div className="our-service-heading">
          <h1>
            Our Popular <span>Products</span>
          </h1>
        </div>

        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          wishlistIds={wishlistIds}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onRetry={() => dispatch(fetchProducts({ featured: 'true', limit: 8 }))}
          skeletonCount={8}
        />

        <div style={{ textAlign: 'center', marginTop: 34 }}>
          <Link to="/shop">
            <Button variant="outline" size="lg">
              View All Collections <i className="fa-solid fa-arrow-right" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ================= POPULAR GALLERY SLIDER ================= */}
      <section aria-label="Popular Gallery">
        <div className="our-service-heading">
          <h1>
            Our Popular <span>Gallery</span>
          </h1>
        </div>

        <div className="outer-slider-wrapper">
          <button
            type="button"
            className="c-i-nav c-i-prev"
            onClick={prevGallery}
            aria-label="Previous gallery image"
          >
            &#10094;
          </button>

          <div className="center-img-slider">
            {GALLERY_IMAGES.map((src, idx) => (
              <div
                key={src}
                className={`center-img-slide ${idx === activeGallery ? 'active' : ''}`}
                onClick={() => setActiveGallery(idx)}
                style={{ cursor: 'pointer' }}
              >
                <img src={src} alt={`LuxeAura gallery ${idx + 1}`} loading="lazy" />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="c-i-nav c-i-next"
            onClick={nextGallery}
            aria-label="Next gallery image"
          >
            &#10095;
          </button>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistIds.has(quickViewProduct._id) : false}
      />
    </main>
  );
};

export default Home;
