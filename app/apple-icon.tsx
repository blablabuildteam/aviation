import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          backgroundColor: "#050912",
          borderRadius: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -30,
            right: -30,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)",
          }}
        />
        {/* Border ring */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 40,
            border: "1.5px solid rgba(56,189,248,0.25)",
          }}
        />
        {/* Logo */}
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M40 8L76 72H4L40 8Z" fill="#38bdf8" />
          <path d="M40 30L60 72H20L40 30Z" fill="#050912" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
