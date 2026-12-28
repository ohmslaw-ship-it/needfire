import {
  accountDrawerDetails,
  type EmailDraft,
  type Tone,
  type AccountDrawerDetail,
} from "@/data/sample";
import {
  accountDraftContacts,
  buildGeneratedDrawerDetail,
  type Account,
} from "@/data/accounts";

export function resolveDrawerDetail(
  accountId: string,
  signOffName: string,
  liveAccount?: Account,
): AccountDrawerDetail | undefined {
  const stored = accountDrawerDetails[accountId];
  const signoff = signOffName.trim() || "Meera";
  if (stored) {
    return {
      ...stored,
      risk: liveAccount?.risk ?? stored.risk,
      drafts: Object.fromEntries(
        Object.entries(stored.drafts).map(([tone, draft]) => [
          tone,
          { ...draft, signoff },
        ]),
      ) as typeof stored.drafts,
    };
  }
  if (!liveAccount) return undefined;
  return buildGeneratedDrawerDetail(liveAccount, signoff);
}

export function draftForTone(
  detail: AccountDrawerDetail | undefined,
  tone: Tone,
) {
  return detail?.drafts[tone];
}

export function draftContactLabel(
  accountId: string,
  draft: EmailDraft | undefined,
): string {
  const named = accountDraftContacts[accountId];
  if (named) return named;
  if (!draft) return "there";
  const text = draft.paragraphs[0] ?? "";
  const hi = /^Hi\s+([^,—–-]+)/i.exec(text);
  if (hi) return hi[1].trim();
  const executive = /^([^—–-]+)\s*[—–-]/.exec(text);
  if (executive) return executive[1].trim();
  return "there";
}