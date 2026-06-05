"use client";

import { useRef, useState, useMemo } from "react";
import { ToolNav } from "@/components/ToolNav";
import { Backdrop } from "@/components/Backdrop";
import { getTool } from "@/lib/tools";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/components/Toast";

const tool = getTool("sustainability");

type EmissionRow = { month: string; co2: number; saf: number; fuel: number };

const defaultEmissions: EmissionRow[] = [
  { month: "Jan", co2: 4820, saf: 180, fuel: 12400 },
  { month: "Feb", co2: 5100, saf: 210, fuel: 12800 },
  { month: "Mar", co2: 4650, saf: 290, fuel: 11900 },
  { month: "Apr", co2: 4390, saf: 340, fuel: 11200 },
  { month: "May", co2: 4180, saf: 410, fuel: 10700 },
  { month: "Jun", co2: 3940, saf: 490, fuel: 10100 },
];

const safSuppliers = [
  { name: "Neste MY SAF", origin: "Rotterdam, NL", volume: 490, cert: "ISCC+", blend: "10.0%", status: "active", price: 1840 },
  { name: "SkyNRG DS", origin: "Amsterdam, NL", volume: 320, cert: "RSB", blend: "8.0%", status: "active", price: 1920 },
  { name: "TotalEnergies SAF", origin: "Le Havre, FR", volume: 180, cert: "ISCC EU", blend: "5.0%", status: "pending", price: 1780 },
  { name: "World Energy", origin: "Paramount, US", volume: 140, cert: "ISCC+", blend: "4.5%", status: "active", price: 2010 },
];

const reports = [
  { name: "CSRD Annual Report 2025", type: "CSRD", framework: "ESRS E1", status: "ready", date: "2026-05-12", size: "8.4 MB" },
  { name: "EU Taxonomy Disclosure", type: "EU-TAX", framework: "Article 8", status: "ready", date: "2026-05-08", size: "3.1 MB" },
  { name: "Scope 3 Emissions Q1 2026", type: "ESG", framework: "GHG Protocol", status: "generating", date: "2026-05-22", size: "—" },
  { name: "SAF Compliance Certificate", type: "SAF", framework: "ReFuelEU", status: "ready", date: "2026-04-30", size: "1.2 MB" },
  { name: "EU ETS Aviation Verification", type: "ETS", framework: "EU ETS", status: "ready", date: "2026-03-15", size: "2.8 MB" },
];

const integrations = [
  { name: "Skyfuel API", type: "Fuel suppliers", status: "connected", lastSync: "2 min ago" },
  { name: "Aviation Data Lake", type: "Operations", status: "connected", lastSync: "live" },
  { name: "SAP S/4HANA", type: "ERP", status: "connected", lastSync: "5 min ago" },
  { name: "Airport SCADA", type: "Ground ops", status: "syncing", lastSync: "—" },
  { name: "Excel imports", type: "Manual", status: "available", lastSync: "—" },
];

type Tab = "dashboard" | "saf" | "mandate" | "reports" | "integrations";
type Period = "ytd" | "month" | "quarter" | "year";

