"use client";

import type { ReactNode } from "react";
import { Sheet } from "./Sheet";
import { Sidebar } from "./Sidebar";

/** Persists sidebar + sheet across Brief / Accounts / Settings navigations. */
export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate box-border flex h-dvh max-h-dvh w-full max-w-none flex-col overflow-hidden p-[var(--nf-shell-margin)]">
      <Sheet>
        <Sidebar />
        {children}
      </Sheet>
    </div>
  );
}