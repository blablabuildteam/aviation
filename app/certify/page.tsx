"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { ToolNav } from "@/components/ToolNav";
import { Backdrop } from "@/components/Backdrop";
import { RequirementDrawer } from "@/components/RequirementDrawer";
import { getTool } from "@/lib/tools";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/components/Toast";

const tool = getTool("certify");

type Status = "compliant" | "gap" | "in-progress";
type Priority = "critical" | "high" | "medium";

type Requirement = {
  id: string;
  title: string;
  category: string;
  status: Status;
  priority: Priority;
  owner: string;
  due: string;
  evidence: number;
  required: number;
};

const initialRequirements: Requirement[] = [
  { id: "CS-25.1309", title: "Equipment, Systems and Installations — Safety Assessment", category: "Systems", status: "compliant", priority: "high", owner: "M. Akkerman", due: "2026-07-15", evidence: 12, required: 12 },
  { id: "CS-E.810", title: "Engine Type Design — Electric Propulsion Architecture", category: "Propulsion", status: "gap", priority: "critical", owner: "L. Vermeer", due: "2026-06-30", evidence: 4, required: 14 },
  { id: "AMC 20-3", title: "Maintenance Review Board — Initial Schedule Definition", category: "Maintenance", status: "in-progress", priority: "medium", owner: "S. Yildiz", due: "2026-09-01", evidence: 7, required: 10 },
  { id: "CS-25.571", title: "Damage Tolerance and Fatigue Evaluation", category: "Structures", status: "compliant", priority: "high", owner: "M. Akkerman", due: "2026-08-12", evidence: 18, required: 18 },
  { id: "CS-ETSO-C119e", title: "TCAS II Airborne Equipment — Functional Compliance", category: "Avionics", status: "gap", priority: "critical", owner: "K. de Boer", due: "2026-06-15", evidence: 2, required: 9 },
  { id: "AMC 20-29", title: "Lithium Battery Systems — Thermal Runaway Protection", category: "Propulsion", status: "in-progress", priority: "high", owner: "L. Vermeer", due: "2026-07-22", evidence: 8, required: 11 },
  { id: "SC E-19", title: "Special Conditions — Hybrid Electric Propulsion", category: "Propulsion", status: "in-progress", priority: "critical", owner: "L. Vermeer", due: "2026-08-30", evidence: 5, required: 16 },
  { id: "CS-25.1316", title: "System Lightning Protection", category: "Systems", status: "compliant", priority: "medium", owner: "K. de Boer", due: "2026-09-15", evidence: 6, required: 6 },
  { id: "CS-25.831", title: "Cabin Ventilation Air Quality", category: "Cabin", status: "compliant", priority: "medium", owner: "S. Yildiz", due: "2026-10-01", evidence: 9, required: 9 },
];

const statusConfig: Record<Status, { label: string; color: string; bg: string }> = {
  compliant: { label: "Compliant", color: "#34d399", bg: "rgba(52,211,153,0.12)" },
  gap: { label: "Gap detected", color: "#f87171", bg: "rgba(248,113,113,0.12)" },
  "in-progress": { label: "In progress", color: "#fbbf24", bg: "rgba(251,191,36,0.12)" },
};

const priorityConfig: Record<Priority, { label: string; color: string }> = {
  critical: { label: "CRIT", color: "#f87171" },
  high: { label: "HIGH", color: "#fbbf24" },
  medium: { label: "MED", color: "#38bdf8" },
};

const suggestedPrompts = [
  "Welke eisen gelden voor elektrisch taxiën?",
  "Welke documenten ontbreken voor CS-E.810?",
  "Wat is de status van TCAS II compliance?",
  "Vat de huidige gaps samen voor het audit team",
];