export default function SustainabilityPage() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [period, setPeriod] = useState<Period>("ytd");
  const [emissions, setEmissions] = useLocalStorage<EmissionRow[]>(
    "sustainability-emissions-v1",
    defaultEmissions,
  );
  const { toast } = useToast();

  const totalCO2 = emissions.reduce((a, b) => a + b.co2, 0);
  const lastCO2 = emissions[emissions.length - 1]?.co2 || 0;
  const prevCO2 = emissions[emissions.length - 2]?.co2 || 1;
  const co2Change = (((lastCO2 - prevCO2) / prevCO2) * 100).toFixed(1);
  const totalSAF = emissions.reduce((a, b) => a + b.saf, 0);
  const totalFuel = emissions.reduce((a, b) => a + b.fuel, 0);
  const safPct = totalFuel > 0 ? ((totalSAF / totalFuel) * 100).toFixed(1) : "0.0";

  return (
    <main className="min-h-screen relative">
      <Backdrop />
      <ToolNav tool={tool} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Header */}
        <div className="mb-6 sm:mb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="min-w-0">
            <span className="label">Workspace · regional-airline-eu</span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-2"
              style={{ color: "var(--text-primary)" }}>
              Sustainability Cockpit
            </h1>
            <p className="text-sm sm:text-base max-w-2xl"
              style={{ color: "var(--text-secondary)" }}>
              Realtime emissions tracking, SAF management and automated CSRD,
              ESG and EU-taxonomy reporting for aviation organizations.
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="flex items-center gap-1 p-1 rounded-lg border overflow-x-auto"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
              {(["month", "quarter", "ytd", "year"] as const).map((p) => (
                <button key={p} onClick={() => setPeriod(p)}
                  className="px-2.5 py-1 rounded font-mono text-[10px] tracking-widest uppercase transition-colors flex-shrink-0"
                  style={{
                    color: period === p ? "var(--text-primary)" : "var(--text-muted)",
                    backgroundColor: period === p ? "var(--bg-elevated)" : "transparent",
                    minHeight: 32,
                  }}>
                  {p === "ytd" ? "YTD" : p}
                </button>
              ))}
            </div>
            <button className="btn flex-shrink-0"
              style={{
                color: "white",
                background: "linear-gradient(135deg, #10b981, #059669)",
                border: "1px solid rgba(16,185,129,0.3)",
              }}>
              <span className="hidden sm:inline">Generate report</span>
              <span className="sm:hidden">Report</span>
            </button>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-10">
          <KpiCard label="CO₂ this month (t)" value={lastCO2.toLocaleString()}
            change={`${co2Change}%`} hint="vs prev month" positive={false} />
          <KpiCard label="SAF volume YTD (t)" value={totalSAF.toLocaleString()}
            change="+19.5%" hint="vs prev month" positive />
          <KpiCard label="SAF blend average" value={`${safPct}%`}
            change="+1.1pp" hint="ReFuelEU 2030: 6%" positive />
          <KpiCard label="Reduction vs 2019" value="−18.3%"
            change="on track" hint="Target 2030: −45%" positive />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b items-end overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0"
          style={{ borderColor: "var(--border)" }}>
          {(["dashboard", "saf", "mandate", "reports", "integrations"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="px-3 sm:px-5 py-3 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors whitespace-nowrap flex-shrink-0"
              style={{
                color: tab === t ? tool.accent : "var(--text-muted)",
                borderBottom: `2px solid ${tab === t ? tool.accent : "transparent"}`,
                marginBottom: "-1px",
              }}>
              {t === "dashboard" ? "Emissions" :
                t === "saf" ? "SAF" :
                t === "mandate" ? "ReFuelEU" :
                t === "reports" ? "Reports" : "Integrations"}
            </button>
          ))}
        </div>

        {tab === "dashboard" && (
          <EmissionsTab
            emissions={emissions}
            setEmissions={setEmissions}
            onImported={(count) => toast("CSV imported", { type: "success", description: `${count} rows loaded` })}
            onError={(msg) => toast("Import failed", { type: "error", description: msg })}
          />
        )}
        {tab === "saf" && <SafTab />}
        {tab === "mandate" && <MandateTab />}
        {tab === "reports" && <ReportsTab />}
        {tab === "integrations" && <IntegrationsTab />}
      </div>
    </main>
  );
}

/* ============== KPI ============== */

function KpiCard({ label, value, change, hint, positive }: {
  label: string;
  value: string;
  change: string;
  hint: string;
  positive: boolean;
}) {
  return (
    <div className="card p-5">
      <div className="label mb-3">{label}</div>
      <div className="font-mono text-3xl font-bold mb-2"
        style={{ color: "var(--text-primary)" }}>
        {value}
      </div>
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-medium"
          style={{ color: positive ? "#34d399" : "#fbbf24" }}>
          {change}
        </span>
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          {hint}
        </span>
      </div>
    </div>
  );
}

/* ============== Emissions Tab ============== */

