import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Certification Copilot — AI-powered regulatory navigation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const accent = "#0ea5e9";
const accentSoft = "rgba(14,165,233,0.1)";
const accentBorder = "rgba(14,165,233,0.28)";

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

        {/* Background glow — blue */}
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -100,
            width: 660,
            height: 660,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 62%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            left: -60,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(14,165,233,0.05) 0%, transparent 62%)`,
          }}
        />

        {/* Right decoration: nested compliance matrix dots */}
        <div
          style={{
            position: "absolute",
            right: 56,
            top: 50,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {[
            [1, 0, 1, 1, 0],
            [1, 1, 0, 1, 1],
            [0, 1, 1, 1, 0],
            [1, 0, 1, 0, 1],
            [1, 1, 0, 1, 1],
            [0, 1, 1, 0, 1],
            [1, 0, 1, 1, 0],
          ].map((row, ri) => (
            <div key={ri} style={{ display: "flex", gap: 14 }}>
              {row.map((v, ci) => (
                <div
                  key={ci}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor:
                      v === 1
                        ? `rgba(14,165,233,${0.15 + (ri + ci) * 0.04})`
                        : "rgba(14,165,233,0.04)",
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Compliance checklist decoration */}
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 80,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {[
            { label: "CS-25 Amendment 28", done: true },
            { label: "EASA SC-H2 Special Condition", done: true },
            { label: "DO-178C DAL-A Verification", done: false },
            { label: "FHA / PSSA / SSA", done: false },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 14px",
                backgroundColor: item.done
                  ? "rgba(52,211,153,0.08)"
                  : "rgba(248,113,113,0.06)",
                border: `1px solid ${item.done ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.15)"}`,
                borderRadius: 7,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: item.done ? "#34d399" : "#f87171",
                  fontFamily: "monospace",
                }}
              >
                {item.done ? "✓" : "✗"}
              </span>
              <span style={{ fontSize: 12, color: "#88a5cc" }}>{item.label}</span>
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
                T—01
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
              Certification
              <br />
              <span style={{ color: accent }}>Copilot</span>
            </div>
            <div style={{ fontSize: 20, color: "#88a5cc", lineHeight: 1.45 }}>
              AI-powered regulatory navigation for aviation innovation.
              From concept to type certificate.
            </div>
          </div>

          {/* Bottom: Features + domain */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                "Regulatory Navigator",
                "Readiness Scan",
                "Evidence Gaps",
                "Roadmap",
                "AI Coach",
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
              aviation-blablabuild.vercel.app/certify
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
