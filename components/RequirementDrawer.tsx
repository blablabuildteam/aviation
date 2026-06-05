"use client";

import { useEffect } from "react";

export type DrawerRequirement = {
  id: string;
  title: string;
  category: string;
  status: "compliant" | "gap" | "in-progress";
  priority: "critical" | "high" | "medium";
  owner: string;
  due: string;
  evidence: number;
  required: number;
};

const evidenceTemplates: Record<string, string[]> = {
  "CS-25.1309": [
    "System safety assessment report (SSA-01)",
    "Failure mode and effects analysis (FMEA)",
    "Common cause analysis (CCA)",
    "Particular risk analysis (PRA)",
    "Zonal safety analysis (ZSA)",
    "Fault tree analysis (FTA)",
    "System architecture description",
    "Hazard classification matrix",
    "Test coverage report",
    "Verification cross-reference",
    "Compliance matrix v3",
    "EASA signed acceptance",
  ],
  "CS-E.810": [
    "Type design definition (TDD)",
    "Engine architecture document",
    "Component qualification report",
    "Electric motor type test report",
    "Endurance test campaign (150h)",
    "Vibration qualification DO-160G §8",
    "EMC qualification DO-160G §20",
    "Cooling system characterization",
    "Power electronics qualification",
    "Software DAL-A evidence (DO-178C)",
    "Production specification",
    "Continued airworthiness instructions",
    "Maintenance schedule baseline",
    "Type design review acceptance",
  ],
  "AMC 20-3": [
    "MRB-WG terms of reference",
    "MSG-3 analysis matrix",
    "Initial maintenance schedule",
    "Operator review records",
    "Cross-authority alignment notes",
    "Task interval substantiation",
    "Reliability monitoring plan",
    "Engineering letter on amendments",
    "Operator endorsement letters",
    "Final ISC submission package",
  ],
  "default": [
    "Requirement decomposition document",
    "Test plan and procedures",
    "Test result report",
    "Independent verification",
    "Compliance statement",
    "Cross-reference matrix",
  ],
};

const activityLog = [
  { author: "L. Vermeer", action: "uploaded evidence", item: "FMEA-PROP-V2.pdf", time: "2h ago" },
  { author: "M. Akkerman", action: "changed priority", item: "to Critical", time: "yesterday" },
  { author: "AI Copilot", action: "detected new EASA amendment", item: "CS-25.A28", time: "2 days ago" },
  { author: "K. de Boer", action: "added owner assignment", item: "K. de Boer", time: "3 days ago" },
];

