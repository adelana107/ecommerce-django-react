import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiMenu, FiX, FiUser } from "react-icons/fi";
import { useAuth } from "../context/AuthContext"; // Import AuthContext
import "./Navbar.css";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth(); // Get auth state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <div className="logo-text">
            <div className="logo-en">ZHONG FEI INTERNATIONAL</div>
            <div className="logo-zh">中非国际</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        {!isMobile ? (
          <div className="nav-desktop">
            <div className="nav-links">
              <Link to="/" className="nav-link">
                Home
              </Link>
              <Link to="/products" className="nav-link">
                Products
              </Link>
              <Link to="/categories" className="nav-link">
                Categories
              </Link>
              <Link to="/about" className="nav-link">
                About Us
              </Link>
              <Link to="/contact" className="nav-link">
                Contact
              </Link>
            </div>

            <div className="nav-right">
              <div className="auth-links">
                {isAuthenticated ? (
                  <>
                    {/* User dropdown or profile link */}
                    <div className="user-info">
                      <Link to="/profile" className="nav-link user-profile">
                        <FiUser className="user-icon" />
                        <span className="username">
                          {user?.username || user?.first_name || "Account"}
                        </span>
                      </Link>
                      <div className="user-dropdown">
                        <Link to="/profile" className="dropdown-item">
                          My Profile
                        </Link>
                        <Link to="/orders" className="dropdown-item">
                          My Orders
                        </Link>
                        <Link to="/wishlist" className="dropdown-item">
                          Wishlist
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="dropdown-item logout"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                    <Link to="/cart" className="nav-link cart-link">
                      <FiShoppingCart />
                      <span className="cart-count">0</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="nav-link">
                      Login
                    </Link>
                    <Link to="/signup" className="nav-link signup-btn">
                      Sign Up
                    </Link>
                    <Link to="/cart" className="nav-link cart-link">
                      <FiShoppingCart />
                      <span className="cart-count">0</span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Mobile Navigation */
          <div className="nav-mobile">
            <div className="mobile-top">
              {isAuthenticated ? (
                <Link to="/profile" className="mobile-user">
                  <FiUser />
                </Link>
              ) : null}
              <Link to="/cart" className="mobile-cart">
                <FiShoppingCart />
                <span className="cart-count">0</span>
              </Link>
              <button
                className="hamburger-btn"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
              <div className="mobile-links">
                <Link
                  to="/"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Products
                </Link>
                <Link
                  to="/categories"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Categories
                </Link>
                <Link
                  to="/about"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  to="/contact"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>

                <div className="mobile-auth">
                  {isAuthenticated ? (
                    <>
                      <div className="mobile-user-info">
                        <FiUser className="mobile-user-icon" />
                        <span className="mobile-username">
                          {user?.username || user?.first_name || "User"}
                        </span>
                      </div>
                      <Link
                        to="/profile"
                        className="mobile-nav-link"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/orders"
                        className="mobile-nav-link"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        My Orders
                      </Link>
                      <Link
                        to="/wishlist"
                        className="mobile-nav-link"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Wishlist
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsMenuOpen(false);
                        }}
                        className="mobile-nav-link logout"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="mobile-nav-link"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Login
                      </Link>
                      <Link
                        to="/signup"
                        className="mobile-nav-link signup"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
