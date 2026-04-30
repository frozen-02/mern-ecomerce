import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, addToCart } from '../components/api';

const CATEGORY_ICONS = {
  Electronics: '💻', Footwear: '👟', Clothing: '👕',
  Kitchen: '🍶', Fitness: '🧘', Default: '📦',
};

function ProductDetail({ onCartUpdate }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.data);
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product._id, quantity);
      setAdded(true);
      onCartUpdate();
      setTimeout(() => setAdded(false), 2500);
    } catch (err) {
      alert('Failed to add to cart.');
    }
  };

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="alert alert-error">{error}</div>;
  if (!product) return null;

  const icon = CATEGORY_ICONS[product.category] || CATEGORY_ICONS.Default;

  return (
    <div>
      <div style={{ marginBottom: '1.25rem' }}>
        <Link to="/" className="btn btn-outline" style={{ fontSize: '0.85rem' }}>
          ← Back to Products
        </Link>
      </div>

      <div className="product-detail">
        {product.image ? (
          <img src={product.image} alt={product.name} className="product-detail-img" />
        ) : (
          <div className="product-detail-placeholder">{icon}</div>
        )}

        <div className="product-detail-info">
          <span className="product-detail-category">{product.category}</span>
          <h2>{product.name}</h2>
          <div className="product-detail-price">₹{product.price.toLocaleString()}</div>
          <p className="product-detail-desc">{product.description}</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Qty:</label>
            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              style={{
                padding: '0.35rem 0.6rem',
                borderRadius: '6px',
                border: '1.5px solid #ddd',
                fontSize: '0.9rem',
              }}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>

          {added && <div className="alert alert-success">✓ Added to cart!</div>}

          <button
            className="btn btn-primary"
            style={{ marginTop: '0.75rem', padding: '0.65rem 1.5rem', fontSize: '0.95rem' }}
            onClick={handleAddToCart}
          >
            {added ? '✓ Added to Cart' : '🛒 Add to Cart'}
          </button>

          <Link
            to="/cart"
            className="btn btn-secondary"
            style={{ marginTop: '0.5rem', padding: '0.65rem 1.5rem', fontSize: '0.95rem' }}
          >
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
