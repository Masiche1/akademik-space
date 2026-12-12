import { describe, it } from "vitest";
import { cieIgcseComputerScience } from "./courses/cie-igcse-computer-science/index.ts";
import { cieALevelComputerScience } from "./courses/cie-a-level-computer-science/index.ts";
import { cieOLevelComputerScience } from "./courses/cie-o-level-computer-science/index.ts";

const courses = [
  ["igcse", cieIgcseComputerScience],
  ["alevel", cieALevelComputerScience],
  ["olevel", cieOLevelComputerScience],
] as const;

describe("cs audit", () => {
  it("reports missing figures", () => {
    for (const [name, course] of courses) {
      for (const unit of course.units) {
        for (const lesson of unit.lessons) {
          for (const concept of lesson.concepts) {
            const missingSections = lessonSections(concept).filter((s) => !s.figure);
            const we = concept.lesson.workedExample;
            const missingWe = we && !we.figure;
            if (missingSections.length || missingWe) {
              console.log(
                `${name} ${lesson.id} ${concept.id}: missing sections=${missingSections.map((s) => s.heading).join("|")} workedExample=${!!missingWe}`,
              );
            }
          }
        }
      }
    }
  });
});

function lessonSections(concept: { lesson: { sections: unknown[] } }): { heading: string; figure?: unknown }[] {
  return concept.lesson.sections as { heading: string; figure?: unknown }[];
}
