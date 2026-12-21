import api from './api';

export const productService = {
  getProducts: async (params = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== undefined && value !== null)
    );
    const { data } = await api.get('/products', { params: cleanParams });
    return data;
  },
  getProductById: async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },
  createProduct: async (payload) => {
    const { data } = await api.post('/products', payload);
    return data;
  },
  updateProduct: async (id, payload) => {
    const { data } = await api.put(`/products/${id}`, payload);
    return data;
  },
  deleteProduct: async (id) => {
    const { data } = await api.delete(`/products/${id}`);
    return data;
  },
  createReview: async (id, payload) => {
    const { data } = await api.post(`/products/${id}/reviews`, payload);
    return data;
  },
};
