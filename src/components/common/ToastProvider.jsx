import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { LuCircleCheck, LuCircleAlert, LuInfo, LuX } from "react-icons/lu";
import { EASE_PREMIUM, MOTION_DURATION } from "../../utils/motionConfig";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = "success", duration = 3500) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => dismiss(id), duration);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon =
              toast.type === "error"
                ? LuCircleAlert
                : toast.type === "info"
                  ? LuInfo
                  : LuCircleCheck;
            const accent =
              toast.type === "error"
                ? "text-rose-400 border-rose-500/40"
                : toast.type === "info"
                  ? "text-[var(--accent-primary)] border-[var(--accent-primary)]/40"
                  : "text-[var(--accent-highlight)] border-[var(--accent-highlight)]/40";

            return (
              <Motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: MOTION_DURATION.modal, ease: EASE_PREMIUM }}
                className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border backdrop-blur-md ${accent}`}
                style={{ backgroundColor: "var(--bg-card)", color: "var(--text-primary)" }}
              >
                <Icon className="text-lg shrink-0" />
                <span className="text-sm font-medium flex-1">{toast.message}</span>
                <button
                  type="button"
                  onClick={() => dismiss(toast.id)}
                  aria-label="Dismiss notification"
                  className="p-1 rounded-md opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <LuX className="text-sm" />
                </button>
              </Motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}
