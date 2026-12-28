"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { getAccountName, type Tone } from "@/data/sample";
import { useSettings } from "@/context/SettingsContext";
import { useComputedAccountById } from "@/lib/useComputedAccounts";
import { resolveDrawerDetail } from "@/lib/accountDrawerDetail";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { ScrollArea } from "./ScrollArea";

type AccountDrawerProps = {
  accountId: string | null;
  onClose: () => void;
  reducedMotion: boolean;
};

const toneLabels: { id: Tone; label: string }[] = [
  { id: "warm", label: "Warm" },
  { id: "direct", label: "Direct" },
  { id: "executive", label: "Executive" },
];

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function AccountDrawerBody({
  accountId,
  reducedMotion,
}: {
  accountId: string;
  reducedMotion: boolean;
}) {
  const { defaultTone, signOffName } = useSettings();
  const [pickedTone, setPickedTone] = useState<Tone | null>(null);
  const tone = pickedTone ?? defaultTone;
  const [copied, setCopied] = useState(false);
  const meta = useComputedAccountById(accountId);

  const detail = useMemo(
    () => resolveDrawerDetail(accountId, signOffName, meta),
    [accountId, signOffName, meta],
  );
  const name = getAccountName(accountId);
  const draft = detail?.drafts[tone];

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copyDraft = useCallback(async () => {
    const current = detail?.drafts[tone];
    if (!current) return;
    const text = [
      current.subject,
      "",
      ...current.paragraphs,
      "",
      current.signoff,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }, [detail, tone]);

  const crossFade = reducedMotion
    ? { duration: 0 }
    : { duration: 0.15, ease: "linear" as const };

  return (
    <>
      <h2 className="nf-type-drawer-title mt-3.5 mb-2.5">{name}</h2>
      {meta && (
        <div className="nf-type-secondary flex flex-wrap gap-x-4 gap-y-1">
          <span className="tabular-nums">{meta.arr} ARR</span>
          <span>
            Risk{" "}
            <b className="tabular-nums font-semibold text-ink">{meta.risk}</b>
          </span>
          <span className="tabular-nums">
            {detail?.renewal ?? `Renews ${meta.renewal}`}
          </span>
        </div>
      )}

      {detail && (
        <>
          <section className="mt-[30px]">
            <h4 className="nf-type-label mb-3.5 font-semibold text-ink">Why</h4>
            <ol className="flex flex-col gap-3.5">
              {detail.why.map((event) => (
                <li
                  key={`${event.date}-${event.title}`}
                  className="grid grid-cols-[56px_1fr] gap-2"
                >
                  <span className="nf-type-secondary tabular-nums">
                    {event.date}
                  </span>
                  <div>
                    <div className="nf-type-body font-medium">{event.title}</div>
                    <div className="nf-type-secondary">{event.body}</div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-[30px]">
            <h4 className="nf-type-label mb-3.5 font-semibold text-ink">
              Needfire&apos;s read
            </h4>
            <p className="nf-type-body text-ink-2">{detail.read}</p>
          </section>

          <section className="mt-[30px] flex flex-1 flex-col">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h4 className="nf-type-label font-semibold text-ink">Email draft</h4>
              <div className="nf-type-secondary flex flex-wrap gap-3.5">
                {toneLabels.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={tone === id}
                    onClick={() => setPickedTone(id)}
                    className={
                      tone === id
                        ? "nf-type-body font-semibold text-ink underline decoration-ink decoration-[1.5px] underline-offset-[5px]"
                        : undefined
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <AnimatePresence mode="wait">
              {draft && (
                <motion.div
                  key={tone}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={crossFade}
                  className="flex flex-1 flex-col"
                >
                  <div className="nf-email-preview mt-3.5">
                    <div className="nf-type-body mb-1.5 font-semibold text-ink">
                      {draft.subject}
                    </div>
                    {draft.paragraphs.map((p) => (
                      <p key={p.slice(0, 24)} className="mt-2 first:mt-0">
                        {p}
                      </p>
                    ))}
                    <p className="mt-2">{draft.signoff}</p>
                  </div>
                  <div className="nf-type-label mt-auto flex items-center justify-between gap-4 pt-[18px]">
                    <span>Copied, never sent</span>
                    <button
                      type="button"
                      onClick={copyDraft}
                      className="nf-btn-primary shrink-0 cursor-pointer"
                    >
                      {copied ? "Copied" : "Copy draft"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </>
      )}
    </>
  );
}

export function AccountDrawer({
  accountId,
  onClose,
  reducedMotion,
}: AccountDrawerProps) {
  const [shownId, setShownId] = useState(accountId);
  const panelRef = useRef<HTMLElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const wide = useMediaQuery("(min-width: 1024px)");

  if (accountId !== null && accountId !== shownId) {
    setShownId(accountId);
  }
  const displayId = shownId;
  const open = accountId !== null;

  const panelEnter = reducedMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };
  const panelExit = reducedMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: [0.4, 0, 1, 1] as const };
  const scrimEnter = reducedMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: "linear" as const };
  const scrimExit = reducedMotion
    ? { duration: 0 }
    : { duration: 0.16, ease: "linear" as const };
  const crossFade = reducedMotion
    ? { duration: 0 }
    : { duration: 0.15, ease: "linear" as const };

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && panelRef.current) {
        const nodes = [
          ...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
        ].filter((el) => !el.hasAttribute("disabled"));
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeBtn = panelRef.current?.querySelector<HTMLElement>("button");
    closeBtn?.focus();
    return () => {
      document.body.style.overflow = prev;
      returnFocusRef.current?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && displayId ? (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <motion.button
            type="button"
            key="scrim"
            className="nf-drawer-scrim absolute inset-0"
            aria-label="Close account drawer"
            onClick={onClose}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={
              reducedMotion
                ? undefined
                : { opacity: 0, transition: scrimExit }
            }
            transition={scrimEnter}
          />
          <motion.aside
            ref={panelRef}
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Account details"
            className={`relative z-[1] flex h-full min-h-0 flex-col overflow-hidden border-[var(--hair)] bg-drawer shadow-[var(--shadow-card-lg)] ${
              wide
                ? "w-[480px] max-w-[100vw] border-l"
                : "w-full max-w-none border-0"
            }`}
            initial={reducedMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={
              reducedMotion
                ? undefined
                : { x: "100%", transition: panelExit }
            }
            transition={panelEnter}
          >
            <div className="nf-type-secondary flex shrink-0 justify-between px-6 pt-6 sm:px-8 sm:pt-[30px]">
              <span>Account</span>
              <button type="button" onClick={onClose} aria-label="Close account">
                Close
              </button>
            </div>

            <ScrollArea className="min-h-0 flex-1">
              <div className="px-6 pb-8 sm:px-8 sm:pb-[30px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={displayId}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={crossFade}
                    className="flex min-h-0 flex-col"
                  >
                    <AccountDrawerBody
                      accountId={displayId}
                      reducedMotion={reducedMotion}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </ScrollArea>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}