export function ToolLoading({ color }: { color: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="flex flex-col items-center gap-5">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: "var(--border)" }} />
          <div className="absolute inset-0 rounded-full border-2 border-transparent"
            style={{
              borderTopColor: color,
              animation: "orbit 1s linear infinite",
            }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ backgroundColor: color }} />
          </div>
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase"
          style={{ color: "var(--text-muted)" }}>
          Initializing workspace
        </span>
      </div>
    </div>
  );
}
