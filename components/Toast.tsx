"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type ToastType = "success" | "error" | "info";

type Toast = {
  id: string;
  message: string;
  type: ToastType;
  description?: string;
};

type Ctx = {
  toast: (message: string, opts?: { type?: ToastType; description?: string }) => void;
};

const ToastCtx = createContext<Ctx | null>(null);

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback<Ctx["toast"]>((message, opts = {}) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, type: opts.type || "info", description: opts.description }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);

  return (
    <ToastCtx.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-[100] flex flex-col gap-2 pointer-events-none items-stretch sm:items-end">
        {toasts.map((t) => (
          <ToastItem key={t.id} t={t} onClose={() => setToasts((arr) => arr.filter((x) => x.id !== t.id))} />
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

function ToastItem({ t, onClose }: { t: Toast; onClose: () => void }) {
  const [exit, setExit] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setExit(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  const color = t.type === "success" ? "#34d399" : t.type === "error" ? "#f87171" : "#38bdf8";

  return (
    <div
      className="pointer-events-auto rounded-xl border shadow-2xl overflow-hidden w-full sm:min-w-[280px] sm:max-w-[400px] transition-all"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-bright)",
        boxShadow: "0 20px 40px -12px rgba(0,0,0,0.6)",
        transform: exit ? "translateX(20px)" : "translateX(0)",
        opacity: exit ? 0 : 1,
        animation: exit ? "" : "fade-up 0.25s cubic-bezier(0.2,0.8,0.2,1) forwards",
      }}
    >
      <div className="h-0.5" style={{ backgroundColor: color }} />
      <div className="px-4 py-3 flex items-start gap-3">
        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ backgroundColor: `${color}20`, border: `1px solid ${color}40` }}>
          {t.type === "success" && (
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M2 5.5L4.5 8L9 3" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {t.type === "error" && (
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M2 2L9 9M9 2L2 9" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
          {t.type === "info" && (
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <circle cx="5.5" cy="5.5" r="4" stroke={color} strokeWidth="1.4" />
              <path d="M5.5 4V8M5.5 2.5V3" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{t.message}</div>
          {t.description && (
            <div className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>{t.description}</div>
          )}
        </div>
        <button onClick={onClose}
          className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-colors"
          style={{ color: "var(--text-muted)" }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
