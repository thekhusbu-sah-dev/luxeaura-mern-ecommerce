import api from './api';

export const cartService = {
  getCart: async () => {
    const { data } = await api.get('/cart');
    return data;
  },
  addToCart: async (payload) => {
    const { data } = await api.post('/cart', payload);
    return data;
  },
  updateCartItem: async (itemId, payload) => {
    const { data } = await api.put(`/cart/${itemId}`, payload);
    return data;
  },
  removeCartItem: async (itemId) => {
    const { data } = await api.delete(`/cart/${itemId}`);
    return data;
  },
  clearCart: async () => {
    const { data } = await api.delete('/cart');
    return data;
  },
};
