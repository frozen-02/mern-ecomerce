import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Products
export const getAllProducts = () => api.get('/products');
export const getProductById = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post('/products', data);

// Cart
export const getCart = () => api.get('/cart');
export const addToCart = (productId, quantity = 1) =>
  api.post('/cart', { productId, quantity });
export const removeFromCart = (cartItemId) => api.delete(`/cart/${cartItemId}`);
export const clearCart = () => api.delete('/cart/clear');
