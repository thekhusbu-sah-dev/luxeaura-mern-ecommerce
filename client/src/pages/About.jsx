import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import './Dashboard/Dashboard.css';

const About = () => (
  <main className="page-offset container" style={{ paddingBottom: 70 }}>
    <div className="our-service-heading" style={{ marginTop: 10 }}>
      <h1>
        About <span>LuxeAura</span>
      </h1>
      <p className="services-subtitle">
        Bringing couture fashion, bridal elegance, and seamless event artistry under one roof.
      </p>
    </div>

    <div
      className="panel-card"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 32,
        alignItems: 'center',
      }}
    >
      <div style={{ borderRadius: 16, overflow: 'hidden', height: 340 }}>
        <img
          src="/assets/images/banner-venders.png"
          alt="LuxeAura Studio"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div>
        <h2 style={{ fontSize: 28, marginBottom: 14 }}>Crafted for Unforgettable Moments</h2>
        <p style={{ fontSize: 16, color: '#444', lineHeight: 1.8, marginBottom: 16 }}>
          Founded with a passion for timeless Indian craftsmanship and modern silhouettes,
          LuxeAura empowers customers to buy or rent designer couture, handcrafted jewellery,
          and luxury accessories without compromise.
        </p>
        <p style={{ fontSize: 16, color: '#444', lineHeight: 1.8, marginBottom: 22 }}>
          Whether you are stepping onto a wedding aisle, hosting a milestone gala, or simply
          refreshing your festive wardrobe, our stylists and artisans ensure every detail shines.
        </p>
        <Link to="/shop">
          <Button variant="accent" size="lg">Explore Collections</Button>
        </Link>
      </div>
    </div>
  </main>
);

export default About;
