import Link from "next/link";
import { Backdrop } from "@/components/Backdrop";

export default function NotFound() {
  return (
    <main className="min-h-screen relative flex items-center justify-center px-6">
      <Backdrop />

      <div className="text-center max-w-xl animate-fade-up">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-8"
          style={{ borderColor: "var(--border-bright)", backgroundColor: "var(--bg-secondary)" }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
            style={{ backgroundColor: "#f87171" }} />
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase"
            style={{ color: "var(--text-secondary)" }}>
            404 · OUT OF RANGE
          </span>
        </div>

        <h1 className="font-display text-7xl md:text-8xl font-extrabold leading-none mb-6"
          style={{
            background: "linear-gradient(120deg, #38bdf8, #22d3ee, #34d399)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
          Lost altitude.
        </h1>

        <p className="text-base mb-10 max-w-md mx-auto"
          style={{ color: "var(--text-secondary)", lineHeight: 1.65 }}>
          This route isn&apos;t on our radar. The page you&apos;re looking
          for doesn&apos;t exist, has been moved, or was never cleared for
          takeoff.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn"
            style={{
              color: "white",
              background: "linear-gradient(135deg, #38bdf8, #0284c7)",
              border: "1px solid rgba(56,189,248,0.3)",
              padding: "12px 22px",
              fontSize: 14,
            }}>
            Return to base
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5H11M7.5 3L11 6.5L7.5 10"
                stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/certify" className="btn btn-ghost"
            style={{ padding: "12px 22px", fontSize: 14 }}>
            Open Certify
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t"
          style={{ borderColor: "var(--border)" }}>
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            {[
              { label: "/certify", color: "#38bdf8" },
              { label: "/sustainability", color: "#34d399" },
              { label: "/energy", color: "#fbbf24" },
            ].map((l) => (
              <Link key={l.label} href={l.label}
                className="font-mono text-[10px] tracking-widest uppercase py-2 rounded border transition-colors"
                style={{
                  borderColor: "var(--border)",
                  color: l.color,
                }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
