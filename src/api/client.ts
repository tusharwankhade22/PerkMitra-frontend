import axios, { AxiosError } from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import type { 
  User, Business, Campaign, Customer, LoyaltyCard, 
  Reward, StampEvent, BusinessMember, AuditLog, DashboardMetrics,
  SocialLink
} from '../types';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('perkmitra_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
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
    async register(data: { fullName: string; email: string; password: string; businessName: string; businessSlug: string }) {
      const res = await apiClient.post<{ accessToken: string; refreshToken: string; user: User }>('/auth/register', data);
      return res.data;
    },
    async login(data: { email: string; password: string }) {
      const res = await apiClient.post<{ accessToken: string; refreshToken: string; user: User }>('/auth/login', data);
      return res.data;
    },
    async refreshToken(refreshToken: string) {
      const res = await apiClient.post<{ accessToken: string }>('/auth/refresh', { refreshToken });
      return res.data;
    },
    async getMe() {
      const res = await apiClient.get<User>('/auth/me');
      return res.data;
    }
  },

  public: {
    async getBusinessBySlug(slug: string): Promise<Business> {
      const res = await apiClient.get<Business>(`/public/businesses/${slug}`);
      return res.data;
    },
    async enrollCustomer(data: { businessId: string; fullName: string; phone: string; email?: string }): Promise<LoyaltyCard> {
      const res = await apiClient.post<LoyaltyCard>('/public/cards/enroll', data);
      return res.data;
    },
    async getLoyaltyCard(cardId: string): Promise<LoyaltyCard> {
      const res = await apiClient.get<LoyaltyCard>(`/public/cards/${cardId}`);
      return res.data;
    },
    async recordConsent(data: { customerId: string; businessId: string; consentType: string; isGranted: boolean }) {
      const res = await apiClient.post('/public/consent', data);
      return res.data;
    }
  },

  staff: {
    async searchCustomers(phone: string): Promise<LoyaltyCard[]> {
      const res = await apiClient.get<LoyaltyCard[]>('/staff/customers/search', { params: { phone } });
      return res.data;
    },
    async getCardDetails(cardId: string): Promise<LoyaltyCard> {
      const res = await apiClient.get<LoyaltyCard>(`/staff/cards/${cardId}`);
      return res.data;
    },
    async issueStamp(data: { cardId: string; branchId?: string; idempotencyKey: string; purchaseAmount?: number }) {
      const res = await apiClient.post<{ success: boolean; card: LoyaltyCard; newReward?: Reward; stampEventId: string }>(
        '/staff/stamps/issue',
        data
      );
      return res.data;
    },
    async redeemReward(rewardId: string, data?: { branchId?: string; notes?: string }) {
      const res = await apiClient.post<Reward>(`/staff/rewards/${rewardId}/redeem`, data);
      return res.data;
    }
  },

  owner: {
    async getMetrics(): Promise<DashboardMetrics> {
      const res = await apiClient.get<DashboardMetrics>('/owner/metrics');
      return res.data;
    },
    async getRecentActivity(limit = 10): Promise<StampEvent[]> {
      const res = await apiClient.get<StampEvent[]>('/owner/activity', { params: { limit } });
      return res.data;
    },
    async getActiveCampaign(): Promise<Campaign> {
      const res = await apiClient.get<Campaign>('/owner/campaigns/active');
      return res.data;
    },
    async saveCampaign(data: { name: string; stampsRequired: number; rewardDescription: string; startAt?: string; endAt?: string }): Promise<Campaign> {
      const res = await apiClient.post<Campaign>('/owner/campaigns', data);
      return res.data;
    },
    async getStaffMembers(): Promise<BusinessMember[]> {
      const res = await apiClient.get<BusinessMember[]>('/owner/members');
      return res.data;
    },
    async inviteStaffMember(data: { fullName: string; email: string; role: string; branchId?: string }): Promise<BusinessMember> {
      const res = await apiClient.post<BusinessMember>('/owner/members/invite', data);
      return res.data;
    },
    async getCustomers(page = 0, size = 20, search?: string): Promise<{ content: Customer[]; totalPages: number }> {
      const res = await apiClient.get<{ content: Customer[]; totalPages: number }>('/owner/customers', {
        params: { page, size, search }
      });
      return res.data;
    },
    async getAuditLogs(page = 0, size = 20): Promise<{ content: AuditLog[]; totalPages: number }> {
      const res = await apiClient.get<{ content: AuditLog[]; totalPages: number }>('/owner/audit-logs', {
        params: { page, size }
      });
      return res.data;
    },
    async updateSocialLinks(links: Array<{ platform: string; url: string }>): Promise<SocialLink[]> {
      const res = await apiClient.put<SocialLink[]>('/owner/social-links', links);
      return res.data;
    }
  }
};
