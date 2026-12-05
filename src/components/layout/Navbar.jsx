import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { LogOut, Menu, X, Award, Smartphone } from 'lucide-react';
import { PerkMitraLogo } from '../common/PerkMitraLogo';

export const Navbar = () => {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center">
            <PerkMitraLogo size="sm" showTagline />
          </Link>

          {/* Desktop Navigation Links (Strictly Scoped to Logged-In Role) */}
          <nav className="hidden md:flex items-center gap-1">
            {role === 'BUSINESS_OWNER' && (
              <>
                <Link
                  to="/dashboard"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/dashboard')
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/dashboard/campaign"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/dashboard/campaign')
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  Campaign
                </Link>
                <Link
                  to="/dashboard/staff"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/dashboard/staff')
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  Staff
                </Link>
                <Link
                  to="/dashboard/customers"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/dashboard/customers')
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  Customers
                </Link>
                <Link
                  to="/dashboard/audit"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/dashboard/audit')
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  Audit Logs
                </Link>
                <Link
                  to="/dashboard/settings"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive('/dashboard/settings')
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  Settings
                </Link>
                <Link
                  to="/staff/terminal"
                  className={`ml-2 px-3.5 py-1.5 rounded-xl text-xs font-bold border border-emerald-200 transition-colors flex items-center gap-1.5 ${
                    isActive('/staff/terminal')
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  Counter Terminal
                </Link>
              </>
            )}

            {role === 'STAFF' && (
              <Link
                to="/staff/terminal"
                className="px-4 py-1.5 rounded-xl text-sm font-bold bg-emerald-500 text-white shadow-sm flex items-center gap-1.5"
              >
                <Award className="w-4 h-4" />
                Staff Stamp Terminal
              </Link>
            )}

            {role === 'CUSTOMER' && (
              <>
                <Link
                  to="/b/bliss-cafe/card/card-1"
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                    location.pathname.includes('/card/')
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  My Stamp Card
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
              <div className="flex items-center gap-3 pl-3 border-l border-emerald-100">
                <div className="text-right">
                  <div className="text-xs font-bold text-slate-800">{user.fullName}</div>
                  <div className="text-[10px] text-emerald-600 font-bold uppercase tracking-wide">
                    {user.role?.replace('_', ' ')}
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  title="Sign out"
                  className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-red-50 text-slate-600 hover:text-red-600 border border-emerald-100 hover:border-red-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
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
              className="p-2 text-slate-700 hover:bg-emerald-50 rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-emerald-100 px-4 pt-2 pb-5 space-y-2 shadow-lg">
          {role === 'BUSINESS_OWNER' && (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                Dashboard
              </Link>
              <Link to="/dashboard/campaign" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                Campaign Manager
              </Link>
              <Link to="/dashboard/staff" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                Staff Management
              </Link>
              <Link to="/dashboard/customers" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                Customers
              </Link>
              <Link to="/dashboard/audit" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                Audit Logs
              </Link>
              <Link to="/dashboard/settings" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                Business Settings
              </Link>
              <Link to="/staff/terminal" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
                Counter Terminal
              </Link>
            </>
          )}

          {role === 'STAFF' && (
            <Link to="/staff/terminal" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-bold text-emerald-700 bg-emerald-50">
              Staff Stamp Terminal
            </Link>
          )}

          {role === 'CUSTOMER' && (
            <>
              <Link to="/b/bliss-cafe/card/card-1" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-bold text-emerald-700 bg-emerald-50">
                My Stamp Card
              </Link>
              <Link to="/b/bliss-cafe" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50">
                Shop Rewards Page
              </Link>
            </>
          )}

          <div className="pt-2 border-t border-emerald-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">{user?.fullName}</span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
