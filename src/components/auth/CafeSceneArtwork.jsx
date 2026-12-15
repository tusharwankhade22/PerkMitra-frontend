import { Coffee, Sparkles, Star, Gift } from 'lucide-react';

/**
 * Floating 3D-shaded coffee bean SVG used to create ambient café depth.
 */
const CoffeeBean3D = ({ className = '', gradientId = 'beanGrad' }) => (
  <svg
    viewBox="0 0 64 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id={gradientId} cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#B86B35" />
        <stop offset="45%" stopColor="#6B3719" />
        <stop offset="100%" stopColor="#261108" />
      </radialGradient>
    </defs>
    <ellipse cx="32" cy="24" rx="26" ry="18" fill={`url(#${gradientId})`} />
    <ellipse
      cx="24"
      cy="16"
      rx="11"
      ry="4.5"
      transform="rotate(-12 24 16)"
      fill="#F5C384"
      fillOpacity="0.22"
    />
    <path
      d="M11 25C19 20 27 29 35 23C42 18 47 25 54 22"
      stroke="#1A0B05"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M12 26C20 21 28 30 36 24C43 19 48 26 53 23"
      stroke="#D99B58"
      strokeOpacity="0.35"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Ambient floating coffee beans and warm overhead café Edison pendant glows.
 */
export const CafeAmbientBackdrop = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
    {/* Overhead Pendant Warm Lantern Glows */}
    <div className="absolute -top-28 left-[12%] w-96 h-96 rounded-full bg-amber-400/20 blur-[110px]" />
    <div className="absolute top-[15%] right-[6%] w-80 h-80 rounded-full bg-orange-500/20 blur-[120px]" />
    <div className="absolute -bottom-32 left-[35%] w-[30rem] h-80 rounded-full bg-amber-700/25 blur-[130px]" />

    {/* Subtle Warm Café Window Grid / Perspective Rays */}
    <div
      className="absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 1px 1px, rgba(246, 196, 83, 0.75) 1px, transparent 0)',
        backgroundSize: '32px 32px',
      }}
    />

    {/* Floating 3D Coffee Beans */}
    <div className="animate-cafe-bean absolute top-[9%] left-[6%] w-12 opacity-65 rotate-[-24deg] drop-shadow-2xl">
      <CoffeeBean3D gradientId="beanA" />
    </div>
    <div className="animate-cafe-bean-alt absolute top-[18%] right-[9%] w-14 opacity-55 rotate-[32deg] drop-shadow-2xl">
      <CoffeeBean3D gradientId="beanB" />
    </div>
    <div className="animate-cafe-bean absolute bottom-[12%] left-[11%] w-10 opacity-50 rotate-[18deg] drop-shadow-xl hidden sm:block">
      <CoffeeBean3D gradientId="beanC" />
    </div>
    <div className="animate-cafe-bean-alt absolute bottom-[10%] right-[8%] w-16 opacity-60 rotate-[-18deg] drop-shadow-2xl">
      <CoffeeBean3D gradientId="beanD" />
    </div>
    <div className="animate-cafe-bean absolute top-[55%] left-[44%] w-9 opacity-35 rotate-[48deg] hidden lg:block">
      <CoffeeBean3D gradientId="beanE" />
    </div>
  </div>
);

/**
 * Custom 3D Espresso Cup + Latte Art + Rising Steam Artwork
 */
export const EspressoCup3D = ({ compact = false }) => (
  <div className={`relative inline-flex items-center justify-center ${compact ? 'w-20 h-20' : 'w-32 h-32'}`}>
    {/* Soft Caramel Reflection Pool */}
    <div className="absolute bottom-1 w-[82%] h-5 rounded-full bg-amber-400/25 blur-md" />

    <svg
      viewBox="0 0 180 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="relative w-full h-full drop-shadow-[0_20px_25px_rgba(12,6,2,0.55)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="saucerBody" x1="20" y1="132" x2="160" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7EA" />
          <stop offset="55%" stopColor="#E8D2B4" />
          <stop offset="100%" stopColor="#B89065" />
        </linearGradient>
        <linearGradient id="cupPorcelain" x1="36" y1="68" x2="132" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="52%" stopColor="#F1DEC3" />
          <stop offset="100%" stopColor="#BE966A" />
        </linearGradient>
        <radialGradient id="espressoCrema" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#D6863E" />
          <stop offset="65%" stopColor="#854218" />
          <stop offset="100%" stopColor="#3B1A08" />
        </radialGradient>
        <linearGradient id="steamStroke" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF6E5" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFE5B4" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#F6C453" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Rising Animated Steam Plumes */}
      <path
        d="M66 56C61 46 72 39 67 27C64 20 69 14 73 10"
        stroke="url(#steamStroke)"
        strokeWidth="3.5"
        strokeLinecap="round"
        className="animate-cafe-steam-1"
      />
      <path
        d="M89 53C84 41 96 34 90 21C87 14 92 8 96 5"
        stroke="url(#steamStroke)"
        strokeWidth="4"
        strokeLinecap="round"
        className="animate-cafe-steam-2"
      />
      <path
        d="M111 57C107 47 116 40 112 29C109 22 114 16 117 13"
        stroke="url(#steamStroke)"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="animate-cafe-steam-3"
      />

      {/* 3D Porcelain Saucer */}
      <ellipse cx="89" cy="144" rx="68" ry="15" fill="#1B0E07" fillOpacity="0.45" />
      <ellipse cx="89" cy="138" rx="65" ry="14" fill="url(#saucerBody)" />
      <ellipse cx="89" cy="136" rx="46" ry="9" fill="#C9A277" fillOpacity="0.45" />

      {/* Cup Handle */}
      <path
        d="M132 82H143C154.046 82 162 89.954 162 101C162 112.046 154.046 120 143 120H129"
        stroke="#F5E4CA"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M133 82H143C152 82 159 89 159 99"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* 3D Cup Body */}
      <path
        d="M36 74H138L130 112C126.5 128 111 138 87 138C63 138 47.5 128 44 112L36 74Z"
        fill="url(#cupPorcelain)"
      />
      {/* Porcelain Gloss Specular */}
      <path
        d="M46 83L52 114C54 122 61 128 70 131"
        stroke="#FFFFFF"
        strokeOpacity="0.75"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Golden Trim Band */}
      <path
        d="M40 81C56 88 118 88 134 81"
        stroke="#EAB308"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Cup Top Rim & Crema */}
      <ellipse cx="87" cy="74" rx="51" ry="14" fill="#FFF8EC" />
      <ellipse cx="87" cy="74" rx="45" ry="11" fill="url(#espressoCrema)" />

      {/* Latte Heart Art */}
      <path
        d="M87 80.5C87 80.5 76.5 74.5 76.5 69.5C76.5 67 78.6 65.2 81.2 65.2C83.5 65.2 85.7 66.5 87 68.4C88.3 66.5 90.5 65.2 92.8 65.2C95.4 65.2 97.5 67 97.5 69.5C97.5 74.5 87 80.5 87 80.5Z"
        fill="#FFF6E6"
        fillOpacity="0.92"
      />
    </svg>
  </div>
);

