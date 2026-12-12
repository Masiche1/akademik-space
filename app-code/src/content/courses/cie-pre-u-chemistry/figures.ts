import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for CIE Pre-U Chemistry (9791).
 *
 * Re-exports the CIE IGCSE Chemistry (0654) figure factories — the same
 * diagram kinds (labeled, geometry, process, table, graph) cover the
 * Pre-U syllabus. Import in lessons via `from "../figures.ts"`.
 *
 * Labeled-kind label text is plain text — use unicode subscripts (H₂O, CO₂,
 * Al₂O₃) rather than $...$ LaTeX. Geometry label text may use $...$ LaTeX.
 */
export * from "../cie-igcse-chemistry/figures.ts";

export type { DiagramSpecInput };
