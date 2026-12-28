type IconProps = { className?: string };

const strokeProps = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconBrief({ className }: IconProps) {
  return (
    <svg
      width={20}
      height={20}
      className={className}
      viewBox="0 0 20 20"
      aria-hidden
      {...strokeProps}
    >
      <path d="M3 4.5h14M3 10h14M3 15.5h9" />
    </svg>
  );
}

export function IconAccounts({ className }: IconProps) {
  return (
    <svg
      width={20}
      height={20}
      className={className}
      viewBox="0 0 20 20"
      aria-hidden
      {...strokeProps}
    >
      <rect x="3" y="4" width="14" height="12" rx="2" />
      <path d="M3 8.5h14M8 8.5V16" />
    </svg>
  );
}

export function IconSettings({ className }: IconProps) {
  return (
    <svg
      width={20}
      height={20}
      className={className}
      viewBox="0 0 20 20"
      aria-hidden
      {...strokeProps}
    >
      <path d="M3 6h9M15.5 6H17M3 14h3M9.5 14H17" />
      <circle cx="13.7" cy="6" r="1.8" />
      <circle cx="7.7" cy="14" r="1.8" />
    </svg>
  );
}