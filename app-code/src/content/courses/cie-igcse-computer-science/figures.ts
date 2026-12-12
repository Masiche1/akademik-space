import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for CIE IGCSE Computer Science (0478).
 *
 * CS content is mostly tables (truth tables, conversion tables, data
 * carry-through tables), flow/process diagrams (algorithms, fetch-decode-
 * execute) and labelled diagrams (logic gates, flowcharts, network
 * topologies, hardware). Re-exports the accounting table/process
 * factories, the physics circuit/labeled factories and the maths graph
 * factory, plus two CS-specific factories below.
 */
export {
  acctTable,
  compareTables,
  processFigure,
} from "../cie-igcse-accounting/figures.ts";

export {
  labeledFigure,
  seriesCircuit,
  parallelCircuit,
} from "../cie-igcse-physics/figures.ts";

export { graphFigure } from "../cie-igcse-maths/figures.ts";

type Shape = Extract<DiagramSpecInput, { kind: "labeled" }>["shapes"][number];

// ---------------------------------------------------------------------------
// Logic gates (IGCSE 0478 — Boolean logic)
// ---------------------------------------------------------------------------

const INK = "#334155";

function gateInputLines(
  shapes: Shape[],
  labels: { text: string; at: [number, number]; target?: [number, number] }[],
  twoInputs: boolean,
  inputNames: string[],
) {
  // input stubs on the left of the gate body (gate left edge ~ x = 165)
  if (twoInputs) {
    shapes.push(
      { t: "line", x1: 110, y1: 128, x2: 165, y2: 128, stroke: INK, strokeWidth: 2 },
      { t: "line", x1: 110, y1: 152, x2: 165, y2: 152, stroke: INK, strokeWidth: 2 },
    );
    labels.push({ text: inputNames[0] ?? "A", at: [98, 122], target: [126, 128] });
    labels.push({ text: inputNames[1] ?? "B", at: [98, 160], target: [126, 152] });
  } else {
    shapes.push(
      { t: "line", x1: 110, y1: 140, x2: 160, y2: 140, stroke: INK, strokeWidth: 2 },
    );
    labels.push({ text: inputNames[0] ?? "A", at: [98, 134], target: [122, 140] });
  }
  // output stub
  shapes.push(
    { t: "line", x1: 240, y1: 140, x2: 300, y2: 140, stroke: INK, strokeWidth: 2 },
  );
  labels.push({ text: "Y", at: [310, 134], target: [262, 140] });
}

function gateBody(gate: string): Shape[] {
  const fill = "#eff6ff";
  const stroke = INK;
  switch (gate) {
    case "AND":
      return [
        {
          t: "path",
          d: "M165 118 L192 118 Q228 140 192 162 L165 162 Z",
          fill,
          stroke,
          strokeWidth: 2,
        },
      ];
    case "OR":
    case "XOR":
      return [
        {
          t: "path",
          d: "M168 118 Q200 118 214 140 Q200 162 168 162 Q184 152 184 140 Q184 128 168 118 Z",
          fill,
          stroke,
          strokeWidth: 2,
        },
      ];
    case "NOT":
      return [
        {
          t: "path",
          d: "M160 115 L160 165 L222 140 Z",
          fill,
          stroke,
          strokeWidth: 2,
        },
      ];
    default:
      return [
        {
          t: "rect",
          x: 150,
          y: 115,
          w: 75,
          h: 50,
          rx: 6,
          fill,
          stroke,
          strokeWidth: 2,
        },
      ];
  }
}

function negationBubble(gate: string): Shape[] {
  if (!["NAND", "NOR", "XNOR"].includes(gate)) return [];
  return [
    { t: "circle", cx: 234, cy: 140, r: 7, fill: "#ffffff", stroke: INK, strokeWidth: 2 },
  ];
}

/**
 * Stylised logic-gate figure. `gate` is one of AND, OR, NOT, NAND, NOR,
 * XOR, XNOR. Two-input gates draw inputs A and B and output Y; NOT draws a
 * single input.
 */
export function logicGate(opts: {
  gate: "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR" | "XNOR";
  inputNames?: string[];
  caption?: string;
}): DiagramSpecInput {
  const twoInputs = opts.gate !== "NOT";
  const shapes: Shape[] = [];
  const labels: { text: string; at: [number, number]; target?: [number, number] }[] = [];

  // XOR / XNOR extra curved input line
  if (opts.gate === "XOR" || opts.gate === "XNOR") {
    shapes.push({
      t: "path",
      d: "M150 122 Q160 140 150 158",
      fill: "none",
      stroke: INK,
      strokeWidth: 2,
    });
  }

  // body: negated gates reuse the base gate shape (bubble marks negation);
  // XOR/XNOR use the OR shape plus the extra curved input line above.
  const bodyGate =
    opts.gate === "NAND"
      ? "AND"
      : opts.gate === "NOR" || opts.gate === "XOR" || opts.gate === "XNOR"
        ? "OR"
        : opts.gate;
  shapes.push(...gateBody(bodyGate));
  shapes.push(...negationBubble(opts.gate));

  gateInputLines(shapes, labels, twoInputs, opts.inputNames ?? []);
  // wire from the gate body's right edge to the negation bubble / output
  if (["NAND", "NOR", "XNOR"].includes(opts.gate)) {
    const rightX = bodyGate === "AND" ? 228 : 214;
    shapes.push({
      t: "line",
      x1: rightX,
      y1: 140,
      x2: 241,
      y2: 140,
      stroke: INK,
      strokeWidth: 2,
    });
  }

  // gate name inside/above body
  const nameAt: [number, number] =
    opts.gate === "NOT" ? [185, 140] : opts.gate === "AND" || opts.gate === "NAND" ? [178, 140]
    : opts.gate === "OR" || opts.gate === "NOR" ? [190, 140]
    : [190, 140];
  labels.push({ text: opts.gate, at: nameAt, anchor: "middle" });

  return {
    kind: "labeled",
    view: { width: 440, height: 280 },
    shapes,
    labels,
    caption:
      opts.caption ??
      `${opts.gate} logic gate — output is HIGH only when the input condition holds.`,
  };
}