export function RequirementDrawer({
  req,
  onClose,
  onUpdate,
  onDelete,
  accent,
  accentSoft,
  accentBorder,
}: {
  req: DrawerRequirement | null;
  onClose: () => void;
  onUpdate?: (r: DrawerRequirement) => void;
  onDelete?: (id: string) => void;
  accent: string;
  accentSoft: string;
  accentBorder: string;
}) {
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (req) {
      document.addEventListener("keydown", key);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [req, onClose]);

  if (!req) return null;

  const statusLabels: Record<DrawerRequirement["status"], { label: string; color: string }> = {
    compliant: { label: "Compliant", color: "#34d399" },
    gap: { label: "Gap detected", color: "#f87171" },
    "in-progress": { label: "In progress", color: "#fbbf24" },
  };
  const status = statusLabels[req.status];
  const pct = (req.evidence / req.required) * 100;
  const evidenceList = evidenceTemplates[req.id] || evidenceTemplates["default"];
  const daysUntil = Math.round((new Date(req.due).getTime() - Date.now()) / 86400000);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 animate-fade-in"
        style={{
          backgroundColor: "rgba(5,9,18,0.6)",
          backdropFilter: "blur(4px)",
          animationDuration: "0.2s",
        }}
      />

      {/* Drawer */}
      <aside
        className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[640px] flex flex-col animate-fade-up overflow-hidden"
        style={{
          backgroundColor: "var(--bg-card)",
          borderLeft: "1px solid var(--border-bright)",
          boxShadow: "-32px 0 60px -20px rgba(0,0,0,0.6)",
          animationDuration: "0.25s",
        }}
      >
        {/* Top stripe */}
        <div className="h-1" style={{ backgroundColor: accent }} />

        {/* Header */}
        <header className="px-4 sm:px-6 py-4 sm:py-5 border-b flex items-start justify-between gap-4"
          style={{ borderColor: "var(--border)" }}>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs px-2 py-0.5 rounded"
                style={{
                  color: accent,
                  backgroundColor: accentSoft,
                  border: `1px solid ${accentBorder}`,
                }}>
                {req.id}
              </span>
              <span className="font-mono text-[10px] tracking-widest uppercase"
                style={{ color: "var(--text-muted)" }}>
                {req.category}
              </span>
            </div>
            <h2 className="font-display text-xl font-bold leading-tight"
              style={{ color: "var(--text-primary)" }}>
              {req.title}
            </h2>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
            style={{
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
            }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 2L11 11M11 2L2 11" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {/* Status block */}
          <section className="px-6 py-5 grid grid-cols-3 gap-4 border-b"
            style={{ borderColor: "var(--border)" }}>
            <div>
              <div className="label mb-1.5">Status</div>
              <div className="text-sm font-semibold" style={{ color: status.color }}>
                {status.label}
              </div>
            </div>
            <div>
              <div className="label mb-1.5">Owner</div>
              <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                {req.owner}
              </div>
            </div>
            <div>
              <div className="label mb-1.5">Due</div>
              <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                {req.due}
              </div>
              <div className="font-mono text-[10px] mt-0.5"
                style={{ color: daysUntil < 30 ? "#f87171" : "var(--text-muted)" }}>
                {daysUntil > 0 ? `in ${daysUntil} days` : `${Math.abs(daysUntil)} days overdue`}
              </div>
            </div>
          </section>

          {/* Evidence progress */}
          <section className="px-6 py-5 border-b" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between mb-3">
              <span className="label">Evidence completion</span>
              <span className="font-mono text-sm font-bold" style={{ color: accent }}>
                {req.evidence} / {req.required}
              </span>
            </div>
            <div className="h-2 rounded-full"
              style={{ backgroundColor: "var(--bg-secondary)" }}>
              <div className="h-full rounded-full transition-all"
                style={{
                  width: `${pct}%`,
                  backgroundColor: pct === 100 ? "#34d399" : pct < 30 ? "#f87171" : "#fbbf24",
                }} />
            </div>

            <div className="mt-5 space-y-1.5">
              {evidenceList.slice(0, req.required).map((item, i) => {
                const done = i < req.evidence;
                const canToggle = onUpdate && (done && i === req.evidence - 1 || !done && i === req.evidence);
                return (
                  <button key={item}
                    onClick={() => {
                      if (!onUpdate) return;
                      const newEvidence = done ? req.evidence - 1 : req.evidence + 1;
                      const newStatus: DrawerRequirement["status"] = newEvidence === req.required ? "compliant" : "in-progress";
                      onUpdate({ ...req, evidence: newEvidence, status: newStatus });
                    }}
                    disabled={!canToggle}
                    className="flex items-center gap-3 py-1.5 w-full text-left transition-colors rounded -mx-2 px-2"
                    style={{
                      cursor: canToggle ? "pointer" : "default",
                    }}>
                    <div className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-colors"
                      style={{
                        backgroundColor: done ? "#34d39920" : "var(--bg-secondary)",
                        border: `1px solid ${done ? "#34d399" : "var(--border)"}`,
                      }}>
                      {done && (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5L4 7L8 3" stroke="#34d399"
                            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm flex-1"
                      style={{
                        color: done ? "var(--text-muted)" : "var(--text-secondary)",
                        textDecoration: done ? "line-through" : "none",
                      }}>
                      {item}
                    </span>
                    {canToggle && (
                      <span className="font-mono text-[10px] tracking-widest uppercase"
                        style={{ color: accent }}>
                        {done ? "Undo" : "Next →"}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* AI summary */}
          <section className="px-6 py-5 border-b" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="label">AI Analysis</span>
              <span className="font-mono text-[10px] tracking-widest uppercase px-1.5 py-0.5 rounded"
                style={{
                  color: accent,
                  backgroundColor: accentSoft,
                }}>
                Generated
              </span>
            </div>
            <div className="p-4 rounded-lg border"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border)",
              }}>
              <p className="text-sm" style={{ color: "var(--text-secondary)", lineHeight: 1.65 }}>
                Based on the current evidence ({req.evidence}/{req.required}) and the{" "}
                {daysUntil} day window, this requirement is{" "}
                {pct < 30 ? "at high risk" : pct < 70 ? "tracking with delays" : "on track"}.{" "}
                Recommended next action: prepare the next evidence item with{" "}
                <span style={{ color: accent }}>{req.owner}</span> within the next sprint.
                {req.priority === "critical" && " Escalate to the program board if no progress in 7 days."}
              </p>
            </div>
          </section>

          {/* Activity */}
          <section className="px-6 py-5">
            <div className="label mb-3">Recent activity</div>
            <div className="space-y-3">
              {activityLog.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      backgroundColor: a.author === "AI Copilot" ? accentSoft : "var(--bg-secondary)",
                      border: `1px solid ${a.author === "AI Copilot" ? accentBorder : "var(--border)"}`,
                      color: a.author === "AI Copilot" ? accent : "var(--text-secondary)",
                    }}>
                    <span className="font-mono text-[9px] font-bold">
                      {a.author.split(" ").map(s => s[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                        {a.author}
                      </span>{" "}
                      {a.action}{" "}
                      <span style={{ color: accent }}>{a.item}</span>
                    </div>
                    <div className="font-mono text-[10px] mt-0.5"
                      style={{ color: "var(--text-muted)" }}>
                      {a.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="px-4 sm:px-6 py-3 sm:py-4 border-t flex flex-col-reverse sm:flex-row items-stretch sm:items-center sm:justify-between gap-2 sm:gap-3"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
          {onDelete ? (
            <button onClick={() => {
              if (confirm(`Delete ${req.id}? This cannot be undone.`)) {
                onDelete(req.id);
              }
            }}
              className="btn justify-center"
              style={{
                color: "#f87171",
                border: "1px solid rgba(248,113,113,0.2)",
                backgroundColor: "rgba(248,113,113,0.05)",
                transition: "background-color 0.15s ease, border-color 0.15s ease",
              }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.backgroundColor = "rgba(248,113,113,0.12)"; el.style.borderColor = "rgba(248,113,113,0.4)"; }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.backgroundColor = "rgba(248,113,113,0.05)"; el.style.borderColor = "rgba(248,113,113,0.2)"; }}>
              Delete
            </button>
          ) : <span />}
          <div className="flex items-center gap-2">
            {onUpdate && req.evidence < req.required && (
              <button onClick={() => {
                const newEvidence = req.evidence + 1;
                const newStatus: DrawerRequirement["status"] = newEvidence === req.required ? "compliant" : "in-progress";
                onUpdate({ ...req, evidence: newEvidence, status: newStatus });
              }}
                className="btn flex-1 sm:flex-initial justify-center"
                style={{
                  color: "white",
                  background: `linear-gradient(135deg, ${accent}, #0284c7)`,
                  border: `1px solid ${accentBorder}`,
                }}>
                + Add evidence ({req.evidence + 1}/{req.required})
              </button>
            )}
            {onUpdate && req.evidence === req.required && (
              <span className="font-mono text-xs px-3 py-2 rounded flex-1 sm:flex-initial text-center"
                style={{
                  color: "#34d399",
                  backgroundColor: "rgba(52,211,153,0.1)",
                  border: "1px solid rgba(52,211,153,0.2)",
                }}>
                ✓ Fully compliant
              </span>
            )}
          </div>
        </footer>
      </aside>
    </>
  );
}
