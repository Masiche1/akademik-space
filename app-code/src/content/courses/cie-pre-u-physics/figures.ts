import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for Cambridge Pre-U Physics (9792).
 *
 * The Pre-U syllabus covers the same diagram domains as IGCSE (mechanics,
 * waves, electromagnetism, thermodynamics, quantum physics, relativity and
 * astrophysics), so we reuse the full IGCSE factory library.
 */
export * from "../cie-igcse-physics/figures.ts";

export type { DiagramSpecInput };
