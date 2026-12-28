"use client";

import { useMemo } from "react";
import type { AccountStatus } from "@/data/accounts";
import { useSettings } from "@/context/SettingsContext";
import { useComputedAccountById } from "@/lib/useComputedAccounts";
import {
  draftContactFirstName,
  draftForTone,
  resolveDrawerDetail,
} from "@/lib/accountDrawerDetail";
import { riskScoreClass } from "./RiskBar";

export type CantWaitCardAccount = {
  id: string;
  name: string;
  score: number;
  status: AccountStatus;
  arr: string;
  reason: string;
  whenLabel: string;
};

type CantWaitCardProps = {
  account: CantWaitCardAccount;
  selected: boolean;
  onOpenDraft: () => void;
};

export function CantWaitCard({
  account,
  selected,
  onOpenDraft,
}: CantWaitCardProps) {
  const { defaultTone, signOffName } = useSettings();
  const live = useComputedAccountById(account.id);
  const detail = useMemo(
    () => resolveDrawerDetail(account.id, signOffName, live),
    [account.id, signOffName, live],
  );
  const draft = draftForTone(detail, defaultTone);
  const contact = draftContactFirstName(draft);
  const previewBody = draft?.paragraphs[0] ?? "";

  return (
    <article
      className={`rounded-[18px] bg-card p-5 pb-[18px] shadow-[0_1px_2px_var(--shadow-ink-05),0_8px_24px_-16px_var(--shadow-ink-16)] ${
        selected ? "ring-1 ring-[var(--hair-strong)]" : ""
      }`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="nf-type-body font-semibold">{account.name}</h3>
        <span
          className={`nf-type-body tabular-nums font-semibold ${riskScoreClass(account.status)}`}
        >
          {account.score}
        </span>
      </div>
      <div className="nf-type-figure my-2.5">{account.arr}</div>
      <p className="nf-type-body text-ink-2">{account.reason}</p>
      <p className="nf-type-secondary mt-[18px] tabular-nums">{account.whenLabel}</p>
      {draft ? (
        <div className="nf-draft-preview">
          <p className="nf-draft-preview-meta">Draft · to {contact}</p>
          <p className="nf-draft-preview-subject">{draft.subject}</p>
          <p className="nf-draft-preview-body">{previewBody}</p>
          <button
            type="button"
            className="nf-open-draft-btn mt-4"
            onClick={onOpenDraft}
          >
            Open draft
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="nf-open-draft-btn mt-5"
          onClick={onOpenDraft}
        >
          Open draft
        </button>
      )}
    </article>
  );
}