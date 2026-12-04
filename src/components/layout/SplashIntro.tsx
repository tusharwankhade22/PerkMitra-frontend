import React, { useEffect } from 'react';
import { Sparkles, Star, Coffee, Gift, ArrowRight } from 'lucide-react';
import { PerkMitraLogo } from '../common/PerkMitraLogo';

interface SplashIntroProps {
  onComplete: () => void;
}

export const SplashIntro: React.FC<SplashIntroProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#F3FCF7] via-white to-[#ECFDF5] flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Ambient Light-Green & Gold Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-300/25 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

      {/* Subtle Floating Cafe & Loyalty Icons */}
      <div className="relative flex flex-col items-center text-center max-w-md w-full">
        {/* Expanding Stamp Ring Ripple */}
        <div className="relative flex items-center justify-center mb-2">
          <div className="absolute w-28 h-28 rounded-3xl border-2 border-emerald-400/50 animate-ripple-expand pointer-events-none" />
          <div className="absolute w-24 h-24 rounded-3xl bg-emerald-200/30 blur-xl pointer-events-none" />

          {/* Main Animated Logo */}
          <PerkMitraLogo size="xl" animated />
        </div>

        {/* Animated Tagline & Domain Pills */}
        <div className="animate-float-up space-y-3 mt-2">
          <p className="text-sm sm:text-base font-bold text-emerald-700 tracking-wide">
            Every Visit. A Little More Rewarding.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-800 shadow-sm">
              <Coffee className="w-3.5 h-3.5 text-emerald-500" /> Cafe Stamp Cards
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-amber-200 text-amber-700 shadow-sm">
              <Star className="w-3.5 h-3.5 text-[#FFB800] fill-[#FFB800]" /> Smart Rewards
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-800 shadow-sm">
              <Gift className="w-3.5 h-3.5 text-emerald-500" /> Loyal Guests
            </span>
          </div>
        </div>

        {/* Smooth Progress Bar */}
        <div className="animate-float-up-delayed w-56 mt-8 space-y-3">
          <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden p-0.5 border border-emerald-200/70">
            <div className="h-full bg-gradient-to-r from-[#34D399] via-[#10B981] to-[#FFB800] rounded-full animate-progress-fill" />
          </div>

          <button
            onClick={onComplete}
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
            Enter PerkMitra
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
