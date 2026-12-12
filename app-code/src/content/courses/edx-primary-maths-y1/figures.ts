/**
 * Shared figure helpers for Edexcel Primary Maths (Years 1-2).
 *
 * Primary-friendly figures: number lines, countable object groups, clocks,
 * ten-frames, labelled polygons and fraction bars. All return DiagramSpecInput
 * literals for the `figure` field on lessons, worked examples and questions.
 */
import type { DiagramSpecInput } from "../../../explainer/schema.ts";

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];

function geo(
  view: { x: [number, number]; y: [number, number] },
  elements: GeoElement[],
  caption?: string,
): DiagramSpecInput {
  return {
    kind: "geometry",
    view,
    grid: false,
    axes: false,
    elements,
    caption,
  };
}

// ---------------------------------------------------------------------------
// Number lines
// ---------------------------------------------------------------------------

/**
 * Horizontal number line from `from` to `to` with evenly spaced ticks.
 * `labels` overrides the printed text at a position (e.g. "?").
 */
export function numberLineFigure(opts: {
  from: number;
  to: number;
  /** Tick spacing. Default 1. */
  step?: number;
  /** Label every n-th tick. Defaults to every tick for short lines. */
  labelEvery?: number;
  /** Custom label text at a tick position. */
  labels?: Record<number, string>;
  /** Draw arrowheads at both ends. Default true. */
  arrows?: boolean;
  caption?: string;
}): DiagramSpecInput {
  const step = opts.step ?? 1;
  const span = opts.to - opts.from;
  const ticks = Math.round(span / step);
  const every =
    opts.labelEvery ?? (ticks <= 20 ? step : step * Math.ceil(ticks / 20));
  const elements: GeoElement[] = [];
  const arrows = opts.arrows ?? true;
  if (arrows) {
    elements.push({
      t: "segment",
      from: [opts.from - 0.7, 0],
      to: [opts.to + 0.7, 0],
      arrow: true,
    });
    elements.push({
      t: "segment",
      from: [opts.to + 0.7, 0],
      to: [opts.from - 0.7, 0],
      arrow: true,
      dashed: true,
    });
  } else {
    elements.push({
      t: "segment",
      from: [opts.from - 0.4, 0],
      to: [opts.to + 0.4, 0],
    });
  }
  for (let i = 0; i <= ticks; i++) {
    const x = opts.from + i * step;
    elements.push({
      t: "segment",
      from: [x, -0.18],
      to: [x, 0.18],
    });
    const custom = opts.labels?.[x];
    const showLabel = custom !== undefined || (x - opts.from) % every === 0;
    if (showLabel) {
      elements.push({
        t: "label",
        at: [x, -0.32],
        text: custom ?? String(x),
        offset: [0, -0.55],
        anchor: "middle",
      });
    }
  }
  return geo(
    { x: [opts.from - 1.4, opts.to + 1.4], y: [-1.8, 1.4] },
    elements,
    opts.caption,
  );
}

// ---------------------------------------------------------------------------
// Countable object groups (counters, additions, sharing)
// ---------------------------------------------------------------------------

const GROUP_FILLS = [
  "url(#g-blue)",
  "url(#g-green)",
  "url(#g-amber)",
  "url(#g-rose)",
  "url(#g-violet)",
  "url(#g-cyan)",
];

function dotPolygon(cx: number, cy: number, r: number): Vec[] {
  const pts: Vec[] = [];
  const n = 12;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
}

/**
 * Rows of countable shapes, one row-block per group.
 * `groups[i].count` objects are drawn in rows of `perRow` (default 10).
 * Pass `shape: "square"` for unit-square counters or omit for round dots.
 */
export function objectGroupsFigure(opts: {
  groups: { count: number; label?: string }[];
  perRow?: number;
  shape?: "circle" | "square";
  caption?: string;
}): DiagramSpecInput {
  const perRow = opts.perRow ?? 10;
  const shape = opts.shape ?? "circle";
  const r = 0.42;
  const gap = 1.05;
  const rowGap = 0.35;
  const elements: GeoElement[] = [];
  let maxWidth = 0;
  let yCursor = 0;
  const blockTops: number[] = [];
  for (let g = 0; g < opts.groups.length; g++) {
    const count = opts.groups[g].count;
    const rows = Math.max(1, Math.ceil(count / perRow));
    const top = yCursor;
    blockTops.push(top);
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const rowLen = Math.min(perRow, count - row * perRow);
      const x = (col - (rowLen - 1) / 2) * gap;
      const y = top - row * (2 * r + rowGap);
      const fill = GROUP_FILLS[g % GROUP_FILLS.length];
      if (shape === "square") {
        const s = r * 1.5;
        elements.push({
          t: "polygon",
          points: [
            [x - s / 2, y - s / 2],
            [x + s / 2, y - s / 2],
            [x + s / 2, y + s / 2],
            [x - s / 2, y + s / 2],
          ],
          fill,
        });
      } else {
        elements.push({
          t: "polygon",
          points: dotPolygon(x, y, r),
          fill,
        });
      }
    }
    const width = Math.min(count, perRow) * gap;
    maxWidth = Math.max(maxWidth, width);
    yCursor = top - (rows - 1) * (2 * r + rowGap) - 1.0;
  }
  // Group labels to the left of each block.
  for (let g = 0; g < opts.groups.length; g++) {
    const label = opts.groups[g].label;
    if (label) {
      elements.push({
        t: "label",
        at: [-maxWidth / 2 - 1.1, blockTops[g]],
        text: label,
        anchor: "end",
      });
    }
  }
  const height = opts.groups.length * 2.2;
  return geo(
    {
      x: [-maxWidth / 2 - 2.2, maxWidth / 2 + 1.2],
      y: [yCursor - 0.4, 1.2],
    },
    elements,
    opts.caption,
  );
}

