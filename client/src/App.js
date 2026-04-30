import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import { getCart } from './components/api';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const refreshCartCount = async () => {
    try {
      const res = await getCart();
      setCartCount(res.data.length);
    } catch (err) {
      setCartCount(0);
    }
  };

  useEffect(() => {
    refreshCartCount();
  }, []);

  return (
    <Router>
      <Navbar cartCount={cartCount} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home onCartUpdate={refreshCartCount} />} />
          <Route path="/product/:id" element={<ProductDetail onCartUpdate={refreshCartCount} />} />
          <Route path="/cart" element={<CartPage onCartUpdate={refreshCartCount} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
