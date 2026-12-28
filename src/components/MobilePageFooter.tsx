"use client";

import Link from "next/link";
import { useBookSummary } from "@/lib/useBookSummary";

export function MobilePageFooter() {
  const { arrLabel, live } = useBookSummary();
  return (
    <footer className="nf-mobile-page-footer mt-12 border-t border-line pt-6">
      <div className="nf-type-secondary tabular-nums">{live.critical} critical</div>
      <div className="nf-type-secondary tabular-nums">{arrLabel} at risk</div>
      <Link
        href="/case-study"
        className="nf-type-secondary mt-3 inline-block font-medium text-ink-2 transition-colors duration-200 hover:text-ink"
      >
        Read the case study
      </Link>
    </footer>
  );
}