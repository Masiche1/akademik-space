import { describe, expect, it } from "vitest";
import type { Unit } from "../content/types.ts";
import { lessonExplainerIssues, parseExplainer } from "./validate.ts";
import { lessonFingerprint } from "./fingerprint.ts";
import { explainerSpec } from "./schema.ts";

// Picks up every unit automatically — same glob as units.test.ts.
const modules = import.meta.glob<Record<string, unknown>>("../content/courses/*/*/index.ts", { eager: true });

function isUnit(value: unknown): value is Unit {
  return typeof value === "object" && value !== null && "lessons" in value && "code" in value;
}

const lessons = Object.values(modules)
  .flatMap((mod) => Object.values(mod).filter(isUnit))
  .flatMap((unit) => unit.lessons);

const withExplainers = lessons.filter((l) => l.explainer !== undefined);

describe("explainer engine", () => {
  it("finds lessons", () => {
    expect(lessons.length).toBeGreaterThan(0);
  });

  it("schema parses a minimal spec", () => {
    const result = explainerSpec.safeParse({
      scenes: [
        { kind: "intro", title: "T", beats: [{ narration: "Hello." }] },
        { kind: "summary", points: ["Done."], beats: [{ narration: "Bye." }] },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("schema parses an image diagram with hotspots", () => {
    const result = explainerSpec.safeParse({
      scenes: [
        {
          kind: "diagram",
          diagram: {
            kind: "image",
            src: "/explainer-assets/demo/heart.png",
            view: { width: 800, height: 600 },
            alt: "Diagram of the human heart",
            hotspots: [
              { text: "Left ventricle", at: [0.62, 0.55], step: 1 },
              { text: "$PAO_2$", at: [0.3, 0.4], labelAt: [0.15, 0.2] },
            ],
            steps: [{ title: "Label the parts" }],
          },
          beats: [{ narration: "Look at the heart.", diagramStep: 1 }],
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("fingerprint is stable and content-sensitive", () => {
    const a = { id: "l1", title: "T", concepts: [{ id: "c", lesson: { sections: [{ heading: "h", body: "b" }] } }] };
    expect(lessonFingerprint(a)).toBe(lessonFingerprint({ ...a }));
    expect(lessonFingerprint(a)).not.toBe(
      lessonFingerprint({ ...a, concepts: [{ id: "c", lesson: { sections: [{ heading: "h", body: "changed" }] } }] }),
    );
    // The explainer field itself must not affect the fingerprint.
    expect(lessonFingerprint({ ...a, explainer: { scenes: [] } })).toBe(lessonFingerprint(a));
  });

  it.each(withExplainers.map((l) => [l.id, l] as const))("%s explainer is valid and fresh", (_id, lesson) => {
    const issues = lessonExplainerIssues(lesson);
    expect(issues).toEqual([]);
  });

  it("parseExplainer assigns scene ids", () => {
    const parsed = parseExplainer({
      scenes: [
        { kind: "intro", beats: [{ narration: "One." }] },
        { kind: "summary", points: ["x"], beats: [{ narration: "Two." }] },
      ],
    });
    expect(parsed.ok).toBe(true);
    if (parsed.ok) expect(parsed.spec.scenes.map((s) => s.id)).toEqual(["scene-1", "scene-2"]);
  });
});
