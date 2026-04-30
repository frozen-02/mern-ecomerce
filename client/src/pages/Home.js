import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts, addToCart, createProduct } from '../components/api';

// Sample seed data so app works out-of-the-box
const SEED_PRODUCTS = [
  {
    name: 'Wireless Headphones',
    price: 2499,
    description: 'High quality wireless headphones with noise cancellation and 30hr battery life.',
    image: '',
    category: 'Electronics',
  },
  {
    name: 'Running Shoes',
    price: 3299,
    description: 'Lightweight and durable running shoes ideal for daily training and marathons.',
    image: '',
    category: 'Footwear',
  },
  {
    name: 'Cotton T-Shirt',
    price: 499,
    description: 'Comfortable 100% cotton t-shirt available in multiple colors.',
    image: '',
    category: 'Clothing',
  },
  {
    name: 'Stainless Steel Bottle',
    price: 799,
    description: 'Keeps drinks cold for 24 hours or hot for 12 hours. BPA-free.',
    image: '',
    category: 'Kitchen',
  },
  {
    name: 'Mechanical Keyboard',
    price: 4999,
    description: 'Tactile mechanical keyboard with RGB backlight, perfect for coders.',
    image: '',
    category: 'Electronics',
  },
  {
    name: 'Yoga Mat',
    price: 1199,
    description: 'Non-slip, eco-friendly yoga mat with carrying strap. 6mm thick.',
    image: '',
    category: 'Fitness',
  },
];

const CATEGORY_ICONS = {
  Electronics: '💻',
  Footwear: '👟',
  Clothing: '👕',
  Kitchen: '🍶',
  Fitness: '🧘',
  Default: '📦',
};

function getCategoryIcon(cat) {
  return CATEGORY_ICONS[cat] || CATEGORY_ICONS.Default;
}

function Home({ onCartUpdate }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addedMap, setAddedMap] = useState({});
  const [seeding, setSeeding] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await getAllProducts();
      setProducts(res.data);
    } catch (err) {
      setError('Could not load products. Ensure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      for (const p of SEED_PRODUCTS) {
        await createProduct(p);
      }
      await fetchProducts();
    } catch (err) {
      setError('Seeding failed: ' + err.message);
    } finally {
      setSeeding(false);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId);
      setAddedMap((prev) => ({ ...prev, [productId]: true }));
      onCartUpdate();
      setTimeout(() => setAddedMap((prev) => ({ ...prev, [productId]: false })), 2000);
    } catch (err) {
      alert('Failed to add to cart.');
    }
  };

  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const filtered = filterCategory === 'All'
    ? products
    : products.filter((p) => p.category === filterCategory);

  return (
    <div>
      <h1 className="page-title">All Products</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Seed banner when DB is empty */}
      {!loading && products.length === 0 && (
        <div className="seed-banner">
          <span>No products found. Load sample products to get started.</span>
          <button className="btn btn-primary" onClick={handleSeed} disabled={seeding}>
            {seeding ? 'Loading...' : '+ Load Sample Products'}
          </button>
        </div>
      )}

      {/* Category filter */}
      {products.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn ${filterCategory === cat ? 'btn-secondary' : 'btn-outline'}`}
              style={{ padding: '0.35rem 0.9rem', fontSize: '0.8rem' }}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : filtered.length === 0 && products.length > 0 ? (
        <div className="empty-state">
          <h3>No products in this category</h3>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map((product) => (
            <div key={product._id} className="product-card">
              {product.image ? (
                <img src={product.image} alt={product.name} />
              ) : (
                <div className="product-img-placeholder">
                  {getCategoryIcon(product.category)}
                </div>
              )}
              <div className="product-card-body">
                <div className="product-card-category">{product.category}</div>
                <div className="product-card-name">{product.name}</div>
                <div className="product-card-desc">{product.description}</div>
                <div className="product-card-price">₹{product.price.toLocaleString()}</div>
                <div className="product-card-actions">
                  <Link to={`/product/${product._id}`} className="btn btn-outline">
                    Details
                  </Link>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(product._id)}
                  >
                    {addedMap[product._id] ? '✓ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
