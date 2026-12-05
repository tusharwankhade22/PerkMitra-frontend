import { useEffect, useId, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, X, AlertCircle } from 'lucide-react';

export const QrScanner = ({ onScanSuccess, onClose }) => {
  const rawId = useId().replace(/:/g, '');
  const elementId = `perkmitra-qr-reader-${rawId}`;
  const scannerRef = useRef(null);
  const [cameraError, setCameraError] = useState(null);
  const [starting, setStarting] = useState(true);
  const [manualCardId, setManualCardId] = useState('');

  useEffect(() => {
    let isMounted = true;
    const html5QrCode = new Html5Qrcode(elementId);
    scannerRef.current = html5QrCode;

    async function startCamera() {
      try {
        setStarting(true);
        setCameraError(null);
        await html5QrCode.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 220, height: 220 } },
          (decodedText) => {
            if (!isMounted) return;
            html5QrCode
              .stop()
              .then(() => html5QrCode.clear())
              .catch(() => {});
            onScanSuccess(decodedText);
          },
          () => {
            // Ignore per-frame decode misses while scanning
          }
        );
        if (isMounted) setStarting(false);
      } catch (err) {
        if (!isMounted) return;
        setStarting(false);
        setCameraError(
          err instanceof Error
            ? err.message
            : 'Camera access denied or no camera available on this device.'
        );
      }
    }

    startCamera();

    return () => {
      isMounted = false;
      if (scannerRef.current) {
        scannerRef.current
          .stop()
          .then(() => scannerRef.current?.clear())
          .catch(() => {
            try {
              scannerRef.current?.clear();
            } catch {
              // Ignore cleanup errors if scanner did not start
            }
          });
      }
    };
  }, [elementId, onScanSuccess]);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualCardId.trim()) return;
    onScanSuccess(manualCardId.trim());
  };

  return (
    <div className="mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
          <Camera className="w-4 h-4 text-emerald-600" />
          Live Camera QR Scanner
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center gap-1 cursor-pointer"
        >
          <X className="w-4 h-4" /> Close
        </button>
      </div>

      {starting && !cameraError && (
        <div className="text-xs text-emerald-700 font-medium text-center py-2">
          Starting camera... Allow browser camera permission if prompted.
        </div>
      )}

      {cameraError ? (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-2">
          <div className="flex items-start gap-2 font-semibold">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{cameraError}</span>
          </div>
          <p className="text-[11px] text-amber-800">
            You can enter a Card ID below or use phone number search.
          </p>
        </div>
      ) : (
        <div
          id={elementId}
          className="w-full max-w-xs mx-auto rounded-xl overflow-hidden border-2 border-emerald-400 bg-white min-h-[220px]"
        />
      )}

      {/* Manual Card ID Fallback */}
      <form onSubmit={handleManualSubmit} className="flex gap-2 pt-1">
        <input
          type="text"
          value={manualCardId}
          onChange={(e) => setManualCardId(e.target.value)}
          placeholder="Or paste Card Ref ID (e.g. card-1)"
          className="flex-1 bg-white border border-emerald-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          className="px-3.5 py-2 rounded-xl bg-[#FFB800] text-emerald-950 text-xs font-bold cursor-pointer"
        >
          Load Card
        </button>
      </form>
    </div>
  );
};
