import { useState, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/useAuth';
import { useToast } from '../../context/useToast';
import { getHomePathForRole } from '../../context/testAccounts';
import {
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  Smartphone,
  ShieldCheck,
  Coffee,
  Camera,
} from 'lucide-react';
import { PerkMitraLogo } from '../../components/common/PerkMitraLogo';
import { Cafe3DScene } from '../../components/auth/Cafe3DScene';
import { CafeAmbientBackdrop } from '../../components/auth/CafeSceneArtwork';

const CAMERA_LABELS = [
  { id: 'lounge', label: 'Lounge View' },
  { id: 'counter', label: 'Coffee Bar' },
  { id: 'brew', label: 'Espresso Pour' },
];

export const LoginPage = () => {
  const { login, requestCustomerOtp, verifyCustomerOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  // 3D Scene & Camera View
  const [cameraPreset, setCameraPreset] = useState('lounge');
  const [webGLError, setWebGLError] = useState(false);

  // 'staff' (Email + Password via React Hook Form) | 'otp' (Mobile OTP for Customer)
  const [loginMode, setLoginMode] = useState('staff');
  const [showPassword, setShowPassword] = useState(false);

  // React Hook Form for Email & Password login
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  // Mobile OTP state
  const [mobileNumber, setMobileNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const [otpLoading, setOtpLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleWebGLError = useCallback(() => {
    setWebGLError(true);
  }, []);

  const redirectAfterLogin = (userRole) => {
    const intendedPath = location.state?.from?.pathname;
    if (intendedPath && intendedPath !== '/login' && intendedPath !== '/register') {
      navigate(intendedPath, { replace: true });
      return;
    }
    navigate(getHomePathForRole(userRole), { replace: true });
  };

  const onEmailSubmit = async (data) => {
    setError(null);
    try {
      const loggedInUser = await login(data.email, data.password);
      redirectAfterLogin(loggedInUser.role);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.');
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError(null);
    setOtpLoading(true);
    try {
      const res = await requestCustomerOtp(mobileNumber);
      setOtpSent(true);
      if (res?.demoOtp) {
        toast.info(`OTP sent to +91 ${mobileNumber} (Local test OTP: ${res.demoOtp})`);
      } else {
        toast.success(`OTP sent to +91 ${mobileNumber}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send OTP.');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError(null);
    setOtpLoading(true);
    try {
      const customerUser = await verifyCustomerOtp(mobileNumber, otp);
      toast.success(`Welcome back, ${customerUser.fullName}!`);
      redirectAfterLogin(customerUser.role);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid or expired OTP.');
    } finally {
      setOtpLoading(false);
    }
  };

  const switchTab = (mode) => {
    setLoginMode(mode);
    setError(null);
  };

  return (
    <div className="min-h-screen cafe-scene-bg font-cafe-sans relative overflow-hidden flex flex-col justify-between px-4 py-5 sm:px-6 lg:px-10 lg:py-7">
      {/* Live 3D Interactive Three.js Café Interior (or graceful CSS fallback) */}
      {!webGLError ? (
        <Cafe3DScene
          cameraPreset={cameraPreset}
          onWebGLError={handleWebGLError}
        />
      ) : (
        <CafeAmbientBackdrop />
      )}

      {/* Subtle Warm Vignette for Cinematic Depth & Card Contrast */}
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          background:
            'linear-gradient(90deg, rgba(22,12,7,0.18) 0%, rgba(22,12,7,0.08) 46%, rgba(20,10,5,0.52) 100%)',
        }}
      />

      {/* Top Café Header */}
      <header className="w-full max-w-7xl mx-auto relative z-10 flex flex-wrap items-center justify-between gap-3">
        <PerkMitraLogo size="md" variant="cafe" showTagline />
      </header>

      {/* Main Split Stage: Open 3D Café Window (Left) + Floating Glass Login Panel (Right) */}
      <div className="w-full max-w-7xl mx-auto relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-10 items-center py-4">
        {/* Left: Open Viewport to Enjoy Barista & Espresso Bar + Camera Switcher */}
        <div className="flex flex-col justify-end min-h-[165px] sm:min-h-[210px] lg:min-h-[470px]">
          <div className="mt-auto space-y-3 max-w-md">
            <div className="hidden lg:block cafe-dark-glass rounded-2xl p-4 sm:p-5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#F6C453] mb-1">
                <Coffee className="w-3.5 h-3.5" /> Live Café Counter
              </div>
              <h1 className="font-cafe-display text-2xl xl:text-3xl font-bold text-[#FFF8EE] leading-snug">
                Step Inside the Roastery.
              </h1>
              <p className="text-xs text-[#E8CEAE]/85 mt-1 leading-relaxed">
                Move your cursor to explore the café, watch fresh espresso pour and milk froth,
                or switch camera views below.
              </p>
            </div>

            {/* Interactive 3D Camera Angle Bar */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#24130A]/75 border border-amber-200/20 backdrop-blur-md shadow-xl">
              <span className="px-2 text-[11px] font-bold text-[#E6C395] flex items-center gap-1">
                <Camera className="w-3.5 h-3.5 text-[#F6C453]" /> View:
              </span>
              {CAMERA_LABELS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setCameraPreset(preset.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    cameraPreset === preset.id
                      ? 'bg-gradient-to-r from-[#F6C453] to-[#E08A2E] text-[#241208] shadow-sm'
                      : 'text-[#EBD4B7] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Floating Glossy Glassmorphism Login Panel */}
        <div className="w-full max-w-md mx-auto lg:ml-auto lg:mr-0 relative animate-fade-slide-in">
          <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-[#F6C453]/30 via-[#EA7B2D]/20 to-[#5C2D12]/35 blur-xl opacity-80 pointer-events-none" />

          <div className="relative cafe-glass-card p-6 sm:p-8">
            <div className="w-14 h-1.5 rounded-full bg-gradient-to-r from-[#8B4513] via-[#D9822B] to-[#F6C453] mb-4" />

            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <h2 className="font-cafe-display text-2xl sm:text-[1.7rem] font-bold text-[#2B170C] tracking-tight">
                  Welcome Back
                </h2>
                <p className="text-xs sm:text-[13px] text-[#785238] mt-1">
                  Sign in while your fresh brew is being crafted.
                </p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F6C453]/35 to-[#D9822B]/25 border border-[#D9822B]/30 flex items-center justify-center text-[#8B4513] shrink-0 shadow-inner">
                <Coffee className="w-5 h-5" />
              </div>
            </div>

            {/* Role Login Mode Tabs */}
            <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#EEDAC1]/85 border border-[#D8B68E]/60 mb-5 shadow-inner">
              <button
                type="button"
                onClick={() => switchTab('staff')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                  loginMode === 'staff'
                    ? 'bg-gradient-to-r from-[#3D2214] to-[#5B331D] text-[#FFF7EA] shadow-md'
                    : 'text-[#6D472E] hover:text-[#2B170C] hover:bg-white/40'
                }`}
              >
                Business &amp; Staff
              </button>
              <button
                type="button"
                onClick={() => switchTab('otp')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                  loginMode === 'otp'
                    ? 'bg-gradient-to-r from-[#3D2214] to-[#5B331D] text-[#FFF7EA] shadow-md'
                    : 'text-[#6D472E] hover:text-[#2B170C] hover:bg-white/40'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 text-[#F6C453]" />
                Customer OTP
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50/95 border border-red-200 text-red-800 text-xs font-semibold flex items-center gap-2 shadow-sm">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                {error}
              </div>
            )}

            {loginMode === 'staff' ? (
              <form
                key="staff-login-form"
                onSubmit={handleSubmit(onEmailSubmit)}
                noValidate
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-[11px] font-bold text-[#5A3721] uppercase tracking-wider mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative group">
                    <Mail className="w-4 h-4 text-[#A4632D] group-focus-within:text-[#D97706] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      placeholder="barista@yourcafe.com"
                      {...register('email', {
                        required: 'Email address is required.',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email address.',
                        },
                      })}
                      className={`w-full bg-[#FFFDF9]/90 border rounded-xl pl-10 pr-4 py-3 text-sm text-[#2A160B] placeholder-[#B08D6E] transition-all duration-200 focus:outline-none focus:bg-white focus:ring-4 ${
                        errors.email
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-500/15'
                          : 'border-[#DFC3A2] hover:border-[#C68B59] focus:border-[#C67D3B] focus:ring-[#F6C453]/25'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700 font-semibold">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-password"
                      className="text-[11px] font-bold text-[#5A3721] uppercase tracking-wider"
                    >
                      Password
                    </label>
                    <a
                      href="#forgot"
                      className="text-xs text-[#9C521B] font-semibold hover:text-[#6B320A] hover:underline transition-colors"
                    >
                      Forgot?
                    </a>
                  </div>
                  <div className="relative group">
                    <Lock className="w-4 h-4 text-[#A4632D] group-focus-within:text-[#D97706] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      aria-invalid={Boolean(errors.password)}
                      placeholder="••••••••"
                      {...register('password', {
                        required: 'Password is required.',
                        minLength: {
                          value: 6,
                          message: 'Password must be at least 6 characters.',
                        },
                      })}
                      className={`w-full bg-[#FFFDF9]/90 border rounded-xl pl-10 pr-11 py-3 text-sm text-[#2A160B] placeholder-[#B08D6E] transition-all duration-200 focus:outline-none focus:bg-white focus:ring-4 ${
                        errors.password
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-500/15'
                          : 'border-[#DFC3A2] hover:border-[#C68B59] focus:border-[#C67D3B] focus:ring-[#F6C453]/25'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E7554] hover:text-[#5A3721] p-1 rounded-lg transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 text-xs text-red-700 font-semibold">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cafe-cta-btn py-3.5 text-sm flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-60"
                >
                  <span>{isSubmitting ? 'Brewing Your Session...' : 'Enter Café Portal'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : !otpSent ? (
              <form
                key="otp-request-form"
                onSubmit={handleSendOtp}
                className="space-y-4"
              >
                <div>
                  <label className="block text-[11px] font-bold text-[#5A3721] uppercase tracking-wider mb-1.5">
                    Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <span className="px-3.5 py-3 rounded-xl bg-[#F2DEC4]/90 border border-[#DFC3A2] text-sm text-[#4A2916] font-mono font-bold flex items-center">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="98765 43210"
                      className="flex-1 bg-[#FFFDF9]/90 border border-[#DFC3A2] hover:border-[#C68B59] rounded-xl px-4 py-3 text-sm font-mono text-[#2A160B] placeholder-[#B08D6E] transition-all duration-200 focus:outline-none focus:bg-white focus:border-[#C67D3B] focus:ring-4 focus:ring-[#F6C453]/25"
                    />
                  </div>
                  <p className="text-[11px] text-[#7D573C] mt-2">
                    Access all your café stamp cards with one mobile number.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={otpLoading}
                  className="w-full cafe-cta-btn py-3.5 text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <span>{otpLoading ? 'Sending OTP...' : 'Send Verification OTP'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form
                key="otp-verify-form"
                onSubmit={handleVerifyOtp}
                className="space-y-4"
              >
                <div className="p-3 rounded-xl bg-[#F4E3CB] border border-[#D8B68E] text-xs text-[#4A2916] flex items-center justify-between">
                  <span>
                    OTP sent to <strong>+91 {mobileNumber}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtp('');
                    }}
                    className="text-[#9C521B] font-bold hover:underline cursor-pointer"
                  >
                    Change
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#5A3721] uppercase tracking-wider mb-1.5">
                    Enter 6-Digit OTP
                  </label>
                  <div className="relative group">
                    <ShieldCheck className="w-4 h-4 text-[#A4632D] group-focus-within:text-[#D97706] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="123456"
                      className="w-full bg-[#FFFDF9]/90 border border-[#DFC3A2] hover:border-[#C68B59] rounded-xl pl-10 pr-4 py-3 text-sm font-mono tracking-widest text-[#2A160B] placeholder-[#B08D6E] transition-all duration-200 focus:outline-none focus:bg-white focus:border-[#C67D3B] focus:ring-4 focus:ring-[#F6C453]/25"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={otpLoading}
                  className="w-full cafe-cta-btn py-3.5 text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <span>{otpLoading ? 'Verifying...' : 'Verify & Open My Cards'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Footer Links */}
            <div className="mt-6 pt-5 border-t border-[#DFC3A2]/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#734E34]">
              <span>
                New cafe owner?{' '}
                <Link
                  to="/register"
                  className="text-[#9C521B] font-bold hover:text-[#6B320A] hover:underline transition-colors"
                >
                  Register Business
                </Link>
              </span>
              <Link
                to="/b/bliss-cafe"
                className="text-[#B45309] font-bold hover:text-[#78350F] hover:underline transition-colors"
              >
                Customer QR Join Page →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
