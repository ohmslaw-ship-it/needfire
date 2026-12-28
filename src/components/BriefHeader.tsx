"use client";

import { briefHeader, workspace } from "@/data/sample";

export function BriefHeader() {
  return (
    <header className="pb-2">
      <div className="nf-type-secondary tabular-nums">{briefHeader.dateLabel}</div>
      <h1 className="nf-type-greeting mt-2 mb-3">
        Good morning, {workspace.userFirstName}
      </h1>
      <p className="nf-type-secondary">
        Sample workspace for Ledgerly, an invoicing SaaS.
      </p>
    </header>
  );
}