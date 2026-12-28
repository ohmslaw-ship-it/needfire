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

export function tableCellClass(selected: boolean) {
  return [
    "nf-table-row-hover",
    selected ? "nf-table-row-selected" : "",
  ]
    .filter(Boolean)
    .join(" ");
}