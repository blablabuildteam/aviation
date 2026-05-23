"use client";

import Link from "next/link";
import { Tool } from "@/lib/tools";
import { ToolSwitcher } from "./ToolSwitcher";

export function ToolNav({ tool }: { tool: Tool }) {
  function openPalette() {
    const ev = new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true });
    window.dispatchEvent(ev);
  }

  return (
    <nav
      className="border-b sticky top-0 z-20 backdrop-blur-xl"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "rgba(5,9,18,0.85)",
      }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
          <Link
            href="/"
            className="flex items-center gap-2 group flex-shrink-0"
            style={{ color: "var(--text-secondary)" }}
            aria-label="AeroStack home"
          >
            <div className="w-7 h-7 flex items-center justify-center rounded-lg flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, rgba(56,189,248,0.15), rgba(34,211,238,0.05))",
                border: "1px solid rgba(56,189,248,0.25)",
              }}>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M7 1L11.5 11H2.5L7 1Z" fill="#38bdf8" />
                <path d="M7 5L9.5 11H4.5L7 5Z" fill="#0a1322" />
              </svg>
            </div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase hidden lg:inline">
              AeroStack
            </span>
          </Link>
          <div className="w-px h-4 flex-shrink-0" style={{ backgroundColor: "var(--border)" }} />
          <div className="min-w-0 flex-1">
            <ToolSwitcher current={tool} />
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded border"
            style={{ borderColor: "var(--border)" }}>
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ backgroundColor: tool.accent }}
            />
            <span
              className="font-mono text-[10px] tracking-[0.2em] uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              {tool.status}
            </span>
          </div>
          {/* Desktop search */}
          <button
            onClick={openPalette}
            className="hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-md border transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-muted)",
              backgroundColor: "var(--bg-secondary)",
              minHeight: 36,
            }}>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M9.5 9.5L12 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Search</span>
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border"
              style={{ borderColor: "var(--border)" }}>⌘K</span>
          </button>
          {/* Mobile search icon */}
          <button
            onClick={openPalette}
            aria-label="Open command palette"
            className="md:hidden flex items-center justify-center rounded-md border"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
              backgroundColor: "var(--bg-secondary)",
              width: 36,
              height: 36,
            }}>
            <svg width="15" height="15" viewBox="0 0 14 14" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M9.5 9.5L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
