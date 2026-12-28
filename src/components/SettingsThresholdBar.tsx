"use client";

import type { RiskThresholds } from "@/lib/riskSignals";

type SettingsThresholdBarProps = {
  thresholds: RiskThresholds;
  onWatch: (value: number) => void;
  onCritical: (value: number) => void;
};

export function SettingsThresholdBar({
  thresholds,
  onWatch,
  onCritical,
}: SettingsThresholdBarProps) {
  const { watch, critical } = thresholds;
  const watchPct = `${watch}%`;
  const criticalPct = `${critical}%`;

  return (
    <div className="mt-8">
      <p className="nf-type-label mb-3 font-medium text-ink">Thresholds</p>
      <div className="nf-threshold-bar">
        <div
          className="nf-threshold-bar-track"
          aria-hidden
          style={{
            background: `linear-gradient(to right,
              var(--hair) 0%,
              var(--hair) ${watchPct},
              var(--risk-mid-soft) ${watchPct},
              var(--risk-mid-soft) ${criticalPct},
              var(--risk-high-soft) ${criticalPct},
              var(--risk-high-soft) 100%)`,
          }}
        />
        <input
          type="range"
          min={0}
          max={99}
          step={1}
          value={watch}
          onChange={(e) => onWatch(Number(e.target.value))}
          className="nf-threshold-range nf-threshold-range-watch"
          aria-label="Watch threshold"
          aria-valuetext={`Watch from ${watch}`}
        />
        <input
          type="range"
          min={1}
          max={100}
          step={1}
          value={critical}
          onChange={(e) => onCritical(Number(e.target.value))}
          className="nf-threshold-range nf-threshold-range-critical"
          aria-label="Critical threshold"
          aria-valuetext={`Critical from ${critical}`}
        />
      </div>
      <div className="nf-threshold-bar-labels">
        <span
          className="nf-type-label tabular-nums"
          style={{ left: watchPct }}
        >
          Watch from {watch}
        </span>
        <span
          className="nf-type-label tabular-nums"
          style={{ left: criticalPct }}
        >
          Critical from {critical}
        </span>
      </div>
    </div>
  );
}