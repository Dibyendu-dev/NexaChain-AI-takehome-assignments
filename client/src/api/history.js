import api from './axios';

export const getROIHistory = (params) => api.get('/history/roi', { params }).then((r) => r.data);
export const getReferralIncomeHistory = (params) =>
  api.get('/history/referral', { params }).then((r) => r.data);
