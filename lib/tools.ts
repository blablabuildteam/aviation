export type ToolId = "certify" | "sustainability" | "energy";

export type Tool = {
  id: ToolId;
  href: string;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  features: string[];
  audience: string[];
  accent: string;
  accentSoft: string;
  accentBorder: string;
  status: "beta" | "alpha" | "live";
};

export const tools: Tool[] = [
  {
    id: "certify",
    href: "/certify",
    number: "01",
    name: "Certification Copilot",
    shortName: "Certify",
    tagline: "AI-powered aviation compliance",
    description:
      "Parse EASA regulations, detect compliance gaps, and track certification requirements across complex aerospace programs in one workspace.",
    features: [
      "Regulation Parser",
      "Gap Detection",
      "Requirements Tracker",
      "AI Chat Assistant",
    ],
    audience: ["Aerospace startups", "MRO's & OEM's", "Compliance teams"],
    accent: "#0ea5e9",
    accentSoft: "rgba(14,165,233,0.08)",
    accentBorder: "rgba(14,165,233,0.25)",
    status: "beta",
  },
  {
    id: "sustainability",
    href: "/sustainability",
    number: "02",
    name: "Sustainability OS",
    shortName: "Sustainability",
    tagline: "Aviation ESG & emissions cockpit",
    description:
      "Centralized cockpit for emissions, SAF tracking and automated CSRD, ESG and EU-taxonomy reports — for airlines, airports and ground handlers.",
    features: [
      "Emissions Dashboard",
      "SAF Tracking",
      "Automated Reporting",
      "Data Integration",
    ],
    audience: ["Airlines & airports", "Ground handlers", "Sustainability teams"],
    accent: "#10b981",
    accentSoft: "rgba(16,185,129,0.08)",
    accentBorder: "rgba(16,185,129,0.25)",
    status: "beta",
  },
  {
    id: "energy",
    href: "/energy",
    number: "03",
    name: "Energy Digital Twin",
    shortName: "Energy",
    tagline: "Airport energy infrastructure simulator",
    description:
      "Model electric aircraft charging loads, hydrogen production and grid capacity. Run scenarios and plan investments with full ROI analysis.",
    features: [
      "Energy Flow Dashboard",
      "Scenario Simulator",
      "Smart Charging Engine",
      "Investment Planner",
    ],
    audience: ["Airports", "Energy companies", "Innovation hubs"],
    accent: "#f59e0b",
    accentSoft: "rgba(245,158,11,0.08)",
    accentBorder: "rgba(245,158,11,0.25)",
    status: "alpha",
  },
];

export function getTool(id: ToolId): Tool {
  const tool = tools.find((t) => t.id === id);
  if (!tool) throw new Error(`Tool not found: ${id}`);
  return tool;
}
