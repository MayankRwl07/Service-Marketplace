import api from './api';

export const getDashboardStats = () => api.get('/admin/analytics').then((r) => r.data);
export const getAllUsers = (role) => api.get('/admin/users', { params: { role } }).then((r) => r.data);
export const deleteUser = (id) => api.delete(`/admin/users/${id}`).then((r) => r.data);
export const getAllMerchants = () => api.get('/admin/merchants').then((r) => r.data);
export const approveMerchant = (id, isApproved) => api.put(`/admin/merchants/${id}/approve`, { isApproved }).then((r) => r.data);
export const getAllOrders = () => api.get('/admin/orders').then((r) => r.data);
export const deleteReview = (id) => api.delete(`/admin/reviews/${id}`).then((r) => r.data);
export const getCategories = () => api.get('/admin/categories').then((r) => r.data);
export const createCategory = (payload) => api.post('/admin/categories', payload).then((r) => r.data);
export const deleteCategory = (id) => api.delete(`/admin/categories/${id}`).then((r) => r.data);
