"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { ToolNav } from "@/components/ToolNav";
import { Backdrop } from "@/components/Backdrop";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/components/Toast";
import { getTool } from "@/lib/tools";

const tool = getTool("certify");

/* ═══════════════════════ TYPES ═══════════════════════ */

type Tab = "navigator" | "readiness" | "gaps" | "roadmap" | "stakeholders" | "documents" | "chat";
type InnovationType = "hydrogen" | "ai-software" | "evtol" | "saf" | "composite" | "uas" | "battery" | "custom";
type ReadinessAnswer = "yes" | "partial" | "no";
type GapStatus = "present" | "partial" | "missing";

interface GapItem {
  id: string;
  name: string;
  status: GapStatus;
  notes: string;
}

interface RegEntry {
  label: string;
  description: string;
  icon: string;
  primary: string[];
  standards: string[];
  route: string;
  complexity: 1 | 2 | 3 | 4;
  months: [number, number];
  cost: string;
  artifacts: string[];
  stakeholders: string[];
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/* ═══════════════════════ REGULATION MAP ═══════════════════════ */

const REGULATION_MAP: Record<InnovationType, RegEntry> = {
  hydrogen: {
    label: "Hydrogen / Fuel System",
    description: "Hydrogen propulsion, fuel storage or distribution systems for aviation applications",
    icon: "H₂",
    primary: ["CS-25 Amendment 28", "EASA SC-H2 Special Condition", "AMC 20-29"],
    standards: ["ISO 19881", "EN 13480", "RTCA DO-160G", "ARP4761", "SAE AS6858"],
    route: "Type Certificate (TC) via EASA SC-H2 Special Condition",
    complexity: 4,
    months: [24, 48],
    cost: "€800k – €3.5M",
    artifacts: [
      "Functional Hazard Assessment (FHA)",
      "Preliminary & System Safety Assessment (PSSA / SSA)",
      "FMEA & Fault Tree Analysis (FTA)",
      "Hydrogen-specific Hazard Assessment",
      "Pressure Vessel Certification (ISO 19881)",
      "Certification Plan",
      "Compliance Matrix",
      "Ground Test Procedures & Reports",
      "Flight Test Plan",
      "Environmental Qualification Tests (DO-160G)",
      "Validation & Verification Reports",
    ],
    stakeholders: ["EASA", "National Aviation Authority (NAA)", "NLR / DLR", "Kiwa / TÜV SÜD (notified body)", "Hydrogen safety specialist"],
  },
  "ai-software": {
    label: "AI / ML Software",
    description: "Machine learning models, AI decision support or autonomous functions in aviation",
    icon: "AI",
    primary: ["EASA AI Roadmap v2.0", "DO-178C (DAL A/B)", "EUROCAE ED-324"],
    standards: ["ARP4754B", "DO-330", "ISO/IEC 42001", "EASA AI/ML concept paper 2024"],
    route: "Software Approval via DO-178C + AI assurance supplement (ED-324)",
    complexity: 4,
    months: [18, 36],
    cost: "€400k – €2M",
    artifacts: [
      "PSAC – Plan for Software Aspects of Certification",
      "Software Requirements Specification (SRS)",
      "Software Design Description (SDD)",
      "Code review & verification evidence",
      "AI/ML model specification & training data description",
      "Operational Design Domain (ODD) definition",
      "Bias, robustness & distribution shift analysis",
      "Human oversight & intervention documentation",
      "Software Configuration Management Plan (SCMP)",
      "Problem Reports & lifecycle data",
    ],
    stakeholders: ["EASA AI Taskforce", "National Aviation Authority", "DO-178 DER (Designated Eng. Representative)", "AI assurance specialist", "SESAR JU partner lab"],
  },
  evtol: {
    label: "eVTOL / Electric Aircraft",
    description: "Electric vertical takeoff/landing or novel electric propulsion aircraft",
    icon: "eVTOL",
    primary: ["EASA SC-VTOL Issue 2", "CS-23 Amendment 5", "Part-21J"],
    standards: ["ARP4761", "ARP4754B", "RTCA DO-311A", "SAE AS6291", "MIL-STD-810H"],
    route: "Type Certificate (TC) via SC-VTOL or CS-23 Amdt 5",
    complexity: 4,
    months: [48, 96],
    cost: "€3M – €15M",
    artifacts: [
      "Certification Basis document",
      "Means of Compliance (MoC) document",
      "Flight Test Plan & reports",
      "Electric propulsion safety case",
      "Battery safety assessment (thermal runaway)",
      "Structural substantiation (static & fatigue)",
      "Emergency Response Plan",
      "Pilot Type Rating program specification",
      "Airworthiness Limitations section",
    ],
    stakeholders: ["EASA Rotorcraft / Propulsion section", "FAA (bilateral agreement)", "NLR Flight Testing", "Battery certification specialist (DNV)", "OEM airframe partner"],
  },
  saf: {
    label: "Sustainable Aviation Fuel",
    description: "SAF production process, blending pathway or supply chain certification",
    icon: "SAF",
    primary: ["ASTM D7566 Annex", "ICAO Annex 16 Vol IV", "EU ReFuelEU (2023/2405)"],
    standards: ["ASTM D4054", "ICAO CORSIA methodology", "RSB certification standard", "ISCC+ scheme"],
    route: "ASTM D7566 Annex approval + CORSIA sustainability certification",
    complexity: 3,
    months: [18, 42],
    cost: "€300k – €1.2M",
    artifacts: [
      "Fuel specification data package (ASTM D4054)",
      "Fit-for-purpose testing results",
      "Sustainability audit report (RSB / ISCC+)",
      "Life Cycle Analysis (LCA) per CORSIA methodology",
      "CORSIA eligibility documentation",
      "Blending protocol & quality management plan",
      "Airline & OEM approval letters",
    ],
    stakeholders: ["ASTM D02.J0.06 Aviation Fuel committee", "ICAO CAAF/3 secretariat", "Airline QA team", "RSB / ISCC auditor", "Accredited fuel test laboratory"],
  },
  composite: {
    label: "Composite Structure",
    description: "New composite materials, structures or novel manufacturing processes",
    icon: "COMP",
    primary: ["CS-25 / CS-23", "FAA AC 21-26", "ASTM material standards", "EN 9100"],
    standards: ["ASTM D3039", "ASTM D3518", "ASTM E1876", "SAE MAM standards", "EN 2562"],
    route: "Material qualification + structural substantiation under CS-25/CS-23",
    complexity: 3,
    months: [18, 42],
    cost: "€500k – €2.5M",
    artifacts: [
      "Material Qualification Report (per MMPDS / CMH-17)",
      "Structural Analysis Report",
      "Coupon, element & sub-component test data",
      "Repair Scheme documentation",
      "NDI (Non-Destructive Inspection) procedures",
      "Damage Tolerance (DT) analysis",
      "Maintenance & inspection requirements",
    ],
    stakeholders: ["EASA Structures specialist", "NLR Structural Testing", "Material supplier / manufacturer", "MRO & repair station"],
  },
  uas: {
    label: "UAS / Drone System",
    description: "Unmanned aircraft for specific category operations or certified UAS",
    icon: "UAS",
    primary: ["EU Reg. 2019/945", "EU Reg. 2019/947", "EASA CS-UAS", "SORA v2.5"],
    standards: ["JARUS SORA", "ARP94910", "ISO 21384", "EUROCAE ED-269", "ASTM F3269"],
    route: "UAS operator authorization via SORA + CS-UAS (specific / certified category)",
    complexity: 2,
    months: [6, 24],
    cost: "€50k – €600k",
    artifacts: [
      "Operational Concept Document (OCD)",
      "SORA analysis & residual risk assessment",
      "Concept of Operations (ConOps)",
      "Ground Risk Class (GRC) assessment",
      "Air Risk Class (ARC) assessment",
      "Emergency & contingency procedures",
      "C2 link budget analysis",
    ],
    stakeholders: ["EASA / National CAA", "ANSP (air traffic service provider)", "Local authority", "Notified body (UAS-specific)"],
  },
  battery: {
    label: "Battery / Energy Storage",
    description: "Aviation battery systems, battery management systems or energy storage",
    icon: "BAT",
    primary: ["CS-E Battery", "RTCA DO-311A", "SAE AS6968", "CS-25 Amendment 28"],
    standards: ["UN 38.3", "IEC 62133-2", "UL 2580", "ARP5765", "IEC 62660"],
    route: "Propulsion TC modification + battery-specific TSO/ETSO",
    complexity: 3,
    months: [12, 30],
    cost: "€300k – €1.5M",
    artifacts: [
      "Battery Safety Assessment (thermal runaway analysis)",
      "Environmental qualification tests (DO-160G)",
      "Cell abuse test results",
      "Battery Management System (BMS) verification evidence",
      "Charging system compliance",
      "Maintenance procedures & limitations",
    ],
    stakeholders: ["EASA Propulsion section", "Cell manufacturer", "Battery test lab (DNV / TÜV SÜD)", "Aircraft OEM integration team"],
  },
  custom: {
    label: "Custom / Other Innovation",
    description: "Novel innovation requiring regulatory classification before certification pathway",
    icon: "?",
    primary: ["To be determined via EASA pre-consultation"],
    standards: ["Applicable codes TBD after classification"],
    route: "Regulatory pre-consultation → classification → certification basis definition",
    complexity: 2,
    months: [6, 24],
    cost: "TBD after classification",
    artifacts: [
      "Innovation description document",
      "Preliminary hazard identification",
      "Regulatory pre-consultation request letter",
      "Technical classification memo",
    ],
    stakeholders: ["EASA General Aviation section", "National Aviation Authority", "Aviation consultant (pre-consultation support)"],
  },
};

/* ═══════════════════════ READINESS QUESTIONS ═══════════════════════ */

const READINESS_QUESTIONS: { id: string; cat: string; q: string; w: number }[] = [
  { id: "q01", cat: "Technology", q: "Your innovation has reached at least TRL 4 (technology validated in lab environment)?", w: 3 },
  { id: "q02", cat: "Technology", q: "A functional prototype or proof-of-concept exists and has been demonstrated?", w: 3 },
  { id: "q03", cat: "Technology", q: "Key performance parameters are defined and have been measured against targets?", w: 2 },
  { id: "q04", cat: "Technology", q: "Critical design decisions are stable — no major architecture changes expected?", w: 2 },
  { id: "q05", cat: "Safety Analysis", q: "A preliminary hazard analysis (PHA or Functional Hazard Assessment) has been performed?", w: 4 },
  { id: "q06", cat: "Safety Analysis", q: "Failure modes and their effects have been systematically analyzed (FMEA/FMECA)?", w: 4 },
  { id: "q07", cat: "Safety Analysis", q: "Safety objectives are defined and allocated to system / component level?", w: 3 },
  { id: "q08", cat: "Safety Analysis", q: "Known failure modes are mitigated or accepted with documented justification?", w: 3 },
  { id: "q09", cat: "Documentation", q: "A certification plan or compliance roadmap has been drafted and discussed with the authority?", w: 3 },
  { id: "q10", cat: "Documentation", q: "System requirements are documented, baselined and under version control?", w: 3 },
  { id: "q11", cat: "Documentation", q: "A requirement traceability matrix (RTM) exists linking regulations to design to test?", w: 2 },
  { id: "q12", cat: "Documentation", q: "Design documentation covers system architecture and all key design decisions?", w: 2 },
  { id: "q13", cat: "Testing", q: "Verification test procedures are defined for all critical functions?", w: 3 },
  { id: "q14", cat: "Testing", q: "Environmental qualification tests (DO-160G or equivalent) are planned and resourced?", w: 2 },
  { id: "q15", cat: "Testing", q: "Verification evidence for key requirements is available or formally in progress?", w: 3 },
  { id: "q16", cat: "Testing", q: "A test facility or lab partnership for certification tests has been identified and contracted?", w: 2 },
  { id: "q17", cat: "Organization", q: "A Quality Management System (EN/AS 9100) is implemented and externally audited?", w: 3 },
  { id: "q18", cat: "Organization", q: "Configuration management and change control processes are operational?", w: 2 },
  { id: "q19", cat: "Organization", q: "Certification has been formally discussed in a pre-application meeting with EASA / NAA?", w: 4 },
  { id: "q20", cat: "Organization", q: "Dedicated budget and timeline for the full certification program are formally allocated?", w: 3 },
];

const SCAN_CATEGORIES = ["Technology", "Safety Analysis", "Documentation", "Testing", "Organization"];

/* ═══════════════════════ ROADMAP ═══════════════════════ */

const ROADMAP_PHASES = [
  {
    id: "p1", name: "Concept & Regulatory Framing", months: [0, 3], color: "#38bdf8", cost: "€20–80k", effort: "Low",
    milestones: ["Regulatory pre-consultation (EASA/NAA)", "Certification basis identified", "Authority kick-off meeting", "Initial hazard identification"],
    deliverables: ["Certification Plan (draft)", "Preliminary FHA", "Project master schedule"],
  },
  {
    id: "p2", name: "Preliminary Design & Safety", months: [3, 10], color: "#6366f1", cost: "€80–350k", effort: "Medium",
    milestones: ["System architecture review", "PSSA completed", "Means of Compliance agreed with authority", "SOI-1 (Stage of Involvement 1)"],
    deliverables: ["PSSA", "System Requirements Specification", "Compliance Checklist v1", "Test strategy"],
  },
  {
    id: "p3", name: "Detailed Design", months: [10, 20], color: "#a78bfa", cost: "€150–700k", effort: "High",
    milestones: ["Critical Design Review (CDR)", "All test procedures finalized", "SOI-2 with authority", "Configuration baseline frozen"],
    deliverables: ["SSA (draft)", "FMEA/FMECA", "Verification Plans", "Configuration Management Plan"],
  },
  {
    id: "p4", name: "Testing & Evidence Closure", months: [20, 32], color: "#f59e0b", cost: "€300k–1.8M", effort: "Very high",
    milestones: ["Ground testing complete", "Operational / flight trials", "All compliance items closed", "SOI-3 / final authority review"],
    deliverables: ["Complete test reports", "Verification Reports", "SSA final", "Full compliance matrix"],
  },
  {
    id: "p5", name: "Certification & Approval", months: [32, 38], color: "#34d399", cost: "€80–400k", effort: "Medium",
    milestones: ["Authority final compliance review", "Type Inspection Authorization (TIA)", "Type Certificate / STC issuance"],
    deliverables: ["TC / STC certificate", "Type Certificate Data Sheet (TCDS)", "Flight Manual supplement", "Approved Maintenance Documentation"],
  },
];

/* ═══════════════════════ STAKEHOLDERS ═══════════════════════ */

const STAKEHOLDERS = [
  { name: "EASA", desc: "European Union Aviation Safety Agency — primary regulatory authority for TC/STC/ETSO", phase: "All phases", priority: "critical" as const, type: "authority" },
  { name: "National Aviation Authority (NAA)", desc: "ILT (NL), LBA (DE), DGAC (FR) — national oversight and validation of the certification program", phase: "Phase 1, 3, 5", priority: "critical" as const, type: "authority" },
  { name: "NLR – Netherlands Aerospace Centre", desc: "Independent test & research institute for complex certification campaigns and structural testing", phase: "Phase 3–4", priority: "high" as const, type: "lab" },
  { name: "DLR – German Aerospace Center", desc: "Research & certification technical support for novel technologies (hydrogen, AI, composites)", phase: "Phase 2–4", priority: "high" as const, type: "lab" },
  { name: "TÜV SÜD / Bureau Veritas", desc: "Notified body and approved test lab for structural, electrical and safety qualification testing", phase: "Phase 3–5", priority: "high" as const, type: "notified" },
  { name: "Kiwa (NL notified body)", desc: "Dutch notified body for product approval and EN 9100 / QMS audits", phase: "Phase 3–5", priority: "medium" as const, type: "notified" },
  { name: "AFuzion / Assystem", desc: "Specialized aviation certification consulting (DO-178, ARP4761, process audits, DER services)", phase: "Phase 1–5", priority: "medium" as const, type: "consultant" },
  { name: "OEM / System Integrator", desc: "Aircraft or system OEM that holds or supports the Type Certificate", phase: "Phase 2–5", priority: "high" as const, type: "industry" },
  { name: "Tier-1 Suppliers (Safran, Collins, Honeywell)", desc: "Component / subsystem suppliers with Design Organisation Approval (DOA)", phase: "Phase 2–4", priority: "medium" as const, type: "industry" },
  { name: "Clean Aviation / SESAR JU", desc: "EU R&D programs providing co-funding, regulatory facilitation and demo opportunities", phase: "Phase 1–2", priority: "low" as const, type: "program" },
];

/* ═══════════════════════ DOCUMENT TEMPLATES ═══════════════════════ */

const DOC_TEMPLATES = [
  { id: "d01", name: "Certification Plan (CP)", cat: "Planning", desc: "Master document describing certification approach, basis, schedule and responsibilities.", pages: "25–40 pages", priority: "critical" as const },
  { id: "d02", name: "Compliance Checklist / Matrix", cat: "Planning", desc: "Maps every applicable requirement to the means of compliance and evidence reference.", pages: "50–200 rows", priority: "critical" as const },
  { id: "d03", name: "Functional Hazard Assessment (FHA)", cat: "Safety", desc: "Top-level safety analysis identifying all failure conditions and their severity classification.", pages: "15–30 pages", priority: "critical" as const },
  { id: "d04", name: "Preliminary System Safety Assessment (PSSA)", cat: "Safety", desc: "Safety requirements allocation and architecture-level safety analysis.", pages: "20–40 pages", priority: "critical" as const },
  { id: "d05", name: "System Safety Assessment (SSA)", cat: "Safety", desc: "Final verification that all safety requirements are met at system level.", pages: "30–60 pages", priority: "critical" as const },
  { id: "d06", name: "FMEA / FMECA", cat: "Safety", desc: "Systematic analysis of failure modes, their effects on system function and criticality ranking.", pages: "100–500 rows", priority: "critical" as const },
  { id: "d07", name: "Requirement Traceability Matrix (RTM)", cat: "Requirements", desc: "Bidirectional traceability from regulations → design requirements → test evidence.", pages: "Dynamic matrix", priority: "critical" as const },
  { id: "d08", name: "System Requirements Specification (SRS)", cat: "Requirements", desc: "Formal, verifiable system-level requirements with acceptance criteria.", pages: "40–80 pages", priority: "critical" as const },
  { id: "d09", name: "Verification Plan", cat: "Testing", desc: "How each requirement will be verified — by test, analysis, inspection or similarity.", pages: "20–40 pages", priority: "high" as const },
  { id: "d10", name: "Test Procedures", cat: "Testing", desc: "Step-by-step procedures for executing verification and validation tests.", pages: "Per test article", priority: "high" as const },
  { id: "d11", name: "Verification Reports", cat: "Testing", desc: "Documented test results with pass/fail determination and compliance findings.", pages: "Per test item", priority: "high" as const },
  { id: "d12", name: "Configuration Management Plan (CMP)", cat: "Organization", desc: "How the design baseline is controlled, released and changed through the certification program.", pages: "10–20 pages", priority: "medium" as const },
];

/* ═══════════════════════ DEMO TOUR ═══════════════════════ */

const TOUR_STEPS = [
  {
    tab: null as Tab | null,
    title: "Certification Copilot — Demo",
    description: "This tool takes any aviation innovation from concept to a complete certification gap analysis in under 10 minutes. The demo is pre-loaded with a hydrogen fuel system (350-bar tank).",
    hint: "Follow this tour step-by-step, or close it and explore freely.",
    icon: "🚀",
  },
  {
    tab: "navigator" as Tab,
    title: "1 — Regulatory Navigator",
    description: "Select your innovation type. The system automatically maps applicable EASA regulations, certification route, standards and all required evidence artifacts — no regulatory expertise needed.",
    hint: "The hydrogen system maps to CS-25 + SC-H2 Special Condition. 11 required artifacts identified in seconds.",
    icon: "⚡",
  },
  {
    tab: "readiness" as Tab,
    title: "2 — Readiness Scan",
    description: "A 20-question maturity diagnostic across Technology, Safety Analysis, Documentation, Testing and Organization. Calculates your readiness score and surfaces the top 3 gaps immediately.",
    hint: "The demo shows ~35% readiness — typical for early-stage innovation. This alone justifies the first expert conversation.",
    icon: "📋",
  },
  {
    tab: "gaps" as Tab,
    title: "3 — Evidence Gap Analysis",
    description: "The core value. Every artifact required for your certification route is tracked here. Mark what exists, what's partial and what's missing — the gap analysis consultants charge €50–200k to produce.",
    hint: "Demo: 2 artifacts present · 2 partial · 7 missing. This directly tells a team where to focus next.",
    icon: "🔍",
  },
  {
    tab: "roadmap" as Tab,
    title: "4 — Digital Roadmap",
    description: "A 5-phase Gantt timeline of the full certification program. Each phase shows milestones, deliverables, time and cost. Adapted to your selected innovation type.",
    hint: "Hydrogen system: 24–48 months · €800k–€3.5M total program cost.",
    icon: "📅",
  },
  {
    tab: "stakeholders" as Tab,
    title: "5 — Stakeholder Map",
    description: "Identifies every party that needs to be involved: EASA, national authorities, test labs (NLR, DLR), notified bodies (TÜV SÜD, Kiwa), consultants and OEMs — with phase and priority.",
    hint: "Most innovators underestimate who needs to be involved and when. This map makes it explicit.",
    icon: "👥",
  },
  {
    tab: "documents" as Tab,
    title: "6 — Document Generator",
    description: "All certification documents required for your route (FHA, SSA, FMEA, Compliance Matrix, Verification Reports…). Generates structured draft templates as a starting point.",
    hint: "Click 'Generate draft' on any document. Teams typically spend weeks structuring these from scratch.",
    icon: "📝",
  },
  {
    tab: "chat" as Tab,
    title: "7 — AI Certification Coach",
    description: "An AI assistant with full context about your product, regulation and certification status. Like having an ARP4761 or DO-178C expert on call — specific, relevant, always available.",
    hint: "Try: 'What are the biggest risks for our hydrogen certification?' or 'When should we first contact EASA?'",
    icon: "🤖",
  },
];

/* ═══════════════════════ MAIN PAGE ═══════════════════════ */

export default function CertifyPage() {
  const [tab, setTab] = useState<Tab>("navigator");
  const [selectedType, setSelectedType] = useState<InnovationType | null>(null);
  const [productName, setProductName] = useLocalStorage<string>("certify-product-name", "");
  const [productDesc, setProductDesc] = useLocalStorage<string>("certify-product-desc", "");
  const [navStep, setNavStep] = useState<1 | 2 | 3>(1);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisStatus, setAnalysisStatus] = useState("");
  const [scanAnswers, setScanAnswers] = useLocalStorage<Record<string, ReadinessAnswer>>("certify-scan-v2", {});
  const [gapItems, setGapItems] = useLocalStorage<GapItem[]>("certify-gaps-v2", []);
  const [expandedPhase, setExpandedPhase] = useState<string | null>("p1");
  const [tourStep, setTourStep] = useState<number | null>(null);
  const { toast } = useToast();

