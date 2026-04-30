import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCart, removeFromCart, clearCart } from '../components/api';

function CartPage({ onCartUpdate }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ordered, setOrdered] = useState(false);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await getCart();
      setCartItems(res.data);
    } catch (err) {
      setError('Could not load cart.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const handleRemove = async (cartItemId) => {
    try {
      await removeFromCart(cartItemId);
      setCartItems((prev) => prev.filter((item) => item._id !== cartItemId));
      onCartUpdate();
    } catch (err) {
      alert('Failed to remove item.');
    }
  };

  const handleCheckout = async () => {
    if (!window.confirm('Place your order? (Simulated purchase)')) return;
    try {
      await clearCart();
      setCartItems([]);
      setOrdered(true);
      onCartUpdate();
    } catch (err) {
      alert('Checkout failed.');
    }
  };

  const total = cartItems.reduce((sum, item) => {
    const price = item.productId?.price || 0;
    return sum + price * item.quantity;
  }, 0);

  if (loading) return <div className="loading">Loading cart...</div>;

  if (ordered) {
    return (
      <div className="order-confirm">
        <div className="order-icon">✅</div>
        <h2>Order Placed!</h2>
        <p>Thank you for shopping with ShopMERN. Your order has been simulated successfully.</p>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Your Cart</h1>
        <Link to="/" className="btn btn-outline" style={{ fontSize: '0.85rem' }}>
          ← Continue Shopping
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {cartItems.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Browse products and add items to your cart.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
            Shop Now
          </Link>
        </div>
      ) : (
        <>
          <div style={{ overflowX: 'auto' }}>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, idx) => {
                  const product = item.productId;
                  if (!product) return null;
                  return (
                    <tr key={item._id}>
                      <td style={{ color: '#999', fontSize: '0.8rem' }}>{idx + 1}</td>
                      <td>
                        <Link
                          to={`/product/${product._id}`}
                          style={{ fontWeight: 600, color: '#1a1a2e' }}
                        >
                          {product.name}
                        </Link>
                      </td>
                      <td>
                        <span style={{
                          background: '#eef0ff', color: '#5563de',
                          padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem'
                        }}>
                          {product.category}
                        </span>
                      </td>
                      <td>₹{product.price.toLocaleString()}</td>
                      <td>{item.quantity}</td>
                      <td style={{ fontWeight: 700, color: '#e94560' }}>
                        ₹{(product.price * item.quantity).toLocaleString()}
                      </td>
                      <td>
                        <button
                          className="btn btn-danger"
                          style={{ padding: '0.3rem 0.7rem', fontSize: '0.8rem' }}
                          onClick={() => handleRemove(item._id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="cart-summary">
            <div className="cart-total">
              Total: <span>₹{total.toLocaleString()}</span>
              <span style={{ fontSize: '0.85rem', color: '#888', fontWeight: 400, marginLeft: '0.5rem' }}>
                ({cartItems.length} item{cartItems.length !== 1 ? 's' : ''})
              </span>
            </div>
            <div className="cart-actions">
              <button
                className="btn btn-outline"
                onClick={async () => {
                  if (window.confirm('Clear entire cart?')) {
                    await clearCart();
                    setCartItems([]);
                    onCartUpdate();
                  }
                }}
              >
                Clear Cart
              </button>
              <button className="btn btn-success" onClick={handleCheckout}>
                ✓ Place Order
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
