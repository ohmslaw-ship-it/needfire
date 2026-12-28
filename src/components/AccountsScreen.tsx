"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import {
  accountsTotalCount,
  type Account,
  type AccountStatus,
} from "@/data/accounts";
import {
  buildAccountDisplayRows,
  shouldGroupAccountsByTier,
  tierHeadingLabel,
} from "@/lib/accountsDisplay";
import { useComputedAccounts } from "@/lib/useComputedAccounts";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useRowIntro } from "@/lib/useRowIntro";
import { AccountDrawer } from "./AccountDrawer";
import { AccountRenewalCell } from "./AccountRenewalCell";
import { AccountTableCards } from "./AccountTableCards";
import { DashboardMain } from "./AppShell";
import { accountsRowCellClass, riskScoreClass } from "./RiskBar";

type StatusFilter = "all" | AccountStatus;
type SortKey = "risk" | "arr" | "renewal" | "lastActive";
type SortDir = "asc" | "desc";

const statusFilterLabels: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "critical", label: "Critical" },
  { id: "watch", label: "Watch" },
  { id: "healthy", label: "Healthy" },
];

const sortOptions: { id: SortKey; label: string }[] = [
  { id: "risk", label: "Risk" },
  { id: "arr", label: "ARR" },
  { id: "renewal", label: "Renewal" },
  { id: "lastActive", label: "Last active" },
];

function rise(reduced: boolean, delay: number) {
  return reduced
    ? {}
    : {
        initial: { y: 10 },
        animate: { y: 0 },
        transition: { duration: 0.35, delay, ease: [0, 0, 0.2, 1] as const },
      };
}

function statusCounts(accounts: Account[]) {
  return {
    all: accounts.length,
    critical: accounts.filter((a) => a.status === "critical").length,
    watch: accounts.filter((a) => a.status === "watch").length,
    healthy: accounts.filter((a) => a.status === "healthy").length,
  };
}

function compareAccounts(a: Account, b: Account, key: SortKey, dir: SortDir) {
  let cmp = 0;
  switch (key) {
    case "risk":
      cmp = a.risk - b.risk;
      break;
    case "arr":
      cmp = a.arrLakhs - b.arrLakhs;
      break;
    case "renewal":
      cmp = a.renewalSort - b.renewalSort;
      break;
    case "lastActive":
      cmp = a.lastActiveSort - b.lastActiveSort;
      break;
    default:
      cmp = 0;
  }
  return dir === "asc" ? cmp : -cmp;
}

function SearchIcon() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 text-muted"
      aria-hidden
    >
      <path
        d="M7.25 12.5a5.25 5.25 0 1 0 0-10.5 5.25 5.25 0 0 0 0 10.5Zm5.25-1.5 2.25 2.25"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SortArrow({ active, dir }: { active: boolean; dir: SortDir }) {
  if (!active) {
    return (
      <span className="nf-type-label ml-1 inline-block opacity-50">↕</span>
    );
  }
  return (
    <span className="nf-type-label ml-1 inline-block">
      {dir === "asc" ? "↑" : "↓"}
    </span>
  );
}

