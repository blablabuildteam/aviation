import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AeroStack — Aviation Intelligence Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "52px 68px",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow — blue top right */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -120,
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.09) 0%, transparent 62%)",
          }}
        />
        {/* Background glow — green bottom left */}
        <div
          style={{
            position: "absolute",
            bottom: -180,
            left: 80,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(52,211,153,0.06) 0%, transparent 62%)",
          }}
        />

        {/* Decorative nested triangles — right side */}
        <div
          style={{
            position: "absolute",
            right: 48,
            top: 60,
            display: "flex",
          }}
        >
          <svg width="380" height="480" viewBox="0 0 380 480" fill="none">
            <path
              d="M190 20L370 460H10L190 20Z"
              fill="rgba(56,189,248,0.025)"
              stroke="rgba(56,189,248,0.1)"
              strokeWidth="1"
            />
            <path
              d="M190 100L310 460H70L190 100Z"
              fill="rgba(56,189,248,0.025)"
              stroke="rgba(56,189,248,0.07)"
              strokeWidth="1"
            />
            <path
              d="M190 190L255 460H125L190 190Z"
              fill="rgba(56,189,248,0.04)"
              stroke="rgba(56,189,248,0.18)"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Subtle horizontal rule */}
        <div
          style={{
            position: "absolute",
            bottom: 100,
            left: 68,
            right: 480,
            height: "1px",
            background:
              "linear-gradient(90deg, rgba(56,189,248,0.3), transparent)",
          }}
        />

        {/* TOP: Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 46,
              height: 46,
              backgroundColor: "rgba(56,189,248,0.1)",
              border: "1px solid rgba(56,189,248,0.28)",
              borderRadius: 11,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M11 2L21 20H1L11 2Z" fill="#38bdf8" />
              <path d="M11 8.5L16 20H6L11 8.5Z" fill="#050912" />
            </svg>
          </div>
          <span
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#e8f0fe",
              letterSpacing: "-0.025em",
            }}
          >
            AeroStack
          </span>
          <div
            style={{
              marginLeft: 10,
              padding: "4px 14px",
              border: "1px solid #182d4a",
              borderRadius: 20,
              display: "flex",
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: "#4d6c93",
                fontFamily: "monospace",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              Aviation Intelligence
            </span>
          </div>
        </div>

        {/* MIDDLE: Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            maxWidth: 660,
          }}
        >
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: "#e8f0fe",
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
            }}
          >
            Software for the
            <br />
            <span style={{ color: "#38bdf8" }}>next era</span>
            {" of aviation."}
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#88a5cc",
              lineHeight: 1.5,
              maxWidth: 560,
            }}
          >
            Purpose-built tools for aerospace teams navigating certification,
            sustainability and energy infrastructure.
          </div>
        </div>

        {/* BOTTOM: Tool chips + domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          {[
            { n: "01", name: "Certification Copilot", color: "#0ea5e9" },
            { n: "02", name: "Sustainability OS", color: "#10b981" },
            { n: "03", name: "Energy Digital Twin", color: "#f59e0b" },
          ].map((t) => (
            <div
              key={t.n}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 18px",
                backgroundColor: t.color + "18",
                border: `1px solid ${t.color}38`,
                borderRadius: 9,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  color: t.color,
                  fontFamily: "monospace",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                }}
              >
                T—{t.n}
              </span>
              <span
                style={{ fontSize: 15, fontWeight: 600, color: "#e8f0fe" }}
              >
                {t.name}
              </span>
            </div>
          ))}
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
            }}
          >
            <span
              style={{
                fontSize: 13,
                color: "#4d6c93",
                fontFamily: "monospace",
                letterSpacing: "0.04em",
              }}
            >
              aviation-blablabuild.vercel.app
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
