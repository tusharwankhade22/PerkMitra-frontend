import { useState, useEffect } from 'react';
import {
  Store, MapPin, Share2, Save, Plus, CheckCircle2,
  Globe, Camera, MessageCircle, Star, Phone, Mail
} from 'lucide-react';
import { api, extractApiError, isBackendOfflineError } from '../../api/client';
import { useToast } from '../../context/useToast';

const DEFAULT_PROFILE = {
  id: 'b-001',
  name: 'Bliss Artisan Cafe & Bakery',
  slug: 'bliss-cafe',
  description: 'Specialty pour-overs, artisan sourdough, and cozy vibes.',
  contactEmail: 'hello@blisscafe.com',
  contactPhone: '+91 98765 43210',
};

const DEFAULT_BRANCHES = [
  { id: 'br-1', name: 'MG Road Main Branch', address: '42 MG Road, Bengaluru', contactPhone: '+91 98765 43210', status: 'ACTIVE' },
  { id: 'br-2', name: 'Koramangala Hub', address: '80 Feet Road, Koramangala, Bengaluru', contactPhone: '+91 98765 43211', status: 'ACTIVE' },
];

const DEFAULT_SOCIALS = {
  GOOGLE_REVIEWS: 'https://g.page/r/bliss-cafe/review',
  WHATSAPP: 'https://wa.me/919876543210',
  INSTAGRAM: 'https://instagram.com/blissartisancafe',
  FACEBOOK: '',
  WEBSITE: 'https://blisscafe.example.com',
};

