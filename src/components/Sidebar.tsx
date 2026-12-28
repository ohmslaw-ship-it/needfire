"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBookSummary } from "@/lib/useBookSummary";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { NeedfireWordmark } from "./NeedfireWordmark";

function NavLink({
  href,
  children,
  active,
  compact,
  onNavigate,
}: {
  href: string;
  children: ReactNode;
  active: boolean;
  compact?: boolean;
  onNavigate?: () => void;
}) {
  if (compact) {
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        onClick={onNavigate}
        className={`nf-type-body block py-2 font-medium transition-colors duration-200 ${
          active ? "text-ink" : "text-muted hover:text-ink-2"
        }`}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`nf-type-body flex items-center gap-2 py-[7px] font-medium transition-colors duration-200 ${
        active ? "text-ink" : "text-muted hover:text-ink-2"
      }`}
    >
      <span
        className={`hidden h-1.5 w-1.5 shrink-0 rounded-full lg:inline-block ${
          active ? "bg-ember" : "bg-transparent"
        }`}
        aria-hidden
      />
      {children}
    </Link>
  );
}

function NavFooter({ className = "" }: { className?: string }) {
  const { arrLabel, live } = useBookSummary();
  return (
    <div className={className}>
      <div className="nf-type-secondary tabular-nums">{live.critical} critical</div>
      <div className="nf-type-secondary tabular-nums">{arrLabel} at risk</div>
      <Link
        href="/case-study"
        className="nf-type-secondary mt-3 block font-medium text-ink-2 transition-colors duration-200 hover:text-ink"
      >
        Read the case study
      </Link>
    </div>
  );
}

function MobileMenuSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const onBrief = pathname === "/";
  const onAccounts = pathname === "/accounts";
  const onSettings = pathname === "/settings";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        className="nf-drawer-scrim absolute inset-0"
        aria-label="Close menu"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="absolute top-0 right-0 flex h-full w-[min(100%,320px)] flex-col border-l border-line bg-surface px-6 py-6 shadow-[0_12px_40px_-12px_var(--shadow-ink-10)]"
      >
        <div className="flex items-center justify-between gap-4">
          <NeedfireWordmark size={22} />
          <button
            type="button"
            className="nf-type-body font-medium text-muted"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <nav className="mt-8 flex flex-col gap-1">
          <NavLink href="/" active={onBrief} compact onNavigate={onClose}>
            Brief
          </NavLink>
          <NavLink href="/accounts" active={onAccounts} compact onNavigate={onClose}>
            Accounts
          </NavLink>
          <NavLink href="/settings" active={onSettings} compact onNavigate={onClose}>
            Settings
          </NavLink>
        </nav>
        <NavFooter className="mt-auto border-t border-line pt-6" />
      </div>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const wideNav = useMediaQuery("(min-width: 1024px)");
  const compactNav = useMediaQuery("(max-width: 479px)");
  const [menuOpen, setMenuOpen] = useState(false);
  const onBrief = pathname === "/";
  const onAccounts = pathname === "/accounts";
  const onSettings = pathname === "/settings";

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (wideNav) {
    return (
      <aside className="flex min-h-0 flex-col overflow-hidden border-r border-line px-[var(--nf-sidebar-x)] py-[var(--nf-sidebar-y)]">
        <NeedfireWordmark size={26} />
        <p className="nf-type-label mt-2">A Monday brief for SaaS founders</p>
        <div className="nf-type-label mt-11 mb-2.5">Ledgerly · sample workspace</div>
        <nav className="flex flex-col gap-0.5">
          <NavLink href="/" active={onBrief}>
            Brief
          </NavLink>
          <NavLink href="/accounts" active={onAccounts}>
            Accounts
          </NavLink>
          <NavLink href="/settings" active={onSettings}>
            Settings
          </NavLink>
        </nav>
        <NavFooter className="mt-auto" />
      </aside>
    );
  }

  return (
  <>
      <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line px-4 sm:px-6">
        <NeedfireWordmark size={22} className="shrink-0" />
        {compactNav ? (
          <button
            type="button"
            className="nf-type-body font-medium text-ink"
            aria-expanded={menuOpen}
            aria-controls="nf-mobile-nav"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        ) : (
          <nav className="flex items-center gap-5">
            <NavLink href="/" active={onBrief} compact>
              Brief
            </NavLink>
            <NavLink href="/accounts" active={onAccounts} compact>
              Accounts
            </NavLink>
            <NavLink href="/settings" active={onSettings} compact>
              Settings
            </NavLink>
          </nav>
        )}
      </header>
      <MobileMenuSheet open={menuOpen} onClose={closeMenu} />
    </>
  );
}