const aiResponses: Record<string, string> = {
  "elektrisch": "Voor elektrisch taxiën (e-taxi) zijn de volgende EASA-requirements relevant:\n\n• CS-25.1309 — System safety assessment voor het elektrische aandrijfsysteem\n• AMC 20-29 — Lithium batterijsystemen en thermal runaway protectie\n• CS-E.810 — Type certificering van de elektromotoren\n• SC E-19 — Special Conditions voor hybride en volledig elektrische voortstuwing\n\nZorg ook voor een compliance matrix t.o.v. de EASA Special Conditions SC/E-19 en koppel je test campaign rechtstreeks aan AMC 20-29 paragrafen 4.3 en 5.1.",
  "documenten": "Voor CS-E.810 ontbreken momenteel:\n\n1. Type Design Review report (TDR-E810-003)\n2. Failure Mode and Effects Analysis (FMEA-PROP-V2)\n3. Endurance test data — minimum 150 hour campaign\n4. Vibration qualification per RTCA DO-160G section 8\n5. Software Quality Assurance evidence per DO-178C DAL-A\n\n→ Aanbeveling: prioriteer items 1 en 2 vóór de A-PMR review op 2026-06-30.",
  "tcas": "TCAS II — Status: GAP DETECTED\n\nHuidig: 2 van 9 evidence items submitted.\n\nOntbrekende items:\n• Functional flight test report (CS-ETSO-C119e §3.2)\n• Interoperability test with Mode S transponder\n• Aural alert verification (RTCA DO-185B)\n• Performance test in dense traffic scenario\n• Software lifecycle data per DO-178C\n\nDeadline: 2026-06-15 (24 dagen). Eigenaar: K. de Boer.",
  "gaps": "Huidige open gaps (gesorteerd op urgentie):\n\n[CRIT] CS-ETSO-C119e — TCAS II — deadline in 24 dagen\n[CRIT] CS-E.810 — Engine Type Design — deadline in 39 dagen\n[CRIT] SC E-19 — Hybrid Propulsion — deadline in 99 dagen\n[HIGH] AMC 20-29 — Lithium Battery Systems — deadline in 61 dagen\n\nTotaal: 4 actieve gaps, waarvan 3 critical. Aanbevolen om volgende week een audit standup te plannen rondom de twee deadlines in juni.",
  "default": "Ik heb je vraag verwerkt. Op basis van de huidige certificeringscontext (EASA CS-25 amendment 28, ReFuelEU mandates en je actieve project workspace) raad ik aan om de relevante requirements te koppelen aan je test campaign.\n\nWil je dat ik een specifieke requirement-set genereer of een document parse?",
};

function getResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("elektr") || q.includes("taxi")) return aiResponses["elektrisch"];
  if (q.includes("document") || q.includes("ontbreek") || q.includes("missing") || q.includes("e.810")) return aiResponses["documenten"];
  if (q.includes("tcas") || q.includes("c119")) return aiResponses["tcas"];
  if (q.includes("gap") || q.includes("samenvat") || q.includes("audit") || q.includes("status")) return aiResponses["gaps"];
  return aiResponses["default"];
}

type ChatMsg = { role: "user" | "assistant"; text: string; ts: number };

