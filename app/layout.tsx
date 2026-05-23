import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/Toast";
import { CommandPalette } from "@/components/CommandPalette";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050912",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aviation-blablabuild.vercel.app"),
  title: {
    default: "AeroStack — Aviation Intelligence Platform",
    template: "%s | AeroStack",
  },
  description:
    "Three specialized tools for the future of aviation: certification compliance, sustainability reporting, and airport energy infrastructure planning.",
  keywords: [
    "aviation",
    "EASA",
    "certification",
    "sustainability",
    "CSRD",
    "SAF",
    "electric aviation",
    "airport energy",
    "aerospace",
  ],
  authors: [{ name: "blablabuild" }],
  openGraph: {
    title: "AeroStack — Aviation Intelligence Platform",
    description: "Three tools. One platform. The future of aviation.",
    url: "https://aviation-blablabuild.vercel.app",
    siteName: "AeroStack",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AeroStack — Aviation Intelligence Platform",
    description: "Three tools. One platform. The future of aviation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ToastProvider>
          {children}
          <CommandPalette />
        </ToastProvider>
      </body>
    </html>
  );
}
