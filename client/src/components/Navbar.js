import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">ShopMERN</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/cart" className="cart-link">
          🛒 Cart {cartCount > 0 && `(${cartCount})`}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