/**
 * Interactive 3D Café Experience Showcase (Left Desktop Column)
 */
export const CafeShowcaseColumn = () => (
  <div className="hidden lg:flex flex-col justify-between space-y-8 pr-4">
    {/* Café Ambiance Copy */}
    <div className="space-y-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-300/30 text-amber-200 text-xs font-semibold tracking-wide backdrop-blur-md">
        <Coffee className="w-3.5 h-3.5 text-[#F6C453]" />
        Artisan Café Loyalty Experience
      </div>

      <h1 className="font-cafe-display text-4xl xl:text-[2.85rem] font-bold text-[#FFF7EA] leading-[1.15] tracking-tight">
        Warm Brews.
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F6C453] via-[#F29F3D] to-[#FFE29A]">
          Golden Rewards.
        </span>
      </h1>

      <p className="text-sm xl:text-[15px] text-[#E9D5BE]/85 leading-relaxed max-w-md font-cafe-sans">
        Step inside your cozy digital café lounge — manage loyalty stamp campaigns,
        reward every espresso pour, and delight regulars with effortless mobile cards.
      </p>
    </div>

    {/* 3D Floating Café Counter Preview Card + Espresso Art */}
    <div className="relative pt-2 pb-4 max-w-md">
      <div className="animate-cafe-3d-card cafe-dark-glass rounded-3xl p-6 relative overflow-hidden">
        {/* Glossy diagonal sheen */}
        <div className="absolute -top-20 -right-12 w-48 h-48 rounded-full bg-gradient-to-br from-[#F6C453]/30 to-orange-500/10 blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-[#F6C453]">
              <Sparkles className="w-3 h-3" /> House VIP Stamp Card
            </span>
            <h3 className="font-cafe-display text-xl font-bold text-[#FFF8EE]">
              Roastery Reserve Club
            </h3>
            <p className="text-xs text-[#E4C9A8]/80">
              Collect 8 handcrafted pours • 1 Free Artisan Latte
            </p>
          </div>
          <EspressoCup3D compact />
        </div>

        {/* Tactile 3D Golden Stamp Row */}
        <div className="grid grid-cols-4 gap-2.5 mt-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((slot) => {
            const filled = slot <= 6;
            return (
              <div
                key={slot}
                className={`h-10 rounded-xl flex items-center justify-center transition-transform duration-300 hover:scale-105 ${
                  filled
                    ? 'bg-gradient-to-br from-[#FFE07D] via-[#F6C453] to-[#C87424] text-[#2A1408] shadow-[0_6px_14px_rgba(246,196,83,0.35),inset_0_1px_1px_rgba(255,255,255,0.8)]'
                    : 'bg-[#2A170D]/75 border border-dashed border-[#E6B87D]/35 text-[#E6B87D]/55'
                }`}
              >
                {filled ? (
                  <Star className="w-4 h-4 fill-current" />
                ) : slot === 8 ? (
                  <Gift className="w-4 h-4 text-[#F6C453]" />
                ) : (
                  <span className="text-[11px] font-bold">{slot}</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3.5 border-t border-amber-200/15 flex items-center justify-between text-xs">
          <span className="text-[#E9D5BE]/80 font-medium">6 of 8 stamps poured</span>
          <span className="px-2.5 py-1 rounded-full bg-[#F6C453]/15 text-[#F6C453] font-bold border border-[#F6C453]/30">
            2 Away from Free Brew
          </span>
        </div>
      </div>
    </div>

    {/* Café Highlights Footer Strip */}
    <div className="flex flex-wrap items-center gap-3 text-xs text-[#E9D5BE]/80">
      <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-amber-200/15 backdrop-blur-sm">
        Instant QR Stamping
      </span>
      <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-amber-200/15 backdrop-blur-sm">
        Owner &amp; Staff Portal
      </span>
      <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-amber-200/15 backdrop-blur-sm">
        Customer OTP Wallet
      </span>
    </div>
  </div>
);
