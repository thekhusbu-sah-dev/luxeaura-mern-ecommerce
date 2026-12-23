import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="custom-footer">
    <div className="footer-container">
      <div className="footer-col first-col">
        <div className="brand-circle">
          <div className="footer-brand">
            <img src="/assets/images/logo-image.png" alt="LuxeAura" />
            <h3>LuxeAura Couture</h3>
            <p>
              Curated luxury fashion, designer rentals, bridal jewellery, and bespoke event
              styling crafted for unforgettable celebrations.
            </p>
            <div className="footer-social">
              <a href="#facebook" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href="#instagram" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              <a href="#twitter" aria-label="Twitter"><i className="fab fa-twitter" /></a>
              <a href="#linkedin" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-col">
        <h4>Quick Links</h4>
        <ul className="footer-links">
          <li><i className="fa-solid fa-circle-dot" /><Link to="/">Home</Link></li>
          <li><i className="fa-solid fa-circle-dot" /><Link to="/shop">Shop &amp; Rent</Link></li>
          <li><i className="fa-solid fa-circle-dot" /><Link to="/events">Events &amp; Venues</Link></li>
          <li><i className="fa-solid fa-circle-dot" /><Link to="/about">About Us</Link></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>Customer Care</h4>
        <ul className="footer-links">
          <li><i className="fa-solid fa-circle-dot" /><Link to="/orders">Track Orders</Link></li>
          <li><i className="fa-solid fa-circle-dot" /><Link to="/wishlist">My Wishlist</Link></li>
          <li><i className="fa-solid fa-circle-dot" /><Link to="/contact">Contact Support</Link></li>
          <li><i className="fa-solid fa-circle-dot" /><Link to="/profile">Account Settings</Link></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>Contact Us</h4>
        <div className="contact-item">
          <i className="fa-solid fa-phone" />
          <div>
            <h5>Call Us</h5>
            <p>+91 98765 43210</p>
          </div>
        </div>
        <div className="contact-item">
          <i className="fa-solid fa-envelope" />
          <div>
            <h5>Email</h5>
            <p>hello@luxeaura.in</p>
          </div>
        </div>
        <div className="contact-item">
          <i className="fa-solid fa-location-dot" />
          <div>
            <h5>Flagship Studio</h5>
            <p>14 Rose Avenue, Mumbai</p>
          </div>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      &copy; {new Date().getFullYear()} LuxeAura Couture &amp; Events. All rights reserved.
    </div>
  </footer>
);

export default Footer;
