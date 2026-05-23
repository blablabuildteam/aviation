import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sustainability OS — AeroStack",
  description:
    "Aviation ESG & emissions cockpit. Realtime emissions tracking, SAF management and automated CSRD, ESG and EU-taxonomy reporting.",
  openGraph: {
    title: "Sustainability OS — AeroStack",
    description: "Realtime emissions tracking and automated sustainability reporting for aviation.",
    type: "website",
  },
};

export default function SustainabilityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
