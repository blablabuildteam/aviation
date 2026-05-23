"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { tools, Tool } from "@/lib/tools";

export function ToolSwitcher({ current }: { current: Tool }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", key);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-2 py-1.5 rounded-md transition-colors w-full min-w-0"
        style={{
          backgroundColor: open ? "var(--bg-elevated)" : "transparent",
          border: `1px solid ${open ? "var(--border-bright)" : "transparent"}`,
          minHeight: 36,
        }}
      >
        <span
          className="font-mono text-[10px] tracking-[0.2em] uppercase px-1.5 py-0.5 rounded border flex-shrink-0"
          style={{
            color: current.accent,
            borderColor: current.accentBorder,
            backgroundColor: current.accentSoft,
          }}
        >
          T—{current.number}
        </span>
        <span
          className="text-sm font-semibold tracking-tight truncate flex-1 min-w-0 text-left"
          style={{ color: "var(--text-primary)" }}
        >
          {current.shortName || current.name}
        </span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
          className="transition-transform flex-shrink-0"
          style={{
            color: "var(--text-muted)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}>
          <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor"
            strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute top-full left-0 mt-2 w-[calc(100vw-1.5rem)] sm:w-[360px] max-w-[360px] rounded-xl border shadow-2xl z-50 overflow-hidden animate-fade-up"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-bright)",
            boxShadow: "0 24px 60px -12px rgba(0,0,0,0.6)",
            animationDuration: "0.18s",
          }}
        >
          <div className="px-4 py-3 border-b flex items-center justify-between"
            style={{ borderColor: "var(--border)" }}>
            <span className="label">Switch tool</span>
            <span className="font-mono text-[10px]"
              style={{ color: "var(--text-faded)" }}>
              ESC
            </span>
          </div>
          <div className="p-1.5">
            {tools.map((t) => {
              const active = t.id === current.id;
              return (
                <Link
                  key={t.id}
                  href={t.href}
                  onClick={() => setOpen(false)}
                  className="flex items-start gap-3 p-3 rounded-lg transition-colors group"
                  style={{
                    backgroundColor: active ? t.accentSoft : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (!active) e.currentTarget.style.backgroundColor = "var(--bg-secondary)";
                  }}
                  onMouseLeave={(e) => {
                    if (!active) e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <div className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center"
                    style={{
                      backgroundColor: t.accentSoft,
                      border: `1px solid ${t.accentBorder}`,
                    }}>
                    <ToolGlyph id={t.id} color={t.accent} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-semibold"
                        style={{ color: "var(--text-primary)" }}>
                        {t.name}
                      </span>
                      {active && (
                        <span className="font-mono text-[9px] tracking-widest uppercase px-1.5 py-0.5 rounded"
                          style={{
                            color: t.accent,
                            backgroundColor: t.accentSoft,
                          }}>
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs"
                      style={{ color: "var(--text-secondary)" }}>
                      {t.tagline}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest flex-shrink-0 mt-1"
                    style={{ color: t.accent }}>
                    T—{t.number}
                  </span>
                </Link>
              );
            })}
          </div>
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="px-4 py-3 border-t flex items-center justify-between text-sm transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
              backgroundColor: "var(--bg-secondary)",
            }}
          >
            <span>Back to platform overview</span>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5H11M7.5 3L11 6.5L7.5 10"
                stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}

function ToolGlyph({ id, color }: { id: string; color: string }) {
  if (id === "certify") return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 2L13.5 13H2.5L8 2Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="8" cy="8.5" r="1.2" fill={color} />
    </svg>
  );
  if (id === "sustainability") return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.4" />
      <path d="M8 4V8L10 10" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M9 2L4 9H8L7 14L12 7H8L9 2Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" fill={`${color}22`} />
    </svg>
  );
}
