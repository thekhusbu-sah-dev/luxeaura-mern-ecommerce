import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import '../components/product/Product.css';
import './Home/Home.css';
import './Dashboard/Dashboard.css';

const EVENT_PACKAGES = [
  {
    title: 'Royal Weddings',
    category: 'Social Events',
    image: '/assets/images/banner-event.png',
    desc: 'Bespoke floral decor, curated bridal styling, mandap artistry, and luxury guest hospitality.',
  },
  {
    title: 'Corporate Galas',
    category: 'Business Events',
    image: '/assets/images/slidehome1_1.jpg',
    desc: 'High-impact stage design, keynote production, gala dinners, and red-carpet wardrobe rentals.',
  },
  {
    title: 'Cultural Celebrations',
    category: 'Cultural Events',
    image: '/assets/images/slidehome1_2.jpg',
    desc: 'Heritage sangeet nights, festive soirées, live ensembles, and curated ethnic fashion suites.',
  },
];

const VENDOR_ROLES = [
  { title: 'Photographers', icon: 'fa-solid fa-camera-retro', count: '24+ Experts' },
  { title: 'Decorators', icon: 'fa-solid fa-wand-magic-sparkles', count: '18+ Studios' },
  { title: 'Makeup Artists', icon: 'fa-solid fa-palette', count: '32+ Pros' },
  { title: 'Choreographers', icon: 'fa-solid fa-music', count: '14+ Teams' },
];

const Events = () => (
  <main className="page-offset container" style={{ paddingBottom: 70 }}>
    <div className="our-service-heading" style={{ marginTop: 10 }}>
      <h1>
        Signature <span>Events &amp; Vendors</span>
      </h1>
      <p className="services-subtitle">
        From grand destination weddings to intimate soirées — crafted to perfection.
      </p>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 24,
        marginBottom: 56,
      }}
    >
      {EVENT_PACKAGES.map((pkg) => (
        <article key={pkg.title} className="lux-card">
          <div className="lux-image" style={{ height: 240 }}>
            <span className="lux-card-tag">{pkg.category}</span>
            <img src={pkg.image} alt={pkg.title} style={{ opacity: 1 }} />
          </div>
          <div className="lux-info">
            <h3 style={{ fontSize: 22 }}>{pkg.title}</h3>
            <p style={{ fontSize: 14, color: '#555', lineHeight: 1.6 }}>{pkg.desc}</p>
            <Link to="/contact" style={{ marginTop: 'auto' }}>
              <Button variant="primary" size="sm">Book Consultation</Button>
            </Link>
          </div>
        </article>
      ))}
    </div>

    <section id="vendors">
      <div className="our-service-heading" style={{ marginTop: 20 }}>
        <h1>
          Trusted <span>Vendors</span>
        </h1>
      </div>
      <div className="services-grid">
        {VENDOR_ROLES.map((vendor) => (
          <div key={vendor.title} className="panel-card" style={{ textAlign: 'center', marginBottom: 0 }}>
            <i className={vendor.icon} style={{ fontSize: 38, color: '#ff3366', marginBottom: 14 }} />
            <h3 style={{ marginBottom: 6 }}>{vendor.title}</h3>
            <p style={{ fontSize: 14, color: '#666', marginBottom: 14 }}>{vendor.count}</p>
            <Link to="/contact">
              <Button variant="outline" size="sm">Connect</Button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  </main>
);

export default Events;
