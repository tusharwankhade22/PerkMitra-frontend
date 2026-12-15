import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Sparkles, Coffee, ArrowRight, 
  ShieldCheck, MapPin, Loader2
} from 'lucide-react';
import { api, extractApiError, isBackendOfflineError } from '../../api/client';
import { useToast } from '../../context/useToast';
import { PerkMitraLogo } from '../../components/common/PerkMitraLogo';

export const BusinessLandingPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [business, setBusiness] = useState(() => {
    try {
      const saved = localStorage.getItem('perkmitra_business');
      return saved
        ? JSON.parse(saved)
        : {
            id: 'b-001',
            name: 'Bliss Artisan Cafe',
            slug: slug || 'bliss-cafe',
            description: 'Specialty pour-overs, artisan sourdough, and cozy vibes.',
          };
    } catch {
      return {
        id: 'b-001',
        name: 'Bliss Artisan Cafe',
        slug: slug || 'bliss-cafe',
        description: 'Specialty pour-overs, artisan sourdough, and cozy vibes.',
      };
    }
  });

  const [campaignText, setCampaignText] = useState(
    'Collect 8 Stamps. Get 1 Free Artisan Coffee!'
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [consentGranted, setConsentGranted] = useState(true);
  const [loadingBusiness, setLoadingBusiness] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadBusiness() {
      try {
        const data = await api.public.getBusinessBySlug(slug || 'bliss-cafe');
        if (data) {
          setBusiness(data);
          if (data.activeCampaign) {
            setCampaignText(
              `Collect ${data.activeCampaign.stampsRequired} Stamps. Get ${data.activeCampaign.rewardDescription}!`
            );
          }
        }
      } catch {
        // Use local business fallback cleanly when backend is offline
      } finally {
        setLoadingBusiness(false);
      }
    }
    loadBusiness();
  }, [slug]);

  const handleJoin = async (e) => {
    e.preventDefault();
    if (!phone.trim()) {
      toast.error('Please enter your mobile number.');
      return;
    }
    if (!consentGranted) {
      toast.error('Please accept the loyalty card consent checkbox to continue.');
      return;
    }

    try {
      setSubmitting(true);
      const card = await api.public.enrollCustomer({
        businessId: business.id || 'b-001',
        fullName: fullName.trim() || 'VIP Guest',
        phone: phone.trim(),
      });

      try {
        await api.public.recordConsent({
          customerId: card.customerId,
          businessId: business.id || 'b-001',
          consentType: 'LOYALTY_TERMS',
          isGranted: true,
        });
      } catch {
        // Ignore consent endpoint error if offline
      }

      toast.success(`Welcome to ${business.name}!`);
      navigate(`/b/${slug || business.slug || 'bliss-cafe'}/card/${card.id}`);
    } catch (err) {
      if (!isBackendOfflineError(err)) {
        toast.error(extractApiError(err, 'Could not enroll loyalty card.'));
        return;
      }
      toast.success(`Opening your ${business.name} loyalty card!`);
      navigate(`/b/${slug || business.slug || 'bliss-cafe'}/card/card-1`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F3FCF7] via-white to-[#ECFDF5] flex flex-col justify-center items-center p-4 py-10">
      
      {/* Business Branding */}
      <div className="text-center mb-6 max-w-md w-full">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-[#34D399] to-[#10B981] p-1 shadow-xl shadow-emerald-500/20 mb-3">
          <div className="w-full h-full bg-white rounded-[20px] flex items-center justify-center">
            <Coffee className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-emerald-950">
          {business.name}
        </h1>
        <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-semibold mt-1">
          <MapPin className="w-3.5 h-3.5 text-emerald-500" />
          MG Road Branch • Bengaluru
        </div>
      </div>

      {/* Hero Offer Card */}
      <div className="w-full max-w-md glossy-card p-6 sm:p-8 shadow-xl relative">
        {loadingBusiness ? (
          <div className="py-12 flex flex-col items-center justify-center gap-2 text-emerald-700 text-xs font-semibold">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
            Loading shop rewards...
          </div>
        ) : (
          <>
            <div className="text-center border-b border-emerald-100 pb-5 mb-5">
              <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" /> VIP Customer Rewards
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">
                {campaignText}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Join our digital loyalty program in 10 seconds. No app install required.
              </p>
            </div>

            {/* Join / Lookup Form */}
            <form onSubmit={handleJoin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Your Mobile Number
                </label>
                <div className="flex gap-2">
                  <span className="px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-800 font-mono flex items-center">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Your stamps are securely linked to your phone number.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Your First Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Privacy & Terms Consent Checkbox */}
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-[11px] text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentGranted}
                  onChange={(e) => setConsentGranted(e.target.checked)}
                  className="mt-0.5 rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  I agree to store my contact info with <strong>{business.name}</strong> strictly to track my loyalty stamps and rewards.
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full glossy-primary-btn py-3.5 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
              >
                {submitting ? 'Opening Card...' : 'View My Stamp Card'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-emerald-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Zero spam • Secure card
              </span>
              <Link to="/login" className="text-emerald-600 font-bold hover:underline">
                Back to Login
              </Link>
            </div>
          </>
        )}
      </div>

      <div className="mt-6">
        <PerkMitraLogo size="sm" />
      </div>

    </div>
  );
};
