export function Backdrop() {
  return (
    <>
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(circle at 20% 0%, rgba(14,165,233,0.10), transparent 50%), radial-gradient(circle at 80% 30%, rgba(6,182,212,0.06), transparent 45%), radial-gradient(circle at 50% 100%, rgba(16,185,129,0.05), transparent 55%)",
        }}
      />
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(14,165,233,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(circle at center, black 50%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 50%, transparent 95%)",
        }}
      />
    </>
  );
}
