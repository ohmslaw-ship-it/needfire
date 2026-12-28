import type { Account } from "@/data/accounts";
import {
  renewalInDaysLabel,
  renewalIsSoon,
} from "@/lib/accountsDisplay";

export function AccountRenewalCell({ account }: { account: Account }) {
  if (!renewalIsSoon(account)) {
    return (
      <span className="nf-type-body tabular-nums text-muted">{account.renewal}</span>
    );
  }

  return (
    <div>
      <div className="nf-type-body tabular-nums font-semibold text-ink">
        {account.renewal}
      </div>
      <span className="nf-type-label block">
        {renewalInDaysLabel(account.renewalSort)}
      </span>
    </div>
  );
}