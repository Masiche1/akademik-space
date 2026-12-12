import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for CIE O Level Chemistry (5070).
 *
 * The O Level syllabus overlaps heavily with IGCSE Chemistry, so this module
 * re-exports the full IGCSE figure factory set (labeled apparatus, particle
 * diagrams, graphs, energy profiles, process tables) and adds any
 * O-Level-specific factories below. Lesson files should import from
 * "../figures.ts" only.
 */
export * from "../cie-igcse-chemistry/figures.ts";
export type { ChemLabel, ChemShape } from "../cie-igcse-chemistry/figures.ts";

// ---------------------------------------------------------------------------
// O-Level-specific factories (uniquely named — do not clash with IGCSE names)
// ---------------------------------------------------------------------------

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type Shape = LabeledSpec["shapes"][number];
type ChemLabelT = LabeledSpec["labels"][number];

import {
  CHEM_FILL,
  INK,
  sCircle,
  sEllipse,
  sLine,
  sPath,
  sRect,
  labeledFigure,
} from "../cie-igcse-chemistry/figures.ts";

/** Deterministic pseudo-random helper (mirrors the IGCSE figures helper). */
function oPrand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
