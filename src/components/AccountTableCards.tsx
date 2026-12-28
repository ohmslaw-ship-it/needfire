"use client";

import { motion } from "motion/react";
import type { Account } from "@/data/accounts";
import { riskScoreClass, tableCellClass } from "./RiskBar";

type AccountTableCardsProps = {
  rows: Account[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  rowMotion: (id: string, index: number) => Record<string, unknown>;
  showStatus?: boolean;
  showLastActive?: boolean;
  showOwner?: boolean;
};

export function AccountTableCards({
  rows,
  selectedId,
  onSelect,
  rowMotion,
  showStatus = false,
  showLastActive = true,
  showOwner = true,
}: AccountTableCardsProps) {
  return (
    <div className="nf-table-mobile-card flex-col gap-3">
      {rows.map((row, index) => {
        const selected = selectedId === row.id;
        return (
          <motion.button
            key={row.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(row.id)}
            className={`w-full rounded-xl border border-line bg-card p-4 text-left shadow-[0_1px_2px_var(--shadow-ink-05)] ${tableCellClass(selected)}`}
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
            <p className="nf-type-secondary mt-2 tabular-nums">
              Renews {row.renewal}
              {showOwner ? ` · ${row.owner}` : ""}
            </p>
            {showLastActive && !showStatus ? (
              <p className="nf-type-secondary mt-1 tabular-nums">
                Last active {row.lastActive}
              </p>
            ) : null}
            <div className="mt-3 flex items-center justify-between gap-3">
              {showStatus ? (
                <span className="nf-type-secondary capitalize">{row.status}</span>
              ) : null}
              <span
                className={`nf-type-body tabular-nums font-semibold ${riskScoreClass(row.status)} ml-auto`}
              >
                {row.risk}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}