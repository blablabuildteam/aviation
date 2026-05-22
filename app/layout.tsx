import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AeroStack — Aviation Intelligence Platform",
    template: "%s | AeroStack",
  },
  description:
    "Three specialized tools for the future of aviation: certification compliance, sustainability reporting, and energy infrastructure planning.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
