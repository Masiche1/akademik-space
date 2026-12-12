/**
 * Explainer validation.
 *
 * `parseExplainer` validates an unknown value against the canonical schema.
 * `explainerIssues` runs semantic checks a schema cannot express (unique
 * scene ids, beat cue bounds, fingerprint freshness).
 */
import { explainerSpec, type ExplainerSpec, type SceneSpec } from "./schema.ts";
import { lessonFingerprint } from "./fingerprint.ts";

export type ExplainerIssue = { scene?: string; message: string };

/** Parse + normalise an explainer spec (assigns default scene ids). */
export function parseExplainer(input: unknown): { ok: true; spec: ExplainerSpec } | { ok: false; error: string } {
  const result = explainerSpec.safeParse(input);
  if (!result.success) {
    return { ok: false, error: result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") };
  }
  const spec = result.data;
  spec.scenes.forEach((scene, i) => {
    if (!scene.id) scene.id = `scene-${i + 1}`;
  });
  return { ok: true, spec };
}

function diagramStepCount(scene: SceneSpec): number {
  const d = "diagram" in scene ? scene.diagram : undefined;
  if (d && "steps" in d && Array.isArray(d.steps)) return d.steps.length;
  return 0;
}

function listLength(scene: SceneSpec): number {
  switch (scene.kind) {
    case "summary":
      return scene.points.length;
    case "vocab":
      return scene.terms.length;
    case "concept":
      return scene.sections?.length ?? 0;
    default:
      return 0;
  }
}

/** Semantic checks beyond the schema. */
export function explainerIssues(spec: ExplainerSpec): ExplainerIssue[] {
  const issues: ExplainerIssue[] = [];
  const ids = new Set<string>();
  for (const scene of spec.scenes) {
    const id = scene.id ?? "?";
    if (ids.has(id)) issues.push({ scene: id, message: `Duplicate scene id "${id}".` });
    ids.add(id);

    const dSteps = diagramStepCount(scene);
    const items = listLength(scene);
    const wSteps = scene.kind === "steps" ? scene.steps.length : 0;

    scene.beats.forEach((beat, i) => {
      const where = `${id} beat ${i + 1}`;
      if (beat.diagramStep !== undefined && dSteps > 0 && beat.diagramStep > dSteps) {
        issues.push({ scene: id, message: `${where}: diagramStep ${beat.diagramStep} exceeds the diagram's ${dSteps} declared steps.` });
      }
      if (beat.workingStep !== undefined && wSteps > 0 && beat.workingStep > wSteps) {
        issues.push({ scene: id, message: `${where}: workingStep ${beat.workingStep} exceeds the scene's ${wSteps} worked steps.` });
      }
      if (beat.items !== undefined && items > 0 && beat.items > items) {
        issues.push({ scene: id, message: `${where}: items ${beat.items} exceeds the scene's ${items} list items.` });
      }
      if (beat.items !== undefined && items === 0) {
        issues.push({ scene: id, message: `${where}: items cue set but the scene has no revealable list.` });
      }
    });
  }
  if (spec.scenes.length < 1) issues.push({ message: "An explainer needs at least 1 scene." });
  return issues;
}

/**
 * Validate a lesson's embedded explainer end-to-end.
 * Returns issues; empty array means the explainer is valid and fresh.
 */
export function lessonExplainerIssues(lesson: {
  explainer?: unknown;
  [key: string]: unknown;
}): ExplainerIssue[] {
  if (!lesson.explainer) return [];
  const parsed = parseExplainer(lesson.explainer);
  if (!parsed.ok) return [{ message: `Explainer failed schema validation: ${parsed.error}` }];
  const issues = explainerIssues(parsed.spec);
  if (parsed.spec.sourceHash && lessonFingerprint(lesson) !== parsed.spec.sourceHash) {
    issues.push({
      message:
        "Explainer is stale — the lesson content changed since it was generated. " +
        "Regenerate the explainer and update sourceHash.",
    });
  }
  return issues;
}

export type { ExplainerSpec, SceneSpec };
