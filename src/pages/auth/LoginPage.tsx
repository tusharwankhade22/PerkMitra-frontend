import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { getHomePathForRole } from '../../context/testAccounts';
import { Mail, Lock, ArrowRight, Eye, EyeOff, Play, AlertCircle } from 'lucide-react';
import { PerkMitraLogo } from '../../components/common/PerkMitraLogo';

interface LoginPageProps {
  onReplayIntro?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onReplayIntro }) => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const loggedInUser = await login(email, password);
      navigate(getHomePathForRole(loggedInUser.role));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F3FCF7] via-white to-[#ECFDF5] flex flex-col justify-center items-center p-4 py-10 relative overflow-hidden">
      {/* Subtle Ambient Light-Green Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Brand Header */}
      <div className="text-center mb-7 relative z-10">
        <div className="inline-flex justify-center mb-2">
          <PerkMitraLogo size="lg" showTagline />
        </div>
        <p className="text-xs text-slate-500 font-medium mt-1">
          Digital Loyalty &amp; Rewards Platform for Local Businesses
        </p>
        {onReplayIntro && (
          <button
            type="button"
            onClick={onReplayIntro}
            className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-800 cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" /> Replay Entry Animation
          </button>
        )}
      </div>

      {/* Centered Clean Login Card */}
      <div className="w-full max-w-md glossy-card p-6 sm:p-8 shadow-xl relative z-10">
        <h2 className="text-xl font-extrabold text-emerald-950 mb-1">
          Welcome Back
        </h2>
        <p className="text-xs text-slate-500 mb-6">
          Sign in to access your PerkMitra account.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Password
              </label>
              <a href="#forgot" className="text-xs text-emerald-600 font-semibold hover:underline">
                Forgot?
              </a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full glossy-primary-btn py-3 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {loading ? 'Signing In...' : 'Sign In'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            New cafe owner?{' '}
            <Link to="/register" className="text-emerald-600 font-bold hover:underline">
              Register Business
            </Link>
          </span>
          <Link to="/b/bliss-cafe" className="text-amber-600 font-bold hover:underline">
            Customer QR Join Page →
          </Link>
        </div>
      </div>
    </div>
  );
};
