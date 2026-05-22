import Link from "next/link";
import { Tool } from "@/lib/tools";

export function ToolNav({ tool }: { tool: Tool }) {
  return (
    <nav
      className="border-b sticky top-0 z-20 backdrop-blur-xl"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "rgba(6,11,20,0.78)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            style={{ color: "var(--text-secondary)" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              className="group-hover:-translate-x-0.5 transition-transform"
            >
              <path
                d="M11 4L6 9L11 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase">
              AeroStack
            </span>
          </Link>
          <div className="w-px h-4" style={{ backgroundColor: "var(--border)" }} />
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-[10px] tracking-[0.2em] uppercase px-2 py-0.5 rounded border"
              style={{
                color: tool.accent,
                borderColor: tool.accentBorder,
                backgroundColor: tool.accentSoft,
              }}
            >
              T—{tool.number}
            </span>
            <span
              className="text-sm font-semibold tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {tool.name}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ backgroundColor: tool.accent }}
            />
            <span
              className="font-mono text-[10px] tracking-[0.2em] uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              {tool.status}
            </span>
          </div>
          <Link
            href="/"
            className="font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded border transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            All tools →
          </Link>
        </div>
      </div>
    </nav>
  );
}
