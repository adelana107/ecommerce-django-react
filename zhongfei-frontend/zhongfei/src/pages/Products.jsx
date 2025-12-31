import './Products.css';

const Products = () => {
  // Sample products data
  const products = [
    { id: 1, name: 'Sample Product', price: 99.99, emoji: '🛍️' },
    { id: 2, name: 'Electronics', price: 299.99, emoji: '📱' },
    { id: 3, name: 'Clothing', price: 49.99, emoji: '👕' },
    { id: 4, name: 'Home Appliances', price: 199.99, emoji: '🏠' },
    { id: 5, name: 'Automotive Parts', price: 149.99, emoji: '🚗' },
    { id: 6, name: 'Industrial Equipment', price: 999.99, emoji: '⚙️' },
  ];

  return (
    <div className="products-container">
      <div className="products-header">
        <h1>All Products</h1>
        <div className="products-controls">
          <button className="filter-btn">Filter</button>
          <button className="sort-btn">Sort</button>
        </div>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.emoji}</div>
            <h3>{product.name}</h3>
            <p className="product-price">${product.price.toFixed(2)}</p>
            <button className="add-to-cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;