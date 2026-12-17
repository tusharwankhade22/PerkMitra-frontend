import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  Users,
  Award,
  Gift,
  TrendingUp,
  Printer,
  ArrowUpRight,
  Sparkles,
  Clock,
  Store,
  Coffee,
  Star,
  Flame,
  BarChart3,
  UserPlus,
  ScanLine,
} from 'lucide-react';
import { api } from '../../api/client';
import { PerkMitraLogo } from '../../components/common/PerkMitraLogo';
import { EspressoCup3D } from '../../components/auth/CafeSceneArtwork';

const WEEKLY_CAFE_DATA = [
  { day: 'Mon', stamps: 520, rewards: 34, peak: '9:30 AM' },
  { day: 'Tue', stamps: 610, rewards: 42, peak: '10:15 AM' },
  { day: 'Wed', stamps: 585, rewards: 39, peak: '4:45 PM' },
  { day: 'Thu', stamps: 720, rewards: 51, peak: '5:30 PM' },
  { day: 'Fri', stamps: 840, rewards: 63, peak: '6:15 PM' },
  { day: 'Sat', stamps: 960, rewards: 74, peak: '11:20 AM' },
  { day: 'Sun', stamps: 890, rewards: 68, peak: '11:45 AM' },
];

const BARISTA_LEADERBOARD = [
  { name: 'Neha Barista', branch: 'MG Road Main', stampsToday: 84, share: 88 },
  { name: 'Amit Cashier', branch: 'MG Road Main', stampsToday: 71, share: 74 },
  { name: 'Rohan Kulkarni', branch: 'Koramangala Hub', stampsToday: 59, share: 62 },
];

