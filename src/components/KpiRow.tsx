"use client";

import { formatLakhs } from "@/lib/book";
import { useBookSummary } from "@/lib/useBookSummary";

function changeCaption(detail: string): string | null {
  if (!detail || detail.startsWith("Unchanged")) return null;
  return detail;
}

function KpiCaption({ text, risk }: { text: string; risk?: boolean }) {
  if (!risk) {
    return <div className="nf-kpi-cap">{text}</div>;
  }
  const match = /^([+−][^\s]+)\s+(.+)$/.exec(text);
  if (!match) {
    return <div className="nf-kpi-cap">{text}</div>;
  }
  return (
    <div className="nf-kpi-cap">
      <span className="nf-kpi-delta">{match[1]}</span> {match[2]}
    </div>
  );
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
      risk: true,
    },
    {
      id: "critical",
      label: "Critical",
      value: String(live.critical),
      detail: changeCaption(criticalDetail),
      risk: false,
    },
    {
      id: "watch",
      label: "Watch",
      value: String(live.watch),
      detail: changeCaption(watchDetail),
      risk: false,
    },
    {
      id: "renewals",
      label: "Renewals in 30 days",
      value: String(live.renewals),
      detail: renewingDetail,
      risk: false,
    },
  ];

  return (
    <section className="nf-kpi-grid mt-2 mb-[var(--nf-section-gap)]">
      {metrics.map((kpi) => (
        <div
          key={kpi.id}
          className={kpi.risk ? "nf-kpi-card nf-kpi-card-risk" : "nf-kpi-card"}
        >
          <div className={kpi.risk ? "nf-kpi-label nf-kpi-label-risk" : "nf-kpi-label"}>
            {kpi.label}
          </div>
          <div
            className={
              kpi.risk ? "nf-type-kpi-arr-risk mt-auto" : "nf-kpi-num mt-auto"
            }
          >
            {kpi.value}
          </div>
          {kpi.detail ? (
            <KpiCaption text={kpi.detail} risk={kpi.risk} />
          ) : (
            <div aria-hidden className="nf-kpi-cap">
              &nbsp;
            </div>
          )}
        </div>
      ))}
    </section>
  );
}