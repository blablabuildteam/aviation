"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { tools } from "@/lib/tools";

type Command = {
  id: string;
  label: string;
  description?: string;
  group: string;
  href?: string;
  action?: () => void;
  hint?: string;
  color?: string;
};

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightIndex, setHighlightIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Open on Cmd+K / Ctrl+K
  useEffect(() => {
    function down(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setHighlightIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const commands = useMemo<Command[]>(() => {
    const list: Command[] = [
      {
        id: "home",
        label: "Platform overview",
        description: "Return to AeroStack home",
        group: "Navigation",
        href: "/",
        hint: "↩",
        color: "#38bdf8",
      },
      ...tools.map((t) => ({
        id: `nav-${t.id}`,
        label: `Open ${t.name}`,
        description: t.tagline,
        group: "Tools",
        href: t.href,
        color: t.accent,
      })),
      {
        id: "cert-workspace",
        label: "Certify · Requirements tracker",
        description: "Browse all certification requirements",
        group: "Certify",
        href: "/certify",
        color: "#38bdf8",
      },
      {
        id: "cert-chat",
        label: "Certify · AI Assistant",
        description: "Ask questions about EASA / FAA regulations",
        group: "Certify",
        href: "/certify",
        color: "#38bdf8",
      },
      {
        id: "sus-dashboard",
        label: "Sustainability · Emissions dashboard",
        description: "CO₂, SAF and Scope 1/2/3 breakdown",
        group: "Sustainability",
        href: "/sustainability",
        color: "#34d399",
      },
      {
        id: "sus-mandate",
        label: "Sustainability · ReFuelEU mandate",
        description: "SAF blending trajectory 2025 → 2050",
        group: "Sustainability",
        href: "/sustainability",
        color: "#34d399",
      },
      {
        id: "sus-reports",
        label: "Sustainability · Reports",
        description: "CSRD, EU Taxonomy, ESG exports",
        group: "Sustainability",
        href: "/sustainability",
        color: "#34d399",
      },
      {
        id: "energy-dashboard",
        label: "Energy · Live flow dashboard",
        description: "Sources, storage and loads in real time",
        group: "Energy",
        href: "/energy",
        color: "#fbbf24",
      },
      {
        id: "energy-sim",
        label: "Energy · Scenario simulator",
        description: "Model peak load, grid stress and CO₂",
        group: "Energy",
        href: "/energy",
        color: "#fbbf24",
      },
      {
        id: "energy-compare",
        label: "Energy · Compare saved scenarios",
        description: "Side-by-side comparison with deltas",
        group: "Energy",
        href: "/energy",
        color: "#fbbf24",
      },
      {
        id: "energy-invest",
        label: "Energy · Investment plan",
        description: "CAPEX, ROI and funding sources",
        group: "Energy",
        href: "/energy",
        color: "#fbbf24",
      },
      {
        id: "github",
        label: "Open GitHub repository",
        description: "blablabuildteam/aviation",
        group: "Resources",
        action: () => window.open("https://github.com/blablabuildteam/aviation", "_blank"),
        hint: "↗",
      },
      {
        id: "vercel",
        label: "Open Vercel dashboard",
        description: "blablabuild/aviation",
        group: "Resources",
        action: () => window.open("https://vercel.com/blablabuild/aviation", "_blank"),
        hint: "↗",
      },
    ];
    return list;
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, Command[]>();
    filtered.forEach((c) => {
      if (!map.has(c.group)) map.set(c.group, []);
      map.get(c.group)!.push(c);
    });
    return Array.from(map.entries());
  }, [filtered]);

  function run(cmd: Command) {
    setOpen(false);
    if (cmd.action) cmd.action();
    else if (cmd.href) router.push(cmd.href as never);
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = filtered[highlightIndex];
      if (cmd) run(cmd);
    }
  }

  if (!open) return null;

  // build flat index for highlight tracking
  let flatIdx = -1;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center px-3 sm:px-4 pt-[8vh] sm:pt-[12vh] animate-fade-in"
      style={{ animationDuration: "0.15s" }}
      onClick={() => setOpen(false)}>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(5,9,18,0.7)", backdropFilter: "blur(6px)" }}
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl rounded-2xl border overflow-hidden animate-fade-up flex flex-col"
        style={{
          maxHeight: "calc(100vh - 8vh - 1rem)",
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-bright)",
          boxShadow: "0 32px 80px -24px rgba(0,0,0,0.7)",
          animationDuration: "0.2s",
        }}
      >
        {/* Search */}
        <div className="flex items-center gap-3 px-5 py-4 border-b"
          style={{ borderColor: "var(--border)" }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
            style={{ color: "var(--text-muted)" }}>
            <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setHighlightIndex(0);
            }}
            onKeyDown={handleKey}
            placeholder="Search commands, tools, regulations..."
            className="flex-1 bg-transparent outline-none text-base"
            style={{ color: "var(--text-primary)" }}
          />
          <span className="font-mono text-[10px] tracking-widest px-2 py-1 rounded border"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
            ESC
          </span>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto">
          {grouped.length === 0 ? (
            <div className="px-5 py-12 text-center"
              style={{ color: "var(--text-muted)" }}>
              <div className="text-sm mb-1">No results for &ldquo;{query}&rdquo;</div>
              <div className="font-mono text-[10px] tracking-widest">Try a different keyword</div>
            </div>
          ) : (
            grouped.map(([group, cmds]) => (
              <div key={group} className="py-2">
                <div className="px-5 py-1.5 label">{group}</div>
                {cmds.map((cmd) => {
                  flatIdx++;
                  const active = flatIdx === highlightIndex;
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => run(cmd)}
                      onMouseEnter={() => {
                        const idx = filtered.findIndex((c) => c.id === cmd.id);
                        if (idx >= 0) setHighlightIndex(idx);
                      }}
                      className="w-full flex items-center gap-3 px-5 py-2.5 text-left"
                      style={{
                        backgroundColor: active ? "var(--bg-elevated)" : "transparent",
                        borderLeft: `2px solid ${active && cmd.color ? cmd.color : "transparent"}`,
                        transition: "background-color 0.1s ease, border-color 0.1s ease",
                        cursor: "pointer",
                      }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cmd.color || "var(--text-muted)" }} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                          {cmd.label}
                        </div>
                        {cmd.description && (
                          <div className="text-xs truncate"
                            style={{ color: "var(--text-muted)" }}>
                            {cmd.description}
                          </div>
                        )}
                      </div>
                      {cmd.hint && (
                        <span className="font-mono text-[10px] tracking-widest px-1.5 py-0.5 rounded flex-shrink-0"
                          style={{
                            border: "1px solid var(--border)",
                            color: "var(--text-muted)",
                          }}>
                          {cmd.hint}
                        </span>
                      )}
                      {active && (
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"
                          style={{ color: cmd.color || "var(--text-secondary)" }}>
                          <path d="M3 2L7 5.5L3 9" stroke="currentColor"
                            strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 border-t flex items-center justify-between"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          <div className="flex items-center gap-3 font-mono text-[10px]"
            style={{ color: "var(--text-muted)" }}>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border" style={{ borderColor: "var(--border)" }}>↑↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border" style={{ borderColor: "var(--border)" }}>↵</kbd>
              Select
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-widest"
            style={{ color: "var(--text-faded)" }}>
            AEROSTACK / CMD-K
          </span>
        </div>
      </div>
    </div>
  );
}
