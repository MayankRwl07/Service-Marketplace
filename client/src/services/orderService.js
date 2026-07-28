import api from './api';

export const createOrder = (payload) => api.post('/orders', payload).then((r) => r.data);
export const getMyOrders = () => api.get('/orders').then((r) => r.data);
export const getOrderById = (id) => api.get(`/orders/${id}`).then((r) => r.data);
export const cancelOrder = (id) => api.put(`/orders/${id}/cancel`).then((r) => r.data);
export const createCheckoutSession = (orderId) =>
  api.post('/payment/create-checkout-session', { orderId }).then((r) => r.data);
