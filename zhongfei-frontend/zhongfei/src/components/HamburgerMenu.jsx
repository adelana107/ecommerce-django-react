import { Link } from 'react-router-dom';
import { FiUser, FiShoppingCart } from 'react-icons/fi';
import './HamburgerMenu.css';

const HamburgerMenu = ({ isOpen, onClose, texts }) => {
  return (
    <div className={`hamburger-menu ${isOpen ? 'open' : ''}`}>
      <div className="hamburger-content">
        <Link to="/login" className="mobile-nav-link" onClick={onClose}>
          <FiUser className="mobile-nav-icon" />
          <span>{texts.login}</span>
        </Link>
        <Link to="/signup" className="mobile-nav-link" onClick={onClose}>
          <span>{texts.signup}</span>
        </Link>
        <Link to="/cart" className="mobile-nav-link" onClick={onClose}>
          <FiShoppingCart className="mobile-nav-icon" />
          <span>{texts.cart}</span>
          <span className="cart-count">0</span>
        </Link>
      </div>
    </div>
  );
};

export default HamburgerMenu;