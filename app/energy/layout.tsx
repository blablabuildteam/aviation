import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Energy Digital Twin — AeroStack",
  description:
    "Airport energy infrastructure simulator. Model electric aircraft charging loads, hydrogen production and grid capacity. Run scenarios and plan investments.",
  openGraph: {
    title: "Energy Digital Twin — AeroStack",
    description: "Airport energy infrastructure simulator for the electrified airport of tomorrow.",
    type: "website",
  },
};

export default function EnergyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
