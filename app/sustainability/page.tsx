"use client";

import Link from "next/link";
import { useState } from "react";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const co2Data = [4820, 5100, 4650, 4390, 4180, 3940];
const safData = [180, 210, 290, 340, 410, 490];
const maxCo2 = Math.max(...co2Data);

const safSuppliers = [
  { name: "Neste MY SAF", volume: 490, cert: "ISCC+", blend: "10%", status: "active" },
  { name: "SkyNRG DS", volume: 320, cert: "RSB", blend: "8%", status: "active" },
  { name: "TotalEnergies SAF", volume: 180, cert: "ISCC EU", blend: "5%", status: "pending" },
];

const reports = [
  { name: "CSRD Annual Report 2025", type: "CSRD", status: "ready", date: "May 2026" },
  { name: "EU Taxonomy Disclosure", type: "EU-TAX", status: "ready", date: "May 2026" },
  { name: "Scope 3 Emissions Q1", type: "ESG", status: "generating", date: "May 2026" },
  { name: "SAF Compliance Certificate", type: "SAF", status: "ready", date: "Apr 2026" },
];

export default function SustainabilityPage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "saf" | "reports">("dashboard");

  const totalCO2 = co2Data[co2Data.length - 1];
  const prevCO2 = co2Data[co2Data.length - 2];
  const co2Change = (((totalCO2 - prevCO2) / prevCO2) * 100).toFixed(1);
  const totalSAF = safData[safData.length - 1];

  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--bg-primary)" }}>
      {/* Nav */}
      <nav className="border-b sticky top-0 z-10 backdrop-blur-md"
        style={{ borderColor: "var(--border)", backgroundColor: "rgba(6,11,20,0.9)" }}>
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-mono text-xs hover:opacity-70 transition-opacity"
              style={{ color: "var(--text-muted)" }}>
              ← AEROSTACK
            </Link>
            <div className="w-px h-4" style={{ backgroundColor: "var(--border)" }} />
            <span className="font-mono text-xs" style={{ color: "#10b981" }}>
              SUSTAINABILITY OS
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ backgroundColor: "#10b981" }} />
            <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>BETA</span>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold mb-2" style={{ color: "var(--text-primary)" }}>
            Sustainability Cockpit
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Realtime emissions tracking, SAF management and automated CSRD & EU-taxonomy reporting.
          </p>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "CO₂ This Month (t)", value: totalCO2.toLocaleString(), change: co2Change, unit: "vs last month", positive: false },
            { label: "SAF Volume (t)", value: totalSAF.toString(), change: "+19.5%", unit: "vs last month", positive: true },
            { label: "SAF Blend Avg", value: "8.2%", change: "+1.1%", unit: "vs last month", positive: true },
            { label: "Reduction vs 2019", value: "−18.3%", change: "on track", unit: "2030 target −45%", positive: true },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl border p-4"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>{kpi.label}</div>
              <div className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)", fontFamily: "IBM Plex Mono" }}>
                {kpi.value}
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-medium" style={{ color: kpi.positive ? "#10b981" : "#f59e0b" }}>
                  {kpi.change}
                </span>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{kpi.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b" style={{ borderColor: "var(--border)" }}>
          {(["dashboard", "saf", "reports"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2.5 text-xs font-medium font-mono tracking-widest uppercase transition-colors"
              style={{
                color: activeTab === tab ? "#10b981" : "var(--text-muted)",
                borderBottom: activeTab === tab ? "1px solid #10b981" : "1px solid transparent",
                marginBottom: "-1px",
              }}
            >
              {tab === "dashboard" ? "Emissions" : tab === "saf" ? "SAF Tracking" : "Reports"}
            </button>
          ))}
        </div>

        {/* Emissions tab */}
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-3 gap-5">
            {/* CO2 chart */}
            <div className="col-span-2 rounded-xl border p-5"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                  CO₂ EMISSIONS (TONNES) — 2026
                </span>
                <span className="status-badge px-2 py-0.5 rounded"
                  style={{ color: "#10b981", backgroundColor: "rgba(16,185,129,0.1)" }}>
                  TRENDING DOWN
                </span>
              </div>
              {/* Bar chart */}
              <div className="flex items-end gap-3 h-36">
                {co2Data.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                      {(val / 1000).toFixed(1)}k
                    </span>
                    <div className="w-full rounded-t-md transition-all" style={{
                      height: `${(val / maxCo2) * 100}px`,
                      backgroundColor: i === co2Data.length - 1 ? "#10b981" : "rgba(16,185,129,0.25)",
                    }} />
                    <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                      {months[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scope breakdown */}
            <div className="rounded-xl border p-5"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="font-mono text-xs mb-5" style={{ color: "var(--text-muted)" }}>
                SCOPE BREAKDOWN — MAY
              </div>
              <div className="space-y-4">
                {[
                  { scope: "Scope 1", label: "Direct operations", value: 1840, pct: 47, color: "#10b981" },
                  { scope: "Scope 2", label: "Purchased energy", value: 620, pct: 16, color: "#06b6d4" },
                  { scope: "Scope 3", label: "Value chain", value: 1480, pct: 37, color: "#f59e0b" },
                ].map((s) => (
                  <div key={s.scope}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <span className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>{s.scope}</span>
                        <span className="text-xs ml-2" style={{ color: "var(--text-muted)" }}>{s.label}</span>
                      </div>
                      <span className="font-mono text-xs" style={{ color: s.color }}>{s.value}t</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ backgroundColor: "var(--bg-secondary)" }}>
                      <div className="h-full rounded-full" style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>2030 REDUCTION TARGET</div>
                <div className="h-2 rounded-full mb-1" style={{ backgroundColor: "var(--bg-secondary)" }}>
                  <div className="h-full rounded-full" style={{ width: "41%", backgroundColor: "#10b981" }} />
                </div>
                <div className="flex justify-between">
                  <span className="font-mono text-xs" style={{ color: "#10b981" }}>18.3% achieved</span>
                  <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>45% target</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SAF tab */}
        {activeTab === "saf" && (
          <div className="rounded-xl border overflow-hidden"
            style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="px-5 py-3 border-b" style={{ borderColor: "var(--border)" }}>
              <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                SAF SUPPLIERS & CERTIFICATES
              </span>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {safSuppliers.map((s) => (
                <div key={s.name} className="px-5 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex-1">
                    <div className="text-sm font-medium mb-0.5" style={{ color: "var(--text-primary)" }}>{s.name}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>Blend: {s.blend}</div>
                  </div>
                  <div className="text-center">
                    <div className="font-mono text-sm font-bold" style={{ color: "#10b981" }}>{s.volume}t</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>volume</div>
                  </div>
                  <div className="px-2 py-0.5 rounded font-mono text-xs"
                    style={{ backgroundColor: "rgba(6,182,212,0.1)", color: "#06b6d4", border: "1px solid rgba(6,182,212,0.2)" }}>
                    {s.cert}
                  </div>
                  <div className="px-2 py-0.5 rounded status-badge"
                    style={{
                      color: s.status === "active" ? "#10b981" : "#f59e0b",
                      backgroundColor: s.status === "active" ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
                    }}>
                    {s.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reports tab */}
        {activeTab === "reports" && (
          <div className="rounded-xl border overflow-hidden"
            style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="px-5 py-3 border-b flex items-center justify-between"
              style={{ borderColor: "var(--border)" }}>
              <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                AUTOMATED REPORTS
              </span>
              <button className="px-3 py-1 rounded-md text-xs font-medium"
                style={{ backgroundColor: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}>
                Generate new report
              </button>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {reports.map((r) => (
                <div key={r.name} className="px-5 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex-1">
                    <div className="text-sm font-medium mb-0.5" style={{ color: "var(--text-primary)" }}>{r.name}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{r.date}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded font-mono text-xs"
                    style={{ backgroundColor: "rgba(14,165,233,0.1)", color: "var(--accent-blue)", border: "1px solid rgba(14,165,233,0.2)" }}>
                    {r.type}
                  </span>
                  <div className="flex items-center gap-2">
                    {r.status === "generating" ? (
                      <span className="status-badge" style={{ color: "#f59e0b" }}>Generating...</span>
                    ) : (
                      <button className="px-3 py-1 rounded text-xs font-medium"
                        style={{ backgroundColor: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}>
                        Download
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
