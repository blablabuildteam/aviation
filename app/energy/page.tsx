"use client";

import Link from "next/link";
import { useState } from "react";

const energyNodes = [
  { id: "grid", label: "Grid", value: "12.4 MW", color: "#f59e0b", x: 10, type: "source" },
  { id: "solar", label: "Solar PV", value: "3.2 MW", color: "#10b981", x: 10, type: "source" },
  { id: "battery", label: "Battery", value: "8.0 MWh", color: "#06b6d4", x: 50, type: "storage" },
  { id: "chargers", label: "Chargers", value: "6.8 MW", color: "#0ea5e9", x: 90, type: "load" },
  { id: "terminal", label: "Terminal", value: "3.1 MW", color: "#8b5cf6", x: 90, type: "load" },
  { id: "apron", label: "Apron Ops", value: "2.3 MW", color: "#ec4899", x: 90, type: "load" },
];

const scenarios = [
  {
    id: "current",
    label: "Current State",
    aircraft: 0,
    chargers: 8,
    solar: 3.2,
    battery: 8,
    peakLoad: 15.5,
    gridStress: 42,
    cost: "€ 2.1M/yr",
    co2: "4,800 t",
  },
  {
    id: "2027",
    label: "2027 — 10 Electric Aircraft",
    aircraft: 10,
    chargers: 20,
    solar: 6.0,
    battery: 24,
    peakLoad: 28.4,
    gridStress: 68,
    cost: "€ 3.8M/yr",
    co2: "2,900 t",
  },
  {
    id: "2030",
    label: "2030 — Full Electrification",
    aircraft: 45,
    chargers: 60,
    solar: 12.0,
    battery: 80,
    peakLoad: 62.0,
    gridStress: 94,
    cost: "€ 6.2M/yr",
    co2: "1,100 t",
  },
];

const investments = [
  { item: "EV Charger Infrastructure (60 units)", capex: "€ 4.2M", roi: "6.2 yr", impact: "high" },
  { item: "Battery Storage Expansion (80 MWh)", capex: "€ 8.5M", roi: "9.1 yr", impact: "high" },
  { item: "Solar PV Array (8.8 MW additional)", capex: "€ 3.1M", roi: "7.4 yr", impact: "medium" },
  { item: "Grid Connection Upgrade (50 MW)", capex: "€ 12.0M", roi: "14.0 yr", impact: "critical" },
];

