import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Users, Award, Gift, TrendingUp, 
  Printer, ArrowUpRight, Sparkles, Clock, Store
} from 'lucide-react';
import type { DashboardMetrics, StampEvent } from '../../types';
import { api } from '../../api/client';
import { PerkMitraLogo } from '../../components/common/PerkMitraLogo';

export const OwnerDashboardPage: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalCustomers: 1248,
    stampsIssuedThisMonth: 4890,
    rewardsRedeemedThisMonth: 342,
    activeCampaignName: 'Coffee Lovers VIP Perk',
    stampsRequired: 8,
    rewardDescription: '1 Free Artisan Coffee or Specialty Pastry'
  });

  const [activities, setActivities] = useState<StampEvent[]>([
    { id: '1', businessId: 'b-001', loyaltyCardId: 'c-1', customerName: 'Rahul Sharma', branchName: 'MG Road Main', issuedByUserName: 'Amit Cashier', eventType: 'ISSUED', stampDelta: 1, idempotencyKey: 'k1', createdAt: '10 mins ago' },
    { id: '2', businessId: 'b-001', loyaltyCardId: 'c-2', customerName: 'Priya Patel', branchName: 'MG Road Main', issuedByUserName: 'Neha Barista', eventType: 'ISSUED', stampDelta: 1, idempotencyKey: 'k2', createdAt: '25 mins ago' },
    { id: '3', businessId: 'b-001', loyaltyCardId: 'c-3', customerName: 'Vikram Mehta', branchName: 'Koramangala Hub', issuedByUserName: 'Amit Cashier', eventType: 'ISSUED', stampDelta: 1, idempotencyKey: 'k3', createdAt: '1 hour ago' },
    { id: '4', businessId: 'b-001', loyaltyCardId: 'c-4', customerName: 'Ananya Roy', branchName: 'MG Road Main', issuedByUserName: 'Neha Barista', eventType: 'ISSUED', stampDelta: 1, idempotencyKey: 'k4', createdAt: '2 hours ago' },
  ]);

  const [showPrintModal, setShowPrintModal] = useState(false);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Welcome Banner (Fresh Bright Light-Green & White) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glossy-green-card p-6 sm:p-7 rounded-3xl relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-56 h-56 bg-white/15 rounded-full blur-2xl pointer-events-none" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/25 text-white text-xs font-bold border border-white/30 mb-2">
            <Store className="w-3.5 h-3.5" /> Bliss Artisan Cafe & Bakery
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Business Owner Overview
          </h1>
          <p className="text-xs sm:text-sm text-emerald-50 mt-1">
            Tracking repeat customer growth, stamp volume, and reward claims in real-time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative">
          <button
            onClick={() => setShowPrintModal(true)}
            className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 border border-white/35 text-xs font-bold text-white flex items-center gap-2 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 text-amber-200" />
            Print Counter QR Standee
          </button>
          <Link
            to="/dashboard/campaign"
            className="glossy-gold-btn px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            Configure Campaign
          </Link>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glossy-card p-5 group hover:border-emerald-400 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Enrolled Customers</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-950 mt-3 font-mono">
            {metrics.totalCustomers.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14% new visitors this month
          </div>
        </div>

        <div className="glossy-card p-5 group hover:border-emerald-400 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Stamps Issued</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-950 mt-3 font-mono">
            {metrics.stampsIssuedThisMonth.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +22% repeat visits
          </div>
        </div>

        <div className="glossy-card p-5 group hover:border-amber-400 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Rewards Redeemed</span>
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Gift className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-amber-600 mt-3 font-mono">
            {metrics.rewardsRedeemedThisMonth.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            Delighted repeat guests
          </div>
        </div>

        <div className="glossy-card p-5 border-emerald-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-600">Active Program</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
              LIVE
            </span>
          </div>
          <div className="text-sm font-bold text-slate-900 mt-2 truncate">
            {metrics.activeCampaignName}
          </div>
          <div className="text-xs text-slate-600 mt-0.5">
            Collect <strong className="text-emerald-600">{metrics.stampsRequired} stamps</strong> for {metrics.rewardDescription}
          </div>
          <Link
            to="/dashboard/campaign"
            className="mt-3 inline-flex items-center text-xs text-emerald-600 font-bold hover:underline"
          >
            Edit Reward Rules <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
          </Link>
        </div>

      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Activity Ledger */}
        <div className="lg:col-span-2 glossy-card p-6">
          <div className="flex items-center justify-between border-b border-emerald-100 pb-4 mb-4">
            <div>
              <h2 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-500" /> Live In-Store Stamp & Reward Stream
              </h2>
              <p className="text-xs text-slate-500">
                Authorized staff actions recorded directly into tamper-proof audit ledger.
              </p>
            </div>
            <Link
              to="/dashboard/audit"
              className="text-xs text-emerald-600 font-bold hover:underline"
            >
              View Full Audit Log
            </Link>
          </div>

          <div className="space-y-3">
            {activities.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-100 hover:bg-emerald-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-emerald-400 p-0.5">
                    <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center text-xs font-extrabold text-emerald-600">
                      +1
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Stamp awarded to {act.customerName}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Staff: <span className="text-slate-800 font-semibold">{act.issuedByUserName}</span> • Branch: {act.branchName || 'MG Road'}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 font-mono">
                    {act.createdAt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Counter QR Standee Card */}
        <div className="glossy-card p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">
              Front Counter Display
            </div>
            <h3 className="text-lg font-bold text-emerald-950 mb-2">
              Print Counter Poster Standee
            </h3>
            <p className="text-xs text-slate-600 mb-4">
              Place this QR poster at your billing counter. Customers scan it with their phone camera to instantly join and view their digital card.
            </p>

            <div className="bg-emerald-50/70 p-4 rounded-2xl text-center border border-emerald-200 shadow-sm my-2">
              <QRCodeSVG
                value="http://localhost:5173/b/bliss-cafe"
                size={160}
                fgColor="#065F46"
                bgColor="#ECFDF5"
                className="mx-auto"
              />
              <div className="text-xs font-bold text-emerald-950 mt-2">
                Scan to Collect Stamps
              </div>
              <div className="text-[10px] text-emerald-700">
                perkmitra.com/b/bliss-cafe
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowPrintModal(true)}
            className="w-full glossy-primary-btn py-3 text-xs font-bold mt-4 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print Table / Counter Standee
          </button>
        </div>

      </div>

      {/* Counter Standee Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 bg-emerald-950/35 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center space-y-4 shadow-2xl border border-emerald-200">
            <div className="flex justify-center">
              <PerkMitraLogo size="md" showTagline />
            </div>
            <div className="inline-flex px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
              COUNTER DISPLAY STANDEE
            </div>
            <h2 className="text-2xl font-black tracking-tight text-emerald-900">
              Bliss Artisan Cafe
            </h2>
            <p className="text-sm font-semibold text-emerald-600">
              Collect 8 Stamps. Get 1 Free Artisan Coffee!
            </p>

            <div className="p-6 bg-emerald-50/60 rounded-2xl border-2 border-dashed border-emerald-300 inline-block">
              <QRCodeSVG
                value="http://localhost:5173/b/bliss-cafe"
                size={200}
                fgColor="#065F46"
                bgColor="#ECFDF5"
                className="mx-auto"
              />
            </div>

            <p className="text-xs text-slate-500">
              Scan with your phone camera • No app download required!
            </p>

            <div className="grid grid-cols-2 gap-3 pt-3">
              <button
                onClick={() => setShowPrintModal(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  window.print();
                  setShowPrintModal(false);
                }}
                className="glossy-primary-btn py-2.5 text-xs font-bold cursor-pointer"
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