export function AccountsScreen() {
  const reducedMotion = usePrefersReducedMotion();
  const allAccounts = useComputedAccounts();
  const rowMotion = useRowIntro();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("risk");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const counts = useMemo(() => statusCounts(allAccounts), [allAccounts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let rows = allAccounts;
    if (statusFilter !== "all") {
      rows = rows.filter((a) => a.status === statusFilter);
    }
    if (q) {
      rows = rows.filter((a) => a.name.toLowerCase().includes(q));
    }
    return [...rows].sort((a, b) => compareAccounts(a, b, sortKey, sortDir));
  }, [allAccounts, search, statusFilter, sortKey, sortDir]);

  const grouped = shouldGroupAccountsByTier(sortKey, statusFilter);
  const displayRows = useMemo(
    () => buildAccountDisplayRows(filtered, grouped),
    [filtered, grouped],
  );

  function toggleColumnSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "risk" || key === "arr" ? "desc" : "asc");
    }
  }

  function onSortKey(key: SortKey) {
    return (event: KeyboardEvent<HTMLTableCellElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleColumnSort(key);
      }
    };
  }

  function thClass(key: SortKey) {
    const sortable = ["risk", "arr", "renewal", "lastActive"].includes(key);
    return `nf-type-label nf-table-cell text-left font-medium ${
      sortable ? "cursor-pointer select-none hover:text-ink-2" : ""
    }`;
  }

  function openRow(id: string) {
    setSelectedId(id);
  }

  function renderDataRow(row: Account, index: number) {
    const selected = selectedId === row.id;
    const rowWeight = selected ? "font-semibold" : "font-medium";
    const cell = accountsRowCellClass(selected);

    return (
      <motion.tr
        key={row.id}
        tabIndex={0}
        aria-selected={selected}
        onClick={() => openRow(row.id)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openRow(row.id);
          }
        }}
        className="nf-accounts-data-row group cursor-pointer border-b border-line last:border-b-0"
        {...rowMotion(row.id, index)}
      >
        <td className={`nf-type-body whitespace-nowrap ${rowWeight} ${cell}`}>
          {row.name}
        </td>
        <td
          className={`nf-type-body tabular-nums whitespace-nowrap pr-4 text-right ${rowWeight} ${cell}`}
        >
          {row.arr}
        </td>
        <td
          className={`nf-type-body tabular-nums whitespace-nowrap pr-4 text-right font-semibold ${riskScoreClass(row.status)} ${cell}`}
        >
          {row.risk}
        </td>
        <td
          className={`nf-type-body nf-table-cell-reason text-ink-3 ${rowWeight} ${cell}`}
          title={row.reason}
        >
          {row.reason}
        </td>
        <td
          className={`nf-type-body nf-table-cell-inset tabular-nums whitespace-nowrap text-ink-3 ${rowWeight} ${cell}`}
        >
          {row.lastActive}
        </td>
        <td
          className={`nf-table-cell-inset tabular-nums whitespace-nowrap pr-[8px] ${cell}`}
        >
          <AccountRenewalCell account={row} />
        </td>
        <td
          className={`nf-type-body whitespace-nowrap text-ink-3 ${rowWeight} ${cell}`}
        >
          {row.owner}
        </td>
      </motion.tr>
    );
  }

  return (
    <DashboardMain
      drawer={
        <AccountDrawer
          accountId={selectedId}
          onClose={() => setSelectedId(null)}
          reducedMotion={reducedMotion}
        />
      }
    >
      <div className="w-full min-w-0">
        <motion.header {...rise(reducedMotion, 0)} className="pb-5">
          <h1 className="nf-type-page-title">Accounts</h1>
          <p className="nf-type-body mt-2 text-muted">
            {accountsTotalCount} accounts · showing {allAccounts.length} in demo
          </p>
        </motion.header>

        <motion.div
          className="nf-accounts-toolbar pb-6"
          {...rise(reducedMotion, 0.15)}
        >
          <label className="nf-accounts-search nf-type-body">
            <SearchIcon />
            <span className="sr-only">Search accounts</span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search companies"
              className="nf-accounts-search-input nf-type-body"
            />
          </label>

          <div
            className="nf-accounts-segments"
            role="tablist"
            aria-label="Filter by status"
          >
            {statusFilterLabels.map(({ id, label }) => {
              const active = statusFilter === id;
              const count = counts[id];
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active ? "true" : "false"}
                  onClick={() => setStatusFilter(id)}
                  className="nf-accounts-segment"
                >
                  {label}
                  <span className="nf-accounts-segment-count"> {count}</span>
                </button>
              );
            })}
          </div>

          <label className="nf-accounts-sort nf-type-secondary flex items-center gap-2">
            <span>Sort</span>
            <select
              value={sortKey}
              onChange={(e) => {
                const key = e.target.value as SortKey;
                setSortKey(key);
                setSortDir(key === "risk" || key === "arr" ? "desc" : "asc");
              }}
              className="nf-type-body cursor-pointer border-0 bg-transparent py-1 font-medium text-ink"
            >
              {sortOptions.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </motion.div>

        <motion.section className="min-h-0 w-full" {...rise(reducedMotion, 0.25)}>
          {filtered.length === 0 ? (
            <p className="nf-type-secondary py-8">
              No accounts match your search.
            </p>
          ) : (
            <>
              <AccountTableCards
                displayRows={displayRows}
                selectedId={selectedId}
                onSelect={setSelectedId}
                rowMotion={rowMotion}
              />
              <div className="nf-panel nf-table-desktop overflow-hidden">
                <table className="nf-table-fixed w-full border-collapse">
                  <colgroup>
                    <col style={{ width: "22%" }} />
                    <col style={{ width: "10%" }} />
                    <col style={{ width: "9%" }} />
                    <col style={{ width: "26%" }} />
                    <col style={{ width: "12%" }} />
                    <col style={{ width: "11%" }} />
                    <col style={{ width: "10%" }} />
                  </colgroup>
                  <thead className="nf-table-head">
                    <tr>
                      <th className="nf-type-label nf-table-cell text-left font-medium">
                        Company
                      </th>
                      <th
                        className={`${thClass("arr")} pr-4 text-right`}
                        tabIndex={0}
                        aria-sort={
                          sortKey === "arr"
                            ? sortDir === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                        }
                        onClick={() => toggleColumnSort("arr")}
                        onKeyDown={onSortKey("arr")}
                      >
                        ARR
                        <SortArrow active={sortKey === "arr"} dir={sortDir} />
                      </th>
                      <th
                        className={`${thClass("risk")} pr-4 text-right`}
                        tabIndex={0}
                        aria-sort={
                          sortKey === "risk"
                            ? sortDir === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                        }
                        onClick={() => toggleColumnSort("risk")}
                        onKeyDown={onSortKey("risk")}
                      >
                        Risk
                        <SortArrow active={sortKey === "risk"} dir={sortDir} />
                      </th>
                      <th className="nf-type-label nf-table-cell text-left font-medium">
                        Reason
                      </th>
                      <th
                        className={`${thClass("lastActive")} nf-table-cell-inset`}
                        tabIndex={0}
                        aria-sort={
                          sortKey === "lastActive"
                            ? sortDir === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                        }
                        onClick={() => toggleColumnSort("lastActive")}
                        onKeyDown={onSortKey("lastActive")}
                      >
                        Last active
                        <SortArrow
                          active={sortKey === "lastActive"}
                          dir={sortDir}
                        />
                      </th>
                      <th
                        className={`${thClass("renewal")} nf-table-cell-inset whitespace-nowrap pr-[8px]`}
                        tabIndex={0}
                        aria-sort={
                          sortKey === "renewal"
                            ? sortDir === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                        }
                        onClick={() => toggleColumnSort("renewal")}
                        onKeyDown={onSortKey("renewal")}
                      >
                        Renewal
                        <SortArrow
                          active={sortKey === "renewal"}
                          dir={sortDir}
                        />
                      </th>
                      <th className="nf-type-label nf-table-cell text-left font-medium">
                        Owner
                      </th>
                    </tr>
                  </thead>
                  <tbody className="nf-table-body">
                    {displayRows.map((item) => {
                      if (item.kind === "heading") {
                        return (
                          <tr key={`heading-${item.tier}`} className="nf-accounts-tier-row">
                            <td colSpan={7} className="nf-accounts-tier-heading">
                              {tierHeadingLabel(item.tier)}
                              <span className="nf-accounts-tier-count">
                                {" "}
                                {item.count}
                              </span>
                            </td>
                          </tr>
                        );
                      }
                      return renderDataRow(item.account, item.index);
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </motion.section>
      </div>
    </DashboardMain>
  );
}