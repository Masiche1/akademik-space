import type { DiagramSpecInput } from "../../../explainer/schema.ts";
import { acctTable } from "../cie-igcse-accounting/figures.ts";
import {
  geo,
  labeledFigure,
} from "../cie-igcse-physics/figures.ts";
import { processFigure } from "../cie-igcse-accounting/figures.ts";

/**
 * Shared figure factories for CIE A Level Computer Science (9618), units 4-5.
 *
 * Re-exports the accounting table/process helpers and the IGCSE Maths graph
 * factory, then adds CS-specific factories (all `aLevelCs`-prefixed):
 * network topologies, packet encapsulation, UML/ER diagrams, data structures,
 * scheduling Gantt charts, memory/paging, deadlock graphs, binary/float
 * representations and network security zones.
 */
export * from "../cie-igcse-accounting/figures.ts";
export { graphFigure } from "../cie-igcse-maths/figures.ts";

type GeoSpec = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElement = GeoSpec["elements"][number];
type Vec = [number, number];
type LabSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type LabShape = LabSpec["shapes"][number];
type LabLabel = LabSpec["labels"][number];

function albl(at: Vec, text: string, offset: Vec = [0, 0.4]): GeoElement {
  return { t: "label", at, text, offset };
}

function slab(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  w = 2,
  stroke = "#334155",
): LabShape {
  return { t: "line", x1, y1, x2, y2, stroke, strokeWidth: w };
}

// ---------------------------------------------------------------------------
// Networking (9618 topics 10-11)
// ---------------------------------------------------------------------------

/**
 * Network topology: star (central switch), bus (shared backbone) or ring.
 * `nodes` client machines connect to the central/shared medium.
 */
