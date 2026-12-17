import { ROLES, normalizeRole } from '../constants/roles';

export const TEST_ACCOUNTS = [
  {
    label: 'Cafe Owner',
    description: 'Manage shop, campaigns, staff & analytics',
    email: 'owner@perkmitra.com',
    password: 'owner123',
    role: ROLES.OWNER,
    homePath: '/dashboard',
    user: {
      id: 'u-1',
      fullName: 'Kavita Deshmukh',
      email: 'owner@perkmitra.com',
      platformRole: 'USER',
      businessId: 'b-001',
      role: ROLES.OWNER,
    },
  },
  {
    label: 'Store Manager',
    description: 'View dashboard metrics, customers & counter terminal',
    email: 'manager@perkmitra.com',
    password: 'manager123',
    role: ROLES.MANAGER,
    homePath: '/dashboard',
    user: {
      id: 'u-4',
      fullName: 'Rohan Kulkarni',
      email: 'manager@perkmitra.com',
      platformRole: 'USER',
      businessId: 'b-001',
      role: ROLES.MANAGER,
    },
  },
  {
    label: 'Store Cashier',
    description: 'Scan QR codes, issue stamps & redeem rewards',
    email: 'staff@perkmitra.com',
    password: 'staff123',
    role: ROLES.CASHIER,
    homePath: '/staff/terminal',
    user: {
      id: 'u-2',
      fullName: 'Amit Cashier',
      email: 'staff@perkmitra.com',
      platformRole: 'USER',
      businessId: 'b-001',
      role: ROLES.CASHIER,
    },
  },
  {
    label: 'Customer',
    description: 'View digital stamp cards across shops',
    email: 'customer@perkmitra.com',
    password: 'customer123',
    role: ROLES.CUSTOMER,
    homePath: '/my-cards',
    user: {
      id: 'u-3',
      fullName: 'Rahul Sharma',
      email: 'customer@perkmitra.com',
      mobileNumber: '9876543210',
      platformRole: 'USER',
      businessId: 'b-001',
      role: ROLES.CUSTOMER,
    },
  },
];

export const DEMO_CUSTOMER_CARDS = [
  {
    id: 'card-1',
    businessId: 'b-001',
    businessName: 'Bliss Artisan Cafe',
    businessSlug: 'bliss-cafe',
    branchName: 'MG Road Branch',
    campaignId: 'c-001',
    customerId: 'cust-1',
    customerName: 'Rahul Sharma',
    customerPhone: '9876543210',
    campaignName: 'Coffee Lovers VIP Perk',
    rewardDescription: '1 Free Artisan Coffee or Specialty Pastry',
    stampsRequired: 8,
    stampsEarned: 6,
    status: 'ACTIVE',
    issuedAt: '2026-11-01T10:05:00Z',
  },
  {
    id: 'card-2',
    businessId: 'b-002',
    businessName: 'Green Leaf Bakery',
    businessSlug: 'green-leaf',
    branchName: 'Indiranagar Store',
    campaignId: 'c-002',
    customerId: 'cust-2',
    customerName: 'Rahul Sharma',
    customerPhone: '9876543210',
    campaignName: 'Fresh Sourdough Club',
    rewardDescription: 'Free Croissant & Cold Brew Box',
    stampsRequired: 8,
    stampsEarned: 8,
    status: 'ACTIVE',
    issuedAt: '2026-11-08T14:20:00Z',
  },
  {
    id: 'card-3',
    businessId: 'b-003',
    businessName: 'Velvet Brew Roasters',
    businessSlug: 'velvet-brew',
    branchName: 'Koramangala 4th Block',
    campaignId: 'c-003',
    customerId: 'cust-3',
    customerName: 'Rahul Sharma',
    customerPhone: '9876543210',
    campaignName: 'Specialty Pour-Over Pass',
    rewardDescription: '250g Single-Origin Coffee Bag',
    stampsRequired: 10,
    stampsEarned: 3,
    status: 'ACTIVE',
    issuedAt: '2026-11-22T09:15:00Z',
  },
];

export function getHomePathForRole(role) {
  const normalized = normalizeRole(role);
  if (normalized === ROLES.OWNER || normalized === ROLES.MANAGER) return '/dashboard';
  if (normalized === ROLES.CASHIER) return '/staff/terminal';
  if (normalized === ROLES.CUSTOMER) return '/my-cards';
  return '/login';
}
