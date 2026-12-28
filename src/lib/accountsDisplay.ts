import type { Account, AccountStatus } from "@/data/accounts";

export type AccountDisplayRow =
  | { kind: "heading"; tier: AccountStatus; count: number }
  | { kind: "account"; account: Account; index: number };

const TIER_ORDER: AccountStatus[] = ["critical", "watch", "healthy"];

export function tierHeadingLabel(tier: AccountStatus): string {
  if (tier === "critical") return "Critical";
  if (tier === "watch") return "Watch";
  return "Healthy";
}

/** Demo brief date treats `renewalSort` as days until renewal from today. */
export function renewalIsSoon(account: Account): boolean {
  return account.renewalSort <= 30;
}

export function renewalInDaysLabel(days: number): string {
  if (days <= 0) return "today";
  if (days === 1) return "in 1 day";
  return `in ${days} days`;
}

export function shouldGroupAccountsByTier(
  sortKey: string,
  statusFilter: string,
): boolean {
  return sortKey === "risk" && statusFilter === "all";
}

export function buildAccountDisplayRows(
  accounts: Account[],
  grouped: boolean,
): AccountDisplayRow[] {
  if (!grouped) {
    return accounts.map((account, index) => ({
      kind: "account",
      account,
      index,
    }));
  }

  const rows: AccountDisplayRow[] = [];
  let index = 0;
  for (const tier of TIER_ORDER) {
    const inTier = accounts.filter((a) => a.status === tier);
    if (inTier.length === 0) continue;
    rows.push({ kind: "heading", tier, count: inTier.length });
    for (const account of inTier) {
      rows.push({ kind: "account", account, index });
      index += 1;
    }
  }
  return rows;
}