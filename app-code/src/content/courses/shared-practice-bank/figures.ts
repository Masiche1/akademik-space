import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import type { Question } from "../../../types.ts";

export {
  coordFigure,
  coordPoint,
  coordSegment,
  coordLine,
  coordCircle,
  shapeFigure,
  rectangleFigure,
  triangleFigure,
  parallelogramFigure,
  trapeziumFigure,
  circleAreaFigure,
  compoundFigure,
  sectorFigure,
  rightTriangleFigure,
  triangleRuleFigure,
  bearingFigure,
  transformFigure,
  vennFigure,
  probTree,
  processFigure,
  compareTables,
  acctTable,
} from "../cie-igcse-maths/figures.ts";

import { compoundFigure, shapeFigure } from "../cie-igcse-maths/figures.ts";

/**
 * Rectangle with algebraic side labels (schematic 6×4 units): `length` on the
 * bottom side, `width` on the left side. Labels are LaTeX, e.g. "$x$".
 */
export function labeledRectFigure(opts: {
  width: string;
  length: string;
  caption?: string;
}): DiagramSpecInput {
  return shapeFigure({
    view: { x: [-1.5, 7.5], y: [-1.5, 5.5] },
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [6, 0],
          [6, 4],
          [0, 4],
        ],
        fill: "url(#g-blue)",
      },
      {
        t: "label",
        at: [3, -0.8],
        text: opts.length,
        offset: [0, -0.3],
        anchor: "middle",
      },
      {
        t: "label",
        at: [-0.8, 2],
        text: opts.width,
        offset: [-0.3, 0],
        anchor: "middle",
      },
    ],
    ...(opts.caption !== undefined ? { caption: opts.caption } : {}),
  });
}

type Vec = [number, number];

type GraphSpec = Extract<DiagramSpecInput, { kind: "graph" }>;
type FnSeries = Extract<GraphSpec["series"][number], { kind: "fn" }>;
type GraphPoint = GraphSpec["points"][number];

type GraphOpts = {
  x?: [number, number];
  y?: [number, number];
  /** Extra marked points, e.g. intercepts or vertices. */
  points?: { at: Vec; label?: string; labelOffset?: Vec }[];
  /** Curve label, e.g. "$y=x^2-25$". Omit to leave the curve unlabelled. */
  label?: string;
  color?: string;
  dashed?: boolean;
  caption?: string;
};

function graphFigure(fn: FnSeries["fn"], opts: GraphOpts): DiagramSpecInput {
  const points: GraphPoint[] = (opts.points ?? []).map((p) => ({
    at: p.at,
    ...(p.label !== undefined ? { label: p.label } : {}),
    ...(p.labelOffset !== undefined ? { labelOffset: p.labelOffset } : {}),
  }));
  const series: FnSeries[] = [
    {
      kind: "fn",
      fn,
      ...(opts.color !== undefined ? { color: opts.color } : {}),
      ...(opts.label !== undefined ? { label: opts.label } : {}),
      ...(opts.dashed !== undefined ? { dashed: opts.dashed } : {}),
    },
  ];
  return {
    kind: "graph",
    x: opts.x ?? [-6, 6],
    y: opts.y ?? [-8, 12],
    grid: true,
    axes: true,
    series,
    points,
    ...(opts.caption !== undefined ? { caption: opts.caption } : {}),
  };
}

/** Graph of $y=ax^2+bx+c$ with optional intercept/vertex markers. */
export function quadGraph(
  a: number,
  b: number,
  c: number,
  opts: GraphOpts = {},
): DiagramSpecInput {
  return graphFigure({ name: "quadratic", a, b, c }, opts);
}

/** Graph of $y=mx+c$ with optional marked points. */
export function lineGraph(
  m: number,
  c: number,
  opts: GraphOpts = {},
): DiagramSpecInput {
  return graphFigure({ name: "linear", a: m, b: 0, c }, opts);
}

/** Markers at the x-intercepts of a quadratic with the given roots. */
export function quadIntercepts(roots: number[]): GraphPoint[] {
  return roots.map((r) => ({ at: [r, 0] as Vec }));
}

/**
 * L-shaped region: a square of side `side` (label text) with a `cut` × `cut`
 * square removed from the top-right corner — the area model for $a^2-b^2$.
 * Labels are drawn verbatim, so pass LaTeX such as "$x$". The drawing is
 * schematic: the outer side is fixed at 7 units and the cut at `cutUnits`.
 */
export function lShapeFigure(opts: {
  side: string;
  cut: string;
  cutUnits?: number;
  caption?: string;
}): DiagramSpecInput {
  const c = opts.cutUnits ?? 2;
  const outer = 7;
  const points: Vec[] = [
    [0, 0],
    [outer, 0],
    [outer, outer - c],
    [outer - c, outer - c],
    [outer - c, outer],
    [0, outer],
  ];
  return compoundFigure(
    points,
    [
      { at: [outer / 2, -0.45], text: opts.side },
      { at: [-0.5, outer / 2], text: opts.side, offset: [-0.4, 0] },
      {
        at: [outer - c / 2, outer - c / 2],
        text: opts.cut,
        offset: [0, 0],
      },
    ],
    { caption: opts.caption },
  );
}

/** Attach a figure to an already-built question (factories may not accept one). */
export function withFigure<Q extends Question>(
  q: Q,
  figure: DiagramSpecInput,
): Q {
  return { ...q, figure };
}

type TablePanelSpec = {
  title?: string;
  columns: string[];
  rows: string[][];
  strongRows?: number[];
};

/** Data/comparison table figure; cells may contain $...$ math. */
export function tableFigure(
  panels: TablePanelSpec[],
  caption?: string,
): DiagramSpecInput {
  return {
    kind: "table",
    panels: panels.map((p) => ({
      ...(p.title !== undefined ? { title: p.title } : {}),
      columns: p.columns,
      rows: p.rows,
      ...(p.strongRows !== undefined ? { strongRows: p.strongRows } : {}),
    })),
    ...(caption !== undefined ? { caption } : {}),
  };
}

/** Two-column values table for $f(x)$ evaluations. */
export function valuesTable(
  fnLabel: string,
  xs: (number | string)[],
  fs: (number | string)[],
  opts: { title?: string; caption?: string; xsLabel?: string } = {},
): DiagramSpecInput {
  return tableFigure(
    [
      {
        ...(opts.title !== undefined ? { title: opts.title } : {}),
        columns: [opts.xsLabel ?? "$x$", `$${fnLabel}$`],
        rows: xs.map((x, i) => [String(x), String(fs[i])]),
      },
    ],
    opts.caption,
  );
}
