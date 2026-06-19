import api from './axios';

export const getDirectReferrals = () => api.get('/referrals/direct').then((r) => r.data);
export const getReferralTree = () => api.get('/referrals/tree').then((r) => r.data);
