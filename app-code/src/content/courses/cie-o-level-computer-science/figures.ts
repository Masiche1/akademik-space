import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";

/**
 * Shared figure factories for CIE O Level Computer Science (2210).
 *
 * Re-exports the accounting table/process factories plus the maths graph
 * factory — CS content uses tables (truth tables, IP addressing, data
 * tables), process chains (fetch–decode–execute, algorithms) and labelled
 * architecture diagrams (CPU, memory, networks).
 */
export * from "../cie-igcse-accounting/figures.ts";
export { graphFigure } from "../cie-igcse-maths/figures.ts";

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type ArtShape = LabeledSpec["shapes"][number];
type FigureLabel = NonNullable<LabeledSpec["labels"]>[number];

// ---------------------------------------------------------------------------
// Generic labelled illustration (labeled kind — rect/circle/ellipse/path/line)
// ---------------------------------------------------------------------------

export type OLevelCsLabeledOpts = {
  view?: { width: number; height: number };
  /** Convenience alternative to `view` (640×420 default). */
  width?: number;
  height?: number;
  shapes: ArtShape[];
  labels?: FigureLabel[];
  caption?: string;
};

/** Raw `labeled` figure — CSS colours or built-in gradients for fills. */
export function oLevelCsLabeled(opts: OLevelCsLabeledOpts): DiagramSpecInput {
  return {
    kind: "labeled",
    view:
      opts.view ??
      {
        width: opts.width ?? 640,
        height: opts.height ?? 420,
      },
    shapes: opts.shapes,
    labels: opts.labels ?? [],
    caption: opts.caption,
  };
}

/** Generic single-panel table (alias of `acctTable` with CS-friendly name). */
export function oLevelCsTable(
  columns: string[],
  rows: string[][],
  opts?: { title?: string; strongRows?: number[]; caption?: string },
): DiagramSpecInput {
  return acctTable(columns, rows, opts);
}

/** Two-panel comparison table (alias of `compareTables`). */
export function oLevelCsCompare(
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
  return compareTables(left, right, opts);
}

/**
 * Process / flow chain with CS-friendly stage shape.
 * `subtitle` maps to the process stage `detail` field.
 */
export function oLevelCsProcess(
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
  return processFigure(
    stages.map((s) => ({ title: s.title, subtitle: s.subtitle, icon: s.icon })),
    opts,
  );
}

// ---------------------------------------------------------------------------
// CS-specific factories
// ---------------------------------------------------------------------------

/**
 * Logic truth table: input columns + one output column.
 * `inputs` are column headers (e.g. ["A", "B"]), `output` the result header
 * (e.g. "A AND B"). `rows` are data rows without the output value... actually
 * pass complete rows including the output column.
 */
export function oLevelCsTruthTable(opts: {
  inputs: string[];
  output: string;
  rows: string[][];
  caption?: string;
  strongRows?: number[];
}): DiagramSpecInput {
  return acctTable([...opts.inputs, opts.output], opts.rows, {
    caption: opts.caption,
    strongRows: opts.strongRows,
  });
}

/**
 * Byte/register cell grid: shows `bits` (e.g. "10110100") as labelled cells
 * with bit-position headers. Useful for shifts, two's complement and flags.
 */
