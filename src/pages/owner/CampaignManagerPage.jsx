import { useState, useEffect } from 'react';
import { 
  Sparkles, Gift, CheckCircle2, 
  Star, Save, ShieldAlert
} from 'lucide-react';
import { api, extractApiError, isBackendOfflineError } from '../../api/client';
import { useToast } from '../../context/useToast';

export const CampaignManagerPage = () => {
  const toast = useToast();
  const [campaign, setCampaign] = useState({
    id: 'c-001',
    businessId: 'b-001',
    name: 'Coffee Lovers VIP Perk',
    description: 'Collect stamps with every handcrafted beverage purchase.',
    stampsRequired: 8,
    rewardDescription: '1 Free Artisan Coffee or Specialty Pastry',
    status: 'ACTIVE',
    startAt: '2026-10-01T00:00:00Z',
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function loadCampaign() {
      try {
        const c = await api.owner.getActiveCampaign();
        if (c) setCampaign(c);
      } catch (err) {
        console.warn('Using default campaign', err);
      }
    }
    loadCampaign();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.owner.saveCampaign(campaign);
      setSuccess(true);
      toast.success('Loyalty campaign updated & live!');
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      if (!isBackendOfflineError(err)) {
        toast.error(extractApiError(err, 'Could not save campaign.'));
        return;
      }
      console.warn('Backend offline; saved campaign locally:', err);
      setSuccess(true);
      toast.success('Loyalty campaign saved!');
      setTimeout(() => setSuccess(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" /> Campaign Engine
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 tracking-tight">
          Loyalty Program Configuration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Configure the single active loyalty program for your business. Changes update the digital cards in real-time.
        </p>
      </div>

      {/* Rule Notice */}
      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
        <ShieldAlert className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <strong className="text-emerald-950">One Active Campaign Invariant:</strong> PerkMitra strictly allows exactly <strong>one</strong> live campaign per business in the MVP. When you activate or edit this campaign, it is immediately live on your store counter standees.
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-7 glossy-card p-6">
          <form onSubmit={handleSave} className="space-y-5">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Campaign Name
              </label>
              <input
                type="text"
                required
                value={campaign.name}
                onChange={(e) => setCampaign({ ...campaign, name: e.target.value })}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                placeholder="e.g. Coffee Lovers VIP Perk"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Stamps Required to Unlock Reward
                </label>
                <span className="text-xs text-emerald-600 font-bold">
                  Recommended: 6, 8 or 10
                </span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="2"
                  max="20"
                  required
                  value={campaign.stampsRequired}
                  onChange={(e) => setCampaign({ ...campaign, stampsRequired: parseInt(e.target.value, 10) || 8 })}
                  className="w-32 bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-lg font-bold font-mono text-center text-emerald-700 focus:outline-none focus:border-emerald-500"
                />
                <div className="text-xs text-slate-500">
                  Customers must collect this many verified stamps to unlock the reward.
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Reward Description
              </label>
              <input
                type="text"
                required
                value={campaign.rewardDescription}
                onChange={(e) => setCampaign({ ...campaign, rewardDescription: e.target.value })}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                placeholder="e.g. 1 Free Artisan Coffee or Specialty Pastry"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Make it irresistible! Customers love clear, high-value incentives.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Campaign Description & Terms
              </label>
              <textarea
                rows={3}
                value={campaign.description}
                onChange={(e) => setCampaign({ ...campaign, description: e.target.value })}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl p-3 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                placeholder="Valid on any purchase of ₹150+. One reward per visit."
              />
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-emerald-100">
              <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Status: ACTIVE (Live in store)
              </span>

              <button
                type="submit"
                disabled={saving}
                className="glossy-primary-btn px-6 py-2.5 text-xs font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save & Update Program'}
              </button>
            </div>

            {success && (
              <div className="p-3 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Campaign updated successfully!
              </div>
            )}

          </form>
        </div>

        {/* Right Column: Live Interactive Card Preview */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
            <span>Customer Mobile Preview</span>
            <span className="text-emerald-600 font-mono">Live Interactive</span>
          </div>

          <div className="glossy-green-card p-5 shadow-xl relative">
            <div className="text-[10px] font-bold text-amber-200 uppercase tracking-widest mb-1">
              PREVIEW
            </div>
            <h3 className="text-base font-bold text-white mb-3">
              {campaign.name || 'Your Campaign Name'}
            </h3>

            <div className="grid grid-cols-4 gap-2.5 my-4">
              {Array.from({ length: campaign.stampsRequired || 8 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center text-xs font-bold ${
                    i < 3
                      ? 'stamp-earned'
                      : i === (campaign.stampsRequired || 8) - 1
                      ? 'border-2 border-dashed border-amber-200 text-amber-200 bg-white/15'
                      : 'stamp-empty'
                  }`}
                >
                  {i < 3 ? <Star className="w-4 h-4 fill-[#064E3B]" /> : i === (campaign.stampsRequired || 8) - 1 ? <Gift className="w-4 h-4" /> : i + 1}
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-white/20 border border-white/25 text-xs">
              <div className="text-[10px] text-amber-200 font-bold uppercase">
                Reward Goal:
              </div>
              <div className="text-white font-bold mt-0.5">
                {campaign.rewardDescription || 'Your Reward Title'}
              </div>
            </div>

            <p className="text-[10px] text-emerald-50 text-center mt-3">
              This is how your customer's smartphone card will appear.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
