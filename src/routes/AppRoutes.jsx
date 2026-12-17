import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { getHomePathForRole } from '../context/testAccounts';
import { ROLES, isManagerOrOwner } from '../constants/roles';
import { Navbar } from '../components/layout/Navbar';
import { ProtectedRoute, PublicOnlyRoute } from './ProtectedRoute';

// Pages
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { BusinessLandingPage } from '../pages/public/BusinessLandingPage';
import { CustomerCardPage } from '../pages/customer/CustomerCardPage';
import { CustomerWalletPage } from '../pages/customer/CustomerWalletPage';
import { StaffTerminalPage } from '../pages/staff/StaffTerminalPage';
import { OwnerDashboardPage } from '../pages/owner/OwnerDashboardPage';
import { CampaignManagerPage } from '../pages/owner/CampaignManagerPage';
import { StaffManagerPage } from '../pages/owner/StaffManagerPage';
import { CustomerDirectoryPage } from '../pages/owner/CustomerDirectoryPage';
import { AuditLogsPage } from '../pages/owner/AuditLogsPage';
import { SettingsPage } from '../pages/owner/SettingsPage';

export const AppRoutes = () => {
  const { isAuthenticated, role } = useAuth();
  const homePath = isAuthenticated && role ? getHomePathForRole(role) : '/login';
  const useCafeTheme = isAuthenticated && isManagerOrOwner(role);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        useCafeTheme
          ? 'bg-gradient-to-br from-[#FBF4EA] via-[#F7ECDC] to-[#EFE1CC] text-[#2A170D] font-cafe-sans'
          : 'bg-[#F3FCF7] text-slate-900'
      }`}
    >
      {isAuthenticated && <Navbar />}

      <main className="flex-1 animate-fade-slide-in" key={role || 'guest'}>
        <Routes>
          {/* Default Entry Route */}
          <Route path="/" element={<Navigate to={homePath} replace />} />

          {/* Guest-Only Auth Routes */}
          <Route element={<PublicOnlyRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Public Shop QR Landing & Loyalty Card View */}
          <Route path="/b/:slug" element={<BusinessLandingPage />} />
          <Route path="/b/:slug/card/:cardId" element={<CustomerCardPage />} />

          {/* Protected Customer & Shared Authenticated Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/my-cards" element={<CustomerWalletPage />} />
          </Route>

          {/* Protected Store Counter Terminal (OWNER, MANAGER, CASHIER) */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.OWNER, ROLES.MANAGER, ROLES.CASHIER]}
              />
            }
          >
            <Route path="/staff/terminal" element={<StaffTerminalPage />} />
          </Route>

          {/* Protected Business Owner & Manager Routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.OWNER, ROLES.MANAGER]} />}>
            <Route path="/dashboard" element={<OwnerDashboardPage />} />
            <Route path="/dashboard/customers" element={<CustomerDirectoryPage />} />
          </Route>

          {/* Protected Owner-Only Administrative Routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.OWNER]} />}>
            <Route path="/dashboard/campaign" element={<CampaignManagerPage />} />
            <Route path="/dashboard/staff" element={<StaffManagerPage />} />
            <Route path="/dashboard/audit" element={<AuditLogsPage />} />
            <Route path="/dashboard/settings" element={<SettingsPage />} />
          </Route>

          {/* Catch-All Fallback */}
          <Route path="*" element={<Navigate to={homePath} replace />} />
        </Routes>
      </main>
    </div>
  );
};