// ---------------------------------------------------------------------------
// Ten-frames (number bonds to 10 / 20)
// ---------------------------------------------------------------------------

/**
 * One or two ten-frames (2 rows × 5 columns). `filled`/`filled2` are the
 * number of shaded cells in each frame.
 */
export function tenFrameFigure(opts: {
  filled: number;
  filled2?: number;
  caption?: string;
}): DiagramSpecInput {
  const s = 0.85;
  const g = 0.14;
  const pad = 0.35;
  const frameW = 5 * s + 4 * g + 2 * pad;
  const frameH = 2 * s + g + 2 * pad;
  const two = opts.filled2 !== undefined;
  const gapFrames = 1.6;
  const totalW = two ? frameW * 2 + gapFrames : frameW;
  const x0 = -totalW / 2;
  const elements: GeoElement[] = [];

  const drawFrame = (ox: number, filled: number, tag?: string) => {
    elements.push({
      t: "polygon",
      points: [
        [ox, -frameH / 2],
        [ox + frameW, -frameH / 2],
        [ox + frameW, frameH / 2],
        [ox, frameH / 2],
      ],
    });
    for (let i = 1; i < 5; i++) {
      const x = ox + pad + i * (s + g) - g / 2;
      elements.push({
        t: "segment",
        from: [x, -frameH / 2 + pad],
        to: [x, frameH / 2 - pad],
      });
    }
    elements.push({
      t: "segment",
      from: [ox + pad, 0],
      to: [ox + frameW - pad, 0],
    });
    for (let i = 0; i < filled && i < 10; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const cx = ox + pad + col * (s + g) + s / 2;
      const cy = frameH / 2 - pad - row * (s + g) - s / 2;
      elements.push({
        t: "polygon",
        points: [
          [cx - s / 2, cy - s / 2],
          [cx + s / 2, cy - s / 2],
          [cx + s / 2, cy + s / 2],
          [cx - s / 2, cy + s / 2],
        ],
        fill: "url(#g-blue)",
      });
    }
    if (tag) {
      elements.push({
        t: "label",
        at: [ox + frameW / 2, -frameH / 2 - 0.45],
        text: tag,
        anchor: "middle",
      });
    }
  };

  drawFrame(x0, opts.filled);
  if (two) {
    drawFrame(x0 + frameW + gapFrames, opts.filled2 ?? 0);
  }
  return geo(
    {
      x: [x0 - 0.8, x0 + totalW + 0.8],
      y: [-frameH / 2 - 1.4, frameH / 2 + 1.2],
    },
    elements,
    opts.caption,
  );
}

// ---------------------------------------------------------------------------
// Clock faces
// ---------------------------------------------------------------------------

/** Analogue clock showing `hour`:`minute` (24-hour `hour` accepted). */
export function clockFigure(
  hour: number,
  minute: number,
  opts: { caption?: string; label?: string } = {},
): DiagramSpecInput {
  const h = ((hour % 12) + minute / 60) * 30;
  const m = minute * 6;
  const toXY = (deg: number, r: number): Vec => [
    r * Math.sin((deg * Math.PI) / 180),
    r * Math.cos((deg * Math.PI) / 180),
  ];
  const elements: GeoElement[] = [
    { t: "circle", center: [0, 0], r: 3.1 },
    { t: "label", at: [0, 3.75], text: "12", anchor: "middle" },
    { t: "label", at: [3.75, 0], text: "3", anchor: "middle" },
    { t: "label", at: [0, -3.75], text: "6", anchor: "middle" },
    { t: "label", at: [-3.75, 0], text: "9", anchor: "middle" },
    {
      t: "segment",
      from: [0, 0],
      to: toXY(h, 1.7),
    },
    {
      t: "segment",
      from: [0, 0],
      to: toXY(m, 2.5),
    },
    { t: "point", at: [0, 0] },
  ];
  if (opts.label) {
    elements.push({
      t: "label",
      at: [0, -4.6],
      text: opts.label,
      anchor: "middle",
    });
  }
  return geo(
    { x: [-4.4, 4.4], y: [-5.2, 4.4] },
    elements,
    opts.caption ?? "The hour hand is shorter; the minute hand is longer.",
  );
}

