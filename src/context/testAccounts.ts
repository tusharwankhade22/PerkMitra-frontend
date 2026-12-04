import type { User, AppUserRole } from '../types';

export interface TestAccount {
  label: string;
  description: string;
  email: string;
  password: string;
  role: AppUserRole;
  user: User;
  homePath: string;
}

export const TEST_ACCOUNTS: TestAccount[] = [
  {
    label: 'Cafe Owner',
    description: 'Manage shop, campaigns, staff & analytics',
    email: 'owner@perkmitra.com',
    password: 'owner123',
    role: 'BUSINESS_OWNER',
    homePath: '/dashboard',
    user: {
      id: 'u-1',
      fullName: 'Kavita Deshmukh',
      email: 'owner@perkmitra.com',
      platformRole: 'USER',
      businessId: 'b-001',
      role: 'BUSINESS_OWNER',
    },
  },
  {
    label: 'Store Staff',
    description: 'Scan QR codes, issue stamps & redeem rewards',
    email: 'staff@perkmitra.com',
    password: 'staff123',
    role: 'STAFF',
    homePath: '/staff/terminal',
    user: {
      id: 'u-2',
      fullName: 'Amit Cashier',
      email: 'staff@perkmitra.com',
      platformRole: 'USER',
      businessId: 'b-001',
      role: 'STAFF',
    },
  },
  {
    label: 'Customer',
    description: 'View digital stamp card & unlock free coffee',
    email: 'customer@perkmitra.com',
    password: 'customer123',
    role: 'CUSTOMER',
    homePath: '/b/bliss-cafe/card/card-1',
    user: {
      id: 'u-3',
      fullName: 'Rahul Sharma',
      email: 'customer@perkmitra.com',
      platformRole: 'USER',
      businessId: 'b-001',
      role: 'CUSTOMER',
    },
  },
];

export function getHomePathForRole(role?: AppUserRole): string {
  if (role === 'BUSINESS_OWNER') return '/dashboard';
  if (role === 'STAFF') return '/staff/terminal';
  if (role === 'CUSTOMER') return '/b/bliss-cafe/card/card-1';
  return '/login';
}
