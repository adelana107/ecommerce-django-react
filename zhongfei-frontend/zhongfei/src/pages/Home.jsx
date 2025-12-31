import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Zhongfei International</h1>
          <p className="tagline">Your trusted partner in China-Africa trade</p>
          <button className="explore-btn">Explore Products</button>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2>Our Services</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Quality Products</h3>
              <p>Sourcing the finest products from China</p>
            </div>
            <div className="feature-card">
              <h3>Global Shipping</h3>
              <p>Reliable delivery to Africa and worldwide</p>
            </div>
            <div className="feature-card">
              <h3>Trusted Partner</h3>
              <p>Building bridges between China and Africa</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;