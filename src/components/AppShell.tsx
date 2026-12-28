"use client";

import type { ReactNode } from "react";
import { ScrollArea } from "./ScrollArea";
import { MobilePageFooter } from "./MobilePageFooter";

type DashboardMainProps = {
  fixedHeader?: ReactNode;
  children: ReactNode;
  drawer?: ReactNode;
  contentMaxWidth?: number;
};

function ContentColumn({
  maxWidth,
  children,
}: {
  maxWidth?: number;
  children: ReactNode;
}) {
  if (!maxWidth) return children;
  return (
    <div className="mx-auto w-full" style={{ maxWidth }}>
      {children}
    </div>
  );
}

/** Main column only — chrome lives in `DashboardLayout` via app layout. */
export function DashboardMain({
  fixedHeader,
  children,
  drawer,
  contentMaxWidth,
}: DashboardMainProps) {
  return (
    <>
      <main className="nf-main-canvas flex min-h-0 min-w-0 flex-col overflow-hidden">
        {fixedHeader != null ? (
          <div className="shrink-0 px-[var(--nf-pad-x)] pt-[var(--nf-pad-top)]">
            <ContentColumn maxWidth={contentMaxWidth}>
              <div className="w-full min-w-0">{fixedHeader}</div>
            </ContentColumn>
          </div>
        ) : null}
        <ScrollArea className="min-h-0 flex-1">
          <div
            className={`w-full min-w-0 px-[var(--nf-pad-x)] pb-[var(--nf-pad-bottom)]${
              fixedHeader == null ? " pt-[var(--nf-pad-top)]" : ""
            }`}
          >
            <ContentColumn maxWidth={contentMaxWidth}>
              <div className="w-full min-w-0">
                {children}
                <MobilePageFooter />
              </div>
            </ContentColumn>
          </div>
        </ScrollArea>
      </main>
      {drawer}
    </>
  );
}

/** @deprecated Use `DashboardMain` inside the `(dashboard)` layout. */
export const AppShell = DashboardMain;