  const regulation = selectedType ? REGULATION_MAP[selectedType] : null;

  const readinessScore = useMemo(() => {
    const answered = Object.keys(scanAnswers).length;
    if (answered === 0) return null;
    const totalWeight = READINESS_QUESTIONS.reduce((a, q) => a + q.w * 2, 0);
    const achieved = READINESS_QUESTIONS.reduce((a, q) => {
      const ans = scanAnswers[q.id];
      if (ans === "yes") return a + q.w * 2;
      if (ans === "partial") return a + q.w;
      return a;
    }, 0);
    return Math.round((achieved / totalWeight) * 100);
  }, [scanAnswers]);

  const gapSummary = useMemo(() => ({
    present: gapItems.filter(g => g.status === "present").length,
    partial: gapItems.filter(g => g.status === "partial").length,
    missing: gapItems.filter(g => g.status === "missing").length,
    total: gapItems.length,
  }), [gapItems]);

  function runAnalysis(typeOverride?: InnovationType, isDemo = false) {
    const type = typeOverride ?? selectedType;
    if (!type) return;
    setAnalysisLoading(true);
    const steps = [
      "Classifying innovation type…",
      "Matching applicable regulations…",
      "Identifying certification route…",
      "Mapping required evidence artifacts…",
      "Calculating complexity and timeline…",
    ];
    let i = 0;
    setAnalysisStatus(steps[0]);
    const interval = setInterval(() => {
      i++;
      if (i < steps.length) {
        setAnalysisStatus(steps[i]);
      } else {
        clearInterval(interval);
        const reg = REGULATION_MAP[type];
        const items: GapItem[] = reg.artifacts.map((a, idx) => ({
          id: `${type}-${idx}`,
          name: a,
          status: isDemo
            ? (idx < 2 ? "present" : idx < 4 ? "partial" : "missing")
            : "missing" as GapStatus,
          notes: isDemo && idx === 2
            ? "Preliminary analysis drafted, pending authority review"
            : isDemo && idx === 3 ? "Supplier input received, analysis in progress" : "",
        }));
        setGapItems(items);
        setAnalysisLoading(false);
        setNavStep(3);
        setAnalysisStatus("");
      }
    }, 750);
  }

