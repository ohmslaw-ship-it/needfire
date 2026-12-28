import {
  accountDrawerDetails,
  type Tone,
  type AccountDrawerDetail,
} from "@/data/sample";
import { buildGeneratedDrawerDetail, type Account } from "@/data/accounts";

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