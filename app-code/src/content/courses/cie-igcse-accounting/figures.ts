import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for IGCSE Accounting (0452).
 *
 * Built on the `table` diagram kind — journals, T-accounts, control
 * accounts, bank reconciliations and financial statements are all
 * tabular. Cell text supports $...$ LaTeX via MathInline.
 */

type TableFigure = Extract<DiagramSpecInput, { kind: "table" }>;
type Panel = TableFigure["panels"][number];

/** Generic single-panel table. */
export function acctTable(
  columns: string[],
  rows: string[][],
  opts?: { title?: string; strongRows?: number[]; caption?: string },
): DiagramSpecInput {
  const panel: Panel = { columns, rows };
  if (opts?.title) panel.title = opts.title;
  if (opts?.strongRows) panel.strongRows = opts.strongRows;
  return { kind: "table", panels: [panel], caption: opts?.caption };
}

/**
 * T-account: account name as the panel title, Debit | Credit columns.
 * `debit`/`credit` are independent lists — row i pairs the i-th entry on
 * each side (standard textbook layout).
 */
export function tAccount(
  name: string,
  debit: string[],
  credit: string[],
  opts?: { caption?: string; strongRows?: number[] },
): DiagramSpecInput {
  const n = Math.max(debit.length, credit.length);
  const rows: string[][] = [];
  for (let i = 0; i < n; i++) {
    rows.push([debit[i] ?? "", credit[i] ?? ""]);
  }
  return acctTable(["Debit", "Credit"], rows, {
    title: name,
    strongRows: opts?.strongRows,
    caption: opts?.caption,
  });
}

/** Sales/purchases ledger control account (T-account with totals row). */
export function controlAccount(
  name: string,
  debit: string[],
  credit: string[],
  opts?: { caption?: string },
): DiagramSpecInput {
  return tAccount(name, debit, credit, {
    strongRows: [Math.max(debit.length, credit.length) - 1],
    caption: opts?.caption,
  });
}

/**
 * Journal / books of prime entry.
 * Columns: Date | Particulars | Debit ($) | Credit ($).
 */
export function journal(
  rows: [string, string, string, string][],
  opts?: { title?: string; caption?: string; strongRows?: number[] },
): DiagramSpecInput {
  return acctTable(
    ["Date", "Particulars", "Debit ($)", "Credit ($)"],
    rows.map((r) => [...r]),
    {
      title: opts?.title ?? "Journal",
      strongRows: opts?.strongRows,
      caption: opts?.caption,
    },
  );
}

/**
 * Bank reconciliation statement — the standard two-panel layout.
 * Each side lists: opening balance, additions, deductions, adjusted balance.
 */
export function bankRec(opts: {
  cashBook?: { balance: string; add?: string[]; less?: string[] };
  bankStatement?: { balance: string; add?: string[]; less?: string[] };
  caption?: string;
}): DiagramSpecInput {
  const side = (s: { balance: string; add?: string[]; less?: string[] }) => {
    const rows: string[][] = [["Balance", s.balance]];
    for (const a of s.add ?? []) rows.push([`Add: ${a}`, ""]);
    for (const l of s.less ?? []) rows.push([`Less: ${l}`, ""]);
    rows.push(["Adjusted balance", ""]);
    return {
      columns: ["Item", "Amount ($)"],
      rows,
      strongRows: [rows.length - 1],
    };
  };
  return {
    kind: "table",
    panels: [
      { title: "Cash book", ...side(opts.cashBook ?? { balance: "?" }) },
      {
        title: "Bank statement",
        ...side(opts.bankStatement ?? { balance: "?" }),
      },
    ],
    caption: opts.caption,
  };
}

/**
 * Financial statement skeleton (income statement / SOFP / appropriation).
 * `sections` render as grouped row blocks; `indent` prefixes "    ".
 */
export function statement(opts: {
  title: string;
  columns: string[];
  /** [label, ...amounts] rows; label may carry leading spaces for indent. */
  rows: string[][];
  strongRows?: number[];
  caption?: string;
}): DiagramSpecInput {
  return acctTable(opts.columns, opts.rows, {
    title: opts.title,
    strongRows: opts.strongRows,
    caption: opts.caption,
  });
}

/**
 * Process / flow chain — chains of steps, capital bridges, mark-up paths.
 * Uses the `process` diagram kind (row layout by default).
 */
export function processFigure(
  stages: {
    title: string;
    subtitle?: string;
    icon?: (typeof import("../../../explainer/schema.ts").PROCESS_ICONS)[number];
  }[],
  opts?: {
    layout?: "row" | "column" | "cycle";
    loop?: boolean;
    caption?: string;
  },
): DiagramSpecInput {
  return {
    kind: "process",
    layout: opts?.layout ?? "row",
    loop: opts?.loop,
    stages: stages.map((s) => ({
      title: s.title,
      detail: s.subtitle,
      icon: s.icon,
    })),
    caption: opts?.caption,
  };
}

/** Two-panel comparison table (e.g. FIFO vs AVCO, cash vs accruals). */
export function compareTables(
  left: {
    title?: string;
    columns: string[];
    rows: string[][];
    strongRows?: number[];
  },
  right: {
    title?: string;
    columns: string[];
    rows: string[][];
    strongRows?: number[];
  },
  opts?: { caption?: string },
): DiagramSpecInput {
  return {
    kind: "table",
    panels: [
      {
        title: left.title,
        columns: left.columns,
        rows: left.rows,
        strongRows: left.strongRows,
      },
      {
        title: right.title,
        columns: right.columns,
        rows: right.rows,
        strongRows: right.strongRows,
      },
    ],
    caption: opts?.caption,
  };
}