export default function EnergyPage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "simulator" | "investments">("dashboard");
  const [selectedScenario, setSelectedScenario] = useState("current");

  const scenario = scenarios.find((s) => s.id === selectedScenario) || scenarios[0];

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
            <span className="font-mono text-xs" style={{ color: "#f59e0b" }}>
              ENERGY DIGITAL TWIN
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ backgroundColor: "#f59e0b" }} />
            <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>BETA</span>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold mb-2" style={{ color: "var(--text-primary)" }}>
            Airport Energy Digital Twin
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Simulate energy flows, model electric aircraft charging loads and plan infrastructure investments.
          </p>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Current Load", value: "15.5 MW", color: "#f59e0b" },
            { label: "Grid Stress", value: "42%", color: "#10b981" },
            { label: "Battery SoC", value: "73%", color: "#06b6d4" },
            { label: "Active Chargers", value: "8 / 8", color: "#0ea5e9" },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl border p-4"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>{kpi.label}</div>
              <div className="text-2xl font-bold" style={{ color: kpi.color, fontFamily: "IBM Plex Mono" }}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b" style={{ borderColor: "var(--border)" }}>
          {(["dashboard", "simulator", "investments"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2.5 text-xs font-medium font-mono tracking-widest uppercase transition-colors"
              style={{
                color: activeTab === tab ? "#f59e0b" : "var(--text-muted)",
                borderBottom: activeTab === tab ? "1px solid #f59e0b" : "1px solid transparent",
                marginBottom: "-1px",
              }}
            >
              {tab === "dashboard" ? "Energy Flow" : tab === "simulator" ? "Scenario Simulator" : "Investments"}
            </button>
          ))}
        </div>

        {/* Energy flow dashboard */}
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-3 gap-5">
            {/* Flow diagram */}
            <div className="col-span-2 rounded-xl border p-5"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="font-mono text-xs mb-6" style={{ color: "var(--text-muted)" }}>
                LIVE ENERGY FLOW — AMSTERDAM AIRPORT (DEMO)
              </div>
              <div className="grid grid-cols-3 gap-4">
                {/* Sources */}
                <div className="space-y-3">
                  <div className="font-mono text-xs mb-2" style={{ color: "var(--text-muted)" }}>SOURCES</div>
                  {energyNodes.filter((n) => n.type === "source").map((n) => (
                    <div key={n.id} className="rounded-lg border p-3"
                      style={{ borderColor: `${n.color}33`, backgroundColor: `${n.color}08` }}>
                      <div className="text-xs mb-1" style={{ color: "var(--text-secondary)" }}>{n.label}</div>
                      <div className="font-mono text-sm font-bold" style={{ color: n.color }}>{n.value}</div>
                    </div>
                  ))}
                </div>
                {/* Storage */}
                <div className="space-y-3 flex flex-col items-center">
                  <div className="font-mono text-xs mb-2 self-start" style={{ color: "var(--text-muted)" }}>STORAGE</div>
                  {energyNodes.filter((n) => n.type === "storage").map((n) => (
                    <div key={n.id} className="rounded-lg border p-3 w-full"
                      style={{ borderColor: `${n.color}33`, backgroundColor: `${n.color}08` }}>
                      <div className="text-xs mb-1" style={{ color: "var(--text-secondary)" }}>{n.label}</div>
                      <div className="font-mono text-sm font-bold mb-2" style={{ color: n.color }}>{n.value}</div>
                      <div className="h-1.5 rounded-full" style={{ backgroundColor: "var(--bg-primary)" }}>
                        <div className="h-full rounded-full" style={{ width: "73%", backgroundColor: n.color }} />
                      </div>
                      <div className="font-mono text-xs mt-1" style={{ color: "var(--text-muted)" }}>73% SoC</div>
                    </div>
                  ))}
                </div>
                {/* Loads */}
                <div className="space-y-3">
                  <div className="font-mono text-xs mb-2" style={{ color: "var(--text-muted)" }}>LOADS</div>
                  {energyNodes.filter((n) => n.type === "load").map((n) => (
                    <div key={n.id} className="rounded-lg border p-3"
                      style={{ borderColor: `${n.color}33`, backgroundColor: `${n.color}08` }}>
                      <div className="text-xs mb-1" style={{ color: "var(--text-secondary)" }}>{n.label}</div>
                      <div className="font-mono text-sm font-bold" style={{ color: n.color }}>{n.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid stress */}
            <div className="rounded-xl border p-5 flex flex-col"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="font-mono text-xs mb-5" style={{ color: "var(--text-muted)" }}>
                GRID CAPACITY
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-center mb-6">
                  <div className="text-5xl font-extrabold mb-1" style={{ color: "#10b981", fontFamily: "IBM Plex Mono" }}>
                    42%
                  </div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>Grid utilization</div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Peak today", value: "18.2 MW", pct: 56 },
                    { label: "Available", value: "17.5 MW", pct: 54 },
                    { label: "Max capacity", value: "32.0 MW", pct: 100 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span style={{ color: "var(--text-secondary)" }}>{item.label}</span>
                        <span className="font-mono" style={{ color: "var(--text-primary)" }}>{item.value}</span>
                      </div>
                      <div className="h-1 rounded-full" style={{ backgroundColor: "var(--bg-secondary)" }}>
                        <div className="h-full rounded-full" style={{ width: `${item.pct}%`, backgroundColor: "#f59e0b" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Simulator tab */}
        {activeTab === "simulator" && (
          <div className="grid grid-cols-3 gap-5">
            {/* Scenario selector */}
            <div className="rounded-xl border overflow-hidden"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
                <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>SCENARIOS</span>
              </div>
              <div className="divide-y" style={{ borderColor: "var(--border)" }}>
                {scenarios.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedScenario(s.id)}
                    className="w-full px-4 py-3 text-left hover:bg-white/[0.03] transition-colors"
                    style={{
                      backgroundColor: selectedScenario === s.id ? "rgba(245,158,11,0.05)" : "transparent",
                      borderLeft: selectedScenario === s.id ? "2px solid #f59e0b" : "2px solid transparent",
                    }}
                  >
                    <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{s.label}</div>
                    <div className="font-mono text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                      {s.aircraft} electric aircraft
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario results */}
            <div className="col-span-2 rounded-xl border p-5"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="font-mono text-xs mb-5" style={{ color: "var(--text-muted)" }}>
                SCENARIO OUTPUT — {scenario.label.toUpperCase()}
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: "Peak Load", value: `${scenario.peakLoad} MW`, color: "#f59e0b" },
                  { label: "Grid Stress", value: `${scenario.gridStress}%`, color: scenario.gridStress > 80 ? "#ef4444" : "#10b981" },
                  { label: "Energy Cost", value: scenario.cost, color: "var(--text-primary)" },
                  { label: "CO₂ Emissions", value: scenario.co2, color: "#10b981" },
                ].map((item) => (
                  <div key={item.label} className="rounded-lg border p-4"
                    style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border)" }}>
                    <div className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{item.label}</div>
                    <div className="text-xl font-bold" style={{ color: item.color, fontFamily: "IBM Plex Mono" }}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
                <div className="font-mono text-xs mb-3" style={{ color: "var(--text-muted)" }}>REQUIRED INFRASTRUCTURE</div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Chargers", value: scenario.chargers },
                    { label: "Solar (MW)", value: scenario.solar },
                    { label: "Battery (MWh)", value: scenario.battery },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <div className="text-2xl font-bold mb-0.5" style={{ color: "#f59e0b", fontFamily: "IBM Plex Mono" }}>
                        {item.value}
                      </div>
                      <div className="text-xs" style={{ color: "var(--text-muted)" }}>{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Investments tab */}
        {activeTab === "investments" && (
          <div className="rounded-xl border overflow-hidden"
            style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="px-5 py-3 border-b" style={{ borderColor: "var(--border)" }}>
              <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                INVESTMENT PLANNING — 2030 FULL ELECTRIFICATION SCENARIO
              </span>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {investments.map((inv) => (
                <div key={inv.item} className="px-5 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex-1">
                    <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{inv.item}</div>
                  </div>
                  <div className="text-center px-4">
                    <div className="font-mono text-sm font-bold" style={{ color: "var(--text-primary)" }}>{inv.capex}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>CAPEX</div>
                  </div>
                  <div className="text-center px-4">
                    <div className="font-mono text-sm font-bold" style={{ color: "#f59e0b" }}>{inv.roi}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>ROI period</div>
                  </div>
                  <span className="status-badge px-2 py-0.5 rounded"
                    style={{
                      color: inv.impact === "critical" ? "#ef4444" : inv.impact === "high" ? "#f59e0b" : "#0ea5e9",
                      backgroundColor: inv.impact === "critical" ? "rgba(239,68,68,0.1)" : inv.impact === "high" ? "rgba(245,158,11,0.1)" : "rgba(14,165,233,0.1)",
                    }}>
                    {inv.impact}
                  </span>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 border-t" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Total investment required</span>
                <span className="font-mono text-lg font-bold" style={{ color: "var(--text-primary)" }}>€ 27.8M</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