export const OwnerDashboardPage = () => {
  const [metrics, setMetrics] = useState({
    totalCustomers: 1248,
    stampsIssuedThisMonth: 4890,
    rewardsRedeemedThisMonth: 342,
    activeCampaignName: 'Coffee Lovers VIP Perk',
    stampsRequired: 8,
    rewardDescription: '1 Free Artisan Coffee or Specialty Pastry',
  });

  const [activities, setActivities] = useState([
    { id: '1', businessId: 'b-001', loyaltyCardId: 'c-1', customerName: 'Rahul Sharma', branchName: 'MG Road Main', issuedByUserName: 'Amit Cashier', eventType: 'ISSUED', stampDelta: 1, idempotencyKey: 'k1', createdAt: '10 mins ago' },
    { id: '2', businessId: 'b-001', loyaltyCardId: 'c-2', customerName: 'Priya Patel', branchName: 'MG Road Main', issuedByUserName: 'Neha Barista', eventType: 'REWARD_REDEEMED', stampDelta: 0, idempotencyKey: 'k2', createdAt: '25 mins ago' },
    { id: '3', businessId: 'b-001', loyaltyCardId: 'c-3', customerName: 'Vikram Mehta', branchName: 'Koramangala Hub', issuedByUserName: 'Amit Cashier', eventType: 'ISSUED', stampDelta: 1, idempotencyKey: 'k3', createdAt: '1 hour ago' },
    { id: '4', businessId: 'b-001', loyaltyCardId: 'c-4', customerName: 'Ananya Roy', branchName: 'MG Road Main', issuedByUserName: 'Neha Barista', eventType: 'ISSUED', stampDelta: 1, idempotencyKey: 'k4', createdAt: '2 hours ago' },
  ]);

  const [showPrintModal, setShowPrintModal] = useState(false);
  const [chartMetric, setChartMetric] = useState('stamps'); // 'stamps' | 'rewards'
  const [selectedDayIdx, setSelectedDayIdx] = useState(5); // Saturday highlight default
  const [activityFilter, setActivityFilter] = useState('ALL'); // 'ALL' | 'MG Road Main' | 'Koramangala Hub'

  useEffect(() => {
    async function loadData() {
      try {
        const m = await api.owner.getMetrics();
        if (m) setMetrics(m);
        const a = await api.owner.getRecentActivity();
        if (a && a.length > 0) setActivities(a);
      } catch (err) {
        console.warn('Using baseline dashboard data', err);
      }
    }
    loadData();
  }, []);

  const previewStampCount = Math.min(Number(metrics.stampsRequired) || 8, 8);
  const maxChartValue = useMemo(
    () => Math.max(...WEEKLY_CAFE_DATA.map((d) => d[chartMetric])),
    [chartMetric]
  );
  const activeDay = WEEKLY_CAFE_DATA[selectedDayIdx] || WEEKLY_CAFE_DATA[0];

  const filteredActivities = useMemo(() => {
    if (activityFilter === 'ALL') return activities;
    return activities.filter(
      (a) => (a.branchName || 'MG Road Main').toLowerCase() === activityFilter.toLowerCase()
    );
  }, [activities, activityFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7 font-cafe-sans animate-fade-slide-in">
      {/* 1. Luxury Espresso Café Welcome Hero + Interactive 3D Loyalty Card Preview */}
      <div className="cafe-owner-hero p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -top-20 -right-12 w-72 h-72 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-48 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
          {/* Left Hero Story & Actions */}
          <div className="space-y-5">
            <div className="flex items-start sm:items-center gap-4">
              <div className="hidden sm:block shrink-0">
                <EspressoCup3D compact />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 text-[#F6C453] text-xs font-bold border border-amber-300/30 mb-2">
                  <Store className="w-3.5 h-3.5" /> Bliss Artisan Cafe &amp; Bakery • Roastery HQ
                </div>
                <h1 className="font-cafe-display text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-[#FFF8EE] tracking-tight leading-tight">
                  Roastery Owner Overview
                </h1>
                <p className="text-xs sm:text-sm text-[#E9D1B3]/85 mt-1.5 max-w-xl">
                  Track repeat coffee regulars, live counter pours, and reward redemptions across every branch.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowPrintModal(true)}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-amber-200/25 text-xs font-bold text-[#FFF7EA] flex items-center gap-2 transition-all backdrop-blur-sm cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#F6C453]" />
                Print Counter QR Standee
              </button>
              <Link
                to="/dashboard/campaign"
                className="cafe-cta-btn px-5 py-2.5 text-xs font-extrabold flex items-center gap-1.5 shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                Configure Campaign
              </Link>
              <Link
                to="/staff/terminal"
                className="px-4 py-2.5 rounded-xl bg-[#F6C453]/15 hover:bg-[#F6C453]/25 border border-[#F6C453]/35 text-xs font-bold text-[#F6C453] flex items-center gap-1.5 transition-all"
              >
                <ScanLine className="w-4 h-4" />
                Launch Stamp Counter
              </Link>
            </div>
          </div>

          {/* Right: Live 3D Tilting Customer Card Preview */}
          <div className="animate-cafe-3d-card cafe-dark-glass rounded-3xl p-5 relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F6C453] flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-400" /> Live Guest Card Preview
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#F6C453]/20 text-[#F6C453] text-[10px] font-bold border border-[#F6C453]/30">
                ACTIVE RULE
              </span>
            </div>

            <div className="font-cafe-display text-lg font-bold text-[#FFF8EE]">
              {metrics.activeCampaignName}
            </div>
            <p className="text-[11px] text-[#E6CEAE]/80 mt-0.5 truncate">
              Reward: {metrics.rewardDescription}
            </p>

            <div className="grid grid-cols-4 gap-2 mt-4">
              {Array.from({ length: previewStampCount }, (_, i) => {
                const earned = i < Math.max(previewStampCount - 2, 1);
                return (
                  <div
                    key={i}
                    className={`h-8 rounded-lg flex items-center justify-center transition-transform hover:scale-105 ${
                      earned
                        ? 'bg-gradient-to-br from-[#FFE07D] via-[#F6C453] to-[#C87424] text-[#241208] shadow-sm'
                        : 'bg-white/5 border border-dashed border-amber-200/30 text-amber-200/60'
                    }`}
                  >
                    {earned ? (
                      <Star className="w-3.5 h-3.5 fill-current" />
                    ) : i === previewStampCount - 1 ? (
                      <Gift className="w-3.5 h-3.5 text-[#F6C453]" />
                    ) : (
                      <span className="text-[10px] font-bold">{i + 1}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Quick Owner Shortcut Dock */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Link
          to="/dashboard/campaign"
          className="cafe-owner-card px-4 py-3 flex items-center gap-3 hover:border-[#C67D3B] hover:-translate-y-0.5 transition-all group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#3B2012] text-[#F6C453] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-[#2B170C] truncate">Campaign Rules</div>
            <div className="text-[11px] text-[#7A5338] truncate">Set stamp targets</div>
          </div>
        </Link>

        <Link
          to="/dashboard/staff"
          className="cafe-owner-card px-4 py-3 flex items-center gap-3 hover:border-[#C67D3B] hover:-translate-y-0.5 transition-all group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#3B2012] text-[#F6C453] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <UserPlus className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-[#2B170C] truncate">Barista &amp; Staff</div>
            <div className="text-[11px] text-[#7A5338] truncate">Invite Cashiers/Managers</div>
          </div>
        </Link>

        <Link
          to="/dashboard/customers"
          className="cafe-owner-card px-4 py-3 flex items-center gap-3 hover:border-[#C67D3B] hover:-translate-y-0.5 transition-all group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#3B2012] text-[#F6C453] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Users className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-[#2B170C] truncate">Guest Directory</div>
            <div className="text-[11px] text-[#7A5338] truncate">View loyal regulars</div>
          </div>
        </Link>

        <Link
          to="/dashboard/settings"
          className="cafe-owner-card px-4 py-3 flex items-center gap-3 hover:border-[#C67D3B] hover:-translate-y-0.5 transition-all group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#3B2012] text-[#F6C453] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Coffee className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-[#2B170C] truncate">Café Profile &amp; QR</div>
            <div className="text-[11px] text-[#7A5338] truncate">Social &amp; branch links</div>
          </div>
        </Link>
      </div>

      {/* 3. 4 Warm Café Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cafe-owner-card p-5 group hover:-translate-y-0.5 hover:border-[#C67D3B]/60 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#7A5338]">Total Enrolled Guests</span>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F6C453]/30 to-[#D9822B]/25 border border-[#D9822B]/25 text-[#8B4513] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#2B170C] mt-3 font-mono">
            {metrics.totalCustomers.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#9C521B] font-bold mt-1.5 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-[#D97706]" /> +14% new visitors this month
          </div>
        </div>

        <div className="cafe-owner-card p-5 group hover:-translate-y-0.5 hover:border-[#C67D3B]/60 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#7A5338]">Stamps Poured</span>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E08A2E]/25 to-[#8B4513]/20 border border-[#C67D3B]/30 text-[#7C3A13] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#2B170C] mt-3 font-mono">
            {metrics.stampsIssuedThisMonth.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#9C521B] font-bold mt-1.5 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-[#D97706]" /> +22% repeat café visits
          </div>
        </div>

        <div className="cafe-owner-card p-5 group hover:-translate-y-0.5 hover:border-[#F6C453]/70 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#7A5338]">Rewards Redeemed</span>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFE07D] to-[#F6C453] text-[#3D200E] flex items-center justify-center shadow-sm">
              <Gift className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#B45309] mt-3 font-mono">
            {metrics.rewardsRedeemedThisMonth.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#855C3E] font-semibold mt-1.5">
            Delighted repeat coffee regulars
          </div>
        </div>

        <div className="cafe-owner-card p-5 border-[#C67D3B]/45 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#9C521B] flex items-center gap-1">
                <Coffee className="w-3.5 h-3.5" /> Active Program
              </span>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#3B2012] text-[#F6C453] border border-[#F6C453]/40">
                LIVE
              </span>
            </div>
            <div className="font-cafe-display text-base font-bold text-[#2B170C] mt-2 truncate">
              {metrics.activeCampaignName}
            </div>
            <div className="text-xs text-[#6F4B32] mt-0.5">
              Collect <strong className="text-[#9C521B]">{metrics.stampsRequired} stamps</strong> for {metrics.rewardDescription}
            </div>
          </div>

          <Link
            to="/dashboard/campaign"
            className="mt-3 inline-flex items-center text-xs text-[#9C521B] font-bold hover:text-[#6B320A] hover:underline"
          >
            Edit Reward Rules <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
          </Link>
        </div>
      </div>

      {/* 4. Interactive Weekly Brew Rush Chart + Top Baristas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 cafe-owner-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFC3A2]/75 pb-4 mb-5">
            <div>
              <h2 className="font-cafe-display text-lg font-bold text-[#2B170C] flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#C67D3B]" /> Weekly Roastery Stamp Pulse
              </h2>
              <p className="text-xs text-[#785238] mt-0.5">
                Click any day bar to inspect café rush hours and redemptions.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[#EFE0CC] border border-[#D8B68E]/70">
              <button
                type="button"
                onClick={() => setChartMetric('stamps')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  chartMetric === 'stamps'
                    ? 'bg-[#3B2012] text-[#F6C453] shadow-sm'
                    : 'text-[#6D472E] hover:text-[#2B170C]'
                }`}
              >
                Stamps Poured
              </button>
              <button
                type="button"
                onClick={() => setChartMetric('rewards')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  chartMetric === 'rewards'
                    ? 'bg-[#3B2012] text-[#F6C453] shadow-sm'
                    : 'text-[#6D472E] hover:text-[#2B170C]'
                }`}
              >
                Free Brews
              </button>
            </div>
          </div>

          {/* Interactive Selected Day Summary Strip */}
          <div className="mb-5 p-3.5 rounded-2xl bg-[#3B2012] text-[#FFF7EA] flex flex-wrap items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-[#F6C453] text-[#241208] text-xs font-extrabold">
                {activeDay.day}
              </span>
              <span className="text-xs font-semibold text-[#EAD3B5]">
                Peak Brew Rush: <strong className="text-white">{activeDay.peak}</strong>
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span>
                <strong className="text-[#F6C453]">{activeDay.stamps}</strong> stamps
              </span>
              <span>
                <strong className="text-amber-200">{activeDay.rewards}</strong> rewards
              </span>
            </div>
          </div>

          {/* Interactive Vertical Bars */}
          <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-44 pt-4">
            {WEEKLY_CAFE_DATA.map((item, idx) => {
              const value = item[chartMetric];
              const heightPct = Math.max(18, Math.round((value / maxChartValue) * 100));
              const isSelected = idx === selectedDayIdx;

              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  className="flex flex-col items-center justify-end h-full group cursor-pointer focus:outline-none"
                >
                  <span
                    className={`text-[10px] font-mono font-bold mb-1 transition-colors ${
                      isSelected ? 'text-[#9C521B]' : 'text-[#8C6447] group-hover:text-[#3B2012]'
                    }`}
                  >
                    {value}
                  </span>
                  <div className="w-full max-w-[42px] h-28 flex items-end bg-[#EEDCC4]/60 rounded-xl p-1">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-lg transition-all duration-300 ${
                        isSelected
                          ? 'bg-gradient-to-t from-[#8B4513] via-[#D9822B] to-[#F6C453] shadow-md'
                          : 'bg-gradient-to-t from-[#5A321B] to-[#C67D3B] opacity-75 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-2 text-xs font-bold ${
                      isSelected ? 'text-[#2B170C]' : 'text-[#7A5338]'
                    }`}
                  >
                    {item.day}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Baristas Leaderboard */}
        <div className="cafe-owner-card p-6 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#B45309] uppercase tracking-widest mb-1">
              Counter Leaderboard
            </div>
            <h3 className="font-cafe-display text-lg font-bold text-[#2B170C] mb-1">
              Top Baristas Today
            </h3>
            <p className="text-xs text-[#785238] mb-4">
              Active team members pouring loyalty stamps across branches.
            </p>

            <div className="space-y-4">
              {BARISTA_LEADERBOARD.map((barista, idx) => (
                <div key={barista.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3B2012] text-[#F6C453] text-[10px] font-extrabold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="font-bold text-[#2B170C]">{barista.name}</div>
                        <div className="text-[10px] text-[#7A5338]">{barista.branch}</div>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-[#9C521B]">
                      {barista.stampsToday} stamps
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EDD9BF] overflow-hidden">
                    <div
                      style={{ width: `${barista.share}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-[#8B4513] via-[#D9822B] to-[#F6C453]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/dashboard/staff"
            className="mt-5 w-full py-2.5 px-4 rounded-xl border border-[#D8B68E] bg-white/75 hover:bg-white text-xs font-bold text-[#4A2916] flex items-center justify-center gap-1.5 transition-all"
          >
            Manage Baristas &amp; Cashiers <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 5. Filterable Live Stamp Stream + Counter QR Standee */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity Ledger */}
        <div className="lg:col-span-2 cafe-owner-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFC3A2]/75 pb-4 mb-4">
            <div>
              <h2 className="font-cafe-display text-lg font-bold text-[#2B170C] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C67D3B]" /> Live In-Store Stamp &amp; Reward Stream
              </h2>
              <p className="text-xs text-[#785238] mt-0.5">
                Authorized barista &amp; cashier actions recorded in real-time.
              </p>
            </div>
            <Link
              to="/dashboard/audit"
              className="text-xs text-[#9C521B] font-bold hover:text-[#6B320A] hover:underline"
            >
              View Full Audit Log
            </Link>
          </div>

          {/* Branch Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            {['ALL', 'MG Road Main', 'Koramangala Hub'].map((branch) => (
              <button
                key={branch}
                type="button"
                onClick={() => setActivityFilter(branch)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  activityFilter === branch
                    ? 'bg-[#3B2012] text-[#F6C453] shadow-sm'
                    : 'bg-[#F2E2CC] text-[#6D472E] hover:bg-[#E7CFAF]'
                }`}
              >
                {branch === 'ALL' ? 'All Branches' : branch}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredActivities.map((act) => {
              const isReward = act.eventType === 'REWARD_REDEEMED';
              return (
                <div
                  key={act.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFFDF9]/80 border border-[#E5C9A8]/70 hover:border-[#C67D3B]/60 hover:bg-white transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl p-0.5 shadow-sm shrink-0 ${
                        isReward
                          ? 'bg-gradient-to-br from-[#FFE07D] to-[#D97706]'
                          : 'bg-gradient-to-br from-[#F6C453] via-[#E08A2E] to-[#9A4E17]'
                      }`}
                    >
                      <div className="w-full h-full bg-[#2A160B] rounded-[10px] flex items-center justify-center text-xs font-extrabold text-[#F6C453]">
                        {isReward ? <Gift className="w-4 h-4" /> : '+1'}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#2B170C] flex items-center gap-1.5">
                        <span>
                          {isReward
                            ? `Reward redeemed by ${act.customerName}`
                            : `Stamp awarded to ${act.customerName}`}
                        </span>
                        <Star className="w-3.5 h-3.5 text-[#E08A2E] fill-current hidden sm:inline" />
                      </div>
                      <div className="text-[11px] text-[#7A5338]">
                        Barista:{' '}
                        <span className="text-[#3E2112] font-semibold">
                          {act.issuedByUserName}
                        </span>{' '}
                        • Branch: {act.branchName || 'MG Road Main'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-[#F3E2CA] text-[#6B3F1F] text-[11px] font-mono font-semibold">
                      {act.createdAt}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Counter QR Standee Card */}
        <div className="cafe-owner-card p-6 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold text-[#B45309] uppercase tracking-widest mb-1">
              Front Counter Display
            </div>
            <h3 className="font-cafe-display text-xl font-bold text-[#2B170C] mb-2">
              Counter Poster Standee
            </h3>
            <p className="text-xs text-[#785238] mb-4 leading-relaxed">
              Place this QR display beside your espresso machine. Guests scan it to collect stamps and unlock free brews.
            </p>

            <div className="bg-gradient-to-b from-[#2B170C] to-[#3E2214] p-5 rounded-2xl text-center border border-[#D8A86C]/40 shadow-lg my-2">
              <div className="bg-[#FFF8EE] p-3 rounded-xl inline-block shadow-inner">
                <QRCodeSVG
                  value="http://localhost:5173/b/bliss-cafe"
                  size={148}
                  fgColor="#2B170C"
                  bgColor="#FFF8EE"
                  className="mx-auto"
                />
              </div>
              <div className="text-xs font-bold text-[#F6C453] mt-3">
                Scan to Collect Stamps
              </div>
              <div className="text-[10px] text-[#E6CEAE]">
                perkmitra.com/b/bliss-cafe
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowPrintModal(true)}
            className="w-full cafe-cta-btn py-3 text-xs font-extrabold mt-4 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print Table / Counter Standee
          </button>
        </div>
      </div>

      {/* Counter Standee Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 bg-[#180C06]/65 backdrop-blur-md flex items-center justify-center p-4">
          <div className="cafe-glass-card text-[#2B170C] rounded-3xl p-6 sm:p-8 max-w-md w-full text-center space-y-4 shadow-2xl">
            <div className="flex justify-center">
              <PerkMitraLogo size="md" variant="cafe-light" showTagline />
            </div>
            <div className="inline-flex px-3 py-1 bg-[#3B2012] text-[#F6C453] rounded-full text-xs font-bold tracking-wider">
              COUNTER DISPLAY STANDEE
            </div>
            <h2 className="font-cafe-display text-2xl font-bold tracking-tight text-[#2B170C]">
              Bliss Artisan Cafe
            </h2>
            <p className="text-sm font-semibold text-[#9C521B]">
              Collect {metrics.stampsRequired} Stamps. Get 1 Free Artisan Coffee!
            </p>

            <div className="p-6 bg-[#FFFDF8] rounded-2xl border-2 border-dashed border-[#C68B59] inline-block shadow-inner">
              <QRCodeSVG
                value="http://localhost:5173/b/bliss-cafe"
                size={200}
                fgColor="#2B170C"
                bgColor="#FFFDF8"
                className="mx-auto"
              />
            </div>

            <p className="text-xs text-[#785238]">
              Scan with your phone camera • No app download required!
            </p>

            <div className="grid grid-cols-2 gap-3 pt-3">
              <button
                onClick={() => setShowPrintModal(false)}
                className="px-4 py-2.5 rounded-xl border border-[#D8B68E] bg-white/60 text-[#5A3721] text-xs font-bold hover:bg-white cursor-pointer"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  window.print();
                  setShowPrintModal(false);
                }}
                className="cafe-cta-btn py-2.5 text-xs font-extrabold cursor-pointer"
              >
                Print Standee Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