  function loadDemoScenario() {
    setSelectedType("hydrogen");
    setProductName("HydroValve LH₂ Tank System — v1.2");
    setProductDesc("High-pressure 350-bar liquid hydrogen storage system for regional aircraft, integrated into the fuselage belly compartment. Includes pressure regulation, venting and safety shutoff mechanisms compliant with ISO 19881.");
    setTab("navigator");
    setNavStep(2);
    setScanAnswers({
      q01: "yes", q02: "yes", q03: "partial", q04: "no",
      q05: "partial", q06: "no", q07: "no", q08: "no",
      q09: "no", q10: "partial", q11: "no", q12: "partial",
      q13: "no", q14: "no", q15: "no", q16: "no",
      q17: "no", q18: "partial", q19: "no", q20: "no",
    });
    runAnalysis("hydrogen", true);
    toast("Demo scenario loaded — HydroValve LH₂ Tank System", { type: "success" });
  }

  const tabs: { id: Tab; label: string; short: string; badge?: string }[] = [
    { id: "navigator", label: "Regulatory Navigator", short: "Navigator", badge: navStep === 3 ? "✓" : undefined },
    { id: "readiness", label: "Readiness Scan", short: "Readiness", badge: readinessScore !== null ? `${readinessScore}%` : undefined },
    { id: "gaps", label: "Evidence Gaps", short: "Gaps", badge: gapSummary.total > 0 ? `${gapSummary.missing}` : undefined },
    { id: "roadmap", label: "Roadmap", short: "Roadmap" },
    { id: "stakeholders", label: "Stakeholder Map", short: "Stakeholders" },
    { id: "documents", label: "Documents", short: "Documents" },
    { id: "chat", label: "AI Coach", short: "AI Coach" },
  ];

