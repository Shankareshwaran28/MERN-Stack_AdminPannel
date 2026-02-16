import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Categories
export const getCategories = () => API.get('/categories');
export const createCategory = (data) => API.post('/categories', data);
export const updateCategory = (id, data) => API.put(`/categories/${id}`, data);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);

// Subcategories
export const getSubcategories = () => API.get('/subcategories');
export const getSubcategoriesByCategory = (categoryId) =>
  API.get(`/subcategories/by-category/${categoryId}`);
export const createSubcategory = (data) => API.post('/subcategories', data);
export const updateSubcategory = (id, data) => API.put(`/subcategories/${id}`, data);
export const deleteSubcategory = (id) => API.delete(`/subcategories/${id}`);

// Products
export const getProducts = () => API.get('/products');
export const createProduct = (data) => API.post('/products', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const getProductStats = () => API.get('/products/stats/summary');

export default API;