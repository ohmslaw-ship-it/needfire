export function CanvasWash() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10"
      aria-hidden
      style={{
        background:
          "radial-gradient(ellipse 120% 90% at 12% 8%, var(--accent-wash) 0%, transparent 58%)",
      }}
    />
  );
}