  return (
    <main className="min-h-screen relative">
      <Backdrop />
      <ToolNav tool={tool} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">

        {/* Header */}
        <div className="mb-6 sm:mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="min-w-0">
            <span className="label">
              {selectedType ? `Active program · ${REGULATION_MAP[selectedType].label}` : "No program loaded · start in Navigator"}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-2" style={{ color: "var(--text-primary)" }}>
              Certification Copilot
            </h1>
            <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--text-secondary)" }}>
              From idea to certified product — map your regulatory path, scan readiness, close evidence gaps and plan your timeline in one workspace.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 flex-wrap no-print">
            {regulation && <ComplexityBadge n={regulation.complexity} />}
            <button
              onClick={() => window.print()}
              className="btn btn-ghost text-xs flex items-center gap-1.5"
              title="Print / save as PDF">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M3 4V2h7v2M2 4h9a1 1 0 011 1v4H9v2H4V9H1V5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="hidden sm:inline">Export PDF</span>
            </button>
            <button
              onClick={() => setTourStep(0)}
              className="btn btn-ghost text-xs flex items-center gap-1.5"
              style={{ borderColor: "rgba(56,189,248,0.35)", color: "var(--accent-blue)" }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M6.5 5.5v4M6.5 4h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <span className="hidden sm:inline">Tour</span>
            </button>
            <button
              onClick={loadDemoScenario}
              className="btn text-xs flex items-center gap-1.5"
              style={{
                background: `linear-gradient(135deg, ${tool.accent}, #0284c7)`,
                border: `1px solid ${tool.accentBorder}`,
                color: "white",
                padding: "7px 14px",
              }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v5M6 1L4 3M6 1L8 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M1 8v1.5A1.5 1.5 0 002.5 11h7A1.5 1.5 0 0011 9.5V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Load demo
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-6 sm:mb-8">
          <StatCard
            label="Regulatory route"
            value={selectedType ? "Mapped" : "—"}
            color={selectedType ? "#34d399" : undefined}
            hint={regulation ? regulation.route.split(" via ")[1] || regulation.route : "Run Navigator first"}
          />
          <StatCard
            label="Readiness score"
            value={readinessScore !== null ? `${readinessScore}%` : "—"}
            color={readinessScore !== null ? (readinessScore >= 70 ? "#34d399" : readinessScore >= 40 ? "#fbbf24" : "#f87171") : undefined}
            hint={readinessScore !== null ? (readinessScore >= 70 ? "Ready to proceed" : readinessScore >= 40 ? "Gaps to close" : "Not ready yet") : "Complete the scan"}
          />
          <StatCard
            label="Evidence gaps"
            value={gapSummary.total > 0 ? `${gapSummary.missing}` : "—"}
            color={gapSummary.missing > 0 ? "#f87171" : gapSummary.total > 0 ? "#34d399" : undefined}
            hint={gapSummary.total > 0 ? `${gapSummary.present} ready · ${gapSummary.partial} partial · ${gapSummary.missing} missing` : "Run Navigator first"}
          />
          <StatCard
            label="Complexity"
            value={regulation ? "●".repeat(regulation.complexity) : "—"}
            color={regulation ? (["#34d399", "#fbbf24", "#f97316", "#f87171"] as const)[regulation.complexity - 1] : undefined}
            hint={regulation ? (["Low", "Medium", "High", "Very high"] as const)[regulation.complexity - 1] : "—"}
          />
          <StatCard
            label="Timeline est."
            value={regulation ? `${regulation.months[0]}–${regulation.months[1]}mo` : "—"}
            hint={regulation?.cost || "—"}
            big
          />
        </div>

        {/* Flow indicator */}
        <div className="flex items-center gap-1 mb-3 overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 pb-1 no-print">
          {[
            { key: "navigator", label: "Navigate", done: navStep === 3, active: tab === "navigator" },
            { key: "readiness", label: "Scan", done: readinessScore !== null, active: tab === "readiness", badge: readinessScore !== null ? `${readinessScore}%` : undefined },
            { key: "gaps", label: "Gap Analysis", done: gapSummary.total > 0 && gapSummary.missing === 0, active: tab === "gaps", badge: gapSummary.total > 0 ? `${gapSummary.missing} gap${gapSummary.missing !== 1 ? "s" : ""}` : undefined },
            { key: "roadmap", label: "Roadmap", done: false, active: tab === "roadmap" },
          ].map((step, idx, arr) => (
            <div key={step.key} className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={() => setTab(step.key as Tab)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] tracking-wide transition-all"
                style={{
                  backgroundColor: step.active ? tool.accentSoft : step.done ? "rgba(52,211,153,0.08)" : "var(--bg-secondary)",
                  border: `1px solid ${step.active ? tool.accentBorder : step.done ? "rgba(52,211,153,0.25)" : "var(--border)"}`,
                  color: step.active ? tool.accent : step.done ? "#34d399" : "var(--text-muted)",
                }}>
                <span className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold"
                  style={{
                    backgroundColor: step.active ? tool.accent : step.done ? "#34d399" : "var(--border)",
                    color: step.active || step.done ? "#050912" : "var(--text-muted)",
                  }}>
                  {step.done ? "✓" : idx + 1}
                </span>
                {step.label}
                {step.badge && (
                  <span className="px-1 py-0.5 rounded text-[8px]"
                    style={{
                      backgroundColor: step.done ? "rgba(52,211,153,0.15)" : "rgba(248,113,113,0.12)",
                      color: step.done ? "#34d399" : "#f87171",
                    }}>
                    {step.badge}
                  </span>
                )}
              </button>
              {idx < arr.length - 1 && (
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" style={{ color: "var(--border)", flexShrink: 0 }}>
                  <path d="M0 4h10M7 1l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-0.5 mb-6 border-b items-end overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0" style={{ borderColor: "var(--border)" }}>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="px-3 sm:px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors whitespace-nowrap flex-shrink-0 flex items-center gap-1.5"
              style={{
                color: tab === t.id ? tool.accent : "var(--text-muted)",
                borderBottom: `2px solid ${tab === t.id ? tool.accent : "transparent"}`,
                marginBottom: "-1px",
              }}>
              <span className="hidden sm:inline">{t.label}</span>
              <span className="sm:hidden">{t.short}</span>
              {t.badge && (
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded"
                  style={{
                    color: t.badge === "✓" ? "#34d399" : "var(--text-muted)",
                    backgroundColor: t.badge === "✓" ? "rgba(52,211,153,0.1)" : "var(--bg-secondary)",
                    border: `1px solid ${t.badge === "✓" ? "rgba(52,211,153,0.3)" : "var(--border)"}`,
                  }}>
                  {t.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === "navigator" && (
          <NavigatorTab
            step={navStep} setStep={setNavStep}
            selectedType={selectedType} setSelectedType={setSelectedType}
            productName={productName} setProductName={setProductName}
            productDesc={productDesc} setProductDesc={setProductDesc}
            regulation={regulation}
            analysisLoading={analysisLoading} analysisStatus={analysisStatus}
            runAnalysis={runAnalysis}
            onGoToGaps={() => setTab("gaps")}
            onGoToRoadmap={() => setTab("roadmap")}
            onGoToReadiness={() => setTab("readiness")}
          />
        )}
        {tab === "readiness" && (
          <ReadinessScanTab answers={scanAnswers} setAnswers={setScanAnswers} score={readinessScore} />
        )}
        {tab === "gaps" && (
          <GapAnalysisTab items={gapItems} setItems={setGapItems} regulation={regulation} selectedType={selectedType} toast={toast} />
        )}
        {tab === "roadmap" && (
          <RoadmapTab regulation={regulation} expandedPhase={expandedPhase} setExpandedPhase={setExpandedPhase} />
        )}
        {tab === "stakeholders" && (
          <StakeholderTab regulation={regulation} />
        )}
        {tab === "documents" && (
          <DocumentsTab regulation={regulation} toast={toast} />
        )}
        {tab === "chat" && (
          <AIChatTab productName={productName} selectedType={selectedType} regulation={regulation} />
        )}
      </div>

      {/* Tour overlay */}
      {tourStep !== null && (() => {
        const step = TOUR_STEPS[tourStep];
        const isLast = tourStep === TOUR_STEPS.length - 1;
        return (
          <div className="fixed bottom-6 left-1/2 no-print"
            style={{ transform: "translateX(-50%)", zIndex: 100, width: "min(660px, calc(100vw - 2rem))" }}>
            <div className="card p-5 sm:p-6 relative" style={{
              border: `1px solid ${tool.accentBorder}`,
              boxShadow: `0 0 40px rgba(14,165,233,0.15), 0 20px 40px rgba(0,0,0,0.5)`,
              backdropFilter: "blur(12px)",
            }}>
              {/* Progress dots */}
              <div className="flex items-center gap-1.5 mb-4">
                {TOUR_STEPS.map((_, i) => (
                  <button key={i} onClick={() => { setTourStep(i); if (TOUR_STEPS[i].tab) setTab(TOUR_STEPS[i].tab!); }}
                    className="rounded-full transition-all"
                    style={{
                      width: i === tourStep ? 20 : 6,
                      height: 6,
                      backgroundColor: i === tourStep ? tool.accent : i < tourStep ? "rgba(14,165,233,0.4)" : "var(--border)",
                    }} />
                ))}
                <span className="font-mono text-[10px] ml-auto" style={{ color: "var(--text-muted)" }}>
                  {tourStep + 1} / {TOUR_STEPS.length}
                </span>
              </div>

              <div className="flex items-start gap-3 mb-4">
                <span className="text-2xl flex-shrink-0">{step.icon}</span>
                <div>
                  <div className="font-display text-base font-bold mb-1" style={{ color: "var(--text-primary)" }}>
                    {step.title}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="rounded-lg px-3.5 py-2.5 text-xs mb-4 flex items-start gap-2"
                style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
                <span style={{ color: tool.accent }}>→</span>
                <span style={{ color: "var(--text-secondary)" }}>{step.hint}</span>
              </div>

              <div className="flex items-center gap-2">
                {tourStep > 0 && (
                  <button onClick={() => {
                    const prev = tourStep - 1;
                    setTourStep(prev);
                    if (TOUR_STEPS[prev].tab) setTab(TOUR_STEPS[prev].tab!);
                  }} className="btn btn-ghost text-xs">
                    ← Previous
                  </button>
                )}
                <div className="flex-1" />
                <button onClick={() => setTourStep(null)} className="btn btn-ghost text-xs" style={{ color: "var(--text-muted)" }}>
                  End tour
                </button>
                <button onClick={() => {
                  if (isLast) { setTourStep(null); return; }
                  const next = tourStep + 1;
                  setTourStep(next);
                  if (TOUR_STEPS[next].tab) setTab(TOUR_STEPS[next].tab!);
                }} className="btn text-xs"
                  style={{ background: `linear-gradient(135deg, ${tool.accent}, #0284c7)`, border: `1px solid ${tool.accentBorder}`, color: "white", padding: "7px 16px" }}>
                  {isLast ? "Done ✓" : "Next →"}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </main>
  );
}

/* ═══════════════════════ NAVIGATOR TAB ═══════════════════════ */

const INNOVATION_TYPES: { id: InnovationType; label: string; desc: string; icon: string; color: string }[] = [
  { id: "hydrogen", label: "Hydrogen System", desc: "Fuel storage, propulsion or distribution", icon: "H₂", color: "#38bdf8" },
  { id: "ai-software", label: "AI / ML Software", desc: "Machine learning, autonomous functions", icon: "AI", color: "#a78bfa" },
  { id: "evtol", label: "eVTOL / Electric Aircraft", desc: "Electric propulsion, novel aircraft", icon: "⚡", color: "#22d3ee" },
  { id: "saf", label: "Sustainable Aviation Fuel", desc: "SAF production or supply pathway", icon: "🌿", color: "#34d399" },
  { id: "composite", label: "Composite Structure", desc: "New materials or novel structures", icon: "◈", color: "#fb923c" },
  { id: "uas", label: "UAS / Drone", desc: "Unmanned aircraft system", icon: "◎", color: "#fbbf24" },
  { id: "battery", label: "Battery System", desc: "Aviation energy storage, BMS", icon: "⬡", color: "#f472b6" },
  { id: "custom", label: "Custom / Other", desc: "Novel concept needing classification", icon: "?", color: "#94a3b8" },
];

function NavigatorTab({
  step, setStep,
  selectedType, setSelectedType,
  productName, setProductName,
  productDesc, setProductDesc,
  regulation,
  analysisLoading, analysisStatus,
  runAnalysis, onGoToGaps, onGoToRoadmap, onGoToReadiness,
}: {
  step: 1 | 2 | 3; setStep: (s: 1 | 2 | 3) => void;
  selectedType: InnovationType | null; setSelectedType: (t: InnovationType | null) => void;
  productName: string; setProductName: (v: string) => void;
  productDesc: string; setProductDesc: (v: string) => void;
  regulation: RegEntry | null;
  analysisLoading: boolean; analysisStatus: string;
  runAnalysis: () => void;
  onGoToGaps: () => void; onGoToRoadmap: () => void; onGoToReadiness: () => void;
}) {
  /* Step 1 — select innovation type */
  if (step === 1) return (
    <div className="space-y-6">
      <div className="card p-6 sm:p-8">
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            What are you certifying?
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.65 }}>
            Select your innovation type. The Copilot will map the applicable regulations, certification route, required evidence and timeline — so you start with a complete picture, not a blank page.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {INNOVATION_TYPES.map((t) => {
            const isSelected = selectedType === t.id;
            return (
              <button key={t.id} onClick={() => setSelectedType(t.id)}
                className="text-left p-4 rounded-xl border relative group"
                style={{
                  borderColor: isSelected ? t.color + "60" : "var(--border)",
                  backgroundColor: isSelected ? t.color + "12" : "var(--bg-secondary)",
                  boxShadow: isSelected ? `0 0 0 1px ${t.color}25, 0 8px 24px -8px ${t.color}30` : "none",
                  transition: "border-color 0.18s ease, background-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease",
                  transform: isSelected ? "translateY(-2px)" : "none",
                }}>
                <div className="font-mono text-lg font-bold mb-2 transition-transform group-hover:scale-110 duration-150 origin-left"
                  style={{ color: t.color }}>
                  {t.icon}
                </div>
                <div className="font-semibold text-sm mb-1" style={{ color: "var(--text-primary)" }}>{t.label}</div>
                <div className="text-xs leading-snug" style={{ color: "var(--text-muted)" }}>{t.desc}</div>
                {isSelected && (
                  <div className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full" style={{ backgroundColor: t.color }} />
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
                  style={{ border: `1px solid ${t.color}30`, backgroundColor: t.color + "05" }} />
              </button>
            );
          })}
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => setStep(2)}
            disabled={!selectedType}
            className="btn"
            style={{
              color: "white",
              background: selectedType ? `linear-gradient(135deg, ${tool.accent}, #0284c7)` : "var(--bg-secondary)",
              border: `1px solid ${selectedType ? tool.accentBorder : "var(--border)"}`,
              opacity: selectedType ? 1 : 0.4,
              padding: "11px 24px",
            }}>
            Continue to product details
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5H11M7.5 3L11 6.5L7.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Regulation quick-reference table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
          <span className="label">Regulation quick-reference by innovation type</span>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-4 gap-2 px-5 py-3 label border-b" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
              <div>Innovation</div><div>Primary regulation</div><div>Certification route</div><div>Complexity · Timeline</div>
            </div>
            {INNOVATION_TYPES.filter(t => t.id !== "custom").map((t) => {
              const r = REGULATION_MAP[t.id];
              return (
                <div key={t.id}
                  className="grid grid-cols-4 gap-2 px-5 py-3.5 items-start border-b last:border-0 row-hover group"
                  style={{ borderColor: "var(--border)" }}
                  onClick={() => { setSelectedType(t.id); setStep(2); }}>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold transition-colors group-hover:text-white" style={{ color: t.color }}>{t.label}</span>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: t.color }}>
                      <path d="M2 5H8M5.5 2.5L8 5L5.5 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{r.primary[0]}</div>
                  <div className="text-xs" style={{ color: "var(--text-secondary)", lineHeight: 1.4 }}>{r.route.split(" via ")[0]}</div>
                  <div>
                    <span className="font-mono text-xs" style={{ color: (["#34d399", "#fbbf24", "#f97316", "#f87171"] as const)[r.complexity - 1] }}>
                      {"●".repeat(r.complexity)}{"○".repeat(4 - r.complexity)}
                    </span>
                    <span className="font-mono text-[10px] ml-2" style={{ color: "var(--text-muted)" }}>{r.months[0]}–{r.months[1]}mo</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  /* Analysis loading — must be checked before step 2 since navStep stays 2 during the interval */
  if (analysisLoading) return (
    <div className="card p-12 flex flex-col items-center justify-center min-h-[360px] text-center">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative"
        style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="animate-spin" style={{ animationDuration: "1.5s" }}>
          <circle cx="14" cy="14" r="11" stroke={tool.accentBorder} strokeWidth="2" />
          <path d="M14 3C18.97 3 23.12 6.15 24.7 10.5" stroke={tool.accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="font-display text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
        Analysing regulatory landscape
      </div>
      <div className="font-mono text-sm animate-pulse" style={{ color: tool.accent }}>
        {analysisStatus}
      </div>
    </div>
  );

  /* Step 2 — product details */
  if (step === 2) return (
    <div className="max-w-2xl space-y-5">
      <button onClick={() => setStep(1)} className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase"
        style={{ color: "var(--text-muted)" }}>
        <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
          <path d="M9 5.5H2M5 2.5L2 5.5L5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to type selection
      </button>

      <div className="card p-6 sm:p-8">
        {selectedType && (
          <div className="flex items-center gap-3 mb-6 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm flex-shrink-0"
              style={{
                backgroundColor: INNOVATION_TYPES.find(t => t.id === selectedType)!.color + "15",
                border: `1px solid ${INNOVATION_TYPES.find(t => t.id === selectedType)!.color}40`,
                color: INNOVATION_TYPES.find(t => t.id === selectedType)!.color,
              }}>
              {INNOVATION_TYPES.find(t => t.id === selectedType)!.icon}
            </div>
            <div>
              <div className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
                {INNOVATION_TYPES.find(t => t.id === selectedType)!.label}
              </div>
              <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Selected type · {REGULATION_MAP[selectedType].route.split(" via ")[0]}
              </div>
            </div>
          </div>
        )}

        <h2 className="font-display text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
          Describe your product
        </h2>
        <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
          This helps the Copilot contextualise the regulatory mapping and pre-fill your workspace.
        </p>

        <div className="space-y-4">
          <div>
            <label className="label block mb-1.5">Product / project name <span style={{ color: "#f87171" }}>*</span></label>
            <input value={productName} onChange={e => setProductName(e.target.value)}
              placeholder="e.g. HydroFuel LH2 Tank System v1" className="input" />
          </div>
          <div>
            <label className="label block mb-1.5">Brief description <span style={{ color: "#f87171" }}>*</span></label>
            <textarea value={productDesc} onChange={e => setProductDesc(e.target.value)}
              placeholder="What does it do, who uses it, and what is the application context? (e.g. 350-bar hydrogen storage for regional aircraft, integrated into the fuselage belly compartment)"
              className="input resize-none" rows={4} />
          </div>
        </div>

        <div className="mt-6 pt-6 border-t flex flex-col-reverse sm:flex-row sm:justify-between gap-3" style={{ borderColor: "var(--border)" }}>
          <button onClick={() => setStep(1)} className="btn btn-ghost justify-center">Back</button>
          <button
            onClick={runAnalysis}
            disabled={!productName.trim() || !productDesc.trim()}
            className="btn justify-center"
            style={{
              color: "white",
              background: productName.trim() && productDesc.trim() ? `linear-gradient(135deg, ${tool.accent}, #0284c7)` : "var(--bg-secondary)",
              border: `1px solid ${productName.trim() && productDesc.trim() ? tool.accentBorder : "var(--border)"}`,
              opacity: productName.trim() && productDesc.trim() ? 1 : 0.4,
              padding: "11px 28px",
            }}>
            Analyse regulatory path
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5H11M7.5 3L11 6.5L7.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );

  /* Step 3 — results */
  if (step === 3 && regulation && selectedType) return (
    <div className="space-y-5">
      {/* Result header */}
      <div className="card p-5 sm:p-7 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${tool.accent}, transparent)` }} />
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded border"
                style={{ color: "#34d399", borderColor: "rgba(52,211,153,0.3)", backgroundColor: "rgba(52,211,153,0.08)" }}>
                ✓ Route identified
              </span>
              <ComplexityBadge n={regulation.complexity} />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
              {productName || regulation.label}
            </h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{productDesc || regulation.description}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button onClick={() => { setStep(2); }} className="btn btn-ghost text-xs">
              Edit product
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Left: regulations & standards */}
          <div className="space-y-4">
            <div>
              <div className="label mb-2">Primary regulations</div>
              <div className="space-y-1.5">
                {regulation.primary.map((r, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: tool.accent }} />
                    <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="label mb-2">Applicable standards</div>
              <div className="flex flex-wrap gap-1.5">
                {regulation.standards.map((s, i) => (
                  <span key={i} className="font-mono text-[10px] tracking-wide px-2 py-1 rounded border"
                    style={{ color: "var(--text-secondary)", borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: route, timeline, cost */}
          <div className="space-y-3">
            <div className="rounded-xl p-4" style={{ backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
              <div className="label mb-1.5">Certification route</div>
              <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{regulation.route}</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-4" style={{ backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
                <div className="label mb-1">Timeline estimate</div>
                <div className="font-mono text-xl font-bold" style={{ color: tool.accent }}>{regulation.months[0]}–{regulation.months[1]}</div>
                <div className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>months</div>
              </div>
              <div className="rounded-xl p-4" style={{ backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
                <div className="label mb-1">Cost estimate</div>
                <div className="font-display text-base font-bold" style={{ color: "#fbbf24" }}>{regulation.cost}</div>
                <div className="font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>total program</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Required artifacts */}
      <div className="card overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
          <div>
            <span className="label">Required certification artifacts</span>
            <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {regulation.artifacts.length} evidence items required for this route — pre-loaded in Gap Analysis
            </div>
          </div>
          <span className="font-mono text-xs px-2 py-1 rounded border"
            style={{ color: "#f87171", borderColor: "rgba(248,113,113,0.3)", backgroundColor: "rgba(248,113,113,0.08)" }}>
            {regulation.artifacts.length} required
          </span>
        </div>
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {regulation.artifacts.map((a, i) => (
            <div key={i} className="px-5 sm:px-6 py-3.5 flex items-center gap-3">
              <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0 font-mono text-[10px]"
                style={{ backgroundColor: "rgba(248,113,113,0.1)", color: "#f87171", border: "1px solid rgba(248,113,113,0.2)" }}>
                ✗
              </div>
              <span className="text-sm" style={{ color: "var(--text-primary)" }}>{a}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTAs */}
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { label: "Open Gap Analysis →", desc: "Track which artifacts you have vs. need", action: onGoToGaps, accent: true },
          { label: "View Roadmap →", desc: "Phase-by-phase timeline with milestones", action: onGoToRoadmap, accent: false },
          { label: "Run Readiness Scan →", desc: "Score your current certification readiness", action: onGoToReadiness, accent: false },
        ].map((c) => (
          <button key={c.label} onClick={c.action}
            className="card p-4 text-left hover:border-[var(--border-bright)] transition-colors group"
            style={{ border: c.accent ? `1px solid ${tool.accentBorder}` : undefined }}>
            <div className="font-semibold text-sm mb-1 group-hover:underline" style={{ color: c.accent ? tool.accent : "var(--text-primary)" }}>
              {c.label}
            </div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>{c.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );

  return null;
}

/* ═══════════════════════ READINESS SCAN TAB ═══════════════════════ */

function ReadinessScanTab({
  answers, setAnswers, score,
}: {
  answers: Record<string, ReadinessAnswer>;
  setAnswers: (v: Record<string, ReadinessAnswer> | ((p: Record<string, ReadinessAnswer>) => Record<string, ReadinessAnswer>)) => void;
  score: number | null;
}) {
  const answeredCount = Object.values(answers).filter(Boolean).length;
  const totalCount = READINESS_QUESTIONS.length;

  const categoryScores = useMemo(() => {
    return SCAN_CATEGORIES.map(cat => {
      const qs = READINESS_QUESTIONS.filter(q => q.cat === cat);
      const maxW = qs.reduce((a, q) => a + q.w * 2, 0);
      const achieved = qs.reduce((a, q) => {
        const ans = answers[q.id];
        if (ans === "yes") return a + q.w * 2;
        if (ans === "partial") return a + q.w;
        return a;
      }, 0);
      const answeredInCat = qs.filter(q => answers[q.id]).length;
      const pct = answeredInCat > 0 ? Math.round((achieved / maxW) * 100) : null;
      return { cat, pct, answeredInCat, totalInCat: qs.length };
    });
  }, [answers]);

  const topGaps = useMemo(() => {
    return READINESS_QUESTIONS
      .filter(q => answers[q.id] === "no" || answers[q.id] === "partial")
      .sort((a, b) => {
        const aScore = answers[a.id] === "no" ? 0 : 1;
        const bScore = answers[b.id] === "no" ? 0 : 1;
        if (aScore !== bScore) return aScore - bScore;
        return b.w - a.w;
      })
      .slice(0, 3);
  }, [answers]);

  function answer(id: string, val: ReadinessAnswer) {
    setAnswers(prev => ({ ...prev, [id]: val }));
  }

  const scoreColor = score === null ? tool.accent : score >= 70 ? "#34d399" : score >= 40 ? "#fbbf24" : "#f87171";

  return (
    <div className="space-y-5">
      {/* Score header */}
      <div className="card p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>
              Certification Readiness Scan
            </h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Answer 20 questions across 5 categories. The Copilot scores your readiness and identifies the top gaps to close.
            </p>
          </div>
          <div className="text-center flex-shrink-0">
            <div className="font-display text-5xl font-extrabold leading-none mb-1"
              style={{ color: score !== null ? scoreColor : "var(--text-muted)" }}>
              {score !== null ? `${score}%` : "—"}
            </div>
            <div className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>
              {answeredCount}/{totalCount} answered
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 rounded-full overflow-hidden mb-5" style={{ backgroundColor: "var(--bg-secondary)" }}>
          <div className="h-full rounded-full transition-all duration-500"
            style={{ width: `${(answeredCount / totalCount) * 100}%`, backgroundColor: tool.accent }} />
        </div>

        {/* Category breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {categoryScores.map(({ cat, pct, answeredInCat, totalInCat }) => {
            const catColor = pct === null ? "var(--text-muted)" : pct >= 70 ? "#34d399" : pct >= 40 ? "#fbbf24" : "#f87171";
            return (
              <div key={cat} className="rounded-xl p-3" style={{ backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
                <div className="label mb-1.5 truncate">{cat}</div>
                <div className="font-mono text-lg font-bold" style={{ color: catColor }}>
                  {pct !== null ? `${pct}%` : "—"}
                </div>
                <div className="font-mono text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>
                  {answeredInCat}/{totalInCat} done
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top gaps */}
      {topGaps.length > 0 && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
            <span className="label">Top {topGaps.length} gaps to close</span>
          </div>
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {topGaps.map((q, i) => (
              <div key={q.id} className="px-5 py-4 flex items-start gap-3">
                <div className="font-mono text-xs font-bold flex-shrink-0 w-5 mt-0.5" style={{ color: "#f87171" }}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm mb-1" style={{ color: "var(--text-primary)" }}>{q.q}</div>
                  <div className="flex items-center gap-3">
                    <span className="label">{q.cat}</span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                      style={{
                        color: answers[q.id] === "no" ? "#f87171" : "#fbbf24",
                        backgroundColor: answers[q.id] === "no" ? "rgba(248,113,113,0.1)" : "rgba(251,191,36,0.1)",
                      }}>
                      {answers[q.id] === "no" ? "Not done" : "Partial"}
                    </span>
                    <span className="label">Priority weight: {q.w}/4</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Questions by category */}
      {SCAN_CATEGORIES.map(cat => {
        const qs = READINESS_QUESTIONS.filter(q => q.cat === cat);
        return (
          <div key={cat} className="card overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
              <span className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{cat}</span>
              <span className="label">{qs.filter(q => answers[q.id]).length}/{qs.length} answered</span>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {qs.map((q) => {
                const ans = answers[q.id];
                return (
                  <div key={q.id} className="px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm" style={{ color: "var(--text-primary)", lineHeight: 1.5 }}>{q.q}</div>
                      <div className="mt-1">
                        <span className="label">Weight: {q.w}/4</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      {(["yes", "partial", "no"] as ReadinessAnswer[]).map(v => {
                        const isActive = ans === v;
                        const cfg = {
                          yes: { label: "Yes", color: "#34d399", bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.3)" },
                          partial: { label: "Partial", color: "#fbbf24", bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.3)" },
                          no: { label: "No", color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.3)" },
                        }[v];
                        return (
                          <button key={v} onClick={() => answer(q.id, v)}
                            className="px-3 py-1.5 rounded-lg font-mono text-[10px] tracking-widest uppercase"
                            style={{
                              color: isActive ? cfg.color : "var(--text-muted)",
                              backgroundColor: isActive ? cfg.bg : "transparent",
                              border: `1px solid ${isActive ? cfg.border : "var(--border)"}`,
                              minHeight: 36,
                              transition: "all 0.15s ease",
                              transform: isActive ? "scale(1.05)" : "scale(1)",
                            }}
                            onMouseEnter={e => { if (!isActive) { const el = e.currentTarget; el.style.color = cfg.color; el.style.backgroundColor = cfg.bg; el.style.borderColor = cfg.border; } }}
                            onMouseLeave={e => { if (!isActive) { const el = e.currentTarget; el.style.color = "var(--text-muted)"; el.style.backgroundColor = "transparent"; el.style.borderColor = "var(--border)"; } }}>
                            {cfg.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════ GAP ANALYSIS TAB ═══════════════════════ */

function GapAnalysisTab({
  items, setItems, regulation, selectedType, toast,
}: {
  items: GapItem[];
  setItems: (v: GapItem[] | ((p: GapItem[]) => GapItem[])) => void;
  regulation: RegEntry | null;
  selectedType: InnovationType | null;
  toast: (title: string, opts?: { type?: "success" | "error" | "info"; description?: string }) => void;
}) {
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");

  function setStatus(id: string, status: GapStatus) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, status } : i));
  }
  function setNotes(id: string, notes: string) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, notes } : i));
  }
  function remove(id: string) {
    setItems(prev => prev.filter(i => i.id !== id));
  }
  function add() {
    if (!newName.trim()) return;
    setItems(prev => [...prev, { id: `custom-${Date.now()}`, name: newName.trim(), status: "missing", notes: "" }]);
    setNewName("");
    setAdding(false);
    toast("Artifact added", { type: "success" });
  }

  const present = items.filter(i => i.status === "present").length;
  const partial = items.filter(i => i.status === "partial").length;
  const missing = items.filter(i => i.status === "missing").length;
  const pct = items.length > 0 ? Math.round((present + partial * 0.5) / items.length * 100) : 0;

  if (items.length === 0) return (
    <div className="card p-12 text-center">
      <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-5"
        style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="6" y="4" width="16" height="20" rx="2" stroke={tool.accent} strokeWidth="1.5" />
          <path d="M10 10h8M10 14h8M10 18h5" stroke={tool.accent} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="font-display text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>No artifacts loaded</div>
      <div className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
        Complete the Navigator first — it will pre-populate your gap analysis with the required evidence artifacts.
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Progress summary */}
      <div className="card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
          <div>
            <div className="label mb-1">Evidence readiness</div>
            <div className="font-display text-4xl font-extrabold" style={{ color: pct >= 70 ? "#34d399" : pct >= 40 ? "#fbbf24" : "#f87171" }}>
              {pct}%
            </div>
          </div>
          <div className="flex gap-5">
            {[
              { label: "Present", count: present, color: "#34d399", icon: "✓" },
              { label: "Partial", count: partial, color: "#fbbf24", icon: "~" },
              { label: "Missing", count: missing, color: "#f87171", icon: "✗" },
            ].map(({ label, count, color, icon }) => (
              <div key={label} className="text-center">
                <div className="font-mono text-2xl font-bold" style={{ color }}>{count}</div>
                <div className="label mt-0.5">{icon} {label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--bg-secondary)" }}>
          <div className="h-full rounded-full flex">
            <div className="h-full transition-all duration-500" style={{ width: `${(present / items.length) * 100}%`, backgroundColor: "#34d399" }} />
            <div className="h-full transition-all duration-500" style={{ width: `${(partial / items.length) * 100}%`, backgroundColor: "#fbbf24" }} />
          </div>
        </div>
      </div>

      {/* Artifact list */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
          <span className="label">
            {regulation ? `Required artifacts — ${regulation.route.split(" via ")[0]}` : "Certification artifacts"}
          </span>
          <button onClick={() => setAdding(true)} className="btn btn-ghost text-xs">+ Add artifact</button>
        </div>

        {adding && (
          <div className="px-5 py-4 border-b flex gap-2" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
            <input autoFocus value={newName} onChange={e => setNewName(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") add(); if (e.key === "Escape") setAdding(false); }}
              placeholder="Artifact name…" className="input flex-1" />
            <button onClick={add} className="btn btn-ghost flex-shrink-0">Add</button>
            <button onClick={() => setAdding(false)} className="btn btn-ghost flex-shrink-0">Cancel</button>
          </div>
        )}

        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {items.map((item) => {
            const statusCfg = {
              present: { label: "Present", color: "#34d399", bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.25)", icon: "✓" },
              partial: { label: "Partial", color: "#fbbf24", bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.25)", icon: "~" },
              missing: { label: "Missing", color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.25)", icon: "✗" },
            }[item.status];
            return (
              <div key={item.id} className="px-5 py-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item.name}</div>
                  </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                    {(["present", "partial", "missing"] as GapStatus[]).map(s => {
                      const cfg = {
                        present: { icon: "✓", label: "Present", color: "#34d399", bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.3)", hoverBg: "rgba(52,211,153,0.18)" },
                        partial: { icon: "~", label: "Partial", color: "#fbbf24", bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.3)", hoverBg: "rgba(251,191,36,0.18)" },
                        missing: { icon: "✗", label: "Missing", color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.3)", hoverBg: "rgba(248,113,113,0.18)" },
                      }[s];
                      const isActive = item.status === s;
                      return (
                        <button key={s} onClick={() => setStatus(item.id, s)}
                          title={cfg.label}
                          className="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-xs group/btn"
                          style={{
                            color: isActive ? cfg.color : "var(--text-muted)",
                            backgroundColor: isActive ? cfg.bg : "transparent",
                            border: `1px solid ${isActive ? cfg.border : "var(--border)"}`,
                            transition: "all 0.15s ease",
                            transform: isActive ? "scale(1.08)" : "scale(1)",
                          }}
                          onMouseEnter={e => { if (!isActive) { (e.currentTarget as HTMLButtonElement).style.backgroundColor = cfg.bg; (e.currentTarget as HTMLButtonElement).style.color = cfg.color; (e.currentTarget as HTMLButtonElement).style.borderColor = cfg.border; } }}
                          onMouseLeave={e => { if (!isActive) { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)"; } }}>
                          {cfg.icon}
                        </button>
                      );
                    })}
                    <button onClick={() => remove(item.id)} className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ color: "var(--text-muted)", border: "1px solid transparent" }}>
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <path d="M2 2L9 9M9 2L2 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                </div>
                {item.status === "partial" && (
                  <input value={item.notes} onChange={e => setNotes(item.id, e.target.value)}
                    placeholder="What's missing or incomplete?"
                    className="input mt-2 text-xs" style={{ fontSize: 13 }} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════ ROADMAP TAB ═══════════════════════ */

function RoadmapTab({
  regulation, expandedPhase, setExpandedPhase,
}: {
  regulation: RegEntry | null;
  expandedPhase: string | null;
  setExpandedPhase: (id: string | null) => void;
}) {
  const totalMonths = regulation ? regulation.months[1] : 38;
  const tickInterval = totalMonths <= 24 ? 3 : totalMonths <= 48 ? 6 : 12;
  const ticks = Array.from({ length: Math.floor(totalMonths / tickInterval) + 1 }, (_, i) => i * tickInterval);
  const LABEL_W = 140;

  return (
    <div className="space-y-4">
      {/* Gantt chart */}
      <div className="card p-5 sm:p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="label">Digital Certification Roadmap</span>
            <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {regulation ? `${regulation.months[0]}–${regulation.months[1]} months · ${regulation.cost}` : "Generic aviation certification timeline · 38 months"}
            </div>
          </div>
          <div className="font-mono text-xs px-2.5 py-1 rounded"
            style={{ backgroundColor: "var(--bg-secondary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
            {totalMonths} mo total
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <div style={{ minWidth: 520 }}>
            {/* Month axis header */}
            <div className="flex mb-3 pl-[140px]">
              {ticks.map((m) => (
                <div key={m} className="font-mono text-[10px] flex-shrink-0 text-left pl-1"
                  style={{ width: `${(tickInterval / totalMonths) * 100}%`, color: "var(--text-muted)" }}>
                  {m}m
                </div>
              ))}
            </div>

            {/* Phase rows */}
            <div className="space-y-2">
              {ROADMAP_PHASES.map((p) => {
                const left = (p.months[0] / totalMonths) * 100;
                const width = ((p.months[1] - p.months[0]) / totalMonths) * 100;
                const isActive = expandedPhase === p.id;
                return (
                  <button key={p.id} onClick={() => setExpandedPhase(isActive ? null : p.id)}
                    className="flex items-center w-full gap-0 transition-all group/gantt"
                    style={{ minHeight: 44 }}>
                    {/* Phase label */}
                    <div className="flex items-center gap-2 flex-shrink-0 text-left pr-3" style={{ width: LABEL_W }}>
                      <div className="w-5 h-5 rounded flex items-center justify-center font-mono text-[10px] font-bold flex-shrink-0"
                        style={{ backgroundColor: p.color + "20", border: `1px solid ${p.color}40`, color: p.color }}>
                        {p.id.replace("p", "")}
                      </div>
                      <span className="text-[11px] font-medium leading-tight text-left" style={{ color: "var(--text-secondary)" }}>
                        {p.name.split(" & ")[0]}
                      </span>
                    </div>
                    {/* Timeline track */}
                    <div className="relative flex-1" style={{ height: 32 }}>
                      {/* Track background */}
                      <div className="absolute inset-y-0 left-0 right-0 rounded"
                        style={{ backgroundColor: "var(--bg-secondary)" }} />
                      {/* Grid lines */}
                      {ticks.map((m, ti) => (
                        ti > 0 && (
                          <div key={m} className="absolute inset-y-0 w-px"
                            style={{ left: `${(m / totalMonths) * 100}%`, backgroundColor: "var(--border)" }} />
                        )
                      ))}
                      {/* Phase bar */}
                      <div className="absolute inset-y-1 rounded transition-all"
                        style={{
                          left: `${left}%`,
                          width: `${width}%`,
                          backgroundColor: p.color + (isActive ? "35" : "20"),
                          border: `1px solid ${p.color}${isActive ? "70" : "40"}`,
                          boxShadow: isActive ? `0 0 12px ${p.color}30` : undefined,
                        }}>
                        {/* Label inside bar */}
                        <div className="absolute inset-0 flex items-center justify-center px-2">
                          <span className="font-mono text-[10px] truncate" style={{ color: p.color }}>
                            {p.months[0]}–{p.months[1]}mo · {p.cost}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Phase cards */}
      {ROADMAP_PHASES.map((p) => {
        const isOpen = expandedPhase === p.id;
        return (
          <div key={p.id} className="card overflow-hidden">
            <button
              onClick={() => setExpandedPhase(isOpen ? null : p.id)}
              className="w-full px-5 sm:px-6 py-4 flex items-center gap-4 text-left group/phase"
              style={{
                backgroundColor: isOpen ? "var(--bg-secondary)" : "transparent",
                transition: "background-color 0.15s ease",
              }}
              onMouseEnter={e => { if (!isOpen) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--bg-secondary)"; }}
              onMouseLeave={e => { if (!isOpen) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-sm font-bold flex-shrink-0"
                style={{ backgroundColor: p.color + "15", border: `1px solid ${p.color}40`, color: p.color }}>
                {p.id.replace("p", "")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{p.name}</div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="font-mono text-[10px]" style={{ color: p.color }}>Month {p.months[0]}–{p.months[1]}</span>
                  <span className="label">{p.cost}</span>
                  <span className="label">Effort: {p.effort}</span>
                </div>
              </div>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                className="flex-shrink-0 transition-all duration-200"
                style={{ color: "var(--text-muted)", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 border-t" style={{ borderColor: "var(--border)" }}>
                <div className="grid md:grid-cols-2 gap-5 mt-5">
                  <div>
                    <div className="label mb-3">Key milestones</div>
                    <div className="space-y-2">
                      {p.milestones.map((m, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: p.color }} />
                          <span style={{ color: "var(--text-primary)" }}>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="label mb-3">Deliverables</div>
                    <div className="space-y-2">
                      {p.deliverables.map((d, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-sm">
                          <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 font-mono text-[10px]"
                            style={{ backgroundColor: "rgba(52,211,153,0.1)", color: "#34d399", border: "1px solid rgba(52,211,153,0.2)" }}>
                            ↗
                          </div>
                          <span style={{ color: "var(--text-secondary)" }}>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════ STAKEHOLDER TAB ═══════════════════════ */

function StakeholderTab({ regulation }: { regulation: RegEntry | null }) {
  const [filter, setFilter] = useState<string>("all");
  const types = ["all", "authority", "lab", "notified", "consultant", "industry", "program"];
  const filtered = filter === "all" ? STAKEHOLDERS : STAKEHOLDERS.filter(s => s.type === filter);

  const priorityColors: Record<string, string> = {
    critical: "#f87171",
    high: "#fbbf24",
    medium: "#38bdf8",
    low: "#94a3b8",
  };

  return (
    <div className="space-y-5">
      <div className="card p-5 sm:p-6">
        <h2 className="font-display text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Stakeholder Map</h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Who needs to be involved — and when. Many innovators miss key stakeholders until it is too late.
        </p>
      </div>

      <div className="flex items-center gap-1 p-1 rounded-lg border self-start overflow-x-auto"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)}
            className="px-2.5 sm:px-3 py-1.5 rounded font-mono text-[10px] tracking-widest uppercase transition-colors flex-shrink-0"
            style={{
              color: filter === t ? "var(--text-primary)" : "var(--text-muted)",
              backgroundColor: filter === t ? "var(--bg-elevated)" : "transparent",
              minHeight: 32,
            }}>
            {t}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {filtered.map((s) => (
          <div key={s.name} className="card p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-sm mb-0.5" style={{ color: "var(--text-primary)" }}>{s.name}</div>
                <div className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>{s.type}</div>
              </div>
              <span className="font-mono text-[10px] px-2 py-1 rounded border flex-shrink-0 capitalize"
                style={{ color: priorityColors[s.priority], borderColor: priorityColors[s.priority] + "40", backgroundColor: priorityColors[s.priority] + "10" }}>
                {s.priority}
              </span>
            </div>
            <p className="text-xs mb-3" style={{ color: "var(--text-secondary)", lineHeight: 1.55 }}>{s.desc}</p>
            <div className="flex items-center gap-2">
              <span className="label">When:</span>
              <span className="font-mono text-[11px]" style={{ color: tool.accent }}>{s.phase}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════ DOCUMENTS TAB ═══════════════════════ */

function DocumentsTab({
  regulation,
  toast,
}: {
  regulation: RegEntry | null;
  toast: (title: string, opts?: { type?: "success" | "error" | "info"; description?: string }) => void;
}) {
  const [filter, setFilter] = useState("all");
  const [generating, setGenerating] = useState<string | null>(null);
  const cats = ["all", "Planning", "Safety", "Requirements", "Testing", "Organization"];
  const filtered = filter === "all" ? DOC_TEMPLATES : DOC_TEMPLATES.filter(d => d.cat === filter);

  function generate(doc: typeof DOC_TEMPLATES[0]) {
    setGenerating(doc.id);
    setTimeout(() => {
      setGenerating(null);
      toast(`Draft generated: ${doc.name}`, { type: "success", description: "First draft ready — review and adapt to your program." });
    }, 1500);
  }

  const priorityColors: Record<string, string> = { critical: "#f87171", high: "#fbbf24", medium: "#38bdf8" };

  return (
    <div className="space-y-5">
      <div className="card p-5 sm:p-6">
        <h2 className="font-display text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Intelligent Document Generator</h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Generate first-draft certification documents tailored to your program. Not a final product — but a 30–50% head start that takes hours off every document.
        </p>
      </div>

      <div className="flex items-center gap-1 p-1 rounded-lg border self-start overflow-x-auto"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}>
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className="px-2.5 sm:px-3 py-1.5 rounded font-mono text-[10px] tracking-widest uppercase transition-colors flex-shrink-0"
            style={{
              color: filter === c ? "var(--text-primary)" : "var(--text-muted)",
              backgroundColor: filter === c ? "var(--bg-elevated)" : "transparent",
              minHeight: 32,
            }}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {filtered.map((doc) => (
          <div key={doc.id} className="card p-5 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>{doc.name}</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border capitalize"
                    style={{ color: priorityColors[doc.priority], borderColor: priorityColors[doc.priority] + "40", backgroundColor: priorityColors[doc.priority] + "08" }}>
                    {doc.priority}
                  </span>
                </div>
                <div className="label">{doc.cat} · {doc.pages}</div>
              </div>
            </div>
            <p className="text-xs flex-1" style={{ color: "var(--text-secondary)", lineHeight: 1.55 }}>{doc.desc}</p>
            <button onClick={() => generate(doc)} disabled={generating === doc.id}
              className="btn btn-ghost text-xs justify-center"
              style={{ borderColor: "var(--border)" }}>
              {generating === doc.id ? (
                <span className="animate-pulse">Generating draft…</span>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M2 7l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Generate draft
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════ AI COACH TAB ═══════════════════════ */

function AIChatTab({
  productName, selectedType, regulation,
}: {
  productName: string;
  selectedType: InnovationType | null;
  regulation: RegEntry | null;
}) {
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>("certify-chat-v2", []);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const suggestions = regulation ? [
    `What are the biggest risks in certifying a ${regulation.label.toLowerCase()}?`,
    `Explain DO-178C DAL levels in simple terms`,
    `How does EASA handle AI in safety-critical functions?`,
    `What is a Stage of Involvement (SOI) and when do they happen?`,
    `Help me write an FHA introduction for my ${productName || "product"}`,
  ] : [
    "What is the difference between CS-25 and CS-23?",
    "Explain the difference between TC, STC and ETSO",
    "What is SORA methodology for drones?",
    "How does EASA handle novel and complex aircraft?",
    "What does a certification plan need to contain?",
  ];

  async function send(text?: string) {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput("");
    const newMessages: ChatMessage[] = [...messages, { role: "user", content: msg }];
    setMessages(newMessages);
    setThinking(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          context: {
            productName,
            innovationType: selectedType,
            regulation: regulation?.route,
            primaryRegs: regulation?.primary,
          },
        }),
      });

      if (!res.ok) throw new Error("API error");
      setThinking(false);
      setStreaming(true);

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages(prev => {
          const upd = [...prev];
          upd[upd.length - 1] = { role: "assistant", content: acc };
          return upd;
        });
      }
      setStreaming(false);
    } catch {
      setThinking(false);
      setStreaming(false);
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry — something went wrong. Please try again." }]);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Intro */}
      {messages.length === 0 && (
        <div className="card p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2C12.866 2 16 5.134 16 9s-3.134 7-7 7-7-3.134-7-7 3.134-7 7-7z" stroke={tool.accent} strokeWidth="1.4" />
                <path d="M9 8v5M9 6h.01" stroke={tool.accent} strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>AI Certification Coach</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                {regulation ? `Context loaded: ${regulation.label}` : "Ask anything about aviation certification"}
              </div>
            </div>
          </div>
          <p className="text-sm mb-5" style={{ color: "var(--text-secondary)", lineHeight: 1.65 }}>
            Ask about regulations, certification processes, required analyses, or get help drafting document sections.
            {regulation && ` Context from your Navigator (${regulation.route.split(" via ")[0]}) is included in every response.`}
          </p>
          <div className="grid sm:grid-cols-2 gap-2">
            {suggestions.slice(0, 4).map((s, i) => (
              <button key={i} onClick={() => send(s)}
                className="text-left text-xs px-3 py-2.5 rounded-lg border transition-colors hover:border-[var(--border-bright)]"
                style={{ borderColor: "var(--border)", color: "var(--text-secondary)", backgroundColor: "var(--bg-secondary)" }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      {messages.length > 0 && (
        <div className="card overflow-hidden">
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {messages.map((m, i) => (
              <div key={i} className={`px-5 py-4 ${m.role === "user" ? "" : ""}`}
                style={{ backgroundColor: m.role === "user" ? "var(--bg-secondary)" : "transparent" }}>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 font-mono text-xs font-bold"
                    style={{
                      backgroundColor: m.role === "user" ? "rgba(56,189,248,0.1)" : tool.accentSoft,
                      border: `1px solid ${m.role === "user" ? "rgba(56,189,248,0.2)" : tool.accentBorder}`,
                      color: m.role === "user" ? "#38bdf8" : tool.accent,
                    }}>
                    {m.role === "user" ? "You" : "AI"}
                  </div>
                  <div className="flex-1 min-w-0 pt-0.5 text-sm whitespace-pre-wrap" style={{ color: "var(--text-primary)", lineHeight: 1.65 }}>
                    {m.content}
                    {i === messages.length - 1 && streaming && (
                      <span className="inline-block w-2 h-4 ml-0.5 rounded-sm animate-pulse" style={{ backgroundColor: tool.accent }} />
                    )}
                  </div>
                </div>
              </div>
            ))}
            {thinking && (
              <div className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: tool.accentSoft, border: `1px solid ${tool.accentBorder}` }}>
                    <div className="flex gap-0.5">
                      {[0, 1, 2].map(d => (
                        <div key={d} className="w-1 h-1 rounded-full animate-bounce"
                          style={{ backgroundColor: tool.accent, animationDelay: `${d * 0.12}s` }} />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm" style={{ color: "var(--text-muted)" }}>Thinking…</span>
                </div>
              </div>
            )}
          </div>
          <div ref={bottomRef} />
        </div>
      )}

      {/* Quick suggestions (when chatting) */}
      {messages.length > 0 && !thinking && !streaming && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {suggestions.slice(0, 3).map((s, i) => (
            <button key={i} onClick={() => send(s)}
              className="text-xs px-3 py-2 rounded-lg border flex-shrink-0 transition-colors hover:border-[var(--border-bright)]"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)", backgroundColor: "var(--bg-secondary)" }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder={regulation ? `Ask about ${regulation.label} certification…` : "Ask about aviation certification…"}
          className="input flex-1" disabled={thinking || streaming} />
        <button onClick={() => send()} disabled={!input.trim() || thinking || streaming}
          className="btn flex-shrink-0"
          style={{
            color: "white",
            background: input.trim() ? `linear-gradient(135deg, ${tool.accent}, #0284c7)` : "var(--bg-secondary)",
            border: `1px solid ${input.trim() ? tool.accentBorder : "var(--border)"}`,
            opacity: input.trim() ? 1 : 0.4,
          }}>
          Send
        </button>
      </div>

      {messages.length > 0 && (
        <div className="flex justify-end">
          <button onClick={() => setMessages([])} className="btn btn-ghost text-xs"
            style={{ color: "var(--text-muted)" }}>
            Clear conversation
          </button>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════ HELPERS ═══════════════════════ */

function StatCard({ label, value, hint, color, big }: {
  label: string; value: string | number; hint?: string; color?: string; big?: boolean;
}) {
  return (
    <div className="card p-4">
      <div className="label mb-2">{label}</div>
      <div className={`font-mono font-bold mb-1 ${big ? "text-2xl" : "text-xl"}`} style={{ color: color || "var(--text-primary)" }}>
        {value}
      </div>
      {hint && <div className="text-xs leading-tight" style={{ color: "var(--text-muted)" }}>{hint}</div>}
    </div>
  );
}

function ComplexityBadge({ n }: { n: 1 | 2 | 3 | 4 }) {
  const labels = ["Low complexity", "Medium complexity", "High complexity", "Very high complexity"];
  const colors = ["#34d399", "#fbbf24", "#f97316", "#f87171"];
  return (
    <span className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1.5 rounded-lg border flex items-center gap-1.5"
      style={{ color: colors[n - 1], borderColor: colors[n - 1] + "40", backgroundColor: colors[n - 1] + "10" }}>
      {"●".repeat(n)}{"○".repeat(4 - n)} {labels[n - 1]}
    </span>
  );
}
