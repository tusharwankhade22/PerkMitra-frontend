export type PlatformRole = 'USER' | 'PLATFORM_ADMIN';
export type MemberRole = 'BUSINESS_OWNER' | 'STAFF';
export type AppUserRole = MemberRole | 'CUSTOMER';
export type CampaignStatus = 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'ARCHIVED';
export type CardStatus = 'ACTIVE' | 'COMPLETED' | 'INACTIVE';
export type RewardStatus = 'EARNED' | 'REDEEMED' | 'EXPIRED' | 'CANCELLED';
export type StampEventType = 'ISSUED' | 'VOIDED' | 'ADJUSTED';

export interface User {
  id: string;
  fullName: string;
  email: string;
  platformRole: PlatformRole;
  businessId?: string;
  role?: AppUserRole;
}

export interface Business {
  id: string;
  name: string;
  slug: string;
  description?: string;
  contactEmail?: string;
  contactPhone?: string;
  status: string;
}

export interface Branch {
  id: string;
  businessId: string;
  name: string;
  address?: string;
  contactPhone?: string;
  status: string;
}

export interface BusinessMember {
  id: string;
  businessId: string;
  userId: string;
  fullName: string;
  email: string;
  role: MemberRole;
  status: string;
  branchName?: string;
}

export interface Campaign {
  id: string;
  businessId: string;
  name: string;
  description?: string;
  stampsRequired: number;
  rewardDescription: string;
  status: CampaignStatus;
  startAt?: string;
  endAt?: string;
}

export interface Customer {
  id: string;
  businessId: string;
  fullName: string;
  phone?: string;
  email?: string;
  status: string;
  createdAt: string;
}

export interface LoyaltyCard {
  id: string;
  businessId: string;
  campaignId: string;
  customerId: string;
  customerName: string;
  customerPhone?: string;
  campaignName: string;
  rewardDescription: string;
  stampsRequired: number;
  stampsEarned: number;
  status: CardStatus;
  issuedAt: string;
}

export interface StampEvent {
  id: string;
  businessId: string;
  loyaltyCardId: string;
  customerName: string;
  branchName?: string;
  issuedByUserName: string;
  eventType: StampEventType;
  stampDelta: number;
  idempotencyKey: string;
  reason?: string;
  createdAt: string;
}

export interface Reward {
  id: string;
  businessId: string;
  loyaltyCardId: string;
  customerName: string;
  rewardDescription: string;
  status: RewardStatus;
  codeHash: string;
  earnedAt: string;
  expiresAt?: string;
  redeemedAt?: string;
  redeemedByUserName?: string;
}

export interface SocialLink {
  id: string;
  businessId: string;
  platform: 'GOOGLE_REVIEWS' | 'INSTAGRAM' | 'WHATSAPP' | 'FACEBOOK' | 'WEBSITE';
  url: string;
}

export interface AuditLog {
  id: string;
  action: string;
  entityType: string;
  actorName: string;
  timestamp: string;
  ipAddress?: string;
}

export interface DashboardMetrics {
  totalCustomers: number;
  stampsIssuedThisMonth: number;
  rewardsRedeemedThisMonth: number;
  activeCampaignName: string;
  stampsRequired: number;
  rewardDescription: string;
}
