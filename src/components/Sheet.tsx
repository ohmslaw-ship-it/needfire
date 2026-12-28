import type { ReactNode } from "react";

type SheetProps = {
  children: ReactNode;
  /** Case study and other reading layouts omit the nav column. */
  showSidebar?: boolean;
};

export function Sheet({ children, showSidebar = true }: SheetProps) {
  return (
    <div
      className={`nf-sheet nf-sheet-layout relative z-[1] h-full min-h-0 flex-1 overflow-hidden rounded-[var(--nf-shell-radius)] border bg-sheet ${
        showSidebar ? "nf-sheet-layout-with-nav" : "nf-sheet-layout-solo"
      }`}
    >
      {children}
    </div>
  );
}