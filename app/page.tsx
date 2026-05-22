"use client";

import Link from "next/link";

const tools = [
  {
    id: "certify",
    href: "/certify",
    label: "TOOL — 01",
    name: "Certification Copilot",
    tagline: "AI-powered aviation compliance",
    description:
      "Parse regulations, detect compliance gaps and track certification requirements across EASA and national authorities — in one workspace.",
    features: ["Regulation Parser", "Gap Detection", "Requirements Tracker", "AI Chat Assistant"],
    accent: "#0ea5e9",
    accentDim: "rgba(14,165,233,0.08)",
    accentBorder: "rgba(14,165,233,0.2)",
    status: "beta",
    statusColor: "#0ea5e9",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20L14 4L24 20H4Z" stroke="#0ea5e9" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 20V24M19 20V24" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="14" cy="13" r="2" fill="#0ea5e9" />
      </svg>
    ),
  },
  {
    id: "sustainability",
    href: "/sustainability",
    label: "TOOL — 02",
    name: "Sustainability OS",
    tagline: "Aviation ESG & emissions cockpit",
    description:
      "Central sustainability cockpit for airlines, airports and ground handlers. Track emissions, SAF usage and auto-generate CSRD and EU-taxonomy reports.",
    features: ["Emissions Dashboard", "SAF Tracking", "Automated Reporting", "Data Integration"],
    accent: "#10b981",
    accentDim: "rgba(16,185,129,0.08)",
    accentBorder: "rgba(16,185,129,0.2)",
    status: "beta",
    statusColor: "#10b981",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="#10b981" strokeWidth="1.5" />
        <path d="M14 8V14L18 17" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 14H6M22 14H19" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "energy",
    href: "/energy",
    label: "TOOL — 03",
    name: "Energy Digital Twin",
    tagline: "Airport energy infrastructure simulator",
    description:
      "Model electric aircraft charging loads, hydrogen production and grid capacity. Simulate scenarios and plan infrastructure investments with full ROI analysis.",
    features: ["Energy Flow Dashboard", "Scenario Simulator", "Smart Charging Engine", "Investment Planner"],
    accent: "#f59e0b",
    accentDim: "rgba(245,158,11,0.08)",
    accentBorder: "rgba(245,158,11,0.2)",
    status: "beta",
    statusColor: "#f59e0b",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M15 4L7 16H14L13 24L21 12H14L15 4Z" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-radar" style={{ backgroundColor: "var(--bg-primary)" }}>

      {/* Top nav */}
      <nav className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full animate-pulse-dot" style={{ backgroundColor: "var(--accent-blue)" }} />
            <span className="font-mono text-sm tracking-widest" style={{ color: "var(--text-secondary)" }}>
              AEROSTACK
            </span>
          </div>
          <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
            v0.1.0 — PROTOTYPE
          </span>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-20">

        {/* Hero */}
        <div className="mb-20 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-8"
            style={{ borderColor: "var(--border-bright)", backgroundColor: "var(--bg-card)" }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--accent-cyan)" }} />
            <span className="font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
              Aviation Intelligence Platform
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-none"
            style={{ color: "var(--text-primary)" }}>
            Three tools.<br />
            <span style={{
              background: "linear-gradient(135deg, var(--accent-blue), var(--accent-cyan))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              One platform.
            </span>
          </h1>

          <p className="text-lg max-w-xl" style={{ color: "var(--text-secondary)", lineHeight: "1.7" }}>
            Purpose-built tools for the aviation sector — from regulatory compliance to sustainability reporting
            and energy infrastructure planning.
          </p>
        </div>

        {/* Tool cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {tools.map((tool, i) => (
            <Link
              key={tool.id}
              href={tool.href}
              className="tool-card block rounded-xl border p-6 group"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border)",
                animationDelay: `${i * 0.1}s`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = tool.accentBorder;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${tool.accentDim}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="p-2 rounded-lg" style={{ backgroundColor: tool.accentDim }}>
                  {tool.icon}
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tool.statusColor }} />
                  <span className="status-badge" style={{ color: tool.statusColor }}>
                    {tool.status}
                  </span>
                </div>
              </div>

              {/* Label */}
              <div className="font-mono text-xs mb-2" style={{ color: "var(--text-muted)" }}>
                {tool.label}
              </div>

              {/* Name */}
              <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
                {tool.name}
              </h2>
              <p className="text-sm mb-4" style={{ color: tool.accent, fontWeight: 500 }}>
                {tool.tagline}
              </p>

              {/* Description */}
              <p className="text-sm mb-6" style={{ color: "var(--text-secondary)", lineHeight: "1.65" }}>
                {tool.description}
              </p>

              {/* Features */}
              <ul className="space-y-1.5 mb-6">
                {tool.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                    <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: tool.accent }} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all"
                style={{ color: tool.accent }}>
                Open tool
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7H12M8 3L12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t flex items-center justify-between"
          style={{ borderColor: "var(--border)" }}>
          <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
            AEROSTACK — AVIATION INTELLIGENCE
          </span>
          <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
            MVP PROTOTYPE
          </span>
        </div>
      </div>
    </main>
  );
}
