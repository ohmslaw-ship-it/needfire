"use client";

import { useMemo } from "react";
import type { AccountStatus } from "@/data/accounts";
import { useComputedAccounts } from "@/lib/useComputedAccounts";
import { CantWaitCard } from "./CantWaitCard";

type CantWaitSectionProps = {
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function CantWaitSection({ selectedId, onSelect }: CantWaitSectionProps) {
  const accounts = useComputedAccounts();
  const cards = useMemo(() => {
    return [...accounts]
      .sort((a, b) => b.risk - a.risk)
      .slice(0, 3)
      .map((account) => ({
        id: account.id,
        name: account.name,
        score: account.risk,
        status: account.status as AccountStatus,
        arr: account.arr,
        reason: account.reason,
        whenLabel: `Renews ${account.renewal}`,
      }));
  }, [accounts]);

  return (
    <section>
      <h2 className="nf-type-section nf-cant-wait-heading">Can’t wait</h2>
      <div className="nf-cant-wait-grid mt-4">
        {cards.map((account) => (
          <CantWaitCard
            key={account.id}
            account={account}
            selected={selectedId === account.id}
            onOpenDraft={() => onSelect(account.id)}
          />
        ))}
      </div>
    </section>
  );
}