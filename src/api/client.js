import axios from 'axios';
import {
  unwrapApiResponse,
  extractApiError,
  extractFieldErrors,
  isBackendOfflineError,
} from './apiResponse';

export { extractApiError, extractFieldErrors, isBackendOfflineError };

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('perkmitra_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => {
    response.data = unwrapApiResponse(response.data);
    return response;
  },
  (error) => {
    error.userMessage = extractApiError(error, 'Request failed');
    error.fieldErrors = extractFieldErrors(error);
    if (error.response?.status === 401) {
      localStorage.removeItem('perkmitra_token');
      localStorage.removeItem('perkmitra_active_user');
      if (!window.location.pathname.startsWith('/b/') && window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const api = {
  auth: {
    async register(data) {
      const res = await apiClient.post('/auth/register', data);
      return res.data;
    },
    async login(data) {
      const res = await apiClient.post('/auth/login', data);
      return res.data;
    },
    async requestOtp(data) {
      const res = await apiClient.post('/auth/otp/request', data);
      return res.data;
    },
    async verifyOtp(data) {
      const res = await apiClient.post('/auth/otp/verify', data);
      return res.data;
    },
    async refreshToken(refreshToken) {
      const res = await apiClient.post('/auth/refresh', { refreshToken });
      return res.data;
    },
    async getMe() {
      const res = await apiClient.get('/auth/me');
      return res.data;
    },
  },

  public: {
    async getBusinessBySlug(slug) {
      const res = await apiClient.get(`/public/businesses/${slug}`);
      return res.data;
    },
    async enrollCustomer(data) {
      const res = await apiClient.post('/public/cards/enroll', data);
      return res.data;
    },
    async getLoyaltyCard(cardId) {
      const res = await apiClient.get(`/public/cards/${cardId}`);
      return res.data;
    },
    async recordConsent(data) {
      const res = await apiClient.post('/public/consent', data);
      return res.data;
    },
  },

  customer: {
    async getMyCards() {
      const res = await apiClient.get('/customer/cards');
      return res.data;
    },
  },

  staff: {
    async searchCustomers(phone) {
      const res = await apiClient.get('/staff/customers/search', { params: { phone } });
      return res.data;
    },
    async getCardDetails(cardId) {
      const res = await apiClient.get(`/staff/cards/${cardId}`);
      return res.data;
    },
    async issueStamp(data) {
      const res = await apiClient.post('/staff/stamps/issue', data);
      return res.data;
    },
    async redeemReward(rewardId, data) {
      const res = await apiClient.post(`/staff/rewards/${rewardId}/redeem`, data);
      return res.data;
    },
  },

  owner: {
    async getMetrics() {
      const res = await apiClient.get('/owner/metrics');
      return res.data;
    },
    async getRecentActivity(limit = 10) {
      const res = await apiClient.get('/owner/activity', { params: { limit } });
      return res.data;
    },
    async getActiveCampaign() {
      const res = await apiClient.get('/owner/campaigns/active');
      return res.data;
    },
    async saveCampaign(data) {
      const res = await apiClient.post('/owner/campaigns', data);
      return res.data;
    },
    async getStaffMembers() {
      const res = await apiClient.get('/owner/members');
      return res.data;
    },
    async inviteStaffMember(data) {
      const res = await apiClient.post('/owner/members/invite', data);
      return res.data;
    },
    async getCustomers(page = 0, size = 20, search) {
      const res = await apiClient.get('/owner/customers', {
        params: { page, size, search },
      });
      return res.data;
    },
    async getAuditLogs(page = 0, size = 20) {
      const res = await apiClient.get('/owner/audit-logs', {
        params: { page, size },
      });
      return res.data;
    },
    async getBusinessProfile() {
      const res = await apiClient.get('/owner/business');
      return res.data;
    },
    async updateBusinessProfile(data) {
      const res = await apiClient.put('/owner/business', data);
      return res.data;
    },
    async getBranches() {
      const res = await apiClient.get('/owner/branches');
      return res.data;
    },
    async createBranch(data) {
      const res = await apiClient.post('/owner/branches', data);
      return res.data;
    },
    async getSocialLinks() {
      const res = await apiClient.get('/owner/social-links');
      return res.data;
    },
    async updateSocialLinks(links) {
      const res = await apiClient.put('/owner/social-links', links);
      return res.data;
    },
  },
};