export default function CertifyPage() {
  const [tab, setTab] = useState<"workspace" | "chat" | "upload">("workspace");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [requirements, setRequirements] = useLocalStorage<Requirement[]>(
    "certify-requirements-v1",
    initialRequirements,
  );
  const [drawerReq, setDrawerReq] = useState<Requirement | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const { toast } = useToast();

  // Keep drawer in sync with latest requirements
  useEffect(() => {
    if (!drawerReq) return;
    const latest = requirements.find((r) => r.id === drawerReq.id);
    if (latest && latest !== drawerReq) setDrawerReq(latest);
  }, [requirements, drawerReq]);

  function updateRequirement(updated: Requirement) {
    setRequirements((rs) => rs.map((r) => (r.id === updated.id ? updated : r)));
  }

  function deleteRequirement(id: string) {
    setRequirements((rs) => rs.filter((r) => r.id !== id));
    setDrawerReq(null);
    toast("Requirement deleted", { type: "success", description: id });
  }

  function addRequirement(req: Requirement) {
    setRequirements((rs) => [req, ...rs]);
    setAddOpen(false);
    toast("Requirement added", { type: "success", description: `${req.id} · ${req.title}` });
  }

  const filtered = useMemo(() => {
    return requirements.filter((r) => {
      const matchesSearch =
        !search ||
        r.id.toLowerCase().includes(search.toLowerCase()) ||
        r.title.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [requirements, search, statusFilter]);

  const stats = useMemo(() => ({
    total: requirements.length,
    compliant: requirements.filter((r) => r.status === "compliant").length,
    gaps: requirements.filter((r) => r.status === "gap").length,
    inProgress: requirements.filter((r) => r.status === "in-progress").length,
    completion: Math.round(
      (requirements.reduce((acc, r) => acc + r.evidence, 0) /
        requirements.reduce((acc, r) => acc + r.required, 0)) * 100
    ),
  }), [requirements]);

  return (
    <main className="min-h-screen relative">
      <Backdrop />
      <ToolNav tool={tool} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Header */}
        <div className="mb-6 sm:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="min-w-0">
            <span className="label">Workspace · electric-aircraft-program</span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-2"
              style={{ color: "var(--text-primary)" }}>
              Certification Workspace
            </h1>
            <p className="text-sm sm:text-base max-w-2xl"
              style={{ color: "var(--text-secondary)" }}>
              Track requirements, detect gaps and chat with the AI assistant
              about EASA, FAA and national aviation authorities.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button onClick={() => {
              const csv = [
                ["ID", "Title", "Category", "Status", "Priority", "Owner", "Due", "Evidence", "Required"].join(","),
                ...requirements.map(r => [r.id, `"${r.title}"`, r.category, r.status, r.priority, r.owner, r.due, r.evidence, r.required].join(",")),
              ].join("\n");
              const blob = new Blob([csv], { type: "text/csv" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = `requirements-${new Date().toISOString().slice(0,10)}.csv`;
              a.click();
              URL.revokeObjectURL(url);
              toast("Exported", { type: "success", description: `${requirements.length} requirements to CSV` });
            }}
              className="btn btn-ghost flex-1 md:flex-initial justify-center">
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M7 2V10M3 6L7 10L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Export</span>
            </button>
            <button onClick={() => setAddOpen(true)} className="btn flex-1 md:flex-initial justify-center"
              style={{
                color: "white",
                background: "linear-gradient(135deg, var(--accent-blue), #0284c7)",
                border: "1px solid rgba(56,189,248,0.3)",
              }}>
              + New <span className="hidden sm:inline">requirement</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-6 sm:mb-10">
          <StatCard label="Total" value={stats.total} hint="requirements" />
          <StatCard label="Compliant" value={stats.compliant} color="#34d399" hint={`${Math.round((stats.compliant/stats.total)*100)}%`} />
          <StatCard label="Gaps" value={stats.gaps} color="#f87171" hint="active" />
          <StatCard label="In progress" value={stats.inProgress} color="#fbbf24" hint="open" />
          <StatCard label="Evidence" value={`${stats.completion}%`} color="#38bdf8" hint="completion" big />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b items-end overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0"
          style={{ borderColor: "var(--border)" }}>
          {(["workspace", "chat", "upload"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="px-3 sm:px-5 py-3 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors whitespace-nowrap flex-shrink-0"
              style={{
                color: tab === t ? tool.accent : "var(--text-muted)",
                borderBottom: `2px solid ${tab === t ? tool.accent : "transparent"}`,
                marginBottom: "-1px",
              }}>
              {t === "workspace" ? "Requirements" : t === "chat" ? "AI Assistant" : "Documents"}
            </button>
          ))}
        </div>

        {tab === "workspace" && (
          <WorkspaceTab
            filtered={filtered}
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            allRequirements={requirements}
            onOpenDrawer={setDrawerReq}
          />
        )}
        {tab === "chat" && <ChatTab />}
        {tab === "upload" && <UploadTab />}
      </div>

      <RequirementDrawer
        req={drawerReq}
        onClose={() => setDrawerReq(null)}
        onUpdate={updateRequirement}
        onDelete={deleteRequirement}
        accent={tool.accent}
        accentSoft={tool.accentSoft}
        accentBorder={tool.accentBorder}
      />

      {addOpen && (
        <AddRequirementModal
          onClose={() => setAddOpen(false)}
          onCreate={addRequirement}
        />
      )}
    </main>
  );
}

/* ============== Add Requirement Modal ============== */

function AddRequirementModal({ onClose, onCreate }: {
  onClose: () => void;
  onCreate: (r: Requirement) => void;
}) {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Systems");
  const [priority, setPriority] = useState<Priority>("medium");
  const [owner, setOwner] = useState("");
  const [due, setDue] = useState(new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10));
  const [required, setRequired] = useState(8);

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function submit() {
    if (!id.trim() || !title.trim() || !owner.trim()) return;
    onCreate({
      id: id.trim(),
      title: title.trim(),
      category,
      status: "in-progress",
      priority,
      owner: owner.trim(),
      due,
      evidence: 0,
      required,
    });
  }

  const valid = id.trim() && title.trim() && owner.trim();

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:px-4 animate-fade-in"
      onClick={onClose}
      style={{ backgroundColor: "rgba(5,9,18,0.6)", backdropFilter: "blur(4px)", animationDuration: "0.2s" }}>
      <div onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-2xl sm:rounded-xl border overflow-hidden animate-fade-up flex flex-col"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-bright)",
          boxShadow: "0 32px 60px -16px rgba(0,0,0,0.6)",
          animationDuration: "0.25s",
          maxHeight: "calc(100dvh - 1rem)",
        }}>
        <div className="h-1 flex-shrink-0" style={{ backgroundColor: tool.accent }} />
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b flex items-center justify-between flex-shrink-0"
          style={{ borderColor: "var(--border)" }}>
          <h3 className="font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>
            New requirement
          </h3>
          <button onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
            aria-label="Close">
            <svg width="12" height="12" viewBox="0 0 11 11" fill="none">
              <path d="M2 2L9 9M9 2L2 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="px-5 sm:px-6 py-5 space-y-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="label block mb-1.5">Requirement ID</label>
              <input value={id} onChange={(e) => setId(e.target.value)}
                placeholder="CS-25.1xxx" className="input" />
            </div>
            <div>
              <label className="label block mb-1.5">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
                {["Systems", "Propulsion", "Structures", "Avionics", "Maintenance", "Cabin", "Software"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label block mb-1.5">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="Description of the requirement..." className="input" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="label block mb-1.5">Owner</label>
              <input value={owner} onChange={(e) => setOwner(e.target.value)}
                placeholder="Name of responsible person" className="input" />
            </div>
            <div>
              <label className="label block mb-1.5">Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)} className="input">
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="label block mb-1.5">Due date</label>
              <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className="input" />
            </div>
            <div>
              <label className="label block mb-1.5">Evidence items required</label>
              <input type="number" min={1} max={50} value={required}
                onChange={(e) => setRequired(Number(e.target.value))} className="input" />
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-3 sm:py-4 border-t flex flex-col-reverse sm:flex-row sm:justify-end gap-2 flex-shrink-0"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          <button onClick={onClose} className="btn btn-ghost justify-center">Cancel</button>
          <button onClick={submit} disabled={!valid} className="btn justify-center"
            style={{
              color: "white",
              background: valid ? `linear-gradient(135deg, ${tool.accent}, #0284c7)` : "var(--bg-secondary)",
              border: `1px solid ${valid ? tool.accentBorder : "var(--border)"}`,
              opacity: valid ? 1 : 0.5,
            }}>
            Create requirement
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============== Stat Card ============== */

function StatCard({ label, value, hint, color, big }: {
  label: string;
  value: number | string;
  hint?: string;
  color?: string;
  big?: boolean;
}) {
  return (
    <div className="card p-4">
      <div className="label mb-2">{label}</div>
      <div className={`font-mono font-bold mb-1 ${big ? "text-3xl" : "text-2xl"}`}
        style={{ color: color || "var(--text-primary)" }}>
        {value}
      </div>
      {hint && (
        <div className="text-xs" style={{ color: "var(--text-muted)" }}>
          {hint}
        </div>
      )}
    </div>
  );
}

/* ============== Workspace Tab ============== */

function WorkspaceTab({ filtered, search, setSearch, statusFilter, setStatusFilter, allRequirements, onOpenDrawer }: {
  filtered: Requirement[];
  search: string;
  setSearch: (v: string) => void;
  statusFilter: Status | "all";
  setStatusFilter: (v: Status | "all") => void;
  allRequirements: Requirement[];
  onOpenDrawer: (r: Requirement) => void;
}) {
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-0">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: "var(--text-muted)" }}>
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9.5 9.5L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ID or title..."
            className="input pl-10"
          />
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg border overflow-x-auto flex-shrink-0"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          {(["all", "compliant", "in-progress", "gap"] as const).map((s) => {
            const count = s === "all" ? allRequirements.length : allRequirements.filter(r => r.status === s).length;
            const isActive = statusFilter === s;
            return (
              <button key={s} onClick={() => setStatusFilter(s)}
                className="px-2.5 sm:px-3 py-1.5 rounded font-mono text-[10px] tracking-widest uppercase transition-colors flex-shrink-0 whitespace-nowrap"
                style={{
                  color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                  backgroundColor: isActive ? "var(--bg-elevated)" : "transparent",
                  minHeight: 36,
                }}>
                {s === "all" ? "All" : s === "in-progress" ? "Progress" : s} <span style={{ opacity: 0.6 }}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
        <div className="min-w-[920px]">
        <div className="grid grid-cols-12 px-5 py-3 border-b label"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          <div className="col-span-2">ID</div>
          <div className="col-span-4">Requirement</div>
          <div className="col-span-2">Owner · Due</div>
          <div className="col-span-2">Evidence</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {filtered.map((req) => {
            const s = statusConfig[req.status];
            const p = priorityConfig[req.priority];
            const pct = (req.evidence / req.required) * 100;
            return (
              <button key={req.id} onClick={() => onOpenDrawer(req)}
                className="w-full text-left grid grid-cols-12 items-center gap-2 px-5 py-4 transition-colors hover:bg-white/[0.03] cursor-pointer">
                <div className="col-span-2 flex items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded border"
                    style={{
                      color: p.color,
                      borderColor: `${p.color}33`,
                      backgroundColor: `${p.color}10`,
                    }}>
                    {p.label}
                  </span>
                </div>
                <div className="col-span-4">
                  <div className="font-mono text-xs mb-0.5"
                    style={{ color: tool.accent }}>{req.id}</div>
                  <div className="text-sm" style={{ color: "var(--text-primary)" }}>
                    {req.title}
                  </div>
                  <div className="font-mono text-[10px] mt-0.5"
                    style={{ color: "var(--text-faded)" }}>
                    {req.category.toUpperCase()}
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    {req.owner}
                  </div>
                  <div className="font-mono text-[10px]"
                    style={{ color: "var(--text-muted)" }}>
                    DUE {req.due}
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-1.5 rounded-full"
                      style={{ backgroundColor: "var(--bg-secondary)" }}>
                      <div className="h-full rounded-full transition-all"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: pct === 100 ? "#34d399" : pct < 30 ? "#f87171" : "#fbbf24",
                        }} />
                    </div>
                    <span className="font-mono text-[10px]"
                      style={{ color: "var(--text-muted)" }}>
                      {req.evidence}/{req.required}
                    </span>
                  </div>
                </div>
                <div className="col-span-2 flex justify-end items-center gap-2">
                  <span className="px-2 py-1 rounded font-mono text-[10px] tracking-widest uppercase"
                    style={{ color: s.color, backgroundColor: s.bg }}>
                    {s.label}
                  </span>
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none"
                    style={{ color: "var(--text-muted)" }}>
                    <path d="M3 2L7 5.5L3 9" stroke="currentColor"
                      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="px-5 py-10 text-center"
              style={{ color: "var(--text-muted)" }}>
              <div className="text-sm">No requirements match your filters.</div>
            </div>
          )}
        </div>
        </div>
        </div>
      </div>
    </>
  );
}

/* ============== Chat Tab ============== */

function ChatTab() {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "Welkom in de Certification Copilot. Ik ben getraind op EASA CS-25, FAA Part 25, ICAO Annex 8 en je projectdocumentatie. Stel een vraag, of klik een suggestie hieronder.",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking, streaming]);

  async function send(query: string) {
    if (!query.trim() || thinking || streaming) return;
    const userMsg: ChatMsg = { role: "user", text: query, ts: Date.now() };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput("");
    setThinking(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
      });

      if (!res.ok || !res.body) throw new Error("No response body");

      setThinking(false);
      setStreaming(true);
      setMessages((m) => [...m, { role: "assistant", text: "", ts: Date.now() }]);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { ...copy[copy.length - 1], text: acc };
          return copy;
        });
      }
      setStreaming(false);
    } catch (err) {
      setThinking(false);
      setStreaming(false);
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: "Sorry, ik kon de AI niet bereiken. Fallback antwoord:\n\n" + getResponse(query),
          ts: Date.now(),
        },
      ]);
    }
  }

  return (
    <div className="card flex flex-col" style={{ height: "640px" }}>
      <div className="px-5 py-3 border-b flex items-center justify-between"
        style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full animate-pulse-dot" style={{ backgroundColor: tool.accent }} />
          <span className="label">AI Assistant — EASA · FAA · ICAO</span>
        </div>
        <span className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
          gpt-4-turbo · 128k ctx
        </span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-5">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 animate-fade-up ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1L11.5 11H2.5L7 1Z" fill={tool.accent} />
                </svg>
              </div>
            )}
            <div className={`max-w-2xl rounded-2xl px-4 py-3 text-sm`}
              style={{
                backgroundColor: msg.role === "user" ? tool.accentSoft : "var(--bg-secondary)",
                color: "var(--text-primary)",
                border: `1px solid ${msg.role === "user" ? tool.accentBorder : "var(--border)"}`,
                whiteSpace: "pre-line",
                lineHeight: 1.65,
              }}>
              {msg.text}
            </div>
          </div>
        ))}

        {thinking && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
              style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1L11.5 11H2.5L7 1Z" fill={tool.accent} />
              </svg>
            </div>
            <div className="px-4 py-3 rounded-2xl flex items-center gap-2 text-sm"
              style={{
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
              }}>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: tool.accent,
                      animation: `pulse-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }} />
                ))}
              </div>
              <span>Analyzing regulations...</span>
            </div>
          </div>
        )}
      </div>

      {messages.length === 1 && !thinking && (
        <div className="px-5 pb-3">
          <div className="label mb-2.5">Suggested prompts</div>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.map((p) => (
              <button key={p} onClick={() => send(p)}
                className="px-3 py-1.5 rounded-full text-xs transition-colors"
                style={{
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                  backgroundColor: "var(--bg-secondary)",
                }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(input)}
            placeholder='Ask anything — "What documents are missing for CS-E.810?"'
            className="input"
            disabled={thinking || streaming}
          />
          <button onClick={() => send(input)}
            disabled={thinking || streaming || !input.trim()}
            className="btn"
            style={{
              color: "white",
              background: thinking || streaming || !input.trim()
                ? "var(--bg-secondary)"
                : `linear-gradient(135deg, ${tool.accent}, #0284c7)`,
              border: `1px solid ${thinking || streaming || !input.trim() ? "var(--border)" : tool.accentBorder}`,
              opacity: thinking || streaming || !input.trim() ? 0.5 : 1,
            }}>
            Send
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5H11M7.5 3L11 6.5L7.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div className="font-mono text-[10px] mt-2 flex items-center gap-2"
          style={{ color: "var(--text-muted)" }}>
          <span className="w-1 h-1 rounded-full"
            style={{ backgroundColor: streaming ? tool.accent : "var(--text-muted)" }} />
          {streaming ? "Streaming response..." : "Powered by OpenAI gpt-4o-mini · falls back to local knowledge"}
        </div>
      </div>
    </div>
  );
}

