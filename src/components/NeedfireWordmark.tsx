const FLAME_PATH =
  "M8 1.5c.4 2.3 3.4 3.6 3.4 7a3.4 3.4 0 0 1-6.8 0c0-1.6.8-2.5 1.6-3.3.2 1 .7 1.7 1.4 1.9-.4-2-.1-4 .4-5.6Z";

type NeedfireWordmarkProps = {
  size?: number;
  className?: string;
  /** Sidebar / mobile chrome uses light text on teal. */
  theme?: "light" | "dark";
};

export function NeedfireWordmark({
  size = 26,
  className = "",
  theme = "dark",
}: NeedfireWordmarkProps) {
  const sizePx = `${size}px`;
  const flameW = Math.max(1, Math.round(size * 0.34));
  const flameH = Math.max(1, Math.round(size * 0.42));
  const textClass = theme === "light" ? "text-[var(--sidebar-text)]" : "text-ink";

  return (
    <div
      className={`font-display leading-none tracking-[-0.03em] ${textClass} ${className}`.trim()}
      style={{ fontSize: sizePx }}
      aria-label="Needfire"
    >
      <span className="leading-none" style={{ fontSize: sizePx }} aria-hidden>
        Needf
        <span className="relative inline-block">
          ı
          <svg
            width={flameW}
            height={flameH}
            className="pointer-events-none absolute top-[-0.02em] left-1/2 h-[0.42em] w-[0.34em] -translate-x-1/2"
            style={{ fill: "var(--flame)" }}
            fill="#e5484d"
            viewBox="0 0 16 16"
            aria-hidden
          >
            <path d={FLAME_PATH} />
          </svg>
        </span>
        re
      </span>
    </div>
  );
}