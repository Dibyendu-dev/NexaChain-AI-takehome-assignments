import api from './axios';

export const createInvestment = (data) => api.post('/investments', data).then((r) => r.data);
export const getInvestments = (params) => api.get('/investments', { params }).then((r) => r.data);
