import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { Store, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { api, extractApiError, isBackendOfflineError } from '../../api/client';
import { useToast } from '../../context/useToast';
import { PerkMitraLogo } from '../../components/common/PerkMitraLogo';

export const RegisterPage = () => {
  const { login, registerLocalFallback } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessSlug, setBusinessSlug] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleNameChange = (val) => {
    setBusinessName(val);
    setBusinessSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.auth.register({
        fullName,
        email,
        password,
        businessName,
        businessSlug: businessSlug || 'my-shop',
      });
      await login(email, password);
      setLoading(false);
      navigate('/dashboard');
    } catch (err) {
      if (!isBackendOfflineError(err)) {
        setLoading(false);
        toast.error(extractApiError(err, 'Could not register business.'));
        return;
      }
      registerLocalFallback(fullName, email);
      setLoading(false);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F3FCF7] via-white to-[#ECFDF5] flex flex-col justify-center items-center p-4 py-8">
      
      {/* Brand Header */}
      <div className="text-center mb-6">
        <Link to="/login" className="inline-flex justify-center mb-3">
          <PerkMitraLogo size="md" showTagline />
        </Link>
        <h1 className="text-xl font-extrabold text-emerald-950">
          Create Your Cafe / Business Account
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Start turning first-time visitors into loyal repeat customers.
        </p>
      </div>

      {/* Registration Card */}
      <div className="w-full max-w-md glossy-card p-6 sm:p-8 shadow-xl">
        <form onSubmit={handleRegister} className="space-y-4">
          
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Your Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Kavita Deshmukh"
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Shop / Cafe Name
            </label>
            <div className="relative">
              <Store className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Bliss Artisan Cafe"
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Store Public URL Slug
            </label>
            <div className="text-xs text-slate-500 mb-1">
              Your QR code will link to: <strong className="text-emerald-600">perkmitra.com/b/{businessSlug || 'your-shop'}</strong>
            </div>
            <input
              type="text"
              required
              value={businessSlug}
              onChange={(e) => setBusinessSlug(e.target.value)}
              placeholder="e.g. bliss-cafe"
              className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2 text-xs font-mono text-emerald-800 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@blisscafe.com"
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full glossy-primary-btn py-3 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            {loading ? 'Creating Business...' : 'Create Business Account'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-600 font-bold hover:underline">
            Sign in
          </Link>
        </div>
      </div>

    </div>
  );
};
