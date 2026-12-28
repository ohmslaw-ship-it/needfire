"use client";

import { useMemo } from "react";
import { LayoutGroup, motion } from "motion/react";
import { allAccounts, type AccountStatus } from "@/data/accounts";
import {
  accountScoreMoves,
  scoreAccounts,
  snapshotBook,
  type AccountScoreMove,
} from "@/lib/book";
import type { RiskThresholds, SignalWeights } from "@/lib/riskSignals";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useMediaQuery } from "@/lib/useMediaQuery";

const motionEase = [0.22, 1, 0.36, 1] as const;

function statusLabel(status: AccountStatus): string {
  if (status === "critical") return "Critical";
  if (status === "watch") return "Watch";
  return "Healthy";
}

function scoreTierClass(status: AccountStatus): string {
  if (status === "critical") return "nf-risk-score-critical";
  if (status === "watch") return "nf-risk-score-watch";
  return "nf-risk-score-healthy";
}

function formatCountDelta(delta: number): string | null {
  if (delta === 0) return null;
  const sign = delta > 0 ? "+" : "−";
  return `${sign}${Math.abs(delta)}`;
}

function AnimatedMetric({
  value,
  className,
  reduced,
}: {
  value: number;
  className: string;
  reduced: boolean;
}) {
  return (
    <motion.span
      key={value}
      className={className}
      initial={reduced ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15, ease: motionEase }}
    >
      {value}
    </motion.span>
  );
}

function MoveRow({
  move,
  reduced,
}: {
  move: AccountScoreMove;
  reduced: boolean;
}) {
  const tierChanged = move.oldStatus !== move.newStatus;

  return (
    <motion.li
      layout={!reduced}
      transition={{ duration: 0.15, ease: motionEase }}
      className="border-b border-line py-3 last:border-b-0"
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[14px] font-medium leading-[1.4] text-ink">
          {move.name}
        </span>
        <span className="nf-type-body tabular-nums shrink-0 font-medium">
          {move.oldRisk} →{" "}
          <span className={scoreTierClass(move.newStatus)}>{move.newRisk}</span>
        </span>
      </div>
      {tierChanged ? (
        <p className="nf-type-label mt-1">
          {statusLabel(move.oldStatus)} → {statusLabel(move.newStatus)}
        </p>
      ) : null}
    </motion.li>
  );
}

type SettingsWhoMovesPreviewProps = {
  baseline: { weights: SignalWeights; thresholds: RiskThresholds } | null;
  weights: SignalWeights;
  thresholds: RiskThresholds;
  onResetSaved: () => void;
  variant: "sticky" | "inline";
  className?: string;
};

export function SettingsWhoMovesPreview({
  baseline,
  weights,
  thresholds,
  onResetSaved,
  variant,
  className = "",
}: SettingsWhoMovesPreviewProps) {
  const reduced = usePrefersReducedMotion();
  const wide = useMediaQuery("(min-width: 1280px)");

  const { currentSnap, baselineSnap, moves } = useMemo(() => {
    if (!baseline) {
      return {
        currentSnap: snapshotBook(scoreAccounts(allAccounts, weights, thresholds)),
        baselineSnap: null,
        moves: [] as AccountScoreMove[],
      };
    }
    const baseScored = scoreAccounts(
      allAccounts,
      baseline.weights,
      baseline.thresholds,
    );
    const currentScored = scoreAccounts(allAccounts, weights, thresholds);
    return {
      currentSnap: snapshotBook(currentScored),
      baselineSnap: snapshotBook(baseScored),
      moves: accountScoreMoves(
        allAccounts,
        baseline.weights,
        baseline.thresholds,
        weights,
        thresholds,
      ),
    };
  }, [baseline, weights, thresholds]);

  const criticalDelta =
    baselineSnap != null ? currentSnap.critical - baselineSnap.critical : 0;
  const watchDelta =
    baselineSnap != null ? currentSnap.watch - baselineSnap.watch : 0;
  const limit = wide ? 6 : 3;
  const visibleMoves = moves.slice(0, limit);
  const empty = baselineSnap != null && moves.length === 0;

  return (
    <aside
      className={`nf-settings-preview nf-settings-preview--${variant} ${className}`.trim()}
      aria-labelledby="nf-who-moves-title"
    >
      <h3
        id="nf-who-moves-title"
        className="text-base font-semibold leading-[1.3] text-ink"
      >
        Who moves
      </h3>
      <p className="nf-type-body mt-1 text-muted">
        Compared with your saved weights.
      </p>

      <div className="mt-6 flex gap-8">
        <div>
          <AnimatedMetric
            value={currentSnap.critical}
            reduced={reduced}
            className="block text-[28px] font-semibold leading-none tabular-nums text-[#d93a35]"
          />
          <span className="nf-type-label mt-1 block">Critical</span>
          {formatCountDelta(criticalDelta) ? (
            <span className="nf-type-label mt-0.5 block tabular-nums">
              {formatCountDelta(criticalDelta)}
            </span>
          ) : null}
        </div>
        <div>
          <AnimatedMetric
            value={currentSnap.watch}
            reduced={reduced}
            className="block text-[28px] font-semibold leading-none tabular-nums text-[#c26a12]"
          />
          <span className="nf-type-label mt-1 block">Watch</span>
          {formatCountDelta(watchDelta) ? (
            <span className="nf-type-label mt-0.5 block tabular-nums">
              {formatCountDelta(watchDelta)}
            </span>
          ) : null}
        </div>
      </div>

      {empty ? (
        <p className="nf-type-body mt-6 text-muted">
          Drag a weight to see who moves.
        </p>
      ) : visibleMoves.length > 0 ? (
        <LayoutGroup>
          <ul className="nf-settings-mover-list mt-6 list-none p-0">
            {visibleMoves.map((move) => (
              <MoveRow key={move.id} move={move} reduced={reduced} />
            ))}
          </ul>
        </LayoutGroup>
      ) : null}

      <button
        type="button"
        onClick={onResetSaved}
        disabled={!baseline}
        className="nf-type-body mt-6 font-medium text-ink-2 underline decoration-line underline-offset-[5px] transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
      >
        Reset to saved
      </button>
    </aside>
  );
}