/* ============== Upload Tab ============== */

type UploadedDoc = {
  id: string;
  name: string;
  size: string;
  status: "parsing" | "ready" | "queued";
  requirements: number;
  type: string;
};

function UploadTab() {
  const [docs, setDocs] = useState<UploadedDoc[]>([
    { id: "1", name: "EASA-CS-25-Amendment-28.pdf", size: "12.4 MB", status: "ready", requirements: 142, type: "EASA" },
    { id: "2", name: "Project-Type-Design-V3.pdf", size: "8.1 MB", status: "ready", requirements: 87, type: "INTERNAL" },
    { id: "3", name: "FMEA-Propulsion-System.docx", size: "2.3 MB", status: "parsing", requirements: 0, type: "INTERNAL" },
  ]);
  const [dragOver, setDragOver] = useState(false);

  function simulateUpload(name: string) {
    const id = Math.random().toString(36).slice(2);
    setDocs((d) => [
      { id, name, size: "—", status: "queued", requirements: 0, type: "INTERNAL" },
      ...d,
    ]);
    setTimeout(() => {
      setDocs((d) => d.map((x) => x.id === id ? { ...x, status: "parsing", size: `${Math.floor(Math.random() * 12 + 1)}.${Math.floor(Math.random() * 9)} MB` } : x));
    }, 800);
    setTimeout(() => {
      setDocs((d) => d.map((x) => x.id === id ? { ...x, status: "ready", requirements: Math.floor(Math.random() * 100 + 20) } : x));
    }, 3500);
  }

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      {/* Drop zone */}
      <div className="lg:col-span-2">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const files = Array.from(e.dataTransfer.files);
            files.forEach((f) => simulateUpload(f.name));
          }}
          className="card p-12 flex flex-col items-center justify-center text-center transition-all"
          style={{
            borderStyle: "dashed",
            borderColor: dragOver ? tool.accent : "var(--border-bright)",
            backgroundColor: dragOver ? tool.accentSoft : "var(--bg-card)",
            minHeight: 360,
          }}
        >
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
            style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 4V18M8 10L14 4L20 10" stroke={tool.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 22H23" stroke={tool.accent} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h3 className="font-display text-xl font-bold mb-2"
            style={{ color: "var(--text-primary)" }}>
            Upload Regulatory Documents
          </h3>
          <p className="text-sm max-w-md mb-6"
            style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
            Drop PDFs, certification documents or EASA rules here. The AI will
            parse them into actionable requirements and link them to your
            workspace.
          </p>
          <button onClick={() => simulateUpload(`document-${Date.now()}.pdf`)}
            className="btn"
            style={{
              color: "white",
              background: `linear-gradient(135deg, ${tool.accent}, #0284c7)`,
              border: `1px solid ${tool.accentBorder}`,
              padding: "10px 20px",
            }}>
            Simulate file upload
          </button>
          <p className="font-mono text-[10px] tracking-widest mt-4 uppercase"
            style={{ color: "var(--text-muted)" }}>
            PDF · DOCX · XLSX — max 50MB per file
          </p>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Total parsed", value: docs.filter(d => d.status === "ready").length },
            { label: "Reqs extracted", value: docs.reduce((acc, d) => acc + d.requirements, 0) },
            { label: "Currently parsing", value: docs.filter(d => d.status === "parsing").length },
          ].map((s) => (
            <div key={s.label} className="card p-4">
              <div className="label mb-1.5">{s.label}</div>
              <div className="font-mono text-xl font-bold"
                style={{ color: "var(--text-primary)" }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Uploaded queue */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3 border-b" style={{ borderColor: "var(--border)" }}>
          <span className="label">Document queue · {docs.length}</span>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {docs.map((d) => (
            <div key={d.id} className="px-5 py-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5"
                style={{
                  backgroundColor: d.type === "EASA" ? "rgba(56,189,248,0.1)" : "rgba(251,191,36,0.1)",
                  border: `1px solid ${d.type === "EASA" ? "rgba(56,189,248,0.2)" : "rgba(251,191,36,0.2)"}`,
                }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M3 1H8L11 4V12H3V1Z" stroke={d.type === "EASA" ? "#38bdf8" : "#fbbf24"}
                    strokeWidth="1.3" strokeLinejoin="round" />
                  <path d="M8 1V4H11" stroke={d.type === "EASA" ? "#38bdf8" : "#fbbf24"}
                    strokeWidth="1.3" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate" style={{ color: "var(--text-primary)" }}>
                  {d.name}
                </div>
                <div className="font-mono text-[10px] mt-0.5 flex items-center gap-2"
                  style={{ color: "var(--text-muted)" }}>
                  <span>{d.size}</span>
                  <span>·</span>
                  <span>{d.type}</span>
                  {d.status === "ready" && (
                    <>
                      <span>·</span>
                      <span style={{ color: tool.accent }}>{d.requirements} reqs</span>
                    </>
                  )}
                </div>
                {d.status === "parsing" && (
                  <div className="mt-2 h-1 rounded-full overflow-hidden"
                    style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="h-full rounded-full animate-pulse"
                      style={{
                        width: "60%",
                        background: `linear-gradient(90deg, ${tool.accent}, transparent)`,
                      }} />
                  </div>
                )}
              </div>
              <span className="px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase"
                style={{
                  color: d.status === "ready" ? "#34d399" : d.status === "parsing" ? "#fbbf24" : "var(--text-muted)",
                  backgroundColor: d.status === "ready" ? "rgba(52,211,153,0.1)" : d.status === "parsing" ? "rgba(251,191,36,0.1)" : "var(--bg-secondary)",
                }}>
                {d.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
