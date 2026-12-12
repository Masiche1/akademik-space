import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for IB Chemistry HL (second year, units 4-6).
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