export const SettingsPage = () => {
  const toast = useToast();

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('perkmitra_business');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [branches, setBranches] = useState(() => {
    try {
      const saved = localStorage.getItem('perkmitra_branches');
      return saved ? JSON.parse(saved) : DEFAULT_BRANCHES;
    } catch {
      return DEFAULT_BRANCHES;
    }
  });

  const [socials, setSocials] = useState(() => {
    try {
      const saved = localStorage.getItem('perkmitra_social_links');
      return saved ? JSON.parse(saved) : DEFAULT_SOCIALS;
    } catch {
      return DEFAULT_SOCIALS;
    }
  });

  const [newBranch, setNewBranch] = useState({ name: '', address: '', contactPhone: '' });
  const [showBranchModal, setShowBranchModal] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingSocials, setSavingSocials] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const [biz, branchList, linkList] = await Promise.all([
          api.owner.getBusinessProfile(),
          api.owner.getBranches(),
          api.owner.getSocialLinks(),
        ]);
        if (biz) setProfile(biz);
        if (Array.isArray(branchList) && branchList.length > 0) setBranches(branchList);
        if (Array.isArray(linkList)) {
          const mapped = { ...DEFAULT_SOCIALS };
          linkList.forEach((item) => {
            if (item.platform) mapped[item.platform] = item.url || '';
          });
          setSocials(mapped);
        }
      } catch {
        // Use local fallback settings cleanly while backend endpoints are offline
      }
    }
    loadSettings();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await api.owner.updateBusinessProfile(profile);
    } catch (err) {
      if (!isBackendOfflineError(err)) {
        setSavingProfile(false);
        toast.error(extractApiError(err, 'Could not save business profile.'));
        return;
      }
    }
    localStorage.setItem('perkmitra_business', JSON.stringify(profile));
    setSavingProfile(false);
    toast.success('Business profile saved successfully!');
  };

  const handleAddBranch = async (e) => {
    e.preventDefault();
    if (!newBranch.name.trim()) return;
    let created = {
      id: 'br-' + Date.now(),
      name: newBranch.name.trim(),
      address: newBranch.address.trim(),
      contactPhone: newBranch.contactPhone.trim(),
      status: 'ACTIVE',
    };
    try {
      const res = await api.owner.createBranch(created);
      if (res && res.id) created = res;
    } catch (err) {
      if (!isBackendOfflineError(err)) {
        toast.error(extractApiError(err, 'Could not add branch.'));
        return;
      }
    }
    const updated = [...branches, created];
    setBranches(updated);
    localStorage.setItem('perkmitra_branches', JSON.stringify(updated));
    setNewBranch({ name: '', address: '', contactPhone: '' });
    setShowBranchModal(false);
    toast.success(`Branch "${created.name}" added!`);
  };

  const isValidUrl = (val) => {
    if (!val || !val.trim()) return true;
    try {
      const parsed = new URL(val.trim());
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const handleSaveSocials = async (e) => {
    e.preventDefault();
    const invalidEntry = Object.entries(socials).find(([, url]) => !isValidUrl(url));
    if (invalidEntry) {
      toast.error(`Please enter a valid http/https URL for ${invalidEntry[0].replace('_', ' ')}.`);
      return;
    }

    setSavingSocials(true);
    const payload = Object.entries(socials)
      .filter(([, url]) => url && url.trim())
      .map(([platform, url]) => ({ platform, url: url.trim() }));

    try {
      await api.owner.updateSocialLinks(payload);
    } catch (err) {
      if (!isBackendOfflineError(err)) {
        setSavingSocials(false);
        toast.error(extractApiError(err, 'Could not save social links.'));
        return;
      }
    }
    localStorage.setItem('perkmitra_social_links', JSON.stringify(socials));
    setSavingSocials(false);
    toast.success('Social & Google Review links updated!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 mb-2">
          <Store className="w-3.5 h-3.5 text-emerald-600" /> Store Configuration
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 tracking-tight">
          Business Profile, Branches &amp; Social Links
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage your public shop details, physical store branches, and customer review/social links.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Business Profile (7 cols) */}
        <div className="lg:col-span-7 glossy-card p-6">
          <div className="flex items-center gap-2 border-b border-emerald-100 pb-3 mb-5">
            <Store className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-emerald-950">Business Profile</h2>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Public QR URL Slug
                </label>
                <input
                  type="text"
                  required
                  value={profile.slug}
                  onChange={(e) => setProfile({ ...profile, slug: e.target.value })}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm font-mono text-emerald-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Short Description
              </label>
              <textarea
                rows={2}
                value={profile.description}
                onChange={(e) => setProfile({ ...profile, description: e.target.value })}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl p-3 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Contact Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={profile.contactEmail}
                    onChange={(e) => setProfile({ ...profile, contactEmail: e.target.value })}
                    className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Contact Phone
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={profile.contactPhone}
                    onChange={(e) => setProfile({ ...profile, contactPhone: e.target.value })}
                    className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={savingProfile}
                className="glossy-primary-btn px-5 py-2.5 text-xs font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {savingProfile ? 'Saving...' : 'Save Business Profile'}
              </button>
            </div>
          </form>
        </div>

        {/* Right: Social & Review Links (5 cols) */}
        <div className="lg:col-span-5 glossy-card p-6">
          <div className="flex items-center gap-2 border-b border-emerald-100 pb-3 mb-5">
            <Share2 className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-emerald-950">Customer Card Social Links</h2>
          </div>

          <form onSubmit={handleSaveSocials} className="space-y-3.5">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1">
                <Star className="w-3.5 h-3.5 text-[#FFB800] fill-[#FFB800]" /> Google Reviews URL
              </label>
              <input
                type="url"
                placeholder="https://g.page/r/..."
                value={socials.GOOGLE_REVIEWS}
                onChange={(e) => setSocials({ ...socials, GOOGLE_REVIEWS: e.target.value })}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-500" /> WhatsApp Link
              </label>
              <input
                type="url"
                placeholder="https://wa.me/91..."
                value={socials.WHATSAPP}
                onChange={(e) => setSocials({ ...socials, WHATSAPP: e.target.value })}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1">
                <Camera className="w-3.5 h-3.5 text-pink-500" /> Instagram URL
              </label>
              <input
                type="url"
                placeholder="https://instagram.com/..."
                value={socials.INSTAGRAM}
                onChange={(e) => setSocials({ ...socials, INSTAGRAM: e.target.value })}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1">
                <Globe className="w-3.5 h-3.5 text-emerald-600" /> Website URL
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={socials.WEBSITE}
                onChange={(e) => setSocials({ ...socials, WEBSITE: e.target.value })}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={savingSocials}
                className="glossy-primary-btn px-5 py-2.5 text-xs font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {savingSocials ? 'Saving...' : 'Save Social Links'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Store Branches Card */}
      <div className="glossy-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-100 pb-4 mb-5">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-600" />
            <div>
              <h2 className="text-base font-bold text-emerald-950">Store Branches</h2>
              <p className="text-xs text-slate-500">
                Branches linked to {profile.name} for staff stamp tracking.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowBranchModal(true)}
            className="glossy-primary-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5 self-start cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Branch
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {branches.map((branch) => (
            <div
              key={branch.id}
              className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-bold text-emerald-950">{branch.name}</h3>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" /> {branch.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{branch.address || 'Address not set'}</p>
              </div>
              <div className="mt-3 pt-2 border-t border-emerald-100 text-[11px] text-emerald-700 font-mono flex items-center gap-1">
                <Phone className="w-3 h-3" /> {branch.contactPhone || 'N/A'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Branch Modal */}
      {showBranchModal && (
        <div className="fixed inset-0 z-50 bg-emerald-950/35 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glossy-card max-w-md w-full p-6 border border-emerald-200 shadow-2xl">
            <h3 className="text-lg font-bold text-emerald-950 mb-1">Add New Store Branch</h3>
            <p className="text-xs text-slate-500 mb-4">
              Create a physical location where staff can verify purchases.
            </p>

            <form onSubmit={handleAddBranch} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Branch Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Indiranagar Express"
                  value={newBranch.name}
                  onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Street Address</label>
                <input
                  type="text"
                  placeholder="e.g. 100 Feet Road, Indiranagar"
                  value={newBranch.address}
                  onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Branch Phone</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43212"
                  value={newBranch.contactPhone}
                  onChange={(e) => setNewBranch({ ...newBranch, contactPhone: e.target.value })}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBranchModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button type="submit" className="glossy-primary-btn py-2.5 text-xs font-bold cursor-pointer">
                  Save Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
