"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { AccountDrawer } from "./AccountDrawer";
import { DashboardMain } from "./AppShell";
import { AtRiskTable } from "./AtRiskTable";
import { BriefHeader } from "./BriefHeader";
import { CantWaitSection } from "./CantWaitSection";
import { KpiRow } from "./KpiRow";

function rise(reduced: boolean, delay: number) {
  return reduced
    ? {}
    : {
        initial: { y: 10 },
        animate: { y: 0 },
        transition: { duration: 0.35, delay, ease: [0, 0, 0.2, 1] as const },
      };
}

export function BriefScreen() {
  const reducedMotion = usePrefersReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <DashboardMain
      fixedHeader={
        <motion.div {...rise(reducedMotion, 0)}>
          <BriefHeader />
        </motion.div>
      }
      drawer={
        <AccountDrawer
          accountId={selectedId}
          onClose={() => setSelectedId(null)}
          reducedMotion={reducedMotion}
        />
      }
    >
      <motion.div {...rise(reducedMotion, 0.2)}>
        <KpiRow />
      </motion.div>
      <motion.div {...rise(reducedMotion, 0.4)}>
        <CantWaitSection selectedId={selectedId} onSelect={setSelectedId} />
      </motion.div>
      <motion.div {...rise(reducedMotion, 0.6)}>
        <AtRiskTable selectedId={selectedId} onSelect={setSelectedId} />
      </motion.div>
    </DashboardMain>
  );
}