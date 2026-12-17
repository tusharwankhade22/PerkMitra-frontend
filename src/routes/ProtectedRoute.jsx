import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { getHomePathForRole } from '../context/testAccounts';
import { normalizeRole } from '../constants/roles';

/**
 * Protects private routes:
 * - Redirects signed-out users to /login (preserving intended destination).
 * - Redirects signed-in users whose role is not in allowedRoles to their home route.
 */
export const ProtectedRoute = ({ allowedRoles, children }) => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const normalizedRole = normalizeRole(role);
  if (
    Array.isArray(allowedRoles) &&
    allowedRoles.length > 0 &&
    !allowedRoles.includes(normalizedRole)
  ) {
    return <Navigate to={getHomePathForRole(normalizedRole)} replace />;
  }

  return children || <Outlet />;
};

/**
 * Wraps guest-only auth screens (/login, /register) so signed-in users
 * automatically redirect to their role's dashboard/home route.
 */
export const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated, role } = useAuth();

  if (isAuthenticated && role) {
    return <Navigate to={getHomePathForRole(role)} replace />;
  }

  return children || <Outlet />;
};
