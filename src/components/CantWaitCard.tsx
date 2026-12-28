"use client";

import { useMemo } from "react";
import type { AccountStatus } from "@/data/accounts";
import { useSettings } from "@/context/SettingsContext";
import { useComputedAccountById } from "@/lib/useComputedAccounts";
import {
  draftContactLabel,
  draftForTone,
  resolveDrawerDetail,
} from "@/lib/accountDrawerDetail";
import { cantWaitTopClass, cantWaitScoreClass } from "./RiskBar";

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
  const contact = draftContactLabel(account.id, draft);
  const previewBody = draft?.paragraphs[0] ?? "";
  const renewLabel = account.whenLabel.replace(/^Renews\s*/, "");

  return (
    <article
      className={`nf-cant-wait-card ${selected ? "nf-cant-wait-card-selected" : ""}`}
    >
      <div
        className={`nf-cant-wait-top ${cantWaitTopClass(account.status)}`}
      >
        <div>
          <h3 className="nf-cant-wait-name">{account.name}</h3>
          <p className="nf-cant-wait-arr">{account.arr} ARR</p>
        </div>
        <span
          className={`nf-cant-wait-score ${cantWaitScoreClass(account.status)}`}
        >
          {account.score}
        </span>
      </div>
      <div className="nf-cant-wait-meta">
        <span className="nf-cant-wait-reason">{account.reason}</span>
        <span className="nf-cant-wait-renew">Renews {renewLabel}</span>
      </div>
      {draft ? (
        <div className="nf-draft-preview">
          <p className="nf-draft-preview-meta">Draft · to {contact}</p>
          <p className="nf-draft-preview-subject">{draft.subject}</p>
          <p className="nf-draft-preview-body">{previewBody}</p>
          <button type="button" className="nf-open-draft-btn" onClick={onOpenDraft}>
            Open draft
          </button>
        </div>
      ) : (
        <div className="nf-draft-preview">
          <button type="button" className="nf-open-draft-btn" onClick={onOpenDraft}>
            Open draft
          </button>
        </div>
      )}
    </article>
  );
}