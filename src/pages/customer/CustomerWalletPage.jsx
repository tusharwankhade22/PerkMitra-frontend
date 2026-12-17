import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, Gift, Star, MapPin, ArrowRight, Search, Store, Loader2
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/useAuth';
import { DEMO_CUSTOMER_CARDS } from '../../context/testAccounts';

export const CustomerWalletPage = () => {
  const { user } = useAuth();
  const [cards, setCards] = useState(DEMO_CUSTOMER_CARDS);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMyCards() {
      try {
        const data = await api.customer.getMyCards();
        if (Array.isArray(data) && data.length > 0) {
          setCards(data);
        }
      } catch {
        // Keep demo multi-shop cards when backend is offline
      } finally {
        setLoading(false);
      }
    }
    loadMyCards();
  }, []);

  const filtered = cards.filter(
    (c) =>
      !search ||
      (c.businessName && c.businessName.toLowerCase().includes(search.toLowerCase())) ||
      (c.campaignName && c.campaignName.toLowerCase().includes(search.toLowerCase()))
  );

  const rewardReadyCount = cards.filter((c) => c.stampsEarned >= c.stampsRequired).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Wallet Hero Banner */}
      <div className="glossy-green-card p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/15 rounded-full blur-2xl pointer-events-none" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/25 text-white text-xs font-bold border border-white/30 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" /> My Loyalty Wallet
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Hi, {user?.fullName || 'VIP Guest'}!
          </h1>
          <p className="text-xs sm:text-sm text-emerald-50 mt-1">
            You have <strong>{cards.length}</strong> active shop cards
            {rewardReadyCount > 0 && ` and ${rewardReadyCount} reward ready to claim!`}
          </p>
        </div>

        <Link
          to="/b/bliss-cafe"
          className="glossy-gold-btn px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 self-start sm:self-center relative"
        >
          <Store className="w-4 h-4" />
          Join Another Shop
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search your cafes & shops..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border border-emerald-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
        />
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center gap-2 text-emerald-700 text-xs font-semibold">
          <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
          Loading your loyalty cards...
        </div>
      ) : filtered.length === 0 ? (
        <div className="glossy-card p-10 text-center space-y-2">
          <p className="text-sm font-bold text-slate-700">No matching loyalty cards found.</p>
          <p className="text-xs text-slate-500">
            Scan a shop&apos;s counter QR code or try clearing your search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((card) => {
            const isReady = card.stampsEarned >= card.stampsRequired;
            const percent = Math.min(100, Math.round((card.stampsEarned / card.stampsRequired) * 100));

            return (
              <Link
                key={card.id}
                to={`/b/${card.businessSlug || 'bliss-cafe'}/card/${card.id}`}
                className="glossy-card p-5 flex flex-col justify-between hover:border-emerald-400 hover:-translate-y-0.5 transition-all group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h2 className="text-base font-extrabold text-emerald-950 group-hover:text-emerald-600 transition-colors">
                        {card.businessName || 'Local Shop'}
                      </h2>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-emerald-500" />
                        {card.branchName || 'Main Branch'}
                      </div>
                    </div>
                    {isReady ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-extrabold">
                        <Gift className="w-3 h-3" /> REWARD READY
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        <Star className="w-3 h-3 fill-[#FFB800] text-[#FFB800]" />
                        {card.stampsEarned}/{card.stampsRequired}
                      </span>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 mb-4">
                    <div className="text-[11px] font-bold text-emerald-800">
                      {card.campaignName}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Reward: <strong className="text-slate-900">{card.rewardDescription}</strong>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isReady
                          ? 'bg-gradient-to-r from-[#FFB800] to-[#F59E0B]'
                          : 'bg-gradient-to-r from-[#34D399] to-[#10B981]'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-600">
                    <span>{isReady ? 'Tap to Claim Voucher' : `${card.stampsRequired - card.stampsEarned} stamps to go`}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
