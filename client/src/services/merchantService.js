import api from './api';

export const getMerchantProfile = () => api.get('/merchant/profile').then((r) => r.data);
export const upsertMerchantProfile = (formData) =>
  api.post('/merchant/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data);
export const getMerchantServices = () => api.get('/merchant/services').then((r) => r.data);
export const getMerchantOrders = () => api.get('/merchant/orders').then((r) => r.data);
export const updateOrderStatus = (id, status) => api.put(`/merchant/orders/${id}/status`, { status }).then((r) => r.data);
export const updateAvailability = (availability) => api.put('/merchant/availability', { availability }).then((r) => r.data);
export const getMerchantAnalytics = () => api.get('/merchant/analytics').then((r) => r.data);
