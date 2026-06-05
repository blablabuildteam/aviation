import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sustainability OS — Aviation ESG & Emissions Cockpit";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const accent = "#10b981";
const accentSoft = "rgba(16,185,129,0.1)";
const accentBorder = "rgba(16,185,129,0.28)";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          backgroundColor: "#050912",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top accent stripe */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          }}
        />

        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -80,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(16,185,129,0.09) 0%, transparent 62%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -120,
            left: -40,
            width: 440,
            height: 440,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 62%)`,
          }}
        />

        {/* Right decoration: bar chart (CO₂ reduction) */}
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 70,
            display: "flex",
            alignItems: "flex-end",
            gap: 10,
          }}
        >
          {[
            { year: "2022", h: 180, v: "100%" },
            { year: "2023", h: 160, v: "88%" },
            { year: "2024", h: 140, v: "72%" },
            { year: "2025", h: 115, v: "61%" },
            { year: "2026", h: 85, v: "44%" },
            { year: "2030", h: 50, v: "28%" },
          ].map((bar) => (
            <div
              key={bar.year}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  color: accent,
                  fontFamily: "monospace",
                  letterSpacing: "0.05em",
                }}
              >
                {bar.v}
              </span>
              <div
                style={{
                  width: 38,
                  height: bar.h,
                  backgroundColor: accentSoft,
                  border: `1px solid ${accentBorder}`,
                  borderRadius: 5,
                  position: "relative",
                  display: "flex",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "100%",
                    background: `linear-gradient(to top, rgba(16,185,129,0.35), transparent)`,
                    borderRadius: 5,
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 10,
                  color: "#4d6c93",
                  fontFamily: "monospace",
                }}
              >
                {bar.year}
              </span>
            </div>
          ))}
        </div>

        {/* SAF mandate badges */}
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 70,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {[
            { label: "ReFuelEU 2030", pct: "6%", color: "#34d399" },
            { label: "CORSIA Phase 2", pct: "On track", color: "#34d399" },
            { label: "CSRD Reporting", pct: "Active", color: "#fbbf24" },
            { label: "EU ETS Coverage", pct: "100%", color: "#34d399" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
                padding: "8px 14px",
                backgroundColor: "rgba(16,185,129,0.06)",
                border: "1px solid rgba(16,185,129,0.15)",
                borderRadius: 7,
              }}
            >
              <span style={{ fontSize: 12, color: "#88a5cc" }}>{item.label}</span>
              <span
                style={{
                  fontSize: 12,
                  color: item.color,
                  fontFamily: "monospace",
                  fontWeight: 600,
                }}
              >
                {item.pct}
              </span>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            padding: "52px 68px",
            maxWidth: 680,
          }}
        >
          {/* Top: Wordmark + badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 40,
                height: 40,
                backgroundColor: "rgba(56,189,248,0.1)",
                border: "1px solid rgba(56,189,248,0.25)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
                <path d="M11 2L21 20H1L11 2Z" fill="#38bdf8" />
                <path d="M11 8.5L16 20H6L11 8.5Z" fill="#050912" />
              </svg>
            </div>
            <span
              style={{ fontSize: 18, fontWeight: 700, color: "#88a5cc", letterSpacing: "-0.02em" }}
            >
              AeroStack
            </span>
            <div
              style={{
                marginLeft: 8,
                padding: "4px 12px",
                backgroundColor: accentSoft,
                border: `1px solid ${accentBorder}`,
                borderRadius: 20,
                display: "flex",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: accent,
                  fontFamily: "monospace",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                }}
              >
                T—02
              </span>
            </div>
          </div>

          {/* Middle: Tool name */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                fontSize: 68,
                fontWeight: 800,
                color: "#e8f0fe",
                lineHeight: 0.96,
                letterSpacing: "-0.03em",
              }}
            >
              Sustainability
              <br />
              <span style={{ color: accent }}>OS</span>
            </div>
            <div style={{ fontSize: 20, color: "#88a5cc", lineHeight: 1.45 }}>
              Aviation ESG & emissions cockpit. Track, report and optimise
              your sustainability trajectory.
            </div>
          </div>

          {/* Bottom: Features + domain */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                "Emissions Tracker",
                "SAF Management",
                "CSRD Reports",
                "ReFuelEU",
                "CORSIA",
              ].map((f) => (
                <div
                  key={f}
                  style={{
                    display: "flex",
                    padding: "6px 12px",
                    backgroundColor: accentSoft,
                    border: `1px solid ${accentBorder}`,
                    borderRadius: 6,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: accent,
                      fontFamily: "monospace",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {f}
                  </span>
                </div>
              ))}
            </div>
            <span
              style={{ fontSize: 12, color: "#4d6c93", fontFamily: "monospace" }}
            >
              aviation-blablabuild.vercel.app/sustainability
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