// ---------------------------------------------------------------------------
// Flowchart figure (algorithm / program-flow diagrams)
// ---------------------------------------------------------------------------

export type FlowNode = {
  id: string;
  /** Top-left of the node box (figure px). */
  x: number;
  y: number;
  label: string;
  /** Draw as a decision diamond instead of a rectangle. */
  diamond?: boolean;
  w?: number;
  h?: number;
};

export type FlowEdge = { from: string; to: string; label?: string };

function nodeCenter(n: FlowNode): [number, number] {
  const w = n.w ?? (n.diamond ? 110 : 120);
  const h = n.h ?? (n.diamond ? 70 : 40);
  return [n.x + w / 2, n.y + h / 2];
}

function nodeHalf(n: FlowNode, dx: number, dy: number): number {
  const w = n.w ?? (n.diamond ? 110 : 120);
  const h = n.h ?? (n.diamond ? 70 : 40);
  // distance from centre to box edge along direction (dx,dy), approx for diamond
  if (n.diamond) {
    const ax = Math.abs(dx) / (w / 2);
    const ay = Math.abs(dy) / (h / 2);
    const m = Math.max(ax, ay);
    return m > 0 ? 1 / m : 0;
  }
  const m = Math.max(Math.abs(dx) / (w / 2), Math.abs(dy) / (h / 2));
  return m > 0 ? 1 / m : 0;
}

/**
 * Flowchart: rectangle process boxes, diamond decision nodes, labelled
 * arrows between node centres (trimmed to the node edge) with arrowheads.
 */
export function flowchartFigure(opts: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  width?: number;
  height?: number;
  caption?: string;
}): DiagramSpecInput {
  const shapes: Shape[] = [];
  const labels: { text: string; at: [number, number]; target?: [number, number] }[] = [];
  const byId = new Map(opts.nodes.map((n) => [n.id, n]));

  for (const n of opts.nodes) {
    const w = n.w ?? (n.diamond ? 110 : 120);
    const h = n.h ?? (n.diamond ? 70 : 40);
    if (n.diamond) {
      const cx = n.x + w / 2;
      const cy = n.y + h / 2;
      shapes.push({
        t: "path",
        d: `M${cx} ${n.y} L${n.x + w} ${cy} L${cx} ${n.y + h} L${n.x} ${cy} Z`,
        fill: "#fffbeb",
        stroke: INK,
        strokeWidth: 2,
      });
      labels.push({ text: n.label, at: [cx, cy], anchor: "middle" });
    } else {
      shapes.push({
        t: "rect",
        x: n.x,
        y: n.y,
        w,
        h,
        rx: 8,
        fill: "#eff6ff",
        stroke: INK,
        strokeWidth: 2,
      });
      labels.push({ text: n.label, at: [n.x + w / 2, n.y + h / 2], anchor: "middle" });
    }
  }

  for (const e of opts.edges) {
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    if (!a || !b) continue;
    const [ax, ay] = nodeCenter(a);
    const [bx, by] = nodeCenter(b);
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const t0 = nodeHalf(a, ux, uy);
    const t1 = nodeHalf(b, -ux, -uy);
    const x1 = ax + ux * t0 * len;
    const y1 = ay + uy * t0 * len;
    const x2 = bx - ux * t1 * len;
    const y2 = by - uy * t1 * len;
    shapes.push({
      t: "line",
      x1,
      y1,
      x2,
      y2,
      stroke: INK,
      strokeWidth: 1.8,
    });
    // arrowhead: two short wings at the target end
    const wing = 9;
    const px = -uy;
    const py = ux;
    shapes.push(
      {
        t: "line",
        x1: x2,
        y1: y2,
        x2: x2 - ux * wing + px * wing * 0.5,
        y2: y2 - uy * wing + py * wing * 0.5,
        stroke: INK,
        strokeWidth: 1.8,
      },
      {
        t: "line",
        x1: x2,
        y1: y2,
        x2: x2 - ux * wing - px * wing * 0.5,
        y2: y2 - uy * wing - py * wing * 0.5,
        stroke: INK,
        strokeWidth: 1.8,
      },
    );
    if (e.label) {
      labels.push({
        text: e.label,
        at: [(x1 + x2) / 2, (y1 + y2) / 2 - 8],
        anchor: "middle",
      });
    }
  }

  return {
    kind: "labeled",
    view: { width: opts.width ?? 440, height: opts.height ?? 300 },
    shapes,
    labels,
    caption: opts.caption,
  };
}
