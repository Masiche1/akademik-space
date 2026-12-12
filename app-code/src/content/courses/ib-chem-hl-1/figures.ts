import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for IB Chemistry HL (first year, units 1-3).
 *
 * Re-exports the CIE IGCSE Chemistry (0654) figure factories — particle,
 * bonding, apparatus, titration/energy-profile and gas-law graphs apply
 * directly to IB content — plus the table/process/graph factories they
 * re-export from cie-igcse-accounting and cie-igcse-maths.
 *
 * Labeled-kind label text is plain text — use unicode subscripts (H₂O, CO₂,
 * SO₄²⁻) rather than $...$ LaTeX. Geometry label text may use $...$ LaTeX.
 *
 * Conventions:
 *  - `labeled` shapes only support t:"rect" | "circle" | "ellipse" | "path"
 *    | "line". For polygons use a path with d:"M x y L x y Z".
 *  - `acctTable` rows are arrays of arrays (header row first).
 *  - `processFigure` stages take `subtitle:` (mapped to `detail` internally).
 *  - `compareTables` takes exactly two panels.
 *  - KaTeX: never put ^ inside \text{} — write \text{K}^+ instead of
 *    \text{K^+}; double backslash for commands starting with b/f/n/r/t/v/u/x.
 */
export * from "../cie-igcse-chemistry/figures.ts";

export type { DiagramSpecInput };

// ---------------------------------------------------------------------------
// IB Chemistry HL specific figures
// ---------------------------------------------------------------------------

import {
  CHEM_FILL,
  INK,
  labeledFigure,
  sLine,
  sRect,
} from "../cie-igcse-chemistry/figures.ts";
import type {
  ChemLabel,
  ChemShape,
} from "../cie-igcse-chemistry/figures.ts";

type GeoSpecLocal = Extract<DiagramSpecInput, { kind: "geometry" }>;
type GeoElementLocal = GeoSpecLocal["elements"][number];

/**
 * Generic vertical bar chart (labeled kind). Used for PES spectra
 * (height = electrons per subshell) and successive ionization energies
 * (height = kJ mol⁻¹). `note` renders above each bar, `label` below it.
 */
export function ibChemHlBarFigure(opts: {
  bars: { label: string; value: number; note?: string }[];
  yLabel?: string;
  xLabel?: string;
  caption?: string;
}): DiagramSpecInput {
  const W = 480;
  const H = 300;
  const n = opts.bars.length;
  const maxV = Math.max(...opts.bars.map((b) => b.value), 1);
  const baseY = H - 56;
  const maxH = baseY - 34;
  const slot = (W - 70) / n;
  const shapes: ChemShape[] = [];
  const labels: ChemLabel[] = [];
  opts.bars.forEach((b, i) => {
    const h = (b.value / maxV) * maxH;
    const x = 45 + i * slot + slot * 0.16;
    const w = slot * 0.68;
    shapes.push(
      sRect(x, baseY - h, w, h, {
        fill: CHEM_FILL.blue,
        stroke: "#1d4ed8",
        strokeWidth: 1.5,
      }),
    );
    labels.push({
      text: b.label,
      at: [x + w / 2, baseY + 16],
      anchor: "middle",
    });
    if (b.note)
      labels.push({
        text: b.note,
        at: [x + w / 2, baseY - h - 8],
        anchor: "middle",
      });
  });
  shapes.push(sLine(38, baseY, W - 14, baseY, { stroke: INK, strokeWidth: 2 }));
  shapes.push(sLine(38, baseY, 38, 24, { stroke: INK, strokeWidth: 2 }));
  labels.push({ text: opts.yLabel ?? "value", at: [14, 30] });
  if (opts.xLabel)
    labels.push({ text: opts.xLabel, at: [W / 2, H - 6], anchor: "middle" });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption: opts.caption,
  });
}

/**
 * Orbital box diagram: each row is a subshell; each box is one orbital
 * containing spin arrows as plain text ("↑", "↓", "↑↓", "↑ ↑" style).
 * Use unicode arrows — label text is plain text, not LaTeX.
 */
export function ibChemHlOrbitalFigure(opts: {
  rows: { label: string; boxes: string[] }[];
  caption?: string;
}): DiagramSpecInput {
  const W = 420;
  const rowH = 44;
  const H = 30 + opts.rows.length * rowH + 14;
  const shapes: ChemShape[] = [];
  const labels: ChemLabel[] = [];
  opts.rows.forEach((row, r) => {
    const y = 18 + r * rowH;
    labels.push({ text: row.label, at: [34, y + 16], anchor: "middle" });
    row.boxes.forEach((content, b) => {
      const x = 70 + b * 66;
      shapes.push(
        sRect(x, y, 58, 30, {
          fill: "#f8fafc",
          stroke: INK,
          strokeWidth: 1.5,
        }),
      );
      if (content)
        labels.push({
          text: content,
          at: [x + 29, y + 20],
          anchor: "middle",
        });
    });
  });
  return labeledFigure({
    width: W,
    height: H,
    shapes,
    labels,
    caption:
      opts.caption ??
      "Orbital diagram: each box is one orbital; arrows show electron spin (Hund's rule applies within a subshell).",
  });
}

/**
 * Subshell energy diagram (geometry kind, y up): horizontal levels ordered
 * by filling/energy — 1s lowest, then 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s…
 */
export function ibChemHlSubshellEnergyFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const levels: [number, string][] = [
    [0.8, "1s"],
    [1.6, "2s"],
    [2.4, "2p"],
    [3.4, "3s"],
    [4.2, "3p"],
    [5.2, "4s"],
    [6.0, "3d"],
    [7.0, "4p"],
    [8.0, "5s"],
    [8.8, "4d"],
    [9.6, "5p"],
  ];
  const elements: GeoElementLocal[] = [];
  for (const [y, s] of levels) {
    elements.push({ t: "segment", from: [0, y], to: [10.2, y], dashed: true });
    elements.push({
      t: "label",
      at: [10.5, y],
      text: `$${s}$`,
      offset: [0.3, 0],
    });
  }
  elements.push({ t: "label", at: [-0.4, 10.2], text: "energy" });
  elements.push({
    t: "label",
    at: [0.2, 10.2],
    text: "filling order",
    offset: [1.2, 0],
  });
  return {
    kind: "geometry",
    view: { x: [-1.6, 12.6], y: [-1.2, 11.2] },
    grid: false,
    axes: false,
    elements,
    caption:
      opts?.caption ??
      "Subshell energies increase in aufbau (filling) order: $1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s \\ldots$",
  };
}
