"use client";

import { motion } from "motion/react";
import {
  renewalInDaysLabel,
  renewalIsSoon,
  tierHeadingLabel,
  type AccountDisplayRow,
} from "@/lib/accountsDisplay";
import { riskScoreClass } from "./RiskBar";

type AccountTableCardsProps = {
  displayRows: AccountDisplayRow[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  rowMotion: (id: string, index: number) => Record<string, unknown>;
  /** Brief at-risk table hides last active on mobile cards. */
  showLastActive?: boolean;
};

export function AccountTableCards({
  displayRows,
  selectedId,
  onSelect,
  rowMotion,
  showLastActive = true,
}: AccountTableCardsProps) {
  return (
    <div className="nf-table-mobile-card flex-col gap-3">
      {displayRows.map((item) => {
        if (item.kind === "heading") {
          return (
            <h3
              key={`heading-${item.tier}`}
              className="nf-accounts-tier-heading"
            >
              {tierHeadingLabel(item.tier)}
              <span className="nf-accounts-tier-count"> {item.count}</span>
            </h3>
          );
        }

        const { account: row, index } = item;
        const selected = selectedId === row.id;
        const soon = renewalIsSoon(row);

        return (
          <motion.button
            key={row.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(row.id)}
            className={`nf-accounts-card w-full rounded-[20px] bg-card p-4 text-left shadow-[var(--shadow-card)] ${
              selected ? "nf-accounts-card-selected" : ""
            }`}
            {...rowMotion(row.id, index)}
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="nf-type-body font-semibold text-ink">
                {row.name}
              </span>
              <span className="nf-type-body tabular-nums font-semibold text-ink">
                {row.arr}
              </span>
            </div>
            <p className="nf-type-body mt-2 text-ink-2">{row.reason}</p>
            <div className="mt-2 tabular-nums">
              {soon ? (
                <>
                  <span className="nf-type-body font-semibold text-ink">
                    Renews {row.renewal}
                  </span>
                  <span className="nf-type-label mt-0.5 block">
                    {renewalInDaysLabel(row.renewalSort)}
                  </span>
                </>
              ) : (
                <span className="nf-type-secondary">
                  Renews {row.renewal} · {row.owner}
                </span>
              )}
              {!soon ? null : (
                <span className="nf-type-secondary mt-1 block">{row.owner}</span>
              )}
            </div>
            {showLastActive ? (
              <p className="nf-type-secondary mt-1 tabular-nums">
                Last active {row.lastActive}
              </p>
            ) : null}
            <span
              className={`nf-type-body mt-3 block tabular-nums font-semibold ${riskScoreClass(row.status)}`}
            >
              {row.risk}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}