export function oLevelCsBitGrid(opts: {
  bits: string;
  /** Optional labels under each bit (e.g. place values or roles). */
  bitLabels?: string[];
  /** Optional row caption, e.g. "After left shift". */
  rowLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const bits = opts.bits.replace(/\s/g, "");
  const n = bits.length;
  const bitCols = Array.from({ length: n }, (_, i) =>
    opts.bitLabels?.[i] !== undefined ? opts.bitLabels[i]! : String(7 - i),
  );
  if (opts.rowLabel) {
    return acctTable(["", ...bitCols], [[opts.rowLabel, ...bits.split("")]], {
      caption: opts.caption,
    });
  }
  return acctTable(bitCols, [bits.split("")], { caption: opts.caption });
}

/**
 * Fetch–decode–execute cycle as a looping process figure.
 */
export function oLevelCsFetchCycle(opts?: { caption?: string }): DiagramSpecInput {
  return processFigure(
    [
      {
        title: "Fetch",
        subtitle: "Copy the next instruction from memory into the MAR/MIR",
        icon: "database",
      },
      {
        title: "Decode",
        subtitle: "Control unit interprets the instruction",
        icon: "code",
      },
      {
        title: "Execute",
        subtitle: "ALU / registers carry out the operation",
        icon: "cpu",
      },
    ],
    { layout: "cycle", loop: true, caption: opts?.caption },
  );
}

/**
 * Von Neumann architecture: CPU (ALU, control unit, registers) connected to
 * memory and input/output devices by buses. Classic labelled diagram built
 * from rects and lines only.
 */
export function oLevelCsVonNeumann(opts?: {
  caption?: string;
  /** Show only the CPU interior (no memory/I-O). */
  cpuOnly?: boolean;
}): DiagramSpecInput {
  const INK = "#334155";
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];
  const rect = (
    x: number,
    y: number,
    w: number,
    h: number,
    fill = "#e2e8f0",
  ): ArtShape => ({
    t: "rect",
    x,
    y,
    w,
    h,
    rx: 6,
    fill,
    stroke: INK,
    strokeWidth: 1.6,
  });
  const ln = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ): ArtShape => ({
    t: "line",
    x1,
    y1,
    x2,
    y2,
    stroke: INK,
    strokeWidth: 2,
  });
  const lab = (
    text: string,
    at: [number, number],
    target?: [number, number],
  ): void => {
    labels.push({ text, at, target, anchor: "middle" });
  };

  if (!opts?.cpuOnly) {
    // Memory (left) and I/O (right).
    shapes.push(rect(24, 150, 150, 130, "#f1f5f9"));
    shapes.push(rect(466, 150, 150, 130, "#f1f5f9"));
    lab("Main memory", [99, 120]);
    lab("Input / output", [541, 120]);
    // Buses: three parallel lines between boxes.
    for (const dy of [-18, 0, 18]) {
      shapes.push(ln(174, 215 + dy, 236, 215 + dy));
      shapes.push(ln(404, 215 + dy, 466, 215 + dy));
    }
    lab("address / data / control buses", [320, 268]);
  }

  // CPU case.
  shapes.push(rect(236, 90, 168, 250, "#e2e8f0"));
  lab("CPU", [320, 112]);
  // ALU, control unit, registers.
  shapes.push(rect(256, 140, 128, 56, "#cbd5e1"));
  shapes.push(rect(256, 216, 128, 56, "#cbd5e1"));
  shapes.push(rect(256, 292, 128, 32, "#cbd5e1"));
  lab("ALU", [320, 168]);
  lab("Control unit", [320, 244]);
  lab("Registers (ACC, MAR, MIR, IR)", [320, 308]);

  return oLevelCsLabeled({
    view: { width: 640, height: 340 },
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Von Neumann architecture: one memory stores both data and instructions; the CPU fetches, decodes and executes via the buses.",
  });
}

/**
 * Simple network topology (bus / star / mesh) as a labelled figure.
 * `nodes` are named devices with positions in figure coordinates.
 */
export function oLevelCsNetworkTopology(opts: {
  topology: "bus" | "star" | "mesh";
  /** Node name → [x, y] centre in px (view 640×420). */
  nodes: Record<string, [number, number]>;
  /** Backbone coordinates for bus topology, or hub id for star. */
  backbone?: { from: [number, number]; to: [number, number] };
  hub?: string;
  caption?: string;
}): DiagramSpecInput {
  const INK = "#334155";
  const shapes: ArtShape[] = [];
  const labels: FigureLabel[] = [];
  const circle = (cx: number, cy: number): ArtShape => ({
    t: "circle",
    cx,
    cy,
    r: 20,
    fill: "#e2e8f0",
    stroke: INK,
    strokeWidth: 1.6,
  });
  const ln = (a: [number, number], b: [number, number]): ArtShape => ({
    t: "line",
    x1: a[0],
    y1: a[1],
    x2: b[0],
    y2: b[1],
    stroke: INK,
    strokeWidth: 1.6,
  });

  const entries = Object.entries(opts.nodes);
  if (opts.topology === "bus" && opts.backbone) {
    shapes.push(ln(opts.backbone.from, opts.backbone.to));
    for (const [, p] of entries) {
      shapes.push(ln([p[0], p[1] - 20], p));
      shapes.push(circle(p[0], p[1]));
    }
  } else if (opts.topology === "star" && opts.hub) {
    const hubPos = opts.nodes[opts.hub];
    for (const [name, p] of entries) {
      if (name !== opts.hub) shapes.push(ln(hubPos!, p));
      shapes.push(circle(p[0], p[1]));
    }
    if (hubPos) {
      shapes.push({
        t: "circle",
        cx: hubPos[0],
        cy: hubPos[1],
        r: 26,
        fill: "#cbd5e1",
        stroke: INK,
        strokeWidth: 1.8,
      });
    }
  } else {
    // mesh: every pair connected.
    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        shapes.push(ln(entries[i]![1], entries[j]![1]));
      }
      shapes.push(circle(entries[i]![1][0], entries[i]![1][1]));
    }
  }
  for (const [name, p] of entries) {
    labels.push({
      text: name,
      at: [p[0], p[1] + 38],
      target: [p[0], p[1] + 22],
      anchor: "middle",
    });
  }
  return oLevelCsLabeled({
    view: { width: 640, height: 420 },
    shapes,
    labels,
    caption:
      opts.caption ??
      `${opts.topology[0]!.toUpperCase()}${opts.topology.slice(1)} topology.`,
  });
}
