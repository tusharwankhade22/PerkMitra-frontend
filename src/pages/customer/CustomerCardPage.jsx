import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, Star, Gift, Loader2,
  MapPin, MessageCircle, ArrowRight, ArrowLeft, ShieldCheck, Camera, Globe
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/useAuth';
import { DEMO_CUSTOMER_CARDS } from '../../context/testAccounts';
import { ROLES } from '../../constants/roles';
import { PerkMitraLogo } from '../../components/common/PerkMitraLogo';

const DEFAULT_SOCIAL_LINKS = {
  GOOGLE_REVIEWS: 'https://g.page/r/bliss-cafe/review',
  WHATSAPP: 'https://wa.me/919876543210',
  INSTAGRAM: 'https://instagram.com/blissartisancafe',
  WEBSITE: '',
};

export const CustomerCardPage = () => {
  const { slug, cardId } = useParams();
  const { role } = useAuth();

  const matchedDemoCard = useMemo(
    () => DEMO_CUSTOMER_CARDS.find((c) => c.id === cardId) || DEMO_CUSTOMER_CARDS[0],
    [cardId]
  );

  const [businessName, setBusinessName] = useState(() => {
    if (matchedDemoCard?.businessName && cardId !== 'card-1') {
      return matchedDemoCard.businessName;
    }
    try {
      const saved = localStorage.getItem('perkmitra_business');
      return saved ? JSON.parse(saved).name : matchedDemoCard.businessName || 'Bliss Artisan Cafe';
    } catch {
      return matchedDemoCard.businessName || 'Bliss Artisan Cafe';
    }
  });

  const [socialLinks, setSocialLinks] = useState(() => {
    try {
      const saved = localStorage.getItem('perkmitra_social_links');
      return saved ? JSON.parse(saved) : DEFAULT_SOCIAL_LINKS;
    } catch {
      return DEFAULT_SOCIAL_LINKS;
    }
  });

  const [card, setCard] = useState(matchedDemoCard);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCardAndBusiness() {
      try {
        const [cardRes, bizRes] = await Promise.allSettled([
          cardId ? api.public.getLoyaltyCard(cardId) : Promise.resolve(null),
          api.public.getBusinessBySlug(slug || 'bliss-cafe'),
        ]);

        if (cardRes.status === 'fulfilled' && cardRes.value) {
          setCard(cardRes.value);
        }

        if (bizRes.status === 'fulfilled' && bizRes.value) {
          if (bizRes.value.name) setBusinessName(bizRes.value.name);
          if (Array.isArray(bizRes.value.socialLinks)) {
            const mapped = {};
            bizRes.value.socialLinks.forEach((item) => {
              if (item.platform && item.url) mapped[item.platform] = item.url;
            });
            setSocialLinks(mapped);
          }
        }
      } catch {
        // Fallback to local state cleanly
      } finally {
        setLoading(false);
      }
    }
    loadCardAndBusiness();
  }, [cardId, slug]);

  const isRewardReady = card.stampsEarned >= card.stampsRequired;
  const progressPercent = Math.min(100, Math.round((card.stampsEarned / card.stampsRequired) * 100));

  const rewardCode = useMemo(() => {
    if (!isRewardReady) return null;
    const suffix = card.id.replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase().padStart(4, '7');
    return `PM-GOLD-${suffix}`;
  }, [isRewardReady, card.id]);

  useEffect(() => {
    if (isRewardReady) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10B981', '#FFB800', '#FFFFFF'],
      });
    }
  }, [isRewardReady]);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-start p-4 sm:p-6 md:p-8">
      
      {/* Top Business Header */}
      <div className="w-full max-w-md mx-auto mb-6 text-center">
        {role === ROLES.CUSTOMER && (
          <div className="mb-3 flex justify-start">
            <Link
              to="/my-cards"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-900 bg-white px-3 py-1.5 rounded-xl border border-emerald-200 shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to My Cards
            </Link>
          </div>
        )}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-xs text-emerald-800 font-semibold mb-2">
          <MapPin className="w-3.5 h-3.5 text-emerald-600" />
          {matchedDemoCard?.branchName || 'MG Road Branch • Bengaluru'}
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-emerald-950">
          {businessName}
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Every visit is a little more rewarding.
        </p>
      </div>

      {/* Hero Glossy Light-Green Loyalty Card Container */}
      <div className="w-full max-w-md glossy-green-card p-5 sm:p-6 relative overflow-hidden shadow-xl">
        
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#FFB800]/25 rounded-full blur-3xl pointer-events-none" />

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-2 text-white text-xs font-semibold">
            <Loader2 className="w-7 h-7 animate-spin" />
            Loading your stamp card...
          </div>
        ) : (
          <>
            {/* Card Header */}
            <div className="flex items-center justify-between mb-4 border-b border-white/25 pb-3 relative">
              <div>
                <span className="text-[11px] font-bold text-amber-200 uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> VIP Digital Stamp Card
                </span>
                <h2 className="text-lg font-bold text-white mt-0.5">
                  {card.campaignName}
                </h2>
              </div>
              <div className="bg-white rounded-xl p-1 shadow-sm">
                <PerkMitraLogo size="sm" iconOnly />
              </div>
            </div>

            {/* Stamp Slots Grid */}
            <div className="grid grid-cols-4 gap-3 my-6 relative">
              {Array.from({ length: card.stampsRequired }).map((_, index) => {
                const isEarned = index < card.stampsEarned;
                const isLast = index === card.stampsRequired - 1;

                if (isEarned) {
                  return (
                    <div
                      key={index}
                      className="aspect-square rounded-2xl stamp-earned flex flex-col items-center justify-center relative transform hover:scale-105 transition-transform"
                    >
                      <Star className="w-6 h-6 text-[#064E3B] fill-[#064E3B]" />
                      <span className="text-[10px] font-black text-[#064E3B] mt-0.5 leading-none">
                        STAMP
                      </span>
                    </div>
                  );
                }

                if (isLast) {
                  return (
                    <div
                      key={index}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center border-2 border-dashed ${
                        isRewardReady ? 'stamp-reward-unlocked' : 'border-amber-200 text-amber-200 bg-white/15'
                      }`}
                    >
                      <Gift className="w-6 h-6 animate-bounce" />
                      <span className="text-[10px] font-bold mt-0.5">FREE!</span>
                    </div>
                  );
                }

                return (
                  <div
                    key={index}
                    className="aspect-square rounded-2xl stamp-empty flex flex-col items-center justify-center"
                  >
                    <span className="text-sm font-bold">{index + 1}</span>
                  </div>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5 mb-5 relative">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-emerald-50">
                  {card.stampsEarned} of {card.stampsRequired} stamps collected
                </span>
                <span className="text-amber-200 font-bold">{progressPercent}%</span>
              </div>
              <div className="w-full h-2.5 bg-white/25 rounded-full overflow-hidden p-0.5 border border-white/20">
                <div
                  className="h-full bg-gradient-to-r from-[#FFFFFF] to-[#FFB800] rounded-full transition-all duration-500 shadow-sm"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-emerald-50 italic text-center pt-1">
                {isRewardReady
                  ? '🎉 Reward unlocked! Present this screen to staff to redeem.'
                  : `Collect ${card.stampsRequired - card.stampsEarned} more stamps to claim your ${card.rewardDescription}!`}
              </p>
            </div>

            {/* Customer QR Code */}
            <div className="bg-white rounded-2xl p-4 text-emerald-950 text-center shadow-lg relative">
              <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-2 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Show this QR to cashier at checkout
              </div>
              <div className="flex justify-center p-2 bg-emerald-50/70 rounded-xl border border-emerald-200">
                <QRCodeSVG
                  value={card.id}
                  size={140}
                  bgColor="#ECFDF5"
                  fgColor="#065F46"
                  level="H"
                />
              </div>
              <div className="text-xs font-bold text-slate-900 mt-2">
                {card.customerName}
              </div>
              <div className="text-[11px] text-slate-500">
                Card Ref: #{card.id.toUpperCase().slice(-6)}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Unlocked Reward Banner */}
      {!loading && isRewardReady && (
        <div className="w-full max-w-md mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-300 text-center shadow-md">
          <div className="inline-flex p-2 bg-[#FFB800] text-emerald-950 rounded-full mb-2">
            <Gift className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">
            Your Reward is Ready to Claim!
          </h3>
          <p className="text-xs text-amber-800 mt-0.5 font-medium">
            {card.rewardDescription}
          </p>
          <div className="mt-2 text-xs font-mono font-bold bg-emerald-600 py-1.5 px-3 rounded-lg text-white inline-block">
            Voucher Code: {rewardCode || 'PM-GOLD-READY'}
          </div>
        </div>
      )}

      {/* Dynamic Social Booster Links */}
      <div className="w-full max-w-md mt-6 flex flex-col gap-2.5">
        {socialLinks.GOOGLE_REVIEWS && (
          <a
            href={socialLinks.GOOGLE_REVIEWS}
            target="_blank"
            rel="noreferrer"
            className="glossy-card flex items-center justify-between p-3.5 hover:border-emerald-400 transition-colors text-xs font-semibold text-slate-700"
          >
            <span className="flex items-center gap-2">
              <Star className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
              Love {businessName}? Leave a 5-Star Google Review
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
          </a>
        )}

        {socialLinks.WHATSAPP && (
          <a
            href={socialLinks.WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="glossy-card flex items-center justify-between p-3.5 hover:border-emerald-400 transition-colors text-xs font-semibold text-slate-700"
          >
            <span className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-emerald-500" />
              Connect with {businessName} on WhatsApp
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
          </a>
        )}

        {socialLinks.INSTAGRAM && (
          <a
            href={socialLinks.INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            className="glossy-card flex items-center justify-between p-3.5 hover:border-emerald-400 transition-colors text-xs font-semibold text-slate-700"
          >
            <span className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-pink-500" />
              Follow {businessName} on Instagram
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
          </a>
        )}

        {socialLinks.WEBSITE && (
          <a
            href={socialLinks.WEBSITE}
            target="_blank"
            rel="noreferrer"
            className="glossy-card flex items-center justify-between p-3.5 hover:border-emerald-400 transition-colors text-xs font-semibold text-slate-700"
          >
            <span className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-600" />
              Visit {businessName} Website
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
          </a>
        )}
      </div>

      {/* Powered By Logo */}
      <div className="mt-6 opacity-90">
        <PerkMitraLogo size="sm" />
      </div>

    </div>
  );
};
