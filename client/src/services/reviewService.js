import api from './api';

export const getServiceReviews = (serviceId) => api.get(`/reviews/${serviceId}`).then((r) => r.data);
export const createReview = (payload) => api.post('/reviews', payload).then((r) => r.data);
