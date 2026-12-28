"use client";

import { useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { AccountDrawer } from "./AccountDrawer";
import { DashboardMain } from "./AppShell";
import { AtRiskTable } from "./AtRiskTable";
import { BriefHeader } from "./BriefHeader";
import { CantWaitSection } from "./CantWaitSection";
import { KpiRow } from "./KpiRow";

export function BriefScreen() {
  const reducedMotion = usePrefersReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <DashboardMain
      fixedHeader={
        <div className="nf-enter">
          <BriefHeader />
        </div>
      }
      drawer={
        <AccountDrawer
          accountId={selectedId}
          onClose={() => setSelectedId(null)}
          reducedMotion={reducedMotion}
        />
      }
    >
      <div className="nf-enter nf-enter-2">
        <KpiRow />
      </div>
      <div className="nf-enter nf-enter-3">
        <CantWaitSection selectedId={selectedId} onSelect={setSelectedId} />
        <AtRiskTable selectedId={selectedId} onSelect={setSelectedId} />
      </div>
    </DashboardMain>
  );
}