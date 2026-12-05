import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { getHomePathForRole } from '../context/testAccounts';
import { Navbar } from '../components/layout/Navbar';

// Pages
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { BusinessLandingPage } from '../pages/public/BusinessLandingPage';
import { CustomerCardPage } from '../pages/customer/CustomerCardPage';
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

  return (
    <div className="min-h-screen bg-[#F3FCF7] text-slate-900 flex flex-col">
      {isAuthenticated && <Navbar />}

      <main className="flex-1 animate-fade-slide-in" key={role || 'guest'}>
        <Routes>
          {/* Entry route redirects to Login if signed out, or user's role home if signed in */}
          <Route path="/" element={<Navigate to={homePath} replace />} />

          {/* Auth Pages */}
          <Route
            path="/login"
            element={
              isAuthenticated && role ? (
                <Navigate to={getHomePathForRole(role)} replace />
              ) : (
                <LoginPage />
              )
            }
          />
          <Route
            path="/register"
            element={
              isAuthenticated && role ? (
                <Navigate to={getHomePathForRole(role)} replace />
              ) : (
                <RegisterPage />
              )
            }
          />

          {/* Public Shop QR Landing & Customer Loyalty Card */}
          <Route path="/b/:slug" element={<BusinessLandingPage />} />
          <Route path="/b/:slug/card/:cardId" element={<CustomerCardPage />} />

          {/* Staff Counter Terminal (Staff or Owner) */}
          <Route
            path="/staff/terminal"
            element={
              isAuthenticated && (role === 'STAFF' || role === 'BUSINESS_OWNER') ? (
                <StaffTerminalPage />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Business Owner Management Routes */}
          <Route
            path="/dashboard"
            element={
              isAuthenticated && role === 'BUSINESS_OWNER' ? (
                <OwnerDashboardPage />
              ) : (
                <Navigate to={homePath} replace />
              )
            }
          />
          <Route
            path="/dashboard/campaign"
            element={
              isAuthenticated && role === 'BUSINESS_OWNER' ? (
                <CampaignManagerPage />
              ) : (
                <Navigate to={homePath} replace />
              )
            }
          />
          <Route
            path="/dashboard/staff"
            element={
              isAuthenticated && role === 'BUSINESS_OWNER' ? (
                <StaffManagerPage />
              ) : (
                <Navigate to={homePath} replace />
              )
            }
          />
          <Route
            path="/dashboard/customers"
            element={
              isAuthenticated && role === 'BUSINESS_OWNER' ? (
                <CustomerDirectoryPage />
              ) : (
                <Navigate to={homePath} replace />
              )
            }
          />
          <Route
            path="/dashboard/audit"
            element={
              isAuthenticated && role === 'BUSINESS_OWNER' ? (
                <AuditLogsPage />
              ) : (
                <Navigate to={homePath} replace />
              )
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              isAuthenticated && role === 'BUSINESS_OWNER' ? (
                <SettingsPage />
              ) : (
                <Navigate to={homePath} replace />
              )
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to={homePath} replace />} />
        </Routes>
      </main>
    </div>
  );
};
