import api from './api';

export const getServices = (params) => api.get('/services', { params }).then((r) => r.data);
export const getServiceById = (id) => api.get(`/services/${id}`).then((r) => r.data);
export const createService = (formData) =>
  api.post('/services', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data);
export const updateService = (id, formData) =>
  api.put(`/services/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data);
export const deleteService = (id) => api.delete(`/services/${id}`).then((r) => r.data);
