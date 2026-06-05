import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Energy Digital Twin — Airport Energy Infrastructure Simulator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const accent = "#f59e0b";
const accentSoft = "rgba(245,158,11,0.1)";
const accentBorder = "rgba(245,158,11,0.28)";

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
            top: -200,
            right: -100,
            width: 640,
            height: 640,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 62%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -140,
            left: 0,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 62%)`,
          }}
        />

        {/* Right: Energy flow diagram */}
        <div
          style={{
            position: "absolute",
            right: 52,
            top: 60,
            display: "flex",
            flexDirection: "column",
            gap: 0,
            width: 320,
          }}
        >
          {[
            { source: "Solar PV", mw: 28.4, pct: 72, color: "#fbbf24" },
            { source: "Grid Import", mw: 18.2, pct: 46, color: "#60a5fa" },
            { source: "BESS Storage", mw: 12.6, pct: 32, color: "#a78bfa" },
            { source: "Wind Farm", mw: 8.9, pct: 23, color: "#34d399" },
            { source: "H₂ Fuel Cell", mw: 5.2, pct: 13, color: "#f87171" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 0",
                borderBottom: i < 4 ? "1px solid rgba(255,255,255,0.04)" : "none",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: item.color,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 13, color: "#88a5cc", width: 100, flexShrink: 0 }}>
                {item.source}
              </span>
              <div
                style={{
                  flex: 1,
                  height: 6,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  borderRadius: 3,
                  position: "relative",
                  display: "flex",
                }}
              >
                <div
                  style={{
                    width: `${item.pct}%`,
                    height: "100%",
                    backgroundColor: item.color,
                    borderRadius: 3,
                    opacity: 0.7,
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 12,
                  color: item.color,
                  fontFamily: "monospace",
                  width: 44,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {item.mw} MW
              </span>
            </div>
          ))}
        </div>

        {/* KPI grid bottom right */}
        <div
          style={{
            position: "absolute",
            right: 52,
            bottom: 72,
            display: "flex",
            gap: 10,
          }}
        >
          {[
            { label: "CO₂ Saved", value: "42.3t", color: "#34d399" },
            { label: "Cost/MWh", value: "€68.40", color: accent },
            { label: "Renewable", value: "68%", color: "#60a5fa" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                padding: "12px 16px",
                backgroundColor: "rgba(245,158,11,0.06)",
                border: "1px solid rgba(245,158,11,0.15)",
                borderRadius: 9,
                minWidth: 90,
              }}
            >
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: kpi.color,
                  fontFamily: "monospace",
                  letterSpacing: "-0.02em",
                }}
              >
                {kpi.value}
              </span>
              <span style={{ fontSize: 10, color: "#4d6c93" }}>{kpi.label}</span>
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
                T—03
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
              Energy
              <br />
              <span style={{ color: accent }}>Digital Twin</span>
            </div>
            <div style={{ fontSize: 20, color: "#88a5cc", lineHeight: 1.45 }}>
              Airport energy infrastructure simulator. Model, optimise and
              plan your energy future.
            </div>
          </div>

          {/* Bottom: Features + domain */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                "Energy Dashboard",
                "Scenario Sim",
                "Solar / Wind / H₂",
                "Investment Plan",
                "Live Monitoring",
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
              aviation-blablabuild.vercel.app/energy
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
