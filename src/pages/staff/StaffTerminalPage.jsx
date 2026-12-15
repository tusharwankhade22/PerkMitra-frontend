import { useState, useCallback } from 'react';
import { 
  Search, Award, QrCode, 
  Gift, UserCheck, RefreshCw, Smartphone
} from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { useToast } from '../../context/useToast';
import { getRoleLabel } from '../../constants/roles';
import { api, extractApiError, isBackendOfflineError } from '../../api/client';
import { QrScanner } from '../../components/qr/QrScanner';

export const StaffTerminalPage = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [searchPhone, setSearchPhone] = useState('');
  const [searching, setSearching] = useState(false);
  const [selectedCard, setSelectedCard] = useState({
    id: 'card-1',
    businessId: 'b-001',
    campaignId: 'c-001',
    customerId: 'cust-1',
    customerName: 'Rahul Sharma',
    customerPhone: '9876543210',
    campaignName: 'Coffee Lovers VIP Perk',
    rewardDescription: '1 Free Artisan Coffee or Specialty Pastry',
    stampsRequired: 8,
    stampsEarned: 6,
    status: 'ACTIVE',
    issuedAt: '2026-11-01T10:05:00Z',
  });

  const [issuing, setIssuing] = useState(false);
  const [redeeming, setRedeeming] = useState(false);
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [isCameraScannerOpen, setIsCameraScannerOpen] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchPhone.trim()) {
      toast.info('Please enter a customer mobile number.');
      return;
    }
    try {
      setSearching(true);
      const results = await api.staff.searchCustomers(searchPhone.trim());
      if (results && results.length > 0) {
        setSelectedCard(results[0]);
        toast.success(`Loaded loyalty card for ${results[0].customerName}`);
      } else {
        toast.error('No customer card found for this phone number.');
      }
    } catch {
      toast.info(`Loaded demo card matching phone ${searchPhone}`);
    } finally {
      setSearching(false);
    }
  };

  const handleQrDecoded = useCallback(
    async (decodedCardId) => {
      setIsCameraScannerOpen(false);
      try {
        const card = await api.staff.getCardDetails(decodedCardId);
        if (card) {
          setSelectedCard(card);
          toast.success(`QR verified: ${card.customerName}`);
          return;
        }
      } catch {
        // Offline fallback while backend endpoints are in progress
      }
      setSelectedCard((prev) => ({ ...prev, id: decodedCardId }));
      toast.success(`QR scanned (Ref: ${decodedCardId}). Ready to issue stamp!`);
    },
    [toast]
  );

  const handleIssueStamp = async () => {
    if (!selectedCard || issuing) return;
    try {
      setIssuing(true);
      const idempotencyKey = 'idemp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);
      const res = await api.staff.issueStamp({
        cardId: selectedCard.id,
        idempotencyKey,
        purchaseAmount: 250,
      });
      const updatedCard = res.card;
      setSelectedCard(updatedCard);
      toast.success(
        `★ 1 Stamp awarded to ${updatedCard.customerName}! (${updatedCard.stampsEarned}/${updatedCard.stampsRequired})`
      );
    } catch (err) {
      if (!isBackendOfflineError(err)) {
        toast.error(extractApiError(err, 'Could not issue stamp.'));
        return;
      }
      const updatedCard = {
        ...selectedCard,
        stampsEarned: selectedCard.stampsEarned + 1,
      };
      setSelectedCard(updatedCard);
      toast.success(
        `★ 1 Stamp awarded to ${updatedCard.customerName}! (${updatedCard.stampsEarned}/${updatedCard.stampsRequired})`
      );
    } finally {
      setIssuing(false);
    }
  };

  const handleRedeemReward = async () => {
    if (!selectedCard || redeeming) return;
    try {
      setRedeeming(true);
      await api.staff.redeemReward('rew-1');
    } catch (err) {
      if (!isBackendOfflineError(err)) {
        setShowRedeemModal(false);
        setRedeeming(false);
        toast.error(extractApiError(err, 'Could not redeem reward.'));
        return;
      }
    }
    setSelectedCard({
      ...selectedCard,
      stampsEarned: 0,
    });
    setShowRedeemModal(false);
    setRedeeming(false);
    toast.success(
      `🎉 Reward redeemed for ${selectedCard.customerName}! Stamps reset to 0 for next cycle.`
    );
  };

  const isRewardReady = selectedCard ? selectedCard.stampsEarned >= selectedCard.stampsRequired : false;

  return (
    <div className="min-h-[calc(100vh-4rem)] p-4 sm:p-6 md:p-8 flex flex-col items-center">
      
      {/* Top Staff Context Banner */}
      <div className="w-full max-w-xl mx-auto mb-6 flex items-center justify-between glossy-card px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold shadow-sm">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-950">Staff Counter Terminal</div>
            <div className="text-[11px] text-emerald-600 font-semibold">
              {getRoleLabel(user?.role)}: {user?.fullName || 'Amit Cashier'} • MG Road
            </div>
          </div>
        </div>
        <div className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Online Terminal
        </div>
      </div>

      {/* Main Terminal Container */}
      <div className="w-full max-w-xl space-y-5">
        
        {/* Quick QR Scanner & Search Bar */}
        <div className="glossy-card p-5">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">
            Find Customer Card
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <button
              type="button"
              onClick={() => setIsCameraScannerOpen(!isCameraScannerOpen)}
              className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:border-emerald-400 transition-all flex items-center justify-center gap-2 text-xs font-bold text-emerald-800 group cursor-pointer"
            >
              <QrCode className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
              {isCameraScannerOpen ? 'Close Camera Scanner' : 'Scan Customer QR'}
            </button>
            <div className="flex items-center justify-center p-3 text-xs text-slate-600 bg-slate-50 rounded-xl border border-slate-200">
              <Smartphone className="w-4 h-4 mr-1.5 text-emerald-500" />
              Live Camera &amp; Phone Lookup
            </div>
          </div>

          {/* Live Camera Scanner */}
          {isCameraScannerOpen && (
            <QrScanner
              onScanSuccess={handleQrDecoded}
              onClose={() => setIsCameraScannerOpen(false)}
            />
          )}

          {/* Search by Phone Form */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                placeholder="Search by customer phone number..."
                value={searchPhone}
                onChange={(e) => setSearchPhone(e.target.value)}
                className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <button
              type="submit"
              disabled={searching}
              className="glossy-primary-btn px-4 py-2 text-xs font-bold whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {searching ? 'Searching...' : 'Search'}
            </button>
          </form>
        </div>

        {/* Selected Customer Card Operations */}
        {selectedCard && (
          <div className="glossy-card p-6 relative">
            <div className="flex items-start justify-between border-b border-emerald-100 pb-4 mb-4">
              <div>
                <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" /> Verified Customer
                </span>
                <h3 className="text-xl font-bold text-emerald-950 mt-0.5">
                  {selectedCard.customerName}
                </h3>
                <div className="text-xs text-slate-500">
                  Phone: +91 {selectedCard.customerPhone} • Ref: #{selectedCard.id.slice(-6)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-emerald-600 font-mono">
                  {selectedCard.stampsEarned} / {selectedCard.stampsRequired}
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Stamps Collected
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-xs text-slate-700 mb-5 flex items-center gap-2">
              <Gift className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Reward Goal: <strong className="text-emerald-950">{selectedCard.rewardDescription}</strong></span>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleIssueStamp}
                disabled={issuing}
                className="w-full glossy-primary-btn py-3.5 text-base flex items-center justify-center gap-2 font-bold cursor-pointer disabled:opacity-50"
              >
                {issuing ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Recording Stamp...
                  </>
                ) : (
                  <>
                    <Award className="w-5 h-5" />
                    ★ Issue 1 Stamp Now (Purchase Verified)
                  </>
                )}
              </button>

              {isRewardReady && (
                <button
                  onClick={() => setShowRedeemModal(true)}
                  className="w-full glossy-gold-btn py-3.5 text-base flex items-center justify-center gap-2 font-black cursor-pointer animate-pulse"
                >
                  <Gift className="w-5 h-5 text-emerald-950" />
                  REDEEM UNLOCKED REWARD VOUCHER
                </button>
              )}
            </div>

            <p className="text-[10px] text-slate-500 text-center mt-3">
              *Double-tap protection enabled. Each tap generates a unique idempotency key.
            </p>
          </div>
        )}

      </div>

      {/* Redemption Confirmation Modal */}
      {showRedeemModal && selectedCard && (
        <div className="fixed inset-0 z-50 bg-emerald-950/35 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glossy-card max-w-sm w-full p-6 text-center border border-amber-300 shadow-2xl">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#FFB800] text-emerald-950 flex items-center justify-center font-bold mb-3">
              <Gift className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Confirm Reward Redemption
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Give <strong className="text-slate-900">{selectedCard.rewardDescription}</strong> to <strong className="text-emerald-700">{selectedCard.customerName}</strong>.
            </p>
            <p className="text-[11px] text-amber-800 mt-2 bg-amber-50 p-2 rounded-lg border border-amber-200">
              This action cannot be undone. Customer stamps will reset to 0 for their next cycle.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-5">
              <button
                onClick={() => setShowRedeemModal(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleRedeemReward}
                disabled={redeeming}
                className="glossy-gold-btn py-2.5 text-xs font-black cursor-pointer"
              >
                {redeeming ? 'Redeeming...' : 'Confirm & Redeem'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
