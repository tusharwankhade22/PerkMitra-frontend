import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import {
  ROLES,
  isOwnerRole,
  isManagerOrOwner,
  getRoleLabel,
  normalizeRole,
} from '../../constants/roles';
import { LogOut, Menu, X, Award, Smartphone } from 'lucide-react';
import { PerkMitraLogo } from '../common/PerkMitraLogo';

export const Navbar = () => {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const normalizedRole = normalizeRole(role);
  const isCafeTheme = isManagerOrOwner(normalizedRole);
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = (path) => {
    if (isCafeTheme) {
      return isActive(path)
        ? 'bg-gradient-to-r from-[#F6C453] to-[#E08A2E] text-[#241208] shadow-sm font-bold'
        : 'text-[#EBD6B9] hover:text-[#FFF8EE] hover:bg-white/10 font-semibold';
    }
    return isActive(path)
      ? 'bg-emerald-500 text-white shadow-sm font-semibold'
      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 font-semibold';
  };

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md transition-colors ${
        isCafeTheme
          ? 'bg-[#22130B]/95 border-b border-amber-400/20 shadow-lg font-cafe-sans'
          : 'bg-white/95 border-b border-emerald-100 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center">
            <PerkMitraLogo
              size="sm"
              variant={isCafeTheme ? 'cafe' : 'default'}
              showTagline
            />
          </Link>

          {/* Desktop Navigation Links (Strictly Scoped to Logged-In Role) */}
          <nav className="hidden md:flex items-center gap-1">
            {isManagerOrOwner(normalizedRole) && (
              <>
                <Link
                  to="/dashboard"
                  className={`px-3.5 py-1.5 rounded-xl text-sm transition-colors ${navLinkClass('/dashboard')}`}
                >
                  Dashboard
                </Link>
                {isOwnerRole(normalizedRole) && (
                  <>
                    <Link
                      to="/dashboard/campaign"
                      className={`px-3.5 py-1.5 rounded-xl text-sm transition-colors ${navLinkClass('/dashboard/campaign')}`}
                    >
                      Campaign
                    </Link>
                    <Link
                      to="/dashboard/staff"
                      className={`px-3.5 py-1.5 rounded-xl text-sm transition-colors ${navLinkClass('/dashboard/staff')}`}
                    >
                      Staff
                    </Link>
                  </>
                )}
                <Link
                  to="/dashboard/customers"
                  className={`px-3.5 py-1.5 rounded-xl text-sm transition-colors ${navLinkClass('/dashboard/customers')}`}
                >
                  Customers
                </Link>
                {isOwnerRole(normalizedRole) && (
                  <>
                    <Link
                      to="/dashboard/audit"
                      className={`px-3.5 py-1.5 rounded-xl text-sm transition-colors ${navLinkClass('/dashboard/audit')}`}
                    >
                      Audit Logs
                    </Link>
                    <Link
                      to="/dashboard/settings"
                      className={`px-3.5 py-1.5 rounded-xl text-sm transition-colors ${navLinkClass('/dashboard/settings')}`}
                    >
                      Settings
                    </Link>
                  </>
                )}
                <Link
                  to="/staff/terminal"
                  className={`ml-2 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                    isActive('/staff/terminal')
                      ? 'bg-gradient-to-r from-[#F6C453] to-[#E08A2E] text-[#241208] border-[#F6C453]'
                      : 'bg-amber-400/15 text-[#F6C453] border-amber-300/30 hover:bg-amber-400/25'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  Counter Terminal
                </Link>
              </>
            )}

            {normalizedRole === ROLES.CASHIER && (
              <Link
                to="/staff/terminal"
                className="px-4 py-1.5 rounded-xl text-sm font-bold bg-emerald-500 text-white shadow-sm flex items-center gap-1.5"
              >
                <Award className="w-4 h-4" />
                Cashier Stamp Terminal
              </Link>
            )}

            {normalizedRole === ROLES.CUSTOMER && (
              <>
                <Link
                  to="/my-cards"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                    isActive('/my-cards') || location.pathname.includes('/card/')
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  My Cards
                </Link>
                <Link
                  to="/b/bliss-cafe"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
                    location.pathname === '/b/bliss-cafe'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  Shop Rewards Page
                </Link>
              </>
            )}
          </nav>

          {/* Right User Profile & Sign Out */}
          <div className="hidden md:flex items-center gap-3">
            {user && (
              <div
                className={`flex items-center gap-3 pl-3 border-l ${
                  isCafeTheme ? 'border-amber-300/20' : 'border-emerald-100'
                }`}
              >
                <div className="text-right">
                  <div
                    className={`text-xs font-bold ${
                      isCafeTheme ? 'text-[#FFF7EA]' : 'text-slate-800'
                    }`}
                  >
                    {user.fullName}
                  </div>
                  <div
                    className={`text-[10px] font-bold uppercase tracking-wide ${
                      isCafeTheme ? 'text-[#F6C453]' : 'text-emerald-600'
                    }`}
                  >
                    {getRoleLabel(normalizedRole)}
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  title="Sign out"
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isCafeTheme
                      ? 'bg-white/10 hover:bg-red-500/20 text-[#F4DEC1] hover:text-red-200 border-amber-200/20 hover:border-red-400/35'
                      : 'bg-emerald-50 hover:bg-red-50 text-slate-600 hover:text-red-600 border-emerald-100 hover:border-red-200'
                  }`}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg cursor-pointer ${
                isCafeTheme
                  ? 'text-[#FFF7EA] hover:bg-white/10'
                  : 'text-slate-700 hover:bg-emerald-50'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden px-4 pt-2 pb-5 space-y-2 shadow-lg border-b ${
            isCafeTheme
              ? 'bg-[#28160D] border-amber-400/20 text-[#F5E4CA]'
              : 'bg-white border-emerald-100'
          }`}
        >
          {isManagerOrOwner(normalizedRole) && (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/10">
                Dashboard
              </Link>
              {isOwnerRole(normalizedRole) && (
                <>
                  <Link to="/dashboard/campaign" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/10">
                    Campaign Manager
                  </Link>
                  <Link to="/dashboard/staff" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/10">
                    Staff Management
                  </Link>
                </>
              )}
              <Link to="/dashboard/customers" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/10">
                Customers
              </Link>
              {isOwnerRole(normalizedRole) && (
                <>
                  <Link to="/dashboard/audit" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/10">
                    Audit Logs
                  </Link>
                  <Link to="/dashboard/settings" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-white/10">
                    Business Settings
                  </Link>
                </>
              )}
              <Link to="/staff/terminal" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#F6C453] hover:bg-white/10">
                Counter Terminal
              </Link>
            </>
          )}

          {normalizedRole === ROLES.CASHIER && (
            <Link to="/staff/terminal" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-bold text-emerald-700 bg-emerald-50">
              Cashier Stamp Terminal
            </Link>
          )}

          {normalizedRole === ROLES.CUSTOMER && (
            <>
              <Link to="/my-cards" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-bold text-emerald-700 bg-emerald-50">
                My Cards
              </Link>
              <Link to="/b/bliss-cafe" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                Shop Rewards Page
              </Link>
            </>
          )}

          <div
            className={`pt-2 border-t flex items-center justify-between ${
              isCafeTheme ? 'border-amber-300/20' : 'border-emerald-100'
            }`}
          >
            <span className={`text-xs font-semibold ${isCafeTheme ? 'text-[#E2C6A3]' : 'text-slate-500'}`}>
              {user?.fullName} ({getRoleLabel(normalizedRole)})
            </span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${
                isCafeTheme ? 'bg-red-500/20 text-red-200' : 'bg-red-50 text-red-600'
              }`}
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
