import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          backgroundColor: "#050912",
          borderRadius: 7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(56,189,248,0.3)",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 1.5L17.5 16H0.5L9 1.5Z" fill="#38bdf8" />
          <path d="M9 7L13.5 16H4.5L9 7Z" fill="#050912" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
