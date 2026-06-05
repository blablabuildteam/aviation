import Link from "next/link";
import { tools } from "@/lib/tools";
import { Backdrop } from "@/components/Backdrop";

const stats = [
  { label: "Tools live", value: "03" },
  { label: "Sectors", value: "Aerospace" },
  { label: "Stage", value: "MVP — Q2 2026" },
];

const ticker = [
  "EASA — CS-25 amendment 28",
  "ReFuelEU — SAF mandate active",
  "CSRD — first reporting cycle",
  "EU ETS — aviation Scope 1",
  "Net Zero 2050 — IATA roadmap",
];

export default function HomePage() {
  return (
    <main className="min-h-screen relative">
      <Backdrop />

      {/* Top nav */}
      <nav className="border-b sticky top-0 z-30 backdrop-blur-xl"
        style={{ borderColor: "var(--border)", backgroundColor: "rgba(5,9,18,0.7)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Logo />
            <span className="font-display text-base font-semibold tracking-tight"
              style={{ color: "var(--text-primary)" }}>
              AeroStack
            </span>
            <span className="hidden lg:inline-block label ml-2">Aviation Intelligence</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#tools" className="text-sm transition-colors hover:text-[var(--text-primary)] relative group"
              style={{ color: "var(--text-secondary)" }}>
              Tools
              <span className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-200" style={{ backgroundColor: "var(--accent-blue)" }} />
            </a>
            <a href="#why" className="text-sm transition-colors hover:text-[var(--text-primary)] relative group"
              style={{ color: "var(--text-secondary)" }}>
              Why AeroStack
              <span className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-200" style={{ backgroundColor: "var(--accent-blue)" }} />
            </a>
            <a href="#contact" className="text-sm transition-colors hover:text-[var(--text-primary)] relative group"
              style={{ color: "var(--text-secondary)" }}>
              Contact
              <span className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-200" style={{ backgroundColor: "var(--accent-blue)" }} />
            </a>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="hidden lg:inline-block font-mono text-[10px] tracking-widest"
              style={{ color: "var(--text-muted)" }}>v0.1.0</span>
            <Link href="/certify" className="btn"
              style={{
                color: "white",
                background: "linear-gradient(135deg, var(--accent-blue), #0284c7)",
                border: "1px solid rgba(56,189,248,0.3)",
                boxShadow: "0 6px 20px -8px rgba(56,189,248,0.5)",
              }}>
              <span className="hidden sm:inline">Open platform</span>
              <span className="sm:hidden">Open</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </nav>

      {/* Live ticker */}
      <div className="border-b py-2 overflow-hidden"
        style={{ borderColor: "var(--border)", backgroundColor: "rgba(10,19,34,0.4)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ backgroundColor: "var(--accent-green)" }} />
            <span className="label hidden sm:inline" style={{ color: "var(--accent-green)" }}>Live regulatory feed</span>
            <span className="label sm:hidden" style={{ color: "var(--accent-green)" }}>Live</span>
          </div>
          <div className="flex items-center gap-6 sm:gap-8 mask-fade-r overflow-x-auto whitespace-nowrap min-w-0 flex-1">
            {ticker.map((item, i) => (
              <div key={i} className="flex items-center gap-2 flex-shrink-0">
                <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                  {String(i + 1).padStart(2, "0")} —
                </span>
                <span className="font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-20 pb-12 sm:pb-24 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-6 sm:mb-8"
              style={{ borderColor: "var(--border-bright)", backgroundColor: "var(--bg-secondary)" }}>
              <span className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent-cyan)" }} />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase"
                style={{ color: "var(--text-secondary)" }}>
                Three tools — One platform
              </span>
            </div>

            <h1 className="font-display text-[40px] sm:text-[64px] md:text-[88px] font-extrabold leading-[0.95] sm:leading-[0.92] mb-6 sm:mb-8 break-words"
              style={{ color: "var(--text-primary)" }}>
              Software for the<br />
              <span style={{
                background: "linear-gradient(120deg, var(--accent-blue) 0%, var(--accent-cyan) 50%, var(--accent-green) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                next era
              </span> of aviation.
            </h1>

            <p className="text-base sm:text-lg max-w-xl mb-8 sm:mb-10"
              style={{ color: "var(--text-secondary)", lineHeight: 1.65 }}>
              Purpose-built tools for aerospace teams navigating certification,
              sustainability and electric infrastructure — designed for the
              decade where aviation transforms.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <Link href="#tools" className="btn justify-center"
                style={{
                  color: "white",
                  background: "linear-gradient(135deg, var(--accent-blue), #0284c7)",
                  border: "1px solid rgba(56,189,248,0.3)",
                  padding: "12px 22px",
                  fontSize: 14,
                  boxShadow: "0 8px 24px -10px rgba(56,189,248,0.5)",
                }}>
                <span>Explore the three tools</span>
                <Arrow />
              </Link>
              <Link href="/certify" className="btn btn-ghost justify-center"
                style={{ padding: "12px 22px", fontSize: 14 }}>
                Try Certification Copilot
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-16 pt-6 sm:pt-8 border-t"
              style={{ borderColor: "var(--border)" }}>
              {stats.map((s) => (
                <div key={s.label} className="min-w-0">
                  <div className="font-display text-xl sm:text-2xl font-bold mb-1 truncate"
                    style={{ color: "var(--text-primary)" }}>
                    {s.value}
                  </div>
                  <div className="label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — radar / orbital diagram */}
          <div className="lg:col-span-5 hidden lg:block animate-fade-in">
            <RadarVisual />
          </div>
        </div>
      </section>

      {/* Tools */}
      <section id="tools" className="relative py-12 sm:py-20 border-t"
        style={{ borderColor: "var(--border)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8 sm:mb-12">
            <div>
              <span className="label">Section — 02</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2"
                style={{ color: "var(--text-primary)" }}>
                Three specialized tools.
              </h2>
            </div>
            <span className="hidden md:block font-mono text-xs"
              style={{ color: "var(--text-muted)" }}>
              {tools.length} tools • {tools.reduce((acc, t) => acc + t.features.length, 0)} modules
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            {tools.map((tool, i) => (
              <Link
                key={tool.id}
                href={tool.href}
                className="card card-hover group block p-5 sm:p-7 relative overflow-hidden animate-fade-up cursor-pointer"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {/* Accent stripe */}
                <div className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${tool.accent}, transparent)`,
                  }} />

                {/* Header */}
                <div className="flex items-start justify-between mb-7">
                  <ToolIcon id={tool.id} color={tool.accent} />
                  <div className="flex flex-col items-end gap-2">
                    <span className="label" style={{ color: tool.accent }}>
                      Tool — {tool.number}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
                        style={{ backgroundColor: tool.accent }} />
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase"
                        style={{ color: tool.accent }}>
                        {tool.status}
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold mb-1.5"
                  style={{ color: "var(--text-primary)" }}>
                  {tool.name}
                </h3>
                <p className="text-sm mb-5"
                  style={{ color: tool.accent, fontWeight: 500 }}>
                  {tool.tagline}
                </p>

                <p className="text-sm mb-6"
                  style={{ color: "var(--text-secondary)", lineHeight: 1.65 }}>
                  {tool.description}
                </p>

                <div className="space-y-1.5 mb-7">
                  {tool.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5 text-xs"
                      style={{ color: "var(--text-secondary)" }}>
                      <div className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ backgroundColor: tool.accent }} />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t"
                  style={{ borderColor: "var(--border)" }}>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {tool.audience[0]}
                  </span>
                  <div className="flex items-center gap-1.5 text-sm font-medium group-hover:gap-3 transition-all duration-200"
                    style={{ color: tool.accent }}>
                    Open tool
                    <Arrow />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why section */}
      <section id="why" className="py-12 sm:py-20 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 sm:gap-12 items-start">
            <div>
              <span className="label">Section — 03</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-6"
                style={{ color: "var(--text-primary)" }}>
                Why the same platform?
              </h2>
              <p className="text-base mb-6"
                style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
                Aviation transformation isn&apos;t a single problem — it&apos;s
                three intersecting ones. Certification, sustainability and
                energy infrastructure all touch the same data, the same
                stakeholders and the same regulatory frameworks.
              </p>
              <p className="text-base"
                style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
                AeroStack treats them as one ecosystem so teams can move from
                regulation to reporting to infrastructure planning without
                stitching tools together.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: "EASA / FAA", v: "Aligned" },
                { k: "CSRD ready", v: "ESRS E1" },
                { k: "ReFuelEU", v: "SAF tracking" },
                { k: "EU Taxonomy", v: "Auto-export" },
                { k: "Scope 1, 2, 3", v: "GHG Protocol" },
                { k: "Grid models", v: "DSO compatible" },
              ].map((it) => (
                <div key={it.k} className="card p-4 card-hover">
                  <div className="label mb-1.5">{it.k}</div>
                  <div className="text-sm font-medium"
                    style={{ color: "var(--text-primary)" }}>
                    {it.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t py-10 sm:py-12"
        style={{ borderColor: "var(--border)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Logo />
                <span className="font-display text-lg font-semibold"
                  style={{ color: "var(--text-primary)" }}>
                  AeroStack
                </span>
              </div>
              <p className="text-sm max-w-md"
                style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                Aviation intelligence platform. Three tools. One mission —
                the cleaner, faster, more compliant aviation industry of
                tomorrow.
              </p>
            </div>
            <div>
              <div className="label mb-4">Tools</div>
              <ul className="space-y-2.5">
                {tools.map((t) => (
                  <li key={t.id}>
                    <Link href={t.href}
                      className="text-sm transition-colors hover:text-[var(--text-primary)] group flex items-center gap-1.5"
                      style={{ color: "var(--text-secondary)" }}>
                      {t.name}
                      <svg width="9" height="9" viewBox="0 0 10 10" fill="none"
                        className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1 group-hover:translate-x-0 duration-150"
                        style={{ color: t.accent }}>
                        <path d="M2 5H8M5.5 2.5L8 5L5.5 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="label mb-4">Project</div>
              <ul className="space-y-2.5">
                <li>
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    blablabuild
                  </span>
                </li>
                <li>
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    MVP — 2026
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-6 border-t flex flex-wrap items-center justify-between gap-4"
            style={{ borderColor: "var(--border)" }}>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase"
              style={{ color: "var(--text-muted)" }}>
              © 2026 AeroStack — Aviation Intelligence
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase"
              style={{ color: "var(--text-muted)" }}>
              Built with Next.js · Hosted on Vercel
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Logo() {
  return (
    <div className="relative w-7 h-7 flex items-center justify-center rounded-lg"
      style={{
        background: "linear-gradient(135deg, rgba(56,189,248,0.15), rgba(34,211,238,0.05))",
        border: "1px solid rgba(56,189,248,0.25)",
      }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 1L11.5 11H2.5L7 1Z" fill="#38bdf8" />
        <path d="M7 5L9.5 11H4.5L7 5Z" fill="#0a1322" />
      </svg>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M2 6.5H11M7.5 3L11 6.5L7.5 10"
        stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ToolIcon({ id, color }: { id: string; color: string }) {
  const bg = `${color}1A`;
  return (
    <div className="w-11 h-11 rounded-xl flex items-center justify-center"
      style={{ backgroundColor: bg, border: `1px solid ${color}33` }}>
      {id === "certify" && (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2L19 18H3L11 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="11" cy="11" r="2" fill={color} />
          <path d="M7 18V20M15 18V20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
      {id === "sustainability" && (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="8" stroke={color} strokeWidth="1.5" />
          <path d="M11 6V11L14 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11" cy="11" r="1.5" fill={color} />
        </svg>
      )}
      {id === "energy" && (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M12 2L5 13H11L10 20L17 9H11L12 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill={`${color}22`} />
        </svg>
      )}
    </div>
  );
}

function RadarVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[440px] mx-auto">
      {/* Concentric circles */}
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <defs>
          <radialGradient id="radarGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.15)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </radialGradient>
          <linearGradient id="sweep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.4)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="180" fill="url(#radarGrad)" />
        {[60, 100, 140, 180].map((r) => (
          <circle key={r} cx="200" cy="200" r={r}
            stroke="rgba(56,189,248,0.18)" strokeWidth="1" fill="none" />
        ))}
        {/* Cross lines */}
        <line x1="200" y1="20" x2="200" y2="380"
          stroke="rgba(56,189,248,0.12)" strokeWidth="1" strokeDasharray="2,4" />
        <line x1="20" y1="200" x2="380" y2="200"
          stroke="rgba(56,189,248,0.12)" strokeWidth="1" strokeDasharray="2,4" />
        <line x1="60" y1="60" x2="340" y2="340"
          stroke="rgba(56,189,248,0.08)" strokeWidth="1" strokeDasharray="2,4" />
        <line x1="60" y1="340" x2="340" y2="60"
          stroke="rgba(56,189,248,0.08)" strokeWidth="1" strokeDasharray="2,4" />

        {/* Sweep line (rotating) */}
        <g style={{ transformOrigin: "200px 200px", animation: "orbit 8s linear infinite" }}>
          <line x1="200" y1="200" x2="200" y2="20"
            stroke="url(#sweep)" strokeWidth="2" />
        </g>

        {/* Tool dots */}
        <g>
          <circle cx="280" cy="130" r="4" fill="#38bdf8">
            <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="120" cy="260" r="4" fill="#34d399">
            <animate attributeName="r" values="4;6;4" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="290" cy="290" r="4" fill="#fbbf24">
            <animate attributeName="r" values="4;6;4" dur="3s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Center marker */}
        <circle cx="200" cy="200" r="6" fill="#38bdf8" />
        <circle cx="200" cy="200" r="14" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.4">
          <animate attributeName="r" values="6;30;6" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Floating labels */}
      <div className="absolute top-[24%] right-[20%] flex items-center gap-2 px-2 py-1 rounded card"
        style={{ borderColor: "rgba(56,189,248,0.3)" }}>
        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#38bdf8" }} />
        <span className="font-mono text-[9px] tracking-widest"
          style={{ color: "var(--text-secondary)" }}>CERTIFY</span>
      </div>
      <div className="absolute top-[60%] left-[20%] flex items-center gap-2 px-2 py-1 rounded card"
        style={{ borderColor: "rgba(52,211,153,0.3)" }}>
        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#34d399" }} />
        <span className="font-mono text-[9px] tracking-widest"
          style={{ color: "var(--text-secondary)" }}>SUSTAIN</span>
      </div>
      <div className="absolute top-[68%] right-[18%] flex items-center gap-2 px-2 py-1 rounded card"
        style={{ borderColor: "rgba(251,191,36,0.3)" }}>
        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#fbbf24" }} />
        <span className="font-mono text-[9px] tracking-widest"
          style={{ color: "var(--text-secondary)" }}>ENERGY</span>
      </div>
    </div>
  );
}
