import { useState, useCallback, useMemo } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { ToastContext } from './toastContextDef';

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (type, message, duration = 4000) => {
      const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
      setToasts((prev) => [...prev, { id, type, message }]);
      if (duration > 0) {
        setTimeout(() => {
          dismiss(id);
        }, duration);
      }
      return id;
    },
    [dismiss]
  );

  const toast = useMemo(
    () => ({
      success: (msg, duration) => show('success', msg, duration),
      error: (msg, duration) => show('error', msg, duration),
      info: (msg, duration) => show('info', msg, duration),
      dismiss,
    }),
    [show, dismiss]
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}

      {/* Floating Toast Container */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100%-2rem)] pointer-events-none"
      >
        {toasts.map((item) => {
          const styles =
            item.type === 'success'
              ? 'bg-white border-emerald-300 text-emerald-950 shadow-emerald-500/15'
              : item.type === 'error'
                ? 'bg-white border-red-300 text-red-900 shadow-red-500/15'
                : 'bg-white border-amber-300 text-amber-950 shadow-amber-500/15';

          const Icon =
            item.type === 'success'
              ? CheckCircle2
              : item.type === 'error'
                ? AlertCircle
                : Info;

          const iconColor =
            item.type === 'success'
              ? 'text-emerald-500'
              : item.type === 'error'
                ? 'text-red-500'
                : 'text-[#FFB800]';

          return (
            <div
              key={item.id}
              className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-2xl border shadow-xl backdrop-blur-md animate-fade-slide-in ${styles}`}
            >
              <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
              <p className="text-xs font-bold leading-snug flex-1">{item.message}</p>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Close notification"
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
