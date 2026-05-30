import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const fetchHeatmap = () => api.get('/sensors/heatmap');
export const fetchIndustryEmissions = (industryId) => api.get(`/sensors/industry/${industryId}`);
export const fetchRiskScore = (industryId) => api.get(`/insights/risk/${industryId}`);
export const fetchMarketplace = () => api.get('/marketplace/credits');
export const fetchAIRecommendations = (payload) => api.post('/ai/recommendations', payload);
export const fetchEmissionForecast = (payload) => api.post('/ai/forecast', payload);
export const fetchComplianceReport = (industryId) => api.get(`/reports/compliance/${industryId}`);

export default api;