// ---------------------------------------------------------------------------
// Labelled polygons (2D shape naming / properties)
// ---------------------------------------------------------------------------

/**
 * Polygon through `points` with optional vertex labels.
 * `labels[i]` labels vertex i; `labelOffsets[i]` nudges it (default above-right).
 */
export function polygonFigure(opts: {
  points: Vec[];
  labels?: (string | undefined)[];
  labelOffsets?: Vec[];
  caption?: string;
  fill?: string;
}): DiagramSpecInput {
  const xs = opts.points.map((p) => p[0]);
  const ys = opts.points.map((p) => p[1]);
  const elements: GeoElement[] = [
    {
      t: "polygon",
      points: opts.points,
      fill: opts.fill ?? "url(#g-blue)",
    },
  ];
  opts.points.forEach((p, i) => {
    const text = opts.labels?.[i];
    if (text) {
      elements.push({
        t: "label",
        at: p,
        text,
        offset: opts.labelOffsets?.[i] ?? [0.3, 0.35],
      });
    }
  });
  return geo(
    {
      x: [Math.min(...xs) - 1.2, Math.max(...xs) + 1.2],
      y: [Math.min(...ys) - 1.2, Math.max(...ys) + 1.2],
    },
    elements,
    opts.caption,
  );
}

// ---------------------------------------------------------------------------
// Non-standard measurement (rows of same-size units under a length)
// ---------------------------------------------------------------------------

/**
 * One row per measured object: `lengths[i]` unit squares end to end with a
 * label at the left. `unit` names the unit (default "cube").
 */
export function measureFigure(
  lengths: number[],
  opts: { unit?: string; labels?: string[]; caption?: string } = {},
): DiagramSpecInput {
  const unit = opts.unit ?? "cube";
  const s = 0.8;
  const gap = 0.08;
  const rowGap = 0.7;
  const maxLen = Math.max(...lengths);
  const elements: GeoElement[] = [];
  const pitch = s + gap;
  lengths.forEach((len, i) => {
    const yBase = -i * (s + rowGap);
    const label = opts.labels?.[i] ?? `Object ${i + 1}`;
    elements.push({
      t: "label",
      at: [-0.4, yBase + s / 2],
      text: label,
      anchor: "end",
    });
    for (let c = 0; c < len; c++) {
      const x = c * pitch;
      elements.push({
        t: "polygon",
        points: [
          [x, yBase],
          [x + s, yBase],
          [x + s, yBase + s],
          [x, yBase + s],
        ],
        fill: c % 2 === 0 ? "url(#g-blue)" : "url(#g-cyan)",
      });
    }
    elements.push({
      t: "segment",
      from: [0, yBase + s + 0.15],
      to: [len * pitch - gap, yBase + s + 0.15],
    });
    elements.push({
      t: "label",
      at: [(len * pitch) / 2, yBase + s + 0.45],
      text: `${len} ${unit}${len === 1 ? "" : "s"}`,
      anchor: "middle",
    });
  });
  return geo(
    {
      x: [-4.5, maxLen * pitch + 1.5],
      y: [-(lengths.length - 1) * (s + rowGap) - 1.0, s + 1.4],
    },
    elements,
    opts.caption ?? `Each ${unit} is the same size and they touch end to end.`,
  );
}

// ---------------------------------------------------------------------------
// Fraction / part-whole bars
// ---------------------------------------------------------------------------

/**
 * Rectangle split into `parts` equal strips; the first `shaded` are filled.
 * Optionally the same split drawn vertically for shape fractions is handled
 * by callers using polygonFigure + segments instead.
 */
export function fractionBarFigure(opts: {
  parts: number;
  shaded: number;
  /** Strip height. Default 1.4. */
  height?: number;
  caption?: string;
}): DiagramSpecInput {
  const h = opts.height ?? 1.4;
  const w = opts.parts;
  const elements: GeoElement[] = [
    {
      t: "polygon",
      points: [
        [0, 0],
        [w, 0],
        [w, h],
        [0, h],
      ],
      fill: "none",
    },
  ];
  for (let i = 1; i < opts.parts; i++) {
    elements.push({
      t: "segment",
      from: [i, 0],
      to: [i, h],
    });
  }
  for (let i = 0; i < Math.min(opts.shaded, opts.parts); i++) {
    elements.push({
      t: "region",
      points: [
        [i, 0],
        [i + 1, 0],
        [i + 1, h],
        [i, h],
      ],
      fill: "url(#g-amber)",
    });
  }
  return geo(
    { x: [-0.6, w + 0.6], y: [-0.8, h + 1.0] },
    elements,
    opts.caption,
  );
}
