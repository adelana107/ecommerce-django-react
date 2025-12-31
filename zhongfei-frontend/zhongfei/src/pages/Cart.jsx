const Cart = () => {
  return (
    <div style={{ 
      padding: '100px 20px', 
      maxWidth: '800px', 
      margin: '0 auto',
      minHeight: '60vh'
    }}>
      <h1>Your Shopping Cart</h1>
      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        backgroundColor: '#f5f5f5',
        borderRadius: '10px'
      }}>
        <p>Your cart is empty</p>
      </div>
      <div style={{ 
        marginTop: '30px', 
        textAlign: 'right',
        padding: '20px',
        borderTop: '2px solid #eee'
      }}>
        <h3>Total: $0.00</h3>
        <button 
          style={{ 
            backgroundColor: '#e60012', 
            color: 'white', 
            border: 'none',
            padding: '15px 30px',
            fontSize: '18px',
            borderRadius: '8px',
            cursor: 'pointer',
            marginTop: '15px'
          }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;