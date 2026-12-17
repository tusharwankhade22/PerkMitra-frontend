/**
 * Bespoke PerkMitra Brand Logo with built-in attractive animations:
 * - Entrance stamp-bounce & gentle floating motion on the badge
 * - Rising coffee steam wisps
 * - Twinkling 4-point Golden Loyalty Star burst
 */
export const PerkMitraLogo = ({
  size = 'md',
  showTagline = false,
  iconOnly = false,
  variant = 'default',
}) => {
  const isCafe = variant === 'cafe';
  const isCafeLight = variant === 'cafe-light';
  const isWarmBadge = isCafe || isCafeLight;
  const iconDimensions =
    size === 'xl'
      ? 'w-24 h-24'
      : size === 'lg'
        ? 'w-16 h-16'
        : size === 'sm'
          ? 'w-9 h-9'
          : 'w-11 h-11';

  const textSize =
    size === 'xl'
      ? 'text-4xl sm:text-5xl'
      : size === 'lg'
        ? 'text-3xl'
        : size === 'sm'
          ? 'text-lg'
          : 'text-xl';

  const taglineSize =
    size === 'xl' ? 'text-xs sm:text-sm' : size === 'lg' ? 'text-xs' : 'text-[10px]';

  return (
    <div className={`inline-flex items-center gap-3 group select-none ${size === 'xl' ? 'flex-col text-center gap-4' : ''}`}>
      {/* Custom Domain SVG Emblem with Live Micro-Animations */}
      <div
        className={`${iconDimensions} relative shrink-0 animate-logo-enter transition-transform duration-300 group-hover:scale-105`}
      >
        {/* Soft Radiant Halo behind Logo */}
        <div
          className={`absolute inset-1 rounded-2xl blur-md pointer-events-none ${
            isWarmBadge ? 'bg-amber-400/40' : 'bg-emerald-300/35'
          }`}
        />

        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-md"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pmFreshGreen" x1="8" y1="8" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="55%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="pmCafeRoast" x1="8" y1="8" x2="72" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E08A2E" />
              <stop offset="52%" stopColor="#9A501A" />
              <stop offset="100%" stopColor="#3E2012" />
            </linearGradient>
            <linearGradient id="pmGoldStar" x1="48" y1="4" x2="74" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE566" />
              <stop offset="55%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {/* Outer Scalloped Stamp Card Seal */}
          <rect
            x="6"
            y="10"
            width="62"
            height="62"
            rx="20"
            fill={isWarmBadge ? 'url(#pmCafeRoast)' : 'url(#pmFreshGreen)'}
          />

          {/* Top Glossy Specular Sheen */}
          <path
            d="M16 14C16 12.2 18 11.5 24 11.5H50C56 11.5 58 12.5 58 14.5C50 18 24 18 16 14Z"
            fill="#FFFFFF"
            fillOpacity="0.35"
          />

          {/* Inner Dashed Loyalty Stamp Ring */}
          <rect
            x="12"
            y="16"
            width="50"
            height="50"
            rx="15"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />

          {/* Artisan Cafe Coffee Cup + Saucer */}
          <path
            d="M23 36H47V46C47 52.6274 41.6274 58 35 58C28.3726 58 23 52.6274 23 46V36Z"
            fill="#FFFFFF"
          />
          {/* Cup Handle */}
          <path
            d="M47 38.5H50.5C53.2614 38.5 55.5 40.7386 55.5 43.5C55.5 46.2614 53.2614 48.5 50.5 48.5H47"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Saucer / Base */}
          <path
            d="M20 60.5H50"
            stroke={isWarmBadge ? '#FDE6B6' : '#D1FAE5'}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Mini Star Stamp Emblazoned on the Cup */}
          <path
            d="M35 41.5L36.7 45L40.5 45.5L37.7 48.2L38.4 52L35 50.2L31.6 52L32.3 48.2L29.5 45.5L33.3 45L35 41.5Z"
            fill="#FFB800"
          />

          {/* Animated Coffee Steam Swirls */}
          <path
            d="M29 31.5C29 28.5 31.5 27.5 31.5 24.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-steam-1"
          />
          <path
            d="M36 31C36 27.5 39 26.5 39 23"
            stroke="#FFE566"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-steam-2"
          />

          {/* Animated Radiant 4-Point Golden Loyalty Star Burst */}
          <path
            d="M62 4L65.4 13.6L75 17L65.4 20.4L62 30L58.6 20.4L49 17L58.6 13.6L62 4Z"
            fill="url(#pmGoldStar)"
            className="animate-star-twinkle"
          />
          <circle cx="71" cy="29" r="2.6" fill="#FFB800" className="animate-pulse" />
        </svg>
      </div>

      {/* Wordmark */}
      {!iconOnly && (
        <div className="flex flex-col leading-none">
          <div className={`${textSize} font-extrabold tracking-tight flex items-center ${size === 'xl' ? 'justify-center' : ''}`}>
            <span
              className={
                isCafe
                  ? 'text-[#FFF6E8] font-cafe-display'
                  : isCafeLight
                    ? 'text-[#2B170C] font-cafe-display'
                    : 'text-emerald-900'
              }
            >
              Perk
            </span>
            <span
              className={
                isCafe
                  ? 'text-[#F6C453] font-cafe-display'
                  : isCafeLight
                    ? 'text-[#B85D19] font-cafe-display'
                    : 'text-emerald-500'
              }
            >
              Mitra
            </span>
            <span className="ml-1 inline-block w-2 h-2 rounded-full bg-[#FFB800] self-start mt-1 animate-pulse" />
          </div>
          {showTagline && (
            <span
              className={`${taglineSize} font-bold tracking-widest uppercase mt-1 ${
                isCafe ? 'text-[#E7C294]' : isCafeLight ? 'text-[#8C5327]' : 'text-emerald-600'
              }`}
            >
              Visit • Collect • Redeem
            </span>
          )}
        </div>
      )}
    </div>
  );
};
