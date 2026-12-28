import type { AccountStatus } from "@/data/accounts";

export function riskScoreClass(status: AccountStatus): string {
  switch (status) {
    case "critical":
      return "nf-risk-score-critical";
    case "watch":
      return "nf-risk-score-watch";
    default:
      return "nf-risk-score-healthy";
  }
}

export function cantWaitTopClass(status: AccountStatus): string {
  return status === "critical"
    ? "nf-cant-wait-top-critical"
    : "nf-cant-wait-top-watch";
}

export function cantWaitScoreClass(status: AccountStatus): string {
  return status === "critical"
    ? "nf-cant-wait-score-critical"
    : "nf-cant-wait-score-watch";
}

export function tableCellClass(selected: boolean) {
  return [
    "nf-table-row-hover",
    selected ? "nf-table-row-selected" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function accountsRowCellClass(selected: boolean) {
  return [
    "nf-accounts-row-cell",
    selected ? "nf-table-row-selected" : "",
  ]
    .filter(Boolean)
    .join(" ");
}