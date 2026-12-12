/**
 * Shared figure factories for IGCSE Business Studies (0450).
 *
 * Re-exports the accounting table/process factories — business content is
 * equally tabular (comparison tables, cash-flow forecasts, ratio summaries).
 * Add business-specific factories here as needed.
 */
export {
  acctTable,
  bankRec,
  compareTables,
  controlAccount,
  journal,
  processFigure,
  statement,
  tAccount,
} from "../cie-igcse-accounting/figures.ts";

import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Break-even chart: revenue line vs total-cost line.
 * `fixed`, `price`, `variable` define total cost = fixed + variable·q and
 * revenue = price·q; the crossing is the break-even quantity.
 */
export function breakEvenGraph(opts: {
  fixed: number;
  price: number;
  variable: number;
  /** Max quantity on the x-axis (default: 2× break-even). */
  xmax?: number;
  caption?: string;
}): DiagramSpecInput {
  const bep = opts.fixed / (opts.price - opts.variable);
  const xmax = opts.xmax ?? Math.ceil(bep * 2);
  const ymax = Math.ceil((opts.price * xmax) / 5000) * 5000;
  return {
    kind: "graph",
    x: [0, xmax],
    y: [0, ymax],
    grid: true,
    axes: true,
    series: [
      {
        kind: "fn",
        fn: { name: "linear", a: opts.price, b: 0 },
        label: "Revenue",
      },
      {
        kind: "fn",
        fn: { name: "linear", a: opts.variable, b: opts.fixed },
        label: "Total cost",
      },
    ],
    points: [
      {
        at: [bep, opts.price * bep],
        label: `BEP: ${Math.round(bep)} units`,
        labelOffset: [8, -14],
      },
    ],
    caption: opts.caption,
  };
}
