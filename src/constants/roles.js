/**
 * Business member roles & statuses matching PerkMitra-Backend:
 * - BusinessMember.java (OWNER, MANAGER, CASHIER; INVITED, ACTIVE, INACTIVE)
 * - V8__prepare_global_identity_and_memberships.sql
 */

export const ROLES = {
  OWNER: 'OWNER',
  MANAGER: 'MANAGER',
  CASHIER: 'CASHIER',
  CUSTOMER: 'CUSTOMER',
};

export const MEMBER_STATUSES = {
  INVITED: 'INVITED',
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
};

/**
 * Normalizes role names (case-insensitive, strips Spring Security ROLE_ prefix,
 * and maps legacy BUSINESS_OWNER -> OWNER, STAFF -> CASHIER) so cached sessions
 * or backend tokens remain compatible.
 */
export function normalizeRole(role) {
  if (!role || typeof role !== 'string') return null;
  const cleaned = role.trim().toUpperCase().replace(/^ROLE_/, '');
  if (!cleaned) return null;
  if (cleaned === 'BUSINESS_OWNER') return ROLES.OWNER;
  if (cleaned === 'STAFF') return ROLES.CASHIER;
  return cleaned;
}

export function isOwnerRole(role) {
  return normalizeRole(role) === ROLES.OWNER;
}

export function isManagerOrOwner(role) {
  const normalized = normalizeRole(role);
  return normalized === ROLES.OWNER || normalized === ROLES.MANAGER;
}

export function isStoreStaffRole(role) {
  const normalized = normalizeRole(role);
  return (
    normalized === ROLES.OWNER ||
    normalized === ROLES.MANAGER ||
    normalized === ROLES.CASHIER
  );
}

export function getRoleLabel(role) {
  const normalized = normalizeRole(role);
  if (normalized === ROLES.OWNER) return 'Owner';
  if (normalized === ROLES.MANAGER) return 'Manager';
  if (normalized === ROLES.CASHIER) return 'Cashier';
  if (normalized === ROLES.CUSTOMER) return 'Customer';
  return normalized || 'User';
}