export function aLevelCsTopologyFigure(opts?: {
  type?: "star" | "bus" | "ring";
  nodes?: number;
  caption?: string;
}): DiagramSpecInput {
  const type = opts?.type ?? "star";
  const n = Math.max(3, Math.min(8, opts?.nodes ?? 5));
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  if (type === "star") {
    const cx = 220;
    const cy = 150;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      const nx = cx + 105 * Math.cos(a);
      const ny = cy + 95 * Math.sin(a);
      shapes.push(slab(cx, cy, nx, ny, 1.6, "#64748b"));
      shapes.push({
        t: "circle",
        cx: nx,
        cy: ny,
        r: 15,
        fill: "url(#g-slate)",
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      labels.push({
        text: `PC${i + 1}`,
        at: [nx, ny - 4],
        anchor: "middle",
      });
    }
    shapes.push({
      t: "circle",
      cx,
      cy,
      r: 26,
      fill: "url(#g-cyan)",
      stroke: "#334155",
      strokeWidth: 2,
    });
    labels.push({ text: "switch / hub", at: [cx, cy - 2], anchor: "middle" });
    labels.push({
      text: "each node has a dedicated cable — one failure affects only that node",
      at: [220, 285],
      anchor: "middle",
    });
  } else if (type === "bus") {
    shapes.push(slab(40, 150, 400, 150, 3));
    shapes.push({
      t: "circle",
      cx: 40,
      cy: 150,
      r: 8,
      fill: "#334155",
    });
    shapes.push({
      t: "circle",
      cx: 400,
      cy: 150,
      r: 8,
      fill: "#334155",
    });
    for (let i = 0; i < n; i++) {
      const nx = 80 + ((320 * i) / Math.max(1, n - 1));
      const ny = i % 2 === 0 ? 95 : 205;
      shapes.push(slab(nx, 150, nx, ny, 1.6, "#64748b"));
      shapes.push({
        t: "rect",
        x: nx - 16,
        y: ny - 14,
        w: 32,
        h: 28,
        rx: 5,
        fill: "url(#g-slate)",
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      labels.push({ text: `PC${i + 1}`, at: [nx, ny], anchor: "middle" });
    }
    labels.push({ text: "terminator", at: [40, 178], anchor: "middle" });
    labels.push({ text: "terminator", at: [400, 178], anchor: "middle" });
    labels.push({
      text: "shared backbone — every node sees every transmission",
      at: [220, 285],
      anchor: "middle",
    });
  } else {
    const cx = 220;
    const cy = 150;
    const r = 100;
    shapes.push({
      t: "circle",
      cx,
      cy,
      r,
      fill: "none",
      stroke: "#334155",
      strokeWidth: 3,
    });
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      const nx = cx + r * Math.cos(a);
      const ny = cy + r * Math.sin(a);
      shapes.push({
        t: "circle",
        cx: nx,
        cy: ny,
        r: 15,
        fill: "url(#g-slate)",
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      labels.push({
        text: `PC${i + 1}`,
        at: [nx, ny],
        anchor: "middle",
      });
    }
    labels.push({
      text: "each node forwards to its neighbour — a break stops the ring",
      at: [220, 285],
      anchor: "middle",
    });
  }
  return labeledFigure({
    width: 440,
    height: 310,
    shapes,
    labels,
    caption:
      opts?.caption ??
      `${type === "star" ? "Star" : type === "bus" ? "Bus" : "Ring"} topology.`,
  });
}

/**
 * Protocol data unit / encapsulation stack. `layers` lists protocol layers
 * top-to-bottom (e.g. ["Application", "Transport", "Network", ...]);
 * `notes` optionally annotates each layer (header added, etc.).
 */
export function aLevelCsPacketFigure(opts?: {
  layers?: string[];
  notes?: string[];
  caption?: string;
}): DiagramSpecInput {
  const layers = opts?.layers ?? [
    "Application data",
    "Transport: + TCP header (port numbers)",
    "Network: + IP header (source/destination)",
    "Data link: + MAC header + FCS",
    "Physical: bits on the wire",
  ];
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const w = 380;
  const x0 = (440 - w) / 2;
  const h = 40;
  const gap = 10;
  const totalH = layers.length * h + (layers.length - 1) * gap;
  const y0 = Math.max(8, (300 - totalH) / 2);
  layers.forEach((layer, i) => {
    const y = y0 + i * (h + gap);
    shapes.push({
      t: "rect",
      x: x0,
      y,
      w,
      h,
      rx: 6,
      fill: i % 2 === 0 ? "url(#g-slate)" : "url(#g-cyan)",
      opacity: 0.85,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: layer,
      at: [220, y + h / 2 - 3],
      anchor: "middle",
    });
    const note = opts?.notes?.[i];
    if (note) {
      labels.push({
        text: note,
        at: [x0 + w + 12, y + h / 2],
        anchor: "start",
      });
    }
  });
  return labeledFigure({
    width: 440,
    height: 300,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Encapsulation: each layer wraps the layer below with its own header.",
  });
}

/**
 * TCP/IP (or OSI) protocol stack drawn as stacked layers, top = application.
 * `layers` top-to-bottom; `labels` optional right-hand annotations.
 */
export function aLevelCsLayerStackFigure(opts?: {
  layers?: string[];
  notes?: string[];
  caption?: string;
}): DiagramSpecInput {
  const layers = opts?.layers ?? [
    "Application — HTTP, FTP, SMTP, DNS",
    "Transport — TCP, UDP",
    "Network/Internet — IP, ICMP",
    "Data link — Ethernet, Wi-Fi",
    "Physical — cables, radio",
  ];
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const w = 330;
  const x0 = 40;
  const h = 44;
  const gap = 8;
  const totalH = layers.length * h + (layers.length - 1) * gap;
  const y0 = Math.max(6, (300 - totalH) / 2);
  layers.forEach((layer, i) => {
    const y = y0 + i * (h + gap);
    shapes.push({
      t: "rect",
      x: x0,
      y,
      w,
      h,
      rx: 6,
      fill: "url(#g-slate)",
      opacity: 0.8 + i * 0.03,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: layer,
      at: [x0 + w / 2, y + h / 2 - 3],
      anchor: "middle",
    });
    const note = opts?.notes?.[i];
    if (note) {
      labels.push({
        text: note,
        at: [x0 + w + 14, y + h / 2],
        anchor: "start",
      });
    }
  });
  return labeledFigure({
    width: 560,
    height: 300,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "TCP/IP stack: each layer communicates with the matching layer on the peer.",
  });
}

/**
 * Network security zones: Internet → firewall → DMZ → internal LAN.
 */
export function aLevelCsFirewallFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const shapes: LabShape[] = [
    // internet cloud (ellipse)
    {
      t: "ellipse",
      cx: 70,
      cy: 110,
      rx: 55,
      ry: 45,
      fill: "url(#g-cyan)",
      opacity: 0.8,
      stroke: "#334155",
      strokeWidth: 1.5,
    },
    // firewall box
    { t: "rect", x: 160, y: 85, w: 70, h: 50, rx: 6, fill: "url(#g-rose)", stroke: "#334155", strokeWidth: 1.5 },
    // DMZ
    {
      t: "rect",
      x: 280,
      y: 40,
      w: 140,
      h: 140,
      rx: 8,
      fill: "url(#g-amber)",
      opacity: 0.35,
      stroke: "#b45309",
      strokeWidth: 1.5,
    },
    // internal LAN
    {
      t: "rect",
      x: 280,
      y: 200,
      w: 140,
      h: 70,
      rx: 8,
      fill: "url(#g-slate)",
      opacity: 0.7,
      stroke: "#334155",
      strokeWidth: 1.5,
    },
    // links
    slab(125, 110, 160, 110, 2.5),
    slab(230, 110, 280, 110, 2.5),
    slab(280, 180, 280, 200, 2.5),
    // servers inside DMZ
    ...[300, 340, 380].map((x) =>
      ({
        t: "rect",
        x,
        y: 120,
        w: 30,
        h: 46,
        rx: 4,
        fill: "#ffffff",
        stroke: "#334155",
        strokeWidth: 1.5,
      }) as LabShape,
    ),
    // PCs inside LAN
    ...[305, 355].map((x) =>
      ({
        t: "rect",
        x,
        y: 218,
        w: 34,
        h: 30,
        rx: 4,
        fill: "#ffffff",
        stroke: "#334155",
        strokeWidth: 1.5,
      }) as LabShape,
    ),
  ];
  const labels: LabLabel[] = [
    { text: "Internet", at: [70, 110], anchor: "middle" },
    { text: "firewall / router", at: [195, 110], anchor: "middle" },
    { text: "DMZ — public servers (web, mail)", at: [350, 60], anchor: "middle" },
    { text: "internal LAN — trusted hosts", at: [350, 258], anchor: "middle" },
    { text: "only DMZ is reachable from outside", at: [350, 300], anchor: "middle" },
  ];
  return labeledFigure({
    width: 460,
    height: 320,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "A DMZ sits between the firewall and the internal network — public services are exposed without giving attackers a path inside.",
  });
}

// ---------------------------------------------------------------------------
// Data structures & OOP (9618 topics 4, 15)
// ---------------------------------------------------------------------------

/** Row of labelled cells (array, hash buckets, memory cells). */
export function aLevelCsArrayFigure(opts: {
  cells: string[];
  /** Optional caption under the row. */
  caption?: string;
  /** Optional per-cell fill index emphasis. */
  highlight?: number[];
  width?: number;
}): DiagramSpecInput {
  const cells = opts.cells;
  const n = cells.length;
  const cw = Math.min(56, Math.floor(420 / Math.max(1, n)));
  const gap = 6;
  const totalW = n * cw + (n - 1) * gap;
  const x0 = Math.max(10, (440 - totalW) / 2);
  const y = 120;
  const h = 52;
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  cells.forEach((c, i) => {
    const x = x0 + i * (cw + gap);
    const hot = opts.highlight?.includes(i);
    shapes.push({
      t: "rect",
      x,
      y,
      w: cw,
      h,
      rx: 4,
      fill: hot ? "url(#g-amber)" : "url(#g-slate)",
      opacity: 0.85,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: c,
      at: [x + cw / 2, y + h / 2 - 3],
      anchor: "middle",
    });
    labels.push({
      text: `${i}`,
      at: [x + cw / 2, y + h + 14],
      anchor: "middle",
    });
  });
  return labeledFigure({
    width: opts.width ?? 440,
    height: 220,
    shapes,
    labels,
    caption: opts.caption ?? "Indexed cells, $0$ to $n-1$.",
  });
}

/** Stack or queue drawn as cells with top/front/rear pointers. */
export function aLevelCsLinearStructureFigure(opts: {
  kind: "stack" | "queue";
  items: string[];
  caption?: string;
}): DiagramSpecInput {
  const items = opts.items;
  const n = items.length;
  const cw = Math.min(60, Math.floor(380 / Math.max(1, n)));
  const gap = 6;
  const totalW = n * cw + (n - 1) * gap;
  const x0 = Math.max(30, (440 - totalW) / 2);
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  items.forEach((it, i) => {
    const x = x0 + i * (cw + gap);
    shapes.push({
      t: "rect",
      x,
      y: 100,
      w: cw,
      h: 54,
      rx: 4,
      fill: "url(#g-cyan)",
      opacity: 0.85,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: it,
      at: [x + cw / 2, 127],
      anchor: "middle",
    });
  });
  if (opts.kind === "stack") {
    // top pointer over first cell (leftmost = top of stack)
    const tx = x0 + cw / 2;
    shapes.push(slab(tx, 60, tx, 88, 2, "#dc2626"));
    labels.push({ text: "top", at: [tx, 52], anchor: "middle" });
    labels.push({
      text: "LIFO — push/pop at one end",
      at: [220, 190],
      anchor: "middle",
    });
  } else {
    // front at left, rear at right
    const fx = x0 + cw / 2;
    const rx = x0 + (n - 1) * (cw + gap) + cw / 2;
    shapes.push(slab(fx, 60, fx, 88, 2, "#16a34a"));
    labels.push({ text: "front", at: [fx, 52], anchor: "middle" });
    shapes.push(slab(rx, 60, rx, 88, 2, "#dc2626"));
    labels.push({ text: "rear", at: [rx, 52], anchor: "middle" });
    labels.push({
      text: "FIFO — enqueue at rear, dequeue at front",
      at: [220, 190],
      anchor: "middle",
    });
  }
  return labeledFigure({
    width: 440,
    height: 230,
    shapes,
    labels,
    caption:
      opts.caption ??
      `${opts.kind === "stack" ? "Stack" : "Queue"} contents.`,
  });
}

/** Singly-linked list: node boxes with next-pointers. */
export function aLevelCsLinkedListFigure(opts?: {
  nodes?: string[];
  caption?: string;
}): DiagramSpecInput {
  const nodes = opts?.nodes ?? ["8", "3", "10", "1"];
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const w = 62;
  const h = 46;
  const gap = 34;
  const startX = 40;
  const y = 110;
  nodes.forEach((val, i) => {
    const x = startX + i * (w + gap);
    shapes.push({
      t: "rect",
      x,
      y,
      w,
      h,
      rx: 6,
      fill: "url(#g-slate)",
      opacity: 0.85,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: val,
      at: [x + w / 2, y + h / 2 - 3],
      anchor: "middle",
    });
    labels.push({
      text: "next",
      at: [x + w / 2, y + h + 16],
      anchor: "middle",
    });
    if (i < nodes.length - 1) {
      const nx = x + w;
      const tx = x + w + gap;
      shapes.push(slab(nx + 2, y + h / 2, tx - 2, y + h / 2, 2));
      shapes.push({
        t: "path",
        d: `M ${tx - 6} ${y + h / 2 - 5} L ${tx - 2} ${y + h / 2} L ${tx - 6} ${y + h / 2 + 5} Z`,
        fill: "#334155",
      });
    } else {
      shapes.push(slab(x + w + 2, y + h / 2, x + w + gap - 4, y + h / 2, 2));
      labels.push({
        text: "null",
        at: [x + w + gap + 10, y + h / 2],
        anchor: "start",
      });
    }
  });
  labels.push({
    text: "head pointer",
    at: [startX + w / 2, 60],
    anchor: "middle",
  });
  shapes.push(slab(startX + w / 2, 76, startX + w / 2, 104, 2, "#dc2626"));
  return labeledFigure({
    width: 440,
    height: 210,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Singly linked list — each node stores data plus a pointer to the next node.",
  });
}

/** Simple binary tree of labelled nodes. */
export function aLevelCsTreeFigure(opts?: {
  /** Level-order node labels; empty string = absent node. */
  nodes?: string[];
  caption?: string;
}): DiagramSpecInput {
  const nodes = opts?.nodes ?? ["50", "30", "70", "20", "40", "60", "80"];
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const levels: number[][] = [];
  let idx = 0;
  for (let level = 0; level < 4; level++) {
    const count = Math.min(Math.pow(2, level), Math.max(0, nodes.length - idx));
    if (count <= 0) break;
    levels.push(Array.from({ length: count }, (_, k) => idx + k));
    idx += count;
  }
  const nodeW = 52;
  const nodeH = 38;
  const levelH = 74;
  const topY = 30;
  levels.forEach((levelIdx, li) => {
    const count = levelIdx.length;
    const span = count * (nodeW + 26) - 26;
    const x0 = (440 - span) / 2;
    const y = topY + li * levelH;
    levelIdx.forEach((ni, k) => {
      const val = nodes[ni];
      if (val === undefined || val === "") return;
      const x = x0 + k * (nodeW + 26);
      shapes.push({
        t: "rect",
        x,
        y,
        w: nodeW,
        h: nodeH,
        rx: 19,
        fill: "url(#g-cyan)",
        opacity: 0.9,
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      labels.push({
        text: val,
        at: [x + nodeW / 2, y + nodeH / 2 - 3],
        anchor: "middle",
      });
      // children at level li+1: children indices ni*2+1, ni*2+2
      if (li + 1 < levels.length) {
        const childCount = levels[li + 1].length;
        const cSpan = childCount * (nodeW + 26) - 26;
        const cx0 = (440 - cSpan) / 2;
        [ni * 2 + 1, ni * 2 + 2].forEach((ci) => {
          const posInLevel = levels[li + 1].indexOf(ci);
          if (posInLevel < 0 || nodes[ci] === undefined || nodes[ci] === "")
            return;
          const cx = cx0 + posInLevel * (nodeW + 26) + nodeW / 2;
          const px = x + nodeW / 2;
          const py = y + nodeH;
          const cy = y + levelH;
          shapes.push(
            slab(px, py, cx, cy, 1.4, "#64748b"),
          );
        });
      }
    });
  });
  return labeledFigure({
    width: 440,
    height: Math.max(200, topY + levels.length * levelH + 20),
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Binary tree — each node has at most two children; search is $O(\\log n)$ when balanced.",
  });
}

/**
 * UML-style class box: name compartment over attribute/method compartments.
 */
export function aLevelCsClassFigure(opts: {
  name: string;
  attributes?: string[];
  methods?: string[];
  caption?: string;
}): DiagramSpecInput {
  const attrs = opts.attributes ?? [];
  const meths = opts.methods ?? [];
  const rowH = 22;
  const nameH = 34;
  const attrH = Math.max(1, attrs.length) * rowH;
  const methH = Math.max(1, meths.length) * rowH;
  const h = nameH + attrH + methH + 8;
  const x = 120;
  const y = 40;
  const w = 200;
  const shapes: LabShape[] = [
    {
      t: "rect",
      x,
      y,
      w,
      h,
      rx: 6,
      fill: "url(#g-slate)",
      opacity: 0.9,
      stroke: "#334155",
      strokeWidth: 2,
    },
    slab(x, y + nameH, x + w, y + nameH, 1.5),
    slab(x, y + nameH + attrH, x + w, y + nameH + attrH, 1.5),
  ];
  const labels: LabLabel[] = [
    { text: opts.name, at: [x + w / 2, y + nameH / 2 - 2], anchor: "middle" },
  ];
  attrs.forEach((a, i) => {
    labels.push({
      text: a,
      at: [x + 10, y + nameH + 14 + i * rowH],
      anchor: "start",
    });
  });
  meths.forEach((m, i) => {
    labels.push({
      text: m,
      at: [x + 10, y + nameH + attrH + 14 + i * rowH],
      anchor: "start",
    });
  });
  return labeledFigure({
    width: 440,
    height: Math.max(220, y + h + 30),
    shapes,
    labels,
    caption:
      opts.caption ??
      `Class ${opts.name}: attributes (top compartment data) and methods.`,
  });
}

/** Inheritance/generalisation tree for classes. */
export function aLevelCsInheritanceFigure(opts?: {
  /** Level-order labels; empty string = absent. */
  nodes?: string[];
  caption?: string;
}): DiagramSpecInput {
  const nodes = opts?.nodes ?? ["Animal", "Mammal", "Bird", "Dog", "Cat", "Eagle"];
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const w = 110;
  const h = 40;
  const levelH = 66;
  const levels: { idx: number; x: number; y: number }[][] = [];
  const topY = 30;
  let start = 0;
  let level = 0;
  while (start < nodes.length) {
    const count = Math.min(Math.pow(2, level), nodes.length - start);
    const span = count * (w + 30) - 30;
    const x0 = (440 - span) / 2;
    const y = topY + level * levelH;
    const row: { idx: number; x: number; y: number }[] = [];
    for (let k = 0; k < count; k++) {
      const idx = start + k;
      const val = nodes[idx];
      if (val === "") continue;
      const x = x0 + k * (w + 30);
      row.push({ idx, x, y });
      shapes.push({
        t: "rect",
        x,
        y,
        w,
        h,
        rx: 6,
        fill: "url(#g-cyan)",
        opacity: 0.9,
        stroke: "#334155",
        strokeWidth: 1.5,
      });
      labels.push({
        text: val,
        at: [x + w / 2, y + h / 2 - 2],
        anchor: "middle",
      });
    }
    levels.push(row);
    start += count;
    level++;
  }
  // edges parent -> child (empty = generalisation, arrow to parent)
  levels.forEach((row, li) => {
    if (li + 1 >= levels.length) return;
    const next = levels[li + 1];
    row.forEach((p) => {
      [p.idx * 2 + 1, p.idx * 2 + 2].forEach((ci) => {
        const child = next.find((c) => c.idx === ci);
        if (!child) return;
        const px = p.x + w / 2;
        const py = p.y + h;
        const cx = child.x + w / 2;
        const cy = child.y;
        shapes.push(slab(px, py + 2, cx, cy - 2, 1.4));
        shapes.push({
          t: "path",
          d: `M ${cx - 5} ${cy - 8} L ${cx} ${cy - 2} L ${cx + 5} ${cy - 8} Z`,
          fill: "#334155",
        });
      });
    });
  });
  labels.push({
    text: "arrow points to the superclass (generalisation)",
    at: [220, topY + levels.length * levelH + 14],
    anchor: "middle",
  });
  return labeledFigure({
    width: 440,
    height: topY + levels.length * levelH + 50,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Class hierarchy — subclasses inherit attributes and methods from the superclass.",
  });
}

// ---------------------------------------------------------------------------
// Algorithms, OS & number systems (9618 topics 4, 12, 16-17)
// ---------------------------------------------------------------------------

/** CPU fetch–decode–execute cycle. */
export function aLevelCsFetchCycle(opts?: { caption?: string }): DiagramSpecInput {
  return processFigure(
    [
      { title: "Fetch", subtitle: "MAR ← M[PC]; MDR ← M[MAR]; PC ← PC + 1", icon: "arrow-right" },
      { title: "Decode", subtitle: "instruction in MDR interpreted by CU", icon: "code" },
      { title: "Execute", subtitle: "ALU / registers / memory act on operands", icon: "cpu" },
    ],
    { layout: "cycle", loop: true, caption: opts?.caption },
  );
}

/** Process state transitions: ready / running / blocked / terminated. */
export function aLevelCsProcessStates(opts?: { caption?: string }): DiagramSpecInput {
  return processFigure(
    [
      { title: "New", subtitle: "process created", icon: "circle-dot" },
      { title: "Ready", subtitle: "waiting for CPU", icon: "clock" },
      { title: "Running", subtitle: "on the processor", icon: "cpu" },
      { title: "Blocked", subtitle: "waiting for I/O or event", icon: "repeat" },
      { title: "Terminated", subtitle: "finished / killed", icon: "check-circle" },
    ],
    {
      layout: "cycle",
      caption:
        opts?.caption ??
        "Process lifecycle: scheduler moves processes between ready and running; I/O moves them to blocked.",
    },
  );
}

/**
 * Gantt chart for CPU scheduling. `tasks` = {name, start, end} in time units;
 * `horizon` = total time shown.
 */
export function aLevelCsGanttFigure(opts: {
  tasks: { name: string; start: number; end: number }[];
  horizon?: number;
  caption?: string;
}): DiagramSpecInput {
  const tasks = opts.tasks;
  const horizon = opts.horizon ?? Math.max(...tasks.map((t) => t.end), 1);
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const axisY = 40 + tasks.length * 42 + 10;
  const x0 = 90;
  const x1 = 430;
  const span = x1 - x0;
  const px = (t: number) => x0 + (t / horizon) * span;
  // time axis
  shapes.push(slab(x0, axisY, x1, axisY, 2));
  const ticks = Math.min(10, Math.ceil(horizon));
  for (let i = 0; i <= ticks; i++) {
    const t = (horizon * i) / ticks;
    const x = px(t);
    shapes.push(slab(x, axisY, x, axisY + 6, 1.2));
    labels.push({
      text: `${Math.round(t)}`,
      at: [x, axisY + 20],
      anchor: "middle",
    });
  }
  labels.push({ text: "time", at: [x1 + 10, axisY + 4], anchor: "start" });
  tasks.forEach((task, i) => {
    const y = 46 + i * 42;
    const xStart = px(task.start);
    const xEnd = px(task.end);
    shapes.push({
      t: "rect",
      x: xStart,
      y,
      w: Math.max(8, xEnd - xStart),
      h: 30,
      rx: 4,
      fill: i % 2 === 0 ? "url(#g-cyan)" : "url(#g-amber)",
      opacity: 0.9,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: task.name,
      at: [xStart - 8, y + 15],
      anchor: "end",
    });
    if (xEnd - xStart > 34) {
      labels.push({
        text: `${task.start}–${task.end}`,
        at: [(xStart + xEnd) / 2, y + 15],
        anchor: "middle",
      });
    }
  });
  return labeledFigure({
    width: 460,
    height: axisY + 40,
    shapes,
    labels,
    caption: opts.caption ?? "CPU scheduling Gantt chart.",
  });
}

/**
 * Paging / virtual memory mapping. `pages` = physical frame number for each
 * virtual page (index = virtual page). Frames drawn right.
 */
export function aLevelCsMemoryFigure(opts?: {
  /** Virtual page -> physical frame mapping, e.g. [2, 0, 3, 1]. */
  map?: number[];
  caption?: string;
}): DiagramSpecInput {
  const map = opts?.map ?? [2, 0, 3, 1];
  const frames = Math.max(...map, map.length - 1) + 1;
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const boxW = 70;
  const boxH = 34;
  const gap = 12;
  const y0 = 60;
  map.forEach((frame, vp) => {
    const y = y0 + vp * (boxH + gap);
    shapes.push({
      t: "rect",
      x: 60,
      y,
      w: boxW,
      h: boxH,
      rx: 5,
      fill: "url(#g-slate)",
      opacity: 0.85,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: `VP${vp}`,
      at: [95, y + boxH / 2 - 3],
      anchor: "middle",
    });
    const fy = y0 + frame * (boxH + gap);
    shapes.push({
      t: "rect",
      x: 300,
      y: fy,
      w: boxW,
      h: boxH,
      rx: 5,
      fill: "url(#g-cyan)",
      opacity: 0.9,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: `F${frame}`,
      at: [335, fy + boxH / 2 - 3],
      anchor: "middle",
    });
    // mapping arrow (mid y of each pair may differ; route via mid x)
    shapes.push(slab(130, y + boxH / 2, 300, fy + boxH / 2, 1.6, "#2563eb"));
    shapes.push({
      t: "path",
      d: `M 294 ${fy + boxH / 2 - 5} L 300 ${fy + boxH / 2} L 294 ${fy + boxH / 2 + 5} Z`,
      fill: "#2563eb",
    });
  });
  // unused frames
  for (let f = 0; f < frames; f++) {
    if (map.includes(f)) continue;
    const y = y0 + f * (boxH + gap);
    shapes.push({
      t: "rect",
      x: 300,
      y,
      w: boxW,
      h: boxH,
      rx: 5,
      fill: "none",
      stroke: "#94a3b8",
      strokeWidth: 1.5,
      opacity: 0.6,
    } as LabShape);
    labels.push({
      text: `F${f} free`,
      at: [335, y + boxH / 2 - 3],
      anchor: "middle",
    });
  }
  labels.push({
    text: "page table",
    at: [95, 30],
    anchor: "middle",
  });
  labels.push({
    text: "physical frames",
    at: [335, 30],
    anchor: "middle",
  });
  return labeledFigure({
    width: 440,
    height: Math.max(220, y0 + frames * (boxH + gap) + 20),
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Paging: the page table maps each virtual page to a physical frame — pages need not be contiguous.",
  });
}

/**
 * Resource-allocation graph for deadlock. Processes = circles,
 * resources = squares (polygons). Solid arrows = process requests resource;
 * dashed arrows = resource allocated to process.
 */
export function aLevelCsDeadlockFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  // Classic two-process deadlock: P1 holds R1 wants R2; P2 holds R2 wants R1.
  const els: GeoElement[] = [];
  const proc = (x: number, y: number, name: string) => {
    els.push({
      t: "circle",
      center: [x, y] as Vec,
      r: 0.7,
      fill: "url(#g-rose)",
    });
    els.push(albl([x, y + 0.15], name, [0, -0.9]));
  };
  const res = (x: number, y: number, name: string) => {
    els.push({
      t: "polygon",
      points: [
        [x - 0.55, y - 0.55],
        [x + 0.55, y - 0.55],
        [x + 0.55, y + 0.55],
        [x - 0.55, y + 0.55],
      ],
      fill: "url(#g-cyan)",
    });
    els.push(albl([x, y - 0.85], name, [0, -0.3]));
  };
  proc(-4, 2.5, "P1");
  proc(4, 2.5, "P2");
  res(-4, -2, "R1");
  res(4, -2, "R2");
  // allocations (resource -> process): dashed
  els.push({
    t: "segment",
    from: [-4, -1.4] as Vec,
    to: [-4, 1.8] as Vec,
    dashed: true,
    arrow: true,
  });
  els.push({
    t: "segment",
    from: [4, -1.4] as Vec,
    to: [4, 1.8] as Vec,
    dashed: true,
    arrow: true,
  });
  // requests (process -> resource): solid
  els.push({
    t: "segment",
    from: [-4, 1.8] as Vec,
    to: [-2.2, -1.2] as Vec,
    arrow: true,
  });
  els.push({
    t: "segment",
    from: [4, 1.8] as Vec,
    to: [2.2, -1.2] as Vec,
    arrow: true,
  });
  els.push(albl([0, 3.6], "solid = request   dashed = allocated"));
  return geo({
    view: { x: [-6, 6], y: [-4, 4.2] },
    elements: els,
    caption:
      opts?.caption ??
      "Deadlock: P1 waits for R2 held by P2, and P2 waits for R1 held by P1 — circular wait.",
  });
}

/**
 * Binary / hexadecimal representation. `bits` is a string of 0/1 (or a
 * number rendered in `width` bits). Groups of 4 highlighted for hex.
 */
export function aLevelCsBinaryFigure(opts: {
  bits?: string;
  value?: number;
  width?: number;
  caption?: string;
}): DiagramSpecInput {
  let bitStr = opts.bits;
  if (bitStr === undefined) {
    const v = opts.value ?? 0;
    const w = opts.width ?? 8;
    bitStr = (v >>> 0).toString(2).padStart(w, "0").slice(-w);
  }
  const bits = bitStr.split("");
  const n = bits.length;
  const cw = Math.min(44, Math.floor(400 / n));
  const gap = 5;
  const totalW = n * cw + (n - 1) * gap;
  const x0 = Math.max(10, (440 - totalW) / 2);
  const y = 90;
  const h = 56;
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  bits.forEach((b, i) => {
    const x = x0 + i * (cw + gap);
    shapes.push({
      t: "rect",
      x,
      y,
      w: cw,
      h,
      rx: 4,
      fill: b === "1" ? "url(#g-amber)" : "url(#g-slate)",
      opacity: 0.9,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: b,
      at: [x + cw / 2, y + h / 2 - 4],
      anchor: "middle",
    });
    labels.push({
      text: `${n - 1 - i}`,
      at: [x + cw / 2, y + h + 16],
      anchor: "middle",
    });
    // nibble separators every 4 bits from the right
    if ((n - 1 - i) % 4 === 3 && i < n - 1) {
      shapes.push(
        slab(x + cw + gap / 2, y - 8, x + cw + gap / 2, y + h + 8, 2, "#dc2626"),
      );
    }
  });
  // hex value caption
  const hex = bits.length % 4 === 0
    ? parseInt(bitStr, 2).toString(16).toUpperCase().padStart(bits.length / 4, "0")
    : undefined;
  labels.push({
    text: hex !== undefined ? `$0\\text{x}${hex}$` : "",
    at: [220, 220],
    anchor: "middle",
  });
  return labeledFigure({
    width: 440,
    height: 250,
    shapes,
    labels,
    caption:
      opts.caption ??
      "Binary digits with place values; red separators mark nibbles (4 bits = 1 hex digit).",
  });
}

/** IEEE-754 single-precision layout: sign | exponent | mantissa. */
export function aLevelCsFloatFigure(opts?: { caption?: string }): DiagramSpecInput {
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const y = 90;
  const h = 60;
  const segs = [
    { label: "sign $s$", w: 40, fill: "url(#g-rose)" },
    { label: "exponent $e$ (8 bits)", w: 180, fill: "url(#g-amber)" },
    { label: "mantissa $m$ (23 bits)", w: 220, fill: "url(#g-cyan)" },
  ];
  let x = 30;
  segs.forEach((s) => {
    shapes.push({
      t: "rect",
      x,
      y,
      w: s.w,
      h,
      rx: 5,
      fill: s.fill,
      opacity: 0.9,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: s.label,
      at: [x + s.w / 2, y + h / 2 - 3],
      anchor: "middle",
    });
    x += s.w;
  });
  labels.push({
    text: "value $= (-1)^s \\times 1.m \\times 2^{e-127}$ — 32 bits total",
    at: [220, 200],
    anchor: "middle",
  });
  return labeledFigure({
    width: 460,
    height: 240,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "IEEE-754 single precision: biased exponent 127, implicit leading 1 in the mantissa.",
  });
}

/** Hash table: buckets row with keys placed by hash. */
export function aLevelCsHashFigure(opts?: {
  buckets?: { index: number; keys: string[] }[];
  caption?: string;
}): DiagramSpecInput {
  const buckets = opts?.buckets ?? [
    { index: 0, keys: ["15", "7"] },
    { index: 1, keys: [] },
    { index: 2, keys: ["10"] },
    { index: 3, keys: ["22"] },
    { index: 4, keys: [] },
    { index: 5, keys: ["3"] },
  ];
  const n = buckets.length;
  const cw = Math.min(58, Math.floor(400 / n));
  const gap = 6;
  const totalW = n * cw + (n - 1) * gap;
  const x0 = Math.max(10, (440 - totalW) / 2);
  const y = 110;
  const h = 60;
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  buckets.forEach((b, i) => {
    const x = x0 + i * (cw + gap);
    shapes.push({
      t: "rect",
      x,
      y,
      w: cw,
      h,
      rx: 4,
      fill: "url(#g-slate)",
      opacity: 0.85,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    labels.push({
      text: `${b.index}`,
      at: [x + cw / 2, y + h + 16],
      anchor: "middle",
    });
    if (b.keys.length === 0) {
      labels.push({
        text: "empty",
        at: [x + cw / 2, y + h / 2 - 3],
        anchor: "middle",
      });
    } else {
      b.keys.forEach((k, j) => {
        labels.push({
          text: k,
          at: [x + cw / 2, y + 14 + j * 20],
          anchor: "middle",
        });
      });
    }
  });
  labels.push({
    text: "hash(key) mod $n$ picks the bucket — collisions chain",
    at: [220, 230],
    anchor: "middle",
  });
  return labeledFigure({
    width: 440,
    height: 260,
    shapes,
    labels,
    caption: opts?.caption ?? "Hash table with separate chaining for collisions.",
  });
}

/** Entity-relationship diagram: entities as boxes, labelled relationships. */
export function aLevelCsErFigure(opts?: {
  entities?: { name: string; attrs?: string[] }[];
  relations?: { from: number; to: number; label: string }[];
  caption?: string;
}): DiagramSpecInput {
  const entities = opts?.entities ?? [
    { name: "STUDENT", attrs: ["studentID", "name"] },
    { name: "COURSE", attrs: ["courseCode", "title"] },
    { name: "ENROLMENT", attrs: ["studentID", "courseCode"] },
  ];
  const relations = opts?.relations ?? [
    { from: 0, to: 2, label: "enrols on" },
    { from: 1, to: 2, label: "listed in" },
  ];
  const n = entities.length;
  const w = 130;
  const h = 90;
  const positions: Vec[] = [];
  entities.forEach((_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, n);
    positions.push([220 + 140 * Math.cos(a), 150 + 105 * Math.sin(a)]);
  });
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  entities.forEach((e, i) => {
    const [cx, cy] = positions[i];
    shapes.push({
      t: "rect",
      x: cx - w / 2,
      y: cy - h / 2,
      w,
      h,
      rx: 6,
      fill: "url(#g-cyan)",
      opacity: 0.9,
      stroke: "#334155",
      strokeWidth: 1.5,
    });
    slab(cx - w / 2, cy - h / 2 + 24, cx + w / 2, cy - h / 2 + 24, 1.2);
    labels.push({
      text: e.name,
      at: [cx, cy - h / 2 + 12],
      anchor: "middle",
    });
    (e.attrs ?? []).forEach((a, j) => {
      labels.push({
        text: a,
        at: [cx - w / 2 + 8, cy - h / 2 + 38 + j * 16],
        anchor: "start",
      });
    });
  });
  relations.forEach((r) => {
    const [x1, y1] = positions[r.from];
    const [x2, y2] = positions[r.to];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    shapes.push(slab(x1, y1, x2, y2, 1.6, "#64748b"));
    shapes.push({
      t: "path",
      d: `M ${x2 - (x2 - x1) * 0.06 - 5} ${y2 - (y2 - y1) * 0.06 - 4} L ${x2 - (x2 - x1) * 0.06} ${y2 - (y2 - y1) * 0.06} L ${x2 - (x2 - x1) * 0.06 + 5} ${y2 - (y2 - y1) * 0.06 - 4} Z`,
      fill: "#64748b",
    });
    labels.push({
      text: r.label,
      at: [mx, my - 8],
      anchor: "middle",
    });
  });
  return labeledFigure({
    width: 440,
    height: 300,
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Entity-relationship model — entities hold attributes; relationships link entities.",
  });
}

// ---------------------------------------------------------------------------
// Units 1-3 helpers: logic gates, truth tables, flowcharts
// ---------------------------------------------------------------------------

export type CsLogicGateKind =
  | "and"
  | "or"
  | "not"
  | "nand"
  | "nor"
  | "xor"
  | "xnor";

/**
 * Logic gate symbol (standard shapes) with labelled inputs and output.
 * Two-input gates draw inputs A (top) and B (bottom); `not` draws input A.
 * view = 300 x 160.
 */
export function aLevelCsLogicGate(
  kind: CsLogicGateKind,
  opts?: { caption?: string; inputLabels?: [string, string] },
): DiagramSpecInput {
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const cx = 150;
  const cy = 80;
  const inX = 55;
  const outX = 245;
  const twoInput = kind !== "not";

  if (twoInput) {
    shapes.push(slab(inX, cy - 24, cx - 36, cy - 24, 3));
    shapes.push(slab(inX, cy + 24, cx - 36, cy + 24, 3));
  } else {
    shapes.push(slab(inX, cy, cx - 50, cy, 3));
  }

  const gx = cx - 46;
  const gy = cy - 34;
  const gw = 78;
  const gh = 68;
  if (kind === "and" || kind === "nand") {
    shapes.push({
      t: "path",
      d: `M ${gx} ${gy} L ${gx + gw - gh / 2} ${gy} Q ${gx + gw} ${cy} ${gx + gw - gh / 2} ${gy + gh} L ${gx} ${gy + gh} Z`,
      fill: "url(#g-blue)",
      stroke: "#334155",
      strokeWidth: 3,
    });
  } else if (kind === "or" || kind === "nor") {
    shapes.push({
      t: "path",
      d: `M ${gx} ${cy} Q ${gx + 16} ${gy} ${gx + gw - gh / 2} ${gy} Q ${gx + gw} ${cy} ${gx + gw - gh / 2} ${gy + gh} Q ${gx + 16} ${gy + gh} ${gx} ${cy} Z`,
      fill: "url(#g-green)",
      stroke: "#334155",
      strokeWidth: 3,
    });
  } else if (kind === "xor" || kind === "xnor") {
    shapes.push({
      t: "path",
      d: `M ${gx - 14} ${cy - 26} Q ${gx - 2} ${cy} ${gx - 14} ${cy + 26}`,
      fill: "none",
      stroke: "#334155",
      strokeWidth: 3,
    });
    shapes.push({
      t: "path",
      d: `M ${gx} ${cy} Q ${gx + 16} ${gy} ${gx + gw - gh / 2} ${gy} Q ${gx + gw} ${cy} ${gx + gw - gh / 2} ${gy + gh} Q ${gx + 16} ${gy + gh} ${gx} ${cy} Z`,
      fill: "url(#g-amber)",
      stroke: "#334155",
      strokeWidth: 3,
    });
  } else {
    shapes.push({
      t: "path",
      d: `M ${gx} ${gy} L ${gx + gw} ${cy} L ${gx} ${gy + gh} Z`,
      fill: "url(#g-rose)",
      stroke: "#334155",
      strokeWidth: 3,
    });
  }

  const inverted: CsLogicGateKind[] = ["nand", "nor", "xnor", "not"];
  const bubbleX = gx + gw + 10;
  if (inverted.includes(kind)) {
    shapes.push({
      t: "circle",
      cx: bubbleX,
      cy,
      r: 9,
      fill: "#ffffff",
      stroke: "#334155",
      strokeWidth: 3,
    });
    shapes.push(slab(bubbleX + 9, cy, outX, cy, 3));
  } else {
    shapes.push(slab(gx + gw, cy, outX, cy, 3));
  }

  const inLabels = opts?.inputLabels ?? (["A", "B"] as [string, string]);
  if (twoInput) {
    labels.push({ text: inLabels[0], at: [inX, cy - 24], anchor: "middle", target: [gx, cy - 24] });
    labels.push({ text: inLabels[1], at: [inX, cy + 24], anchor: "middle", target: [gx, cy + 24] });
  } else {
    labels.push({ text: inLabels[0], at: [inX, cy], anchor: "middle", target: [gx, cy] });
  }
  labels.push({ text: kind.toUpperCase(), at: [cx, cy], anchor: "middle" });
  labels.push({ text: "output", at: [outX + 18, cy], anchor: "middle" });

  return labeledFigure({
    width: 300,
    height: 160,
    shapes,
    labels,
    caption:
      opts?.caption ??
      `${kind.toUpperCase()} gate — output is 1 only when the input condition holds.`,
  });
}

/**
 * Truth table / lookup table figure. `columns` e.g. ["A","B","A AND B"];
 * `rows` are arrays of cell strings (may contain $...$ LaTeX).
 */
export function aLevelCsTruthTable(
  columns: string[],
  rows: string[][],
  opts?: { title?: string; caption?: string },
): DiagramSpecInput {
  return acctTable(columns, rows, {
    title: opts?.title,
    caption: opts?.caption,
  });
}

/**
 * Algorithm flowchart from a list of steps. `decision: true` draws a
 * diamond; otherwise a process rectangle (Start/End/Stop get a darker fill).
 * Arrows connect consecutive steps.
 */
export function aLevelCsFlowchart(
  steps: { label: string; decision?: boolean }[],
  opts?: { caption?: string },
): DiagramSpecInput {
  const W = 360;
  const stepH = 60;
  const gap = 32;
  const H = steps.length * (stepH + gap) + 16;
  const shapes: LabShape[] = [];
  const labels: LabLabel[] = [];
  const cx = W / 2;

  steps.forEach((s, i) => {
    const y = 10 + i * (stepH + gap);
    const mid = y + stepH / 2;
    const terminal = /^(start|end|stop|input|output)/i.test(s.label);
    if (s.decision) {
      const dw = 110;
      const dh = stepH / 2 + 6;
      shapes.push({
        t: "path",
        d: `M ${cx} ${y} L ${cx + dw} ${mid} L ${cx} ${y + stepH} L ${cx - dw} ${mid} Z`,
        fill: "url(#g-amber)",
        stroke: "#334155",
        strokeWidth: 3,
      });
      labels.push({ text: s.label, at: [cx, mid], anchor: "middle" });
    } else {
      shapes.push({
        t: "rect",
        x: cx - 105,
        y,
        w: 210,
        h: stepH,
        rx: 10,
        fill: terminal ? "url(#g-slate)" : "url(#g-blue)",
        stroke: "#334155",
        strokeWidth: 2.5,
      });
      labels.push({ text: s.label, at: [cx, mid], anchor: "middle" });
    }
    if (i < steps.length - 1) {
      const nextY = y + stepH + gap;
      shapes.push(slab(cx, y + stepH + 3, cx, nextY - 9, 2.5));
      shapes.push({
        t: "path",
        d: `M ${cx - 6} ${nextY - 13} L ${cx} ${nextY - 5} L ${cx + 6} ${nextY - 13} Z`,
        fill: "#334155",
      });
    }
  });

  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption: opts?.caption ?? "Algorithm flowchart",
  });
}
