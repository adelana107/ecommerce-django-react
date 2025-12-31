import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-logo">
            <div className="footer-logo-text">
              <div className="footer-logo-en">ZHONG FEI INTERNATIONAL</div>
              <div className="footer-logo-zh">中非国际</div>
            </div>
            <p className="footer-tagline">
              Your trusted partner in China-Africa trade
            </p>
          </div>

          <div className="footer-social">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#" className="social-icon">📘</a>
              <a href="#" className="social-icon">📷</a>
              <a href="#" className="social-icon">💼</a>
              <a href="#" className="social-icon">📺</a>
            </div>
          </div>
        </div>

        {/* Middle Section - Links */}
        <div className="footer-middle">
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Customer Service</h3>
            <ul>
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/shipping">Shipping Policy</Link></li>
              <li><Link to="/returns">Returns & Refunds</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/track-order">Track Your Order</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Company</h3>
            <ul>
              <li><Link to="/about">About Zhongfei</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/partners">Business Partners</Link></li>
              <li><Link to="/news">Press & Media</Link></li>
              <li><Link to="/sustainability">Sustainability</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contact Info</h3>
            <ul className="contact-info">
              <li className="contact-item">📍 Shanghai, China</li>
              <li className="contact-item">📞 +86 21 1234 5678</li>
              <li className="contact-item">📧 info@zhongfei.com</li>
              <li className="contact-item">🕐 Mon-Fri: 9AM-6PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="copyright">
            © {new Date().getFullYear()} Zhong Fei International. All rights reserved.
          </div>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <span className="divider">|</span>
            <Link to="/terms">Terms of Service</Link>
            <span className="divider">|</span>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;