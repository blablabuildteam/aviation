import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certification Copilot — AeroStack",
  description:
    "AI-powered aviation compliance. Parse EASA regulations, detect compliance gaps, and track certification requirements across complex aerospace programs.",
  openGraph: {
    title: "Certification Copilot — AeroStack",
    description: "AI-powered aviation compliance workspace.",
    type: "website",
  },
};

export default function CertifyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
