"use client";

import Link from "next/link";
import { useState } from "react";

const requirements = [
  { id: "CS-25.1309", title: "Equipment, Systems and Installations", status: "compliant", priority: "high" },
  { id: "CS-E.810", title: "Engine — Type Design", status: "gap", priority: "critical" },
  { id: "AMC 20-3", title: "Maintenance Review Board", status: "in-progress", priority: "medium" },
  { id: "CS-25.571", title: "Damage Tolerance and Fatigue", status: "compliant", priority: "high" },
  { id: "CS-ETSO-C119e", title: "TCAS II Airborne Equipment", status: "gap", priority: "critical" },
  { id: "AMC-20-29", title: "Lithium Battery Systems", status: "in-progress", priority: "high" },
];

const statusConfig = {
  compliant: { label: "Compliant", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
  gap: { label: "Gap", color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
  "in-progress": { label: "In Progress", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
};

const priorityConfig = {
  critical: { label: "CRIT", color: "#ef4444" },
  high: { label: "HIGH", color: "#f59e0b" },
  medium: { label: "MED", color: "#0ea5e9" },
};

const chatMessages = [
  { role: "user", text: "Welke eisen gelden voor elektrisch taxiën?" },
  {
    role: "assistant",
    text: "Voor elektrisch taxiën (e-taxi) zijn de volgende EASA-requirements relevant:\n\n• CS-25.1309 — Systeem safety assessment voor het elektrische aandrijfsysteem\n• AMC 20-29 — Lithium batterijsystemen en thermal runaway protectie\n• CS-E.810 — Type certificering van de elektromotoren\n\nZorg ook voor een compliance matrix t.o.v. Special Conditions SC/E-19 voor hybride en volledig elektrische voortstuwing.",
  },
];

export default function CertifyPage() {
  const [activeTab, setActiveTab] = useState<"workspace" | "chat" | "upload">("workspace");
  const [inputValue, setInputValue] = useState("");

  const stats = {
    total: requirements.length,
    compliant: requirements.filter((r) => r.status === "compliant").length,
    gaps: requirements.filter((r) => r.status === "gap").length,
    inProgress: requirements.filter((r) => r.status === "in-progress").length,
  };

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
            <span className="font-mono text-xs" style={{ color: "var(--accent-blue)" }}>
              CERTIFICATION COPILOT
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ backgroundColor: "var(--accent-blue)" }} />
            <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>BETA</span>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold mb-2" style={{ color: "var(--text-primary)" }}>
            Certification Workspace
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Requirements tracking, gap analysis and AI-assisted compliance for aviation certification programs.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Requirements", value: stats.total, color: "var(--text-primary)" },
            { label: "Compliant", value: stats.compliant, color: "#10b981" },
            { label: "Gaps Detected", value: stats.gaps, color: "#ef4444" },
            { label: "In Progress", value: stats.inProgress, color: "#f59e0b" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border p-4"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <div className="text-2xl font-bold mb-1" style={{ color: stat.color, fontFamily: "IBM Plex Mono" }}>
                {stat.value}
              </div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b" style={{ borderColor: "var(--border)" }}>
          {(["workspace", "chat", "upload"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2.5 text-xs font-medium font-mono tracking-widest uppercase transition-colors"
              style={{
                color: activeTab === tab ? "var(--accent-blue)" : "var(--text-muted)",
                borderBottom: activeTab === tab ? "1px solid var(--accent-blue)" : "1px solid transparent",
                marginBottom: "-1px",
              }}
            >
              {tab === "workspace" ? "Requirements" : tab === "chat" ? "AI Assistant" : "Upload Docs"}
            </button>
          ))}
        </div>

        {/* Workspace tab */}
        {activeTab === "workspace" && (
          <div className="rounded-xl border overflow-hidden"
            style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="px-5 py-3 border-b flex items-center justify-between"
              style={{ borderColor: "var(--border)" }}>
              <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                REQUIREMENTS TRACKER — {requirements.length} ITEMS
              </span>
              <button className="px-3 py-1 rounded-md text-xs font-medium"
                style={{ backgroundColor: "rgba(14,165,233,0.1)", color: "var(--accent-blue)", border: "1px solid rgba(14,165,233,0.2)" }}>
                + Add requirement
              </button>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {requirements.map((req) => {
                const s = statusConfig[req.status as keyof typeof statusConfig];
                const p = priorityConfig[req.priority as keyof typeof priorityConfig];
                return (
                  <div key={req.id} className="px-5 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
                    <div className="font-mono text-xs w-28 flex-shrink-0" style={{ color: "var(--accent-blue)" }}>
                      {req.id}
                    </div>
                    <div className="flex-1 text-sm" style={{ color: "var(--text-primary)" }}>
                      {req.title}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="status-badge px-2 py-0.5 rounded"
                        style={{ color: p.color, backgroundColor: "transparent", border: `1px solid ${p.color}33` }}>
                        {p.label}
                      </span>
                      <span className="status-badge px-2 py-0.5 rounded"
                        style={{ color: s.color, backgroundColor: s.bg }}>
                        {s.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Chat tab */}
        {activeTab === "chat" && (
          <div className="rounded-xl border flex flex-col" style={{
            backgroundColor: "var(--bg-card)", borderColor: "var(--border)", height: "500px"
          }}>
            <div className="px-5 py-3 border-b" style={{ borderColor: "var(--border)" }}>
              <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                AI ASSISTANT — EASA REGULATIONS & COMPLIANCE
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-2xl rounded-xl px-4 py-3 text-sm`}
                    style={{
                      backgroundColor: msg.role === "user" ? "rgba(14,165,233,0.15)" : "var(--bg-secondary)",
                      color: "var(--text-primary)",
                      border: `1px solid ${msg.role === "user" ? "rgba(14,165,233,0.2)" : "var(--border)"}`,
                      whiteSpace: "pre-line",
                      lineHeight: "1.65",
                    }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-xl text-sm flex items-center gap-2"
                  style={{ backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-muted)" }}>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full" style={{
                        backgroundColor: "var(--accent-blue)",
                        animation: `pulse-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
                      }} />
                    ))}
                  </div>
                  Analyzing regulations...
                </div>
              </div>
            </div>
            <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
              <div className="flex gap-3">
                <input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder='Ask anything — "What documents are missing for CS-E.810?"'
                  className="flex-1 rounded-lg px-4 py-2.5 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(14,165,233,0.4)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
                />
                <button className="px-4 py-2 rounded-lg text-sm font-medium"
                  style={{ backgroundColor: "var(--accent-blue)", color: "white" }}>
                  Send
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upload tab */}
        {activeTab === "upload" && (
          <div className="rounded-xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="p-12 flex flex-col items-center justify-center text-center" style={{ minHeight: "300px" }}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                style={{ backgroundColor: "rgba(14,165,233,0.08)", border: "1px dashed rgba(14,165,233,0.3)" }}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M14 4V18M8 10L14 4L20 10" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 22H23" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                Upload Regulatory Documents
              </h3>
              <p className="text-sm mb-6 max-w-sm" style={{ color: "var(--text-secondary)" }}>
                Upload PDFs, certification documents or EASA rules. The AI will parse them into actionable requirements and compliance checklists.
              </p>
              <button className="px-5 py-2.5 rounded-lg text-sm font-medium"
                style={{ backgroundColor: "rgba(14,165,233,0.1)", color: "var(--accent-blue)", border: "1px solid rgba(14,165,233,0.2)" }}>
                Select files to upload
              </button>
              <p className="text-xs mt-3" style={{ color: "var(--text-muted)" }}>
                Supports PDF, DOCX, XLSX — max 50MB per file
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
