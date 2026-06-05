"use client";

import { useState, useMemo } from "react";
import { ToolNav } from "@/components/ToolNav";
import { Backdrop } from "@/components/Backdrop";
import { getTool } from "@/lib/tools";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/components/Toast";

const tool = getTool("energy");

type Tab = "dashboard" | "simulator" | "compare" | "investments";

type SavedScenario = {
  id: string;
  name: string;
  createdAt: number;
  aircraft: number;
  chargers: number;
  solar: number;
  battery: number;
  hydrogen: number;
  peakLoad: number;
  gridStress: number;
  annualCost: number;
  co2Annual: number;
};

export default function EnergyPage() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [savedScenarios, setSavedScenarios] = useLocalStorage<SavedScenario[]>(
    "energy-saved-scenarios-v1",
    [],
  );
  const { toast } = useToast();

  return (
    <main className="min-h-screen relative">
      <Backdrop />
      <ToolNav tool={tool} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Header */}
        <div className="mb-6 sm:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="min-w-0">
            <span className="label">Workspace · regional-airport-eu</span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-2"
              style={{ color: "var(--text-primary)" }}>
              Airport Energy Digital Twin
            </h1>
            <p className="text-sm sm:text-base max-w-2xl"
              style={{ color: "var(--text-secondary)" }}>
              Simulate energy flows, model electric aircraft charging loads
              and plan infrastructure investments — for the electrified
              airport of tomorrow.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button className="btn btn-ghost flex-1 md:flex-initial justify-center">
              <span className="hidden sm:inline">Export simulation</span>
              <span className="sm:hidden">Export</span>
            </button>
            <button className="btn flex-1 md:flex-initial justify-center"
              style={{
                color: "white",
                background: "linear-gradient(135deg, #f59e0b, #d97706)",
                border: "1px solid rgba(245,158,11,0.3)",
              }}>
              <span className="hidden sm:inline">Run scenario</span>
              <span className="sm:hidden">Run</span>
            </button>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-6 sm:mb-10">
          <KpiCard label="Current load" value="15.5 MW" hint="real-time" color="#fbbf24" />
          <KpiCard label="Grid capacity" value="32.0 MW" hint="installed" />
          <KpiCard label="Grid stress" value="42%" hint="peak utilisation" color="#34d399" />
          <KpiCard label="Battery SoC" value="73%" hint="6.4 / 8.0 MWh" color="#22d3ee" />
          <KpiCard label="Active chargers" value="8 / 8" hint="utilisation 86%" color="#38bdf8" />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b items-end overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0"
          style={{ borderColor: "var(--border)" }}>
          {(["dashboard", "simulator", "compare", "investments"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="px-3 sm:px-5 py-3 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors whitespace-nowrap flex items-center gap-2 flex-shrink-0"
              style={{
                color: tab === t ? tool.accent : "var(--text-muted)",
                borderBottom: `2px solid ${tab === t ? tool.accent : "transparent"}`,
                marginBottom: "-1px",
              }}>
              {t === "dashboard" ? "Flow" :
                t === "simulator" ? "Simulator" :
                t === "compare" ? "Compare" : "Investments"}
              {t === "compare" && savedScenarios.length > 0 && (
                <span className="px-1.5 py-0.5 rounded font-mono text-[9px]"
                  style={{ color: tool.accent, backgroundColor: tool.accentSoft }}>
                  {savedScenarios.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === "dashboard" && <FlowDashboard />}
        {tab === "simulator" && (
          <Simulator
            savedScenarios={savedScenarios}
            onSave={(s) => {
              setSavedScenarios((arr) => [s, ...arr]);
              toast("Scenario saved", { type: "success", description: s.name });
            }}
          />
        )}
        {tab === "compare" && (
          <CompareTab
            scenarios={savedScenarios}
            onDelete={(id) => {
              setSavedScenarios((arr) => arr.filter((s) => s.id !== id));
              toast("Scenario deleted", { type: "info" });
            }}
            onClear={() => {
              if (confirm("Delete all saved scenarios?")) {
                setSavedScenarios([]);
                toast("Cleared", { type: "info" });
              }
            }}
          />
        )}
        {tab === "investments" && <Investments />}
      </div>
    </main>
  );
}

function KpiCard({ label, value, hint, color }: {
  label: string;
  value: string;
  hint: string;
  color?: string;
}) {
  return (
    <div className="card p-4">
      <div className="label mb-2">{label}</div>
      <div className="font-mono text-2xl font-bold mb-1"
        style={{ color: color || "var(--text-primary)" }}>
        {value}
      </div>
      <div className="text-xs" style={{ color: "var(--text-muted)" }}>{hint}</div>
    </div>
  );
}

/* ============== Flow Dashboard ============== */

const sources = [
  { id: "grid", label: "Grid import", value: 12.4, unit: "MW", color: "#fbbf24", utilization: 39 },
  { id: "solar", label: "Solar PV", value: 3.2, unit: "MW", color: "#34d399", utilization: 67 },
];

const storage = [
  { id: "battery", label: "Battery", value: 6.4, capacity: 8.0, unit: "MWh", color: "#22d3ee", soc: 73 },
];

const loads = [
  { id: "chargers", label: "EV Chargers", value: 6.8, unit: "MW", color: "#38bdf8", count: 8 },
  { id: "terminal", label: "Terminal", value: 3.1, unit: "MW", color: "#a78bfa", count: 1 },
  { id: "apron", label: "Apron Ops", value: 2.3, unit: "MW", color: "#f87171", count: 1 },
  { id: "lighting", label: "Runway Lighting", value: 0.6, unit: "MW", color: "#fbbf24", count: 1 },
];

const hourlyLoad = [
  6.2, 5.8, 5.5, 5.4, 6.1, 8.4, 11.2, 13.8, 15.2, 16.4, 17.8, 18.2,
  17.6, 16.8, 16.2, 15.4, 14.6, 13.8, 12.4, 10.6, 9.2, 8.4, 7.6, 6.8,
];

function FlowDashboard() {
  const totalSource = sources.reduce((acc, s) => acc + s.value, 0);
  const totalLoad = loads.reduce((acc, l) => acc + l.value, 0);
  const maxLoad = Math.max(...hourlyLoad);

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      {/* Flow diagram */}
      <div className="lg:col-span-2 card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="label">Live energy flow — Schiphol-Oost (demo)</span>
            <div className="font-mono text-[11px] mt-1"
              style={{ color: "var(--text-muted)" }}>
              Updated 4 sec ago · 5.34 MWh balanced this hour
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ backgroundColor: "#34d399" }} />
            <span className="font-mono text-[10px] tracking-widest uppercase"
              style={{ color: "#34d399" }}>
              LIVE
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 relative">
          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none -z-0" preserveAspectRatio="none">
            <defs>
              <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(245,158,11,0)" />
                <stop offset="50%" stopColor="rgba(245,158,11,0.4)" />
                <stop offset="100%" stopColor="rgba(245,158,11,0)" />
              </linearGradient>
            </defs>
            <line x1="33%" y1="50%" x2="66%" y2="50%" stroke="url(#flowGrad)" strokeWidth="1" />
            <line x1="33%" y1="30%" x2="66%" y2="50%" stroke="url(#flowGrad)" strokeWidth="1" />
            <line x1="66%" y1="50%" x2="100%" y2="30%" stroke="url(#flowGrad)" strokeWidth="1" />
            <line x1="66%" y1="50%" x2="100%" y2="60%" stroke="url(#flowGrad)" strokeWidth="1" />
          </svg>

          {/* Sources */}
          <div className="space-y-3 relative z-10">
            <div className="label">Sources · {totalSource.toFixed(1)} MW</div>
            {sources.map((s) => (
              <FlowNode key={s.id} {...s} />
            ))}
          </div>

          {/* Storage */}
          <div className="space-y-3 relative z-10">
            <div className="label">Storage</div>
            {storage.map((s) => (
              <div key={s.id} className="rounded-xl border p-4"
                style={{ borderColor: `${s.color}33`, backgroundColor: `${s.color}08` }}>
                <div className="text-xs mb-1"
                  style={{ color: "var(--text-secondary)" }}>{s.label}</div>
                <div className="font-mono text-lg font-bold mb-2.5" style={{ color: s.color }}>
                  {s.value} / {s.capacity} {s.unit}
                </div>
                <div className="h-1.5 rounded-full"
                  style={{ backgroundColor: "var(--bg-primary)" }}>
                  <div className="h-full rounded-full transition-all"
                    style={{ width: `${s.soc}%`, backgroundColor: s.color }} />
                </div>
                <div className="font-mono text-[10px] mt-1.5"
                  style={{ color: "var(--text-muted)" }}>
                  SoC {s.soc}% · charging
                </div>
              </div>
            ))}
          </div>

          {/* Loads */}
          <div className="space-y-3 relative z-10">
            <div className="label">Loads · {totalLoad.toFixed(1)} MW</div>
            {loads.map((l) => (
              <FlowNode key={l.id} {...l} utilization={Math.round((l.value / 7) * 100)} />
            ))}
          </div>
        </div>
      </div>

      {/* 24h load profile */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="label">24h load profile</span>
          <span className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
            MW
          </span>
        </div>
        <div className="flex items-end gap-1 h-44 mb-2">
          {hourlyLoad.map((load, i) => {
            const isCurrent = i === new Date().getHours();
            return (
              <div key={i} className="flex-1 rounded-t-sm relative group transition-all hover:brightness-125"
                style={{
                  height: `${(load / maxLoad) * 100}%`,
                  backgroundColor: isCurrent ? "#fbbf24" : "rgba(245,158,11,0.4)",
                }}>
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-[9px] opacity-0 group-hover:opacity-100 whitespace-nowrap"
                  style={{ color: "#fbbf24" }}>
                  {load} MW
                </span>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between font-mono text-[10px]"
          style={{ color: "var(--text-muted)" }}>
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>24:00</span>
        </div>
      </div>

      {/* Grid capacity */}
      <div className="lg:col-span-3 card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="label">Grid capacity utilization</span>
            <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              Connection: 32 MW · DSO: Liander · contract: bilateral
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { label: "Current draw", value: "12.4 MW", pct: 39, color: "#34d399" },
            { label: "Peak today", value: "18.2 MW", pct: 57, color: "#fbbf24" },
            { label: "Reserved for chargers", value: "8.0 MW", pct: 25, color: "#38bdf8" },
            { label: "Available headroom", value: "13.8 MW", pct: 43, color: "#22d3ee" },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs mb-1.5">
                <span style={{ color: "var(--text-secondary)" }}>{item.label}</span>
                <span className="font-mono" style={{ color: item.color }}>{item.value}</span>
              </div>
              <div className="h-1.5 rounded-full"
                style={{ backgroundColor: "var(--bg-secondary)" }}>
                <div className="h-full rounded-full transition-all"
                  style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FlowNode({ label, value, unit, color, utilization, count }: {
  label: string;
  value: number;
  unit: string;
  color: string;
  utilization?: number;
  count?: number;
}) {
  return (
    <div className="rounded-xl border p-4"
      style={{ borderColor: `${color}33`, backgroundColor: `${color}08` }}>
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}</div>
        {count !== undefined && count > 1 && (
          <span className="font-mono text-[9px]"
            style={{ color: "var(--text-muted)" }}>×{count}</span>
        )}
      </div>
      <div className="font-mono text-lg font-bold" style={{ color }}>
        {value} {unit}
      </div>
      {utilization !== undefined && (
        <div className="font-mono text-[10px] mt-1"
          style={{ color: "var(--text-muted)" }}>
          {utilization}% utilization
        </div>
      )}
    </div>
  );
}

/* ============== Simulator (Live) ============== */

type ScenarioPreset = {
  id: string;
  year: number;
  label: string;
  description: string;
  aircraft: number;
  chargers: number;
  solar: number;
  battery: number;
  hydrogen: number;
};

const scenarioPresets: ScenarioPreset[] = [
  {
    id: "today",
    year: 2026,
    label: "Today",
    description: "Current airport infrastructure baseline",
    aircraft: 0, chargers: 8, solar: 3.2, battery: 8, hydrogen: 0,
  },
  {
    id: "2027",
    year: 2027,
    label: "Early adoption",
    description: "First electric regional aircraft deployed",
    aircraft: 10, chargers: 20, solar: 6, battery: 24, hydrogen: 0,
  },
  {
    id: "2030",
    year: 2030,
    label: "Scale up",
    description: "Significant electric fleet, grid stress management",
    aircraft: 25, chargers: 40, solar: 9, battery: 50, hydrogen: 1.5,
  },
  {
    id: "2050",
    year: 2050,
    label: "Full transition",
    description: "Net-zero airport with hydrogen production",
    aircraft: 55, chargers: 80, solar: 18, battery: 100, hydrogen: 4,
  },
];

function Simulator({ savedScenarios, onSave }: {
  savedScenarios: SavedScenario[];
  onSave: (s: SavedScenario) => void;
}) {
  const [activePreset, setActivePreset] = useState<string>("2027");
  const [aircraft, setAircraft] = useState(10);
  const [chargers, setChargers] = useState(20);
  const [solar, setSolar] = useState(6);
  const [battery, setBattery] = useState(24);
  const [hydrogen, setHydrogen] = useState(0);
  const [saveOpen, setSaveOpen] = useState(false);
  const [saveName, setSaveName] = useState("");

  function loadPreset(p: ScenarioPreset) {
    setActivePreset(p.id);
    setAircraft(p.aircraft);
    setChargers(p.chargers);
    setSolar(p.solar);
    setBattery(p.battery);
    setHydrogen(p.hydrogen);
  }

  const sim = useMemo(() => {
    // Each aircraft needs ~1.2 MW peak charging
    const aircraftLoad = aircraft * 1.2;
    // Chargers contribute up to 0.45 MW each at peak
    const chargerCapacity = chargers * 0.45;
    const peakLoad = Math.min(aircraftLoad, chargerCapacity) + 5.5; // base load
    // Hydrogen production needs 4 MW per ton/day
    const hydrogenLoad = hydrogen * 4;
    const totalPeak = peakLoad + hydrogenLoad;
    const gridCapacity = 32;
    const effectiveGrid = Math.max(0, totalPeak - solar - battery * 0.1);
    const gridStress = Math.min(100, (effectiveGrid / gridCapacity) * 100);

    const annualCost = (totalPeak * 8760 * 0.12 * 0.001) - (solar * 1100 * 0.001 * 0.12);
    const co2Annual = Math.max(800, 4800 - aircraft * 80 - solar * 90);

    return {
      peakLoad: totalPeak.toFixed(1),
      gridStress: Math.round(gridStress),
      annualCost: annualCost.toFixed(1),
      co2Annual: Math.round(co2Annual),
      surplus: Math.max(0, gridCapacity - effectiveGrid).toFixed(1),
      bottleneck: gridStress > 95 ? "Grid connection" : gridStress > 80 ? "Charger capacity" : "None",
    };
  }, [aircraft, chargers, solar, battery, hydrogen]);

  const stressColor = sim.gridStress > 90 ? "#f87171" : sim.gridStress > 70 ? "#fbbf24" : "#34d399";

  return (
    <div className="space-y-5">
      {/* Preset selector */}
      <div className="card p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
          <span className="label">Scenario presets</span>
          <span className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
            Click to load — adjust sliders below
          </span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {scenarioPresets.map((p) => {
            const isActive = activePreset === p.id;
            return (
              <button key={p.id} onClick={() => loadPreset(p)}
                className="text-left p-4 rounded-lg border relative overflow-hidden group/preset"
                style={{
                  borderColor: isActive ? tool.accentBorder : "var(--border)",
                  backgroundColor: isActive ? tool.accentSoft : "var(--bg-secondary)",
                  transition: "border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease",
                  transform: isActive ? "translateY(-2px)" : "translateY(0)",
                  boxShadow: isActive ? `0 8px 20px -8px ${tool.accent}30` : "none",
                }}
                onMouseEnter={e => { if (!isActive) { const el = e.currentTarget; el.style.borderColor = tool.accentBorder; el.style.transform = "translateY(-1px)"; } }}
                onMouseLeave={e => { if (!isActive) { const el = e.currentTarget; el.style.borderColor = "var(--border)"; el.style.transform = "translateY(0)"; } }}>
                {isActive && (
                  <div className="absolute top-0 right-0 px-1.5 py-0.5 font-mono text-[9px] tracking-widest uppercase rounded-bl"
                    style={{
                      color: tool.accent,
                      backgroundColor: tool.accentBorder,
                    }}>
                    Active
                  </div>
                )}
                <div className="font-mono text-[10px] tracking-widest uppercase mb-2"
                  style={{ color: isActive ? tool.accent : "var(--text-muted)" }}>
                  {p.year}
                </div>
                <div className="font-display text-lg font-bold mb-1"
                  style={{ color: "var(--text-primary)" }}>
                  {p.label}
                </div>
                <div className="text-xs mb-3"
                  style={{ color: "var(--text-secondary)", lineHeight: 1.4 }}>
                  {p.description}
                </div>
                <div className="grid grid-cols-2 gap-1.5 pt-3 border-t font-mono text-[10px]"
                  style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                  <span>{p.aircraft} aircraft</span>
                  <span>{p.solar} MW solar</span>
                  <span>{p.chargers} chargers</span>
                  <span>{p.battery} MWh</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
      {/* Inputs */}
      <div className="lg:col-span-2 card p-4 sm:p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="label">Scenario inputs</span>
          <button onClick={() => {
            const preset = scenarioPresets.find((p) => p.id === activePreset) || scenarioPresets[0];
            loadPreset(preset);
          }}
            className="font-mono text-[10px] tracking-widest uppercase"
            style={{ color: "var(--text-muted)" }}>
            Reset to preset
          </button>
        </div>
        <div className="space-y-6">
          <Slider label="Electric aircraft" value={aircraft} setValue={setAircraft}
            min={0} max={60} step={1} unit="aircraft"
            description="Daily charging cycles per aircraft" color={tool.accent} />
          <Slider label="EV chargers" value={chargers} setValue={setChargers}
            min={4} max={100} step={2} unit="units"
            description="350 kW DC fast chargers" color="#38bdf8" />
          <Slider label="Solar PV" value={solar} setValue={setSolar}
            min={0} max={20} step={0.5} unit="MW peak"
            description="Rooftop & ground arrays" color="#34d399" />
          <Slider label="Battery storage" value={battery} setValue={setBattery}
            min={0} max={120} step={2} unit="MWh"
            description="Lithium-iron-phosphate" color="#22d3ee" />
          <Slider label="Hydrogen production" value={hydrogen} setValue={setHydrogen}
            min={0} max={5} step={0.5} unit="t/day"
            description="On-site electrolysis" color="#a78bfa" />
        </div>
      </div>

      {/* Outputs */}
      <div className="lg:col-span-3 space-y-5">
        <div className="flex items-center justify-between">
          <span className="label">Simulation output</span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
              {savedScenarios.length} saved
            </span>
            <button onClick={() => {
              const presetName = scenarioPresets.find((p) => p.id === activePreset)?.label || "Custom";
              setSaveName(`${presetName} — ${aircraft} aircraft`);
              setSaveOpen(true);
            }}
              className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1.5 rounded border transition-colors"
              style={{
                borderColor: tool.accentBorder,
                backgroundColor: tool.accentSoft,
                color: tool.accent,
              }}>
              ↓ Save scenario
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <SimResult label="Peak load" value={`${sim.peakLoad} MW`}
            hint="across full electrification" color={tool.accent} />
          <SimResult label="Grid stress" value={`${sim.gridStress}%`}
            hint={sim.bottleneck === "None" ? "within capacity" : `bottleneck: ${sim.bottleneck}`}
            color={stressColor} />
          <SimResult label="Annual energy cost" value={`€ ${sim.annualCost}M`}
            hint="incl. solar offset" />
          <SimResult label="CO₂ emissions" value={`${sim.co2Annual.toLocaleString()} t`}
            hint="per year" color="#34d399" />
        </div>

        {/* Visual gauge */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <span className="label">Grid capacity envelope</span>
            <span className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
              32 MW connection
            </span>
          </div>
          <div className="h-3 rounded-full overflow-hidden mb-4"
            style={{ backgroundColor: "var(--bg-secondary)" }}>
            <div className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(100, sim.gridStress)}%`,
                background: `linear-gradient(90deg, #34d399 0%, #fbbf24 70%, #f87171 100%)`,
              }} />
          </div>
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="text-center p-3 rounded-lg"
              style={{ backgroundColor: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.2)" }}>
              <div className="font-mono text-[9px] tracking-widest uppercase mb-1"
                style={{ color: "#34d399" }}>Safe</div>
              <div className="font-mono text-xs" style={{ color: "var(--text-secondary)" }}>0–70%</div>
            </div>
            <div className="text-center p-3 rounded-lg"
              style={{ backgroundColor: "rgba(251,191,36,0.06)", border: "1px solid rgba(251,191,36,0.2)" }}>
              <div className="font-mono text-[9px] tracking-widest uppercase mb-1"
                style={{ color: "#fbbf24" }}>Caution</div>
              <div className="font-mono text-xs" style={{ color: "var(--text-secondary)" }}>70–90%</div>
            </div>
            <div className="text-center p-3 rounded-lg"
              style={{ backgroundColor: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.2)" }}>
              <div className="font-mono text-[9px] tracking-widest uppercase mb-1"
                style={{ color: "#f87171" }}>Critical</div>
              <div className="font-mono text-xs" style={{ color: "var(--text-secondary)" }}>90%+</div>
            </div>
          </div>
          <div className="pt-4 border-t flex items-center justify-between"
            style={{ borderColor: "var(--border)" }}>
            <span className="text-sm" style={{ color: "var(--text-secondary)" }}>Available headroom</span>
            <span className="font-mono text-base font-bold" style={{ color: "#34d399" }}>
              {sim.surplus} MW
            </span>
          </div>
        </div>
      </div>
      </div>

      {saveOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:px-4 animate-fade-in"
          onClick={() => setSaveOpen(false)}
          style={{ backgroundColor: "rgba(5,9,18,0.6)", backdropFilter: "blur(4px)", animationDuration: "0.2s" }}>
          <div onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-2xl sm:rounded-xl border overflow-hidden animate-fade-up flex flex-col"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-bright)",
              boxShadow: "0 32px 60px -16px rgba(0,0,0,0.6)",
              animationDuration: "0.2s",
              maxHeight: "calc(100dvh - 1rem)",
            }}>
            <div className="h-1 flex-shrink-0" style={{ backgroundColor: tool.accent }} />
            <div className="px-5 sm:px-6 py-4 sm:py-5 border-b flex-shrink-0" style={{ borderColor: "var(--border)" }}>
              <h3 className="font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                Save this scenario
              </h3>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                Saved scenarios appear in the Compare tab.
              </p>
            </div>
            <div className="px-5 sm:px-6 py-5 overflow-y-auto flex-1">
              <label className="label block mb-1.5">Scenario name</label>
              <input value={saveName} onChange={(e) => setSaveName(e.target.value)}
                placeholder="e.g. 2030 conservative" className="input"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter" && saveName.trim()) {
                    onSave({
                      id: Math.random().toString(36).slice(2),
                      name: saveName.trim(),
                      createdAt: Date.now(),
                      aircraft, chargers, solar, battery, hydrogen,
                      peakLoad: Number(sim.peakLoad),
                      gridStress: sim.gridStress,
                      annualCost: Number(sim.annualCost),
                      co2Annual: sim.co2Annual,
                    });
                    setSaveOpen(false);
                  }
                }} />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 text-xs">
                {[
                  { l: "Aircraft", v: aircraft },
                  { l: "Solar MW", v: solar },
                  { l: "Chargers", v: chargers },
                  { l: "Battery", v: `${battery} MWh` },
                ].map((x) => (
                  <div key={x.l} className="rounded p-2"
                    style={{ backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
                    <div className="font-mono text-[10px] tracking-widest uppercase"
                      style={{ color: "var(--text-muted)" }}>{x.l}</div>
                    <div className="font-mono text-sm font-bold"
                      style={{ color: "var(--text-primary)" }}>{x.v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-5 sm:px-6 py-3 sm:py-4 border-t flex flex-col-reverse sm:flex-row sm:justify-end gap-2 flex-shrink-0"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
              <button onClick={() => setSaveOpen(false)} className="btn btn-ghost justify-center">Cancel</button>
              <button onClick={() => {
                onSave({
                  id: Math.random().toString(36).slice(2),
                  name: saveName.trim(),
                  createdAt: Date.now(),
                  aircraft, chargers, solar, battery, hydrogen,
                  peakLoad: Number(sim.peakLoad),
                  gridStress: sim.gridStress,
                  annualCost: Number(sim.annualCost),
                  co2Annual: sim.co2Annual,
                });
                setSaveOpen(false);
              }} disabled={!saveName.trim()} className="btn justify-center"
                style={{
                  color: "white",
                  background: saveName.trim() ? `linear-gradient(135deg, ${tool.accent}, #d97706)` : "var(--bg-secondary)",
                  border: `1px solid ${saveName.trim() ? tool.accentBorder : "var(--border)"}`,
                  opacity: saveName.trim() ? 1 : 0.5,
                }}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============== Compare Tab ============== */

function CompareTab({ scenarios, onDelete, onClear }: {
  scenarios: SavedScenario[];
  onDelete: (id: string) => void;
  onClear: () => void;
}) {
  if (scenarios.length === 0) {
    return (
      <div className="card p-12 text-center">
        <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-5"
          style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="4" y="6" width="8" height="16" rx="1.5" stroke={tool.accent} strokeWidth="1.4" />
            <rect x="16" y="10" width="8" height="12" rx="1.5" stroke={tool.accent} strokeWidth="1.4" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-bold mb-2"
          style={{ color: "var(--text-primary)" }}>
          No saved scenarios yet
        </h3>
        <p className="text-sm max-w-md mx-auto"
          style={{ color: "var(--text-secondary)" }}>
          Open the Scenario Simulator, adjust the sliders, and click{" "}
          <span style={{ color: tool.accent }}>Save scenario</span> to start
          comparing options side by side.
        </p>
      </div>
    );
  }

  // Find baseline (first added) and compute deltas
  const baseline = scenarios[scenarios.length - 1];

  const metrics: Array<{ key: keyof SavedScenario; label: string; unit: string; better: "lower" | "higher"; color: string }> = [
    { key: "peakLoad", label: "Peak load", unit: "MW", better: "lower", color: tool.accent },
    { key: "gridStress", label: "Grid stress", unit: "%", better: "lower", color: "#fbbf24" },
    { key: "annualCost", label: "Annual cost", unit: "€M", better: "lower", color: "#f87171" },
    { key: "co2Annual", label: "CO₂ emissions", unit: "t/yr", better: "lower", color: "#34d399" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <span className="label">Side-by-side comparison · {scenarios.length} scenarios</span>
          <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            Baseline: <span style={{ color: tool.accent }}>{baseline.name}</span> (oldest saved)
          </div>
        </div>
        <button onClick={onClear} className="btn btn-ghost text-xs"
          style={{ color: "#f87171", borderColor: "rgba(248,113,113,0.2)" }}>
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {scenarios.map((s, idx) => {
          const isBaseline = s.id === baseline.id;
          return (
            <div key={s.id} className="card p-5 relative">
              <div className="flex items-start justify-between mb-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] tracking-widest uppercase"
                      style={{ color: "var(--text-muted)" }}>
                      #{idx + 1}
                    </span>
                    {isBaseline && (
                      <span className="font-mono text-[9px] tracking-widest uppercase px-1.5 py-0.5 rounded"
                        style={{ color: tool.accent, backgroundColor: tool.accentSoft }}>
                        Baseline
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold truncate"
                    style={{ color: "var(--text-primary)" }}>
                    {s.name}
                  </h3>
                  <div className="font-mono text-[10px] mt-0.5"
                    style={{ color: "var(--text-muted)" }}>
                    {new Date(s.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <button onClick={() => onDelete(s.id)}
                  className="icon-btn w-8 h-8 flex-shrink-0"
                  style={{ color: "var(--text-muted)" }}
                  title="Remove scenario">
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                    <path d="M2 2L9 9M9 2L2 9" stroke="currentColor"
                      strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div className="space-y-2.5">
                {metrics.map((m) => {
                  const val = s[m.key] as number;
                  const baseVal = baseline[m.key] as number;
                  const delta = isBaseline ? 0 : val - baseVal;
                  const pct = isBaseline || baseVal === 0 ? 0 : (delta / baseVal) * 100;
                  const isBetter = m.better === "lower" ? delta < 0 : delta > 0;
                  return (
                    <div key={m.key} className="flex items-baseline justify-between">
                      <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        {m.label}
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-base font-bold"
                          style={{ color: m.color }}>
                          {typeof val === "number" ? val.toLocaleString() : val} {m.unit}
                        </span>
                        {!isBaseline && delta !== 0 && (
                          <span className="font-mono text-[10px] font-medium"
                            style={{ color: isBetter ? "#34d399" : "#f87171" }}>
                            {delta > 0 ? "+" : ""}{pct.toFixed(0)}%
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t grid grid-cols-3 gap-2 font-mono text-[10px]"
                style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
                <div>
                  <div className="tracking-widest uppercase">Aircraft</div>
                  <div className="text-sm font-bold"
                    style={{ color: "var(--text-primary)" }}>{s.aircraft}</div>
                </div>
                <div>
                  <div className="tracking-widest uppercase">Solar MW</div>
                  <div className="text-sm font-bold"
                    style={{ color: "var(--text-primary)" }}>{s.solar}</div>
                </div>
                <div>
                  <div className="tracking-widest uppercase">Battery</div>
                  <div className="text-sm font-bold"
                    style={{ color: "var(--text-primary)" }}>{s.battery}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Slider({ label, value, setValue, min, max, step, unit, description, color }: {
  label: string;
  value: number;
  setValue: (v: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  description: string;
  color: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-end justify-between mb-2">
        <div>
          <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{label}</div>
          <div className="font-mono text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>
            {description}
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono text-lg font-bold" style={{ color }}>{value}</div>
          <div className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>{unit}</div>
        </div>
      </div>
      <div className="relative h-7 flex items-center"
        style={{ touchAction: "pan-y" }}>
        <div className="absolute left-0 right-0 h-1.5 rounded-full"
          style={{ backgroundColor: "var(--bg-secondary)" }}>
          <div className="absolute h-full rounded-full"
            style={{ width: `${pct}%`, backgroundColor: color }} />
        </div>
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          style={{ touchAction: "pan-y" }} />
        <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full pointer-events-none transition-all"
          style={{
            left: `${pct}%`,
            transform: "translate(-50%, -50%)",
            backgroundColor: color,
            boxShadow: `0 0 0 5px ${color}33, 0 2px 10px ${color}66`,
          }} />
      </div>
      <div className="flex justify-between mt-1.5 font-mono text-[10px]"
        style={{ color: "var(--text-muted)" }}>
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

function SimResult({ label, value, hint, color }: {
  label: string;
  value: string;
  hint: string;
  color?: string;
}) {
  return (
    <div className="card p-5">
      <div className="label mb-3">{label}</div>
      <div className="font-mono text-3xl font-bold mb-1.5"
        style={{ color: color || "var(--text-primary)" }}>
        {value}
      </div>
      <div className="text-xs" style={{ color: "var(--text-muted)" }}>{hint}</div>
    </div>
  );
}

/* ============== Investments ============== */

const investments = [
  { item: "EV Charger Infrastructure (60 units)", capex: 4.2, opex: 0.18, roi: 6.2, impact: "high", co2: 1850 },
  { item: "Battery Storage Expansion (80 MWh)", capex: 8.5, opex: 0.32, roi: 9.1, impact: "high", co2: 920 },
  { item: "Solar PV Array (8.8 MW additional)", capex: 3.1, opex: 0.08, roi: 7.4, impact: "medium", co2: 2400 },
  { item: "Grid Connection Upgrade (50 MW)", capex: 12.0, opex: 0.45, roi: 14.0, impact: "critical", co2: 0 },
  { item: "Hydrogen Production Plant (2 t/day)", capex: 18.5, opex: 0.95, roi: 11.5, impact: "medium", co2: 3200 },
  { item: "Smart Charging Software", capex: 0.8, opex: 0.12, roi: 2.4, impact: "high", co2: 240 },
];

function Investments() {
  const totalCapex = investments.reduce((acc, i) => acc + i.capex, 0);
  const totalOpex = investments.reduce((acc, i) => acc + i.opex, 0);
  const totalCo2 = investments.reduce((acc, i) => acc + i.co2, 0);

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 card overflow-hidden">
        <div className="px-5 py-3 border-b flex items-center justify-between"
          style={{ borderColor: "var(--border)" }}>
          <span className="label">Investment plan — 2030 full electrification</span>
          <button className="btn btn-ghost">+ Add item</button>
        </div>
        <div className="overflow-x-auto"><div className="min-w-[820px]">
        <div className="grid grid-cols-12 gap-2 px-5 py-3 border-b label"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          <div className="col-span-5">Item</div>
          <div className="col-span-2">CAPEX</div>
          <div className="col-span-2">ROI</div>
          <div className="col-span-2">CO₂ saving/yr</div>
          <div className="col-span-1 text-right">Impact</div>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {investments.map((inv) => (
            <div key={inv.item} className="grid grid-cols-12 gap-2 px-5 py-4 items-center">
              <div className="col-span-5 text-sm" style={{ color: "var(--text-primary)" }}>
                {inv.item}
              </div>
              <div className="col-span-2">
                <div className="font-mono text-sm font-bold"
                  style={{ color: "var(--text-primary)" }}>
                  € {inv.capex}M
                </div>
                <div className="font-mono text-[10px]"
                  style={{ color: "var(--text-muted)" }}>
                  +€ {inv.opex}M opex
                </div>
              </div>
              <div className="col-span-2">
                <div className="font-mono text-sm font-bold" style={{ color: "#fbbf24" }}>
                  {inv.roi} yr
                </div>
              </div>
              <div className="col-span-2 font-mono text-sm" style={{ color: "#34d399" }}>
                {inv.co2 > 0 ? `${inv.co2}t` : "—"}
              </div>
              <div className="col-span-1 flex justify-end">
                <span className="px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase"
                  style={{
                    color: inv.impact === "critical" ? "#f87171" : inv.impact === "high" ? "#fbbf24" : "#38bdf8",
                    backgroundColor: inv.impact === "critical" ? "rgba(248,113,113,0.1)" : inv.impact === "high" ? "rgba(251,191,36,0.1)" : "rgba(56,189,248,0.1)",
                  }}>
                  {inv.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="px-5 py-4 border-t grid grid-cols-12 gap-2"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          <div className="col-span-5 text-sm font-medium"
            style={{ color: "var(--text-secondary)" }}>
            Total programme
          </div>
          <div className="col-span-2 font-mono text-base font-bold"
            style={{ color: "var(--text-primary)" }}>
            € {totalCapex.toFixed(1)}M
          </div>
          <div className="col-span-2 font-mono text-sm"
            style={{ color: "var(--text-muted)" }}>
            avg 8.4 yr
          </div>
          <div className="col-span-2 font-mono text-base font-bold"
            style={{ color: "#34d399" }}>
            {totalCo2}t/yr
          </div>
          <div className="col-span-1" />
        </div>
        </div></div>
      </div>

      {/* Summary */}
      <div className="space-y-3">
        <div className="card p-5">
          <div className="label mb-3">Programme totals</div>
          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="text-sm" style={{ color: "var(--text-secondary)" }}>Total CAPEX</span>
              <span className="font-mono text-xl font-bold"
                style={{ color: "var(--text-primary)" }}>
                € {totalCapex.toFixed(1)}M
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm" style={{ color: "var(--text-secondary)" }}>Annual OPEX</span>
              <span className="font-mono text-base font-bold"
                style={{ color: "var(--text-primary)" }}>
                € {totalOpex.toFixed(2)}M
              </span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm" style={{ color: "var(--text-secondary)" }}>CO₂ reduction</span>
              <span className="font-mono text-base font-bold"
                style={{ color: "#34d399" }}>
                {totalCo2.toLocaleString()} t/yr
              </span>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="label mb-3">Funding sources</div>
          <div className="space-y-3">
            {[
              { name: "EU Innovation Fund", pct: 38, color: "#38bdf8" },
              { name: "Connecting Europe Facility", pct: 22, color: "#34d399" },
              { name: "Internal CAPEX", pct: 28, color: "#fbbf24" },
              { name: "Green bond issue", pct: 12, color: "#a78bfa" },
            ].map((f) => (
              <div key={f.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: "var(--text-secondary)" }}>{f.name}</span>
                  <span className="font-mono" style={{ color: f.color }}>{f.pct}%</span>
                </div>
                <div className="h-1 rounded-full"
                  style={{ backgroundColor: "var(--bg-secondary)" }}>
                  <div className="h-full rounded-full"
                    style={{ width: `${f.pct}%`, backgroundColor: f.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="label mb-3">Project timeline</div>
          <div className="space-y-2.5">
            {[
              { phase: "Phase 1", year: "2026", desc: "Solar + smart charging" },
              { phase: "Phase 2", year: "2027", desc: "Battery storage + grid upgrade" },
              { phase: "Phase 3", year: "2028", desc: "Charger expansion" },
              { phase: "Phase 4", year: "2030", desc: "Hydrogen production" },
            ].map((p, i) => (
              <div key={p.phase} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center font-mono text-[9px] flex-shrink-0"
                  style={{
                    backgroundColor: i === 0 ? "rgba(245,158,11,0.15)" : "var(--bg-secondary)",
                    color: i === 0 ? "#fbbf24" : "var(--text-muted)",
                    border: `1px solid ${i === 0 ? "rgba(245,158,11,0.3)" : "var(--border)"}`,
                  }}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                    {p.desc}
                  </div>
                </div>
                <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                  {p.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
