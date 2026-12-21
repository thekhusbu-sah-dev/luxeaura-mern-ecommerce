import api from './api';

export const orderService = {
  createOrder: async (payload) => {
    const { data } = await api.post('/orders', payload);
    return data;
  },
  getMyOrders: async () => {
    const { data } = await api.get('/orders/myorders');
    return data;
  },
  getOrderById: async (id) => {
    const { data } = await api.get(`/orders/${id}`);
    return data;
  },
  getAllOrders: async () => {
    const { data } = await api.get('/orders');
    return data;
  },
  updateOrderStatus: async (id, orderStatus) => {
    const { data } = await api.put(`/orders/${id}/status`, { orderStatus });
    return data;
  },
};
