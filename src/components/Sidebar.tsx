"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { IconAccounts, IconBrief, IconSettings } from "./NavIcons";
import { NeedfireWordmark } from "./NeedfireWordmark";

function NavLink({
  href,
  label,
  active,
  icon,
  onNavigate,
  compact,
}: {
  href: string;
  label: string;
  active: boolean;
  icon: ReactNode;
  onNavigate?: () => void;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`nf-nav-link ${active ? "nf-nav-link-active" : ""} ${
        compact ? "nf-nav-link-compact" : ""
      }`}
    >
      {icon}
      {label}
    </Link>
  );
}

function CaseStudyLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/case-study" className={`nf-sidebar-case ${className}`}>
      Read the case study
      <span aria-hidden>↗</span>
    </Link>
  );
}

function WorkspaceBlock() {
  return (
    <div className="nf-workspace-block">
      <span className="nf-workspace-mark" aria-hidden>
        L
      </span>
      <div>
        <div className="nf-workspace-name">Ledgerly</div>
        <div className="nf-workspace-sub">sample workspace</div>
      </div>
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
        className="nf-sidebar nf-sidebar-menu-sheet absolute top-0 right-0 flex h-full w-[min(100%,320px)] flex-col px-4 py-6"
      >
        <div className="flex items-center justify-between gap-4 px-2">
          <NeedfireWordmark size={22} theme="light" />
          <button
            type="button"
            className="text-sm font-medium text-[var(--sidebar-muted)]"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <WorkspaceBlock />
        <nav className="mt-2 flex flex-col gap-0.5">
          <NavLink
            href="/"
            label="Brief"
            active={onBrief}
            icon={<IconBrief className="nf-nav-icon" />}
            onNavigate={onClose}
          />
          <NavLink
            href="/accounts"
            label="Accounts"
            active={onAccounts}
            icon={<IconAccounts className="nf-nav-icon" />}
            onNavigate={onClose}
          />
          <NavLink
            href="/settings"
            label="Settings"
            active={onSettings}
            icon={<IconSettings className="nf-nav-icon" />}
            onNavigate={onClose}
          />
        </nav>
        <CaseStudyLink className="mt-auto" />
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
      <aside className="nf-sidebar flex min-h-0 flex-col overflow-hidden px-4 pb-7 pt-8">
        <div className="px-2">
          <NeedfireWordmark size={22} theme="light" />
          <p className="nf-sidebar-tag mt-1.5">A Monday brief for SaaS founders</p>
        </div>
        <WorkspaceBlock />
        <nav className="flex flex-col gap-0.5">
          <NavLink
            href="/"
            label="Brief"
            active={onBrief}
            icon={<IconBrief className="nf-nav-icon" />}
          />
          <NavLink
            href="/accounts"
            label="Accounts"
            active={onAccounts}
            icon={<IconAccounts className="nf-nav-icon" />}
          />
          <NavLink
            href="/settings"
            label="Settings"
            active={onSettings}
            icon={<IconSettings className="nf-nav-icon" />}
          />
        </nav>
        <CaseStudyLink className="mt-auto px-3" />
      </aside>
    );
  }

  return (
    <>
      <header className="nf-sidebar nf-top-bar flex h-14 shrink-0 items-center justify-between gap-4 px-4 sm:px-6">
        <NeedfireWordmark size={22} theme="light" className="shrink-0" />
        {compactNav ? (
          <button
            type="button"
            className="text-[15px] font-medium text-[var(--sidebar-text)]"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        ) : (
          <nav className="flex items-center gap-1">
            <NavLink
              href="/"
              label="Brief"
              active={onBrief}
              compact
              icon={<IconBrief className="nf-nav-icon" />}
            />
            <NavLink
              href="/accounts"
              label="Accounts"
              active={onAccounts}
              compact
              icon={<IconAccounts className="nf-nav-icon" />}
            />
            <NavLink
              href="/settings"
              label="Settings"
              active={onSettings}
              compact
              icon={<IconSettings className="nf-nav-icon" />}
            />
          </nav>
        )}
      </header>
      <MobileMenuSheet open={menuOpen} onClose={closeMenu} />
    </>
  );
}