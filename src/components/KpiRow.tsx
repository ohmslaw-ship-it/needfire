"use client";

import { formatLakhs } from "@/lib/book";
import { useBookSummary } from "@/lib/useBookSummary";

function changeCaption(detail: string): string | null {
  if (!detail || detail.startsWith("Unchanged")) return null;
  return detail;
}

export function KpiRow() {
  const { live, arrDetail, criticalDetail, watchDetail, renewingDetail } =
    useBookSummary();

  const metrics = [
    {
      id: "arr-risk",
      label: "ARR at risk",
      value: formatLakhs(live.arrAtRisk),
      detail: changeCaption(arrDetail),
      primary: true,
    },
    {
      id: "critical",
      label: "Critical",
      value: String(live.critical),
      detail: changeCaption(criticalDetail),
      primary: false,
    },
    {
      id: "watch",
      label: "Watch",
      value: String(live.watch),
      detail: changeCaption(watchDetail),
      primary: false,
    },
    {
      id: "renewals",
      label: "Renewals in 30 days",
      value: String(live.renewals),
      detail: renewingDetail,
      primary: false,
    },
  ];

  return (
    <section className="nf-kpi-grid mt-2 mb-[var(--nf-section-gap)]">
      {metrics.map((kpi) => (
        <div key={kpi.id} className={kpi.primary ? "min-w-0" : undefined}>
          <div className="nf-type-label">{kpi.label}</div>
          <div
            className={
              kpi.primary ? "nf-type-kpi-arr-risk my-2.5" : "nf-type-kpi my-2.5"
            }
          >
            {kpi.value}
          </div>
          {kpi.detail ? (
            <div className="nf-type-secondary tabular-nums">{kpi.detail}</div>
          ) : null}
        </div>
      ))}
    </section>
  );
}