function parseCsv(text: string): EmissionRow[] {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) throw new Error("CSV must have a header row and at least one data row");

  const header = lines[0].toLowerCase().split(",").map((h) => h.trim());
  const monthIdx = header.findIndex((h) => h === "month");
  const co2Idx = header.findIndex((h) => h === "co2" || h === "co2_t" || h === "co2 (t)");
  const safIdx = header.findIndex((h) => h === "saf" || h === "saf_t" || h === "saf (t)");
  const fuelIdx = header.findIndex((h) => h === "fuel" || h === "fuel_t" || h === "fuel (t)");

  if (monthIdx < 0 || co2Idx < 0 || safIdx < 0 || fuelIdx < 0) {
    throw new Error("Required columns: month, co2, saf, fuel");
  }

  const rows: EmissionRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",").map((c) => c.trim());
    const co2 = Number(cols[co2Idx]);
    const saf = Number(cols[safIdx]);
    const fuel = Number(cols[fuelIdx]);
    if (!cols[monthIdx]) continue;
    if (isNaN(co2) || isNaN(saf) || isNaN(fuel)) continue;
    rows.push({ month: cols[monthIdx], co2, saf, fuel });
  }
  if (rows.length === 0) throw new Error("No valid data rows found");
  return rows;
}

function EmissionsTab({ emissions, setEmissions, onImported, onError }: {
  emissions: EmissionRow[];
  setEmissions: (v: EmissionRow[] | ((prev: EmissionRow[]) => EmissionRow[])) => void;
  onImported: (count: number) => void;
  onError: (msg: string) => void;
}) {
  const maxCo2 = Math.max(...emissions.map((e) => e.co2), 1);
  const maxSaf = Math.max(...emissions.map((e) => e.saf), 1);
  const fileRef = useRef<HTMLInputElement>(null);

  function downloadTemplate() {
    const template = [
      "month,co2,saf,fuel",
      "Jan,4820,180,12400",
      "Feb,5100,210,12800",
      "Mar,4650,290,11900",
    ].join("\n");
    const blob = new Blob([template], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "emissions-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleFile(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const rows = parseCsv((e.target?.result as string) || "");
        setEmissions(rows);
        onImported(rows.length);
      } catch (err) {
        onError((err as Error).message);
      }
    };
    reader.onerror = () => onError("Could not read file");
    reader.readAsText(file);
  }

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      {/* Combined chart */}
      <div className="lg:col-span-2 card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:justify-between mb-6 gap-3">
          <div>
            <span className="label">CO₂ vs SAF — {emissions.length} periods</span>
            <div className="flex items-center gap-4 mt-2">
              <LegendDot color="#34d399" label="CO₂ (tonnes)" />
              <LegendDot color="#22d3ee" label="SAF volume (tonnes)" />
            </div>
          </div>
          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <button onClick={downloadTemplate}
              className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-2 rounded border transition-colors flex-1 sm:flex-initial"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
              Template
            </button>
            <button onClick={() => fileRef.current?.click()}
              className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-2 rounded border transition-colors flex-1 sm:flex-initial"
              style={{
                borderColor: "rgba(52,211,153,0.3)",
                backgroundColor: "rgba(52,211,153,0.08)",
                color: "#34d399",
              }}>
              ↑ Import CSV
            </button>
            <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
                e.target.value = "";
              }} />
          </div>
        </div>

        <div className="relative pt-6">
          {/* Bars */}
          <div className="flex items-end gap-3 h-48">
            {emissions.map((row, i) => {
              const co2H = (row.co2 / maxCo2) * 100;
              const safH = (row.saf / maxSaf) * 100;
              return (
                <div key={`${row.month}-${i}`} className="flex-1 flex flex-col items-center gap-2 min-w-[20px]">
                  <div className="w-full flex items-end gap-1.5 h-44">
                    <div className="flex-1 rounded-t-md relative group transition-all"
                      style={{
                        height: `${co2H}%`,
                        backgroundColor: i === emissions.length - 1 ? "#34d399" : "rgba(52,211,153,0.4)",
                      }}>
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                        style={{ color: "#34d399" }}>
                        {row.co2}
                      </span>
                    </div>
                    <div className="flex-1 rounded-t-md relative group transition-all"
                      style={{
                        height: `${safH}%`,
                        backgroundColor: i === emissions.length - 1 ? "#22d3ee" : "rgba(34,211,238,0.4)",
                      }}>
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                        style={{ color: "#22d3ee" }}>
                        {row.saf}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[10px]"
                    style={{ color: "var(--text-muted)" }}>
                    {row.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scope breakdown */}
      <div className="card p-6">
        <div className="label mb-5">Scope breakdown — May</div>
        <div className="space-y-5">
          {[
            { scope: "Scope 1", label: "Direct operations", value: 1840, pct: 47, color: "#34d399" },
            { scope: "Scope 2", label: "Purchased energy", value: 620, pct: 16, color: "#22d3ee" },
            { scope: "Scope 3", label: "Value chain", value: 1480, pct: 37, color: "#fbbf24" },
          ].map((s) => (
            <div key={s.scope}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-sm font-medium"
                    style={{ color: "var(--text-primary)" }}>{s.scope}</span>
                  <span className="text-xs ml-2"
                    style={{ color: "var(--text-muted)" }}>{s.label}</span>
                </div>
                <span className="font-mono text-sm font-bold" style={{ color: s.color }}>
                  {s.value}t
                </span>
              </div>
              <div className="h-2 rounded-full"
                style={{ backgroundColor: "var(--bg-secondary)" }}>
                <div className="h-full rounded-full transition-all"
                  style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
              </div>
              <div className="font-mono text-[10px] mt-1"
                style={{ color: "var(--text-muted)" }}>
                {s.pct}% of total
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 pt-5 border-t" style={{ borderColor: "var(--border)" }}>
          <div className="label mb-2">2030 reduction target</div>
          <div className="h-2.5 rounded-full mb-2 overflow-hidden"
            style={{ backgroundColor: "var(--bg-secondary)" }}>
            <div className="h-full rounded-full"
              style={{
                width: "41%",
                background: "linear-gradient(90deg, #34d399, #22d3ee)",
              }} />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-medium" style={{ color: "#34d399" }}>
              −18.3% achieved
            </span>
            <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
              Target: −45%
            </span>
          </div>
        </div>
      </div>

      {/* Fuel mix */}
      <div className="lg:col-span-3 card p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="label">Fuel mix — last 12 months</span>
          <span className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
            Total: 71,100 t fuel · 2,150 t SAF
          </span>
        </div>
        <div className="flex h-12 rounded-lg overflow-hidden">
          <div className="flex items-center justify-center transition-all"
            style={{ width: "92%", backgroundColor: "rgba(52,211,153,0.2)", borderRight: "1px solid var(--border)" }}>
            <span className="font-mono text-xs font-medium" style={{ color: "#34d399" }}>
              Conventional Jet A — 91.8%
            </span>
          </div>
          <div className="flex items-center justify-center"
            style={{ width: "8%", backgroundColor: "rgba(34,211,238,0.25)" }}>
            <span className="font-mono text-xs font-medium" style={{ color: "#22d3ee" }}>
              SAF 8.2%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}</span>
    </div>
  );
}

/* ============== SAF Tab ============== */

function SafTab() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() =>
    safSuppliers.filter((s) =>
      !search || s.name.toLowerCase().includes(search.toLowerCase())
    ), [search]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SAF suppliers..." className="input" />
        </div>
        <button className="btn btn-ghost justify-center flex-shrink-0">+ Add supplier</button>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto"><div className="min-w-[820px]">
        <div className="grid grid-cols-12 gap-2 px-5 py-3 border-b label"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          <div className="col-span-4">Supplier</div>
          <div className="col-span-2">Volume</div>
          <div className="col-span-2">Blend</div>
          <div className="col-span-2">Cert · Price</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {filtered.map((s) => (
            <div key={s.name} className="grid grid-cols-12 gap-2 px-5 py-4 items-center row-hover">
              <div className="col-span-4">
                <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                  {s.name}
                </div>
                <div className="font-mono text-[10px]"
                  style={{ color: "var(--text-muted)" }}>
                  {s.origin}
                </div>
              </div>
              <div className="col-span-2">
                <div className="font-mono text-base font-bold" style={{ color: "#34d399" }}>
                  {s.volume}t
                </div>
                <div className="font-mono text-[10px]"
                  style={{ color: "var(--text-muted)" }}>
                  YTD volume
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                  {s.blend}
                </div>
                <div className="font-mono text-[10px]"
                  style={{ color: "var(--text-muted)" }}>
                  blend ratio
                </div>
              </div>
              <div className="col-span-2">
                <div className="px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase inline-block"
                  style={{
                    color: "#22d3ee",
                    backgroundColor: "rgba(34,211,238,0.1)",
                    border: "1px solid rgba(34,211,238,0.2)",
                  }}>
                  {s.cert}
                </div>
                <div className="font-mono text-[10px] mt-1"
                  style={{ color: "var(--text-muted)" }}>
                  €{s.price}/t
                </div>
              </div>
              <div className="col-span-2 flex justify-end">
                <span className="px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase"
                  style={{
                    color: s.status === "active" ? "#34d399" : "#fbbf24",
                    backgroundColor: s.status === "active" ? "rgba(52,211,153,0.1)" : "rgba(251,191,36,0.1)",
                  }}>
                  {s.status}
                </span>
              </div>
            </div>
          ))}
        </div>
        </div></div>
      </div>
    </div>
  );
}

/* ============== Reports Tab ============== */

function ReportsTab() {
  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 card overflow-hidden">
        <div className="px-5 py-3 border-b flex items-center justify-between"
          style={{ borderColor: "var(--border)" }}>
          <span className="label">Automated reports</span>
          <button className="btn btn-ghost">+ New report</button>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {reports.map((r) => (
            <div key={r.name} className="px-5 py-4 flex items-center gap-4">
              <div className="flex-1">
                <div className="text-sm font-medium mb-1"
                  style={{ color: "var(--text-primary)" }}>{r.name}</div>
                <div className="flex items-center gap-3 font-mono text-[10px]"
                  style={{ color: "var(--text-muted)" }}>
                  <span>{r.date}</span>
                  <span>·</span>
                  <span>{r.framework}</span>
                  <span>·</span>
                  <span>{r.size}</span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase"
                style={{
                  color: tool.accent,
                  backgroundColor: tool.accentSoft,
                  border: `1px solid ${tool.accentBorder}`,
                }}>
                {r.type}
              </span>
              {r.status === "generating" ? (
                <div className="w-24 h-1.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: "var(--bg-secondary)" }}>
                  <div className="h-full rounded-full animate-pulse"
                    style={{
                      width: "60%",
                      background: `linear-gradient(90deg, ${tool.accent}, transparent)`,
                    }} />
                </div>
              ) : (
                <button className="btn btn-ghost">Download</button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <div className="label mb-4">Reporting frameworks</div>
        <div className="space-y-3">
          {[
            { name: "CSRD / ESRS E1", coverage: 100 },
            { name: "EU Taxonomy", coverage: 96 },
            { name: "GHG Protocol", coverage: 98 },
            { name: "ReFuelEU SAF", coverage: 100 },
            { name: "EU ETS Aviation", coverage: 92 },
            { name: "TCFD", coverage: 78 },
          ].map((f) => (
            <div key={f.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm" style={{ color: "var(--text-primary)" }}>{f.name}</span>
                <span className="font-mono text-xs" style={{ color: "#34d399" }}>{f.coverage}%</span>
              </div>
              <div className="h-1 rounded-full"
                style={{ backgroundColor: "var(--bg-secondary)" }}>
                <div className="h-full rounded-full"
                  style={{ width: `${f.coverage}%`, backgroundColor: "#34d399" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============== ReFuelEU Mandate Tab ============== */

const mandateMilestones = [
  { year: 2025, target: 2, actual: 2.4, fineRisk: false, regulation: "ReFuelEU Aviation Art. 4(1)" },
  { year: 2030, target: 6, actual: null, fineRisk: false, regulation: "Includes 1.2% synthetic SAF sub-mandate" },
  { year: 2032, target: 6, actual: null, fineRisk: false, regulation: "Synthetic SAF sub-mandate: 2.0%" },
  { year: 2035, target: 20, actual: null, fineRisk: true, regulation: "Synthetic SAF sub-mandate: 5.0%" },
  { year: 2040, target: 34, actual: null, fineRisk: true, regulation: "Synthetic SAF sub-mandate: 10.0%" },
  { year: 2045, target: 42, actual: null, fineRisk: true, regulation: "Synthetic SAF sub-mandate: 15.0%" },
  { year: 2050, target: 70, actual: null, fineRisk: true, regulation: "Synthetic SAF sub-mandate: 35.0%" },
];

const obligations = [
  {
    article: "Art. 4 — SAF blending",
    obligor: "Aviation fuel suppliers",
    requirement: "Min. SAF share at EU airports",
    status: "compliant",
    note: "Verified by EASA Q1 2026",
  },
  {
    article: "Art. 5 — Synthetic share",
    obligor: "Fuel suppliers",
    requirement: "Sub-mandate for RFNBOs from 2030",
    status: "preparing",
    note: "Procurement in progress",
  },
  {
    article: "Art. 6 — Airport infrastructure",
    obligor: "Union airports >800k pax/yr",
    requirement: "Must facilitate SAF supply",
    status: "compliant",
    note: "All 3 hubs ready",
  },
  {
    article: "Art. 7 — Aircraft operator obligation",
    obligor: "Operators >500 flights/yr from EU airports",
    requirement: "Min. 90% of fuel uplifted at EU airports",
    status: "compliant",
    note: "94.2% YTD — above threshold",
  },
  {
    article: "Art. 8 — Reporting",
    obligor: "Operators & airports",
    requirement: "Annual report to EASA by 31 March",
    status: "scheduled",
    note: "Auto-generated · ready to submit",
  },
];

function MandateTab() {
  const [selectedYear, setSelectedYear] = useState<number>(2030);
  const selected = mandateMilestones.find((m) => m.year === selectedYear)!;
  const currentMix = 8.2; // current SAF blend %
  const yearsUntil = selected.year - 2026;
  const gap = Math.max(0, selected.target - currentMix);

  return (
    <div className="space-y-5">
      {/* Mandate timeline */}
      <div className="card p-6">
        <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
          <div>
            <span className="label">ReFuelEU Aviation Regulation (EU) 2023/2405</span>
            <h3 className="font-display text-xl font-bold mt-1.5"
              style={{ color: "var(--text-primary)" }}>
              SAF mandate trajectory
            </h3>
            <p className="text-xs mt-1.5 max-w-md"
              style={{ color: "var(--text-muted)" }}>
              Minimum SAF share in aviation fuel supplied at EU airports —
              binding for all fuel suppliers from 1 Jan 2025.
            </p>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold" style={{ color: "#34d399" }}>
              {currentMix}%
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase"
              style={{ color: "var(--text-muted)" }}>
              current blend
            </span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-8 mb-6">
          {/* Track */}
          <div className="absolute top-3 left-0 right-0 h-px"
            style={{ backgroundColor: "var(--border)" }} />
          {/* Filled track */}
          <div className="absolute top-3 left-0 h-px"
            style={{
              width: `${(currentMix / 70) * 100}%`,
              background: "linear-gradient(90deg, #34d399, #22d3ee)",
            }} />

          <div className="relative grid grid-cols-7 gap-1">
            {mandateMilestones.map((m) => {
              const isActive = m.year === selectedYear;
              const isPast = m.actual !== null;
              return (
                <button key={m.year} onClick={() => setSelectedYear(m.year)}
                  className="flex flex-col items-center group">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                    style={{
                      backgroundColor: isActive ? "#34d399" : isPast ? "#34d39940" : "var(--bg-secondary)",
                      border: `2px solid ${isActive ? "#34d399" : isPast ? "#34d399" : "var(--border)"}`,
                      transform: isActive ? "scale(1.15)" : "scale(1)",
                      boxShadow: isActive ? "0 0 0 4px rgba(52,211,153,0.15)" : "none",
                    }}>
                    {isPast && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5L4 7L8 3"
                          stroke={isActive ? "white" : "#34d399"}
                          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <div className="mt-3 text-center">
                    <div className="font-mono text-sm font-bold mb-0.5"
                      style={{
                        color: isActive ? "#34d399" : "var(--text-primary)",
                      }}>
                      {m.target}%
                    </div>
                    <div className="font-mono text-[10px] tracking-widest"
                      style={{ color: "var(--text-muted)" }}>
                      {m.year}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected detail */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 mt-6 border-t"
          style={{ borderColor: "var(--border)" }}>
          <div>
            <div className="label mb-1.5">{selected.year} target</div>
            <div className="font-mono text-2xl font-bold" style={{ color: "#34d399" }}>
              {selected.target}%
            </div>
          </div>
          <div>
            <div className="label mb-1.5">Current vs target</div>
            <div className="font-mono text-2xl font-bold"
              style={{ color: gap > 0 ? "#fbbf24" : "#34d399" }}>
              {gap > 0 ? `−${gap.toFixed(1)}pp` : "On track"}
            </div>
          </div>
          <div>
            <div className="label mb-1.5">Years to deadline</div>
            <div className="font-mono text-2xl font-bold"
              style={{ color: "var(--text-primary)" }}>
              {yearsUntil > 0 ? yearsUntil : "Achieved"}
            </div>
          </div>
          <div>
            <div className="label mb-1.5">Compliance risk</div>
            <div className="font-mono text-2xl font-bold"
              style={{ color: selected.fineRisk && gap > 0 ? "#f87171" : "#34d399" }}>
              {selected.fineRisk && gap > 0 ? "High" : "Low"}
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t font-mono text-[11px]"
          style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
          → {selected.regulation}
        </div>
      </div>

      {/* Obligations */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3 border-b"
          style={{ borderColor: "var(--border)" }}>
          <span className="label">Article-level obligations</span>
        </div>
        <div className="overflow-x-auto"><div className="min-w-[820px]">
        <div className="grid grid-cols-12 gap-2 px-5 py-3 border-b label"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          <div className="col-span-3">Article</div>
          <div className="col-span-3">Obligor</div>
          <div className="col-span-4">Requirement</div>
          <div className="col-span-2 text-right">Status</div>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {obligations.map((o) => {
            const statusColor = o.status === "compliant" ? "#34d399"
              : o.status === "preparing" ? "#fbbf24"
              : "#22d3ee";
            return (
              <div key={o.article} className="grid grid-cols-12 gap-2 px-5 py-4 items-start">
                <div className="col-span-3">
                  <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                    {o.article}
                  </div>
                </div>
                <div className="col-span-3 text-xs"
                  style={{ color: "var(--text-secondary)" }}>
                  {o.obligor}
                </div>
                <div className="col-span-4">
                  <div className="text-sm" style={{ color: "var(--text-primary)" }}>
                    {o.requirement}
                  </div>
                  <div className="font-mono text-[10px] mt-0.5"
                    style={{ color: "var(--text-muted)" }}>
                    {o.note}
                  </div>
                </div>
                <div className="col-span-2 flex justify-end">
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase"
                    style={{
                      color: statusColor,
                      backgroundColor: `${statusColor}15`,
                    }}>
                    {o.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        </div></div>
      </div>
    </div>
  );
}

/* ============== Integrations Tab ============== */

function IntegrationsTab() {
  return (
    <div className="grid md:grid-cols-2 gap-3">
      {integrations.map((i) => (
        <div key={i.name} className="card p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: i.status === "connected" ? "rgba(52,211,153,0.1)" : "rgba(251,191,36,0.1)",
              border: `1px solid ${i.status === "connected" ? "rgba(52,211,153,0.2)" : "rgba(251,191,36,0.2)"}`,
            }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M5 9L8 12L13 6" stroke={i.status === "connected" ? "#34d399" : "#fbbf24"}
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{i.name}</div>
            <div className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
              {i.type} · {i.lastSync}
            </div>
          </div>
          <span className="px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase"
            style={{
              color: i.status === "connected" ? "#34d399" : i.status === "syncing" ? "#fbbf24" : "var(--text-muted)",
              backgroundColor: i.status === "connected" ? "rgba(52,211,153,0.1)" : i.status === "syncing" ? "rgba(251,191,36,0.1)" : "var(--bg-secondary)",
            }}>
            {i.status}
          </span>
        </div>
      ))}
    </div>
  );
}
