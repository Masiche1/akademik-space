import { describe, expect, it } from "vitest";
import {
  BANK_COURSES,
  COURSES,
  US_COURSES,
  countQuestions,
  getQuestion,
} from "./catalog.ts";
import { curriculumForCourse } from "./curricula.ts";
import { searchCatalog } from "./search.ts";

describe("shared practice bank", () => {
  it("contains the Difference of Squares question bank", () => {
    const bank = BANK_COURSES.find((c) => c.id === "shared-practice-bank");
    expect(bank).toBeDefined();
    expect(countQuestions(bank!)).toBe(7410);
    expect(US_COURSES.some((c) => c.id === "shared-practice-bank")).toBe(false);
    expect(curriculumForCourse("shared-practice-bank")).toBeUndefined();
  });

  it("resolves bank questions for practice and teacher sets", () => {
    const loc = getQuestion("bank-dos-hcf-q06");
    expect(loc?.course.id).toBe("shared-practice-bank");
    expect(loc?.concept.id).toBe("bank-dos-common-factor");
    expect(loc?.question.stem).toContain("3x^2-48");
  });
});

describe("global search", () => {
  it("finds bank questions by expression", () => {
    const results = searchCatalog("3x^2-48");
    expect(results[0]?.kind).toBe("question");
    expect(results[0]?.id).toBe("bank-dos-hcf-q06");
    expect(results[0]?.href).toBe("/practice/bank-dos-hcf-q06");
  });

  it("finds concepts, lessons and courses", () => {
    const concept = searchCatalog("difference of squares identity").find(
      (r) => r.kind === "concept",
    );
    expect(concept?.id).toBe("bank-dos-core");

    const lesson = searchCatalog("repeated differences of squares").find(
      (r) => r.kind === "lesson",
    );
    expect(lesson?.id).toBe("bank-u1-dos-core");

    const course = searchCatalog("shared practice bank").find(
      (r) => r.kind === "course",
    );
    expect(course?.id).toBe("shared-practice-bank");
  });

  it("searches across the whole catalog", () => {
    const results = searchCatalog("domain of g(x)");
    expect(
      results.some(
        (r) => r.kind === "question" && r.href.startsWith("/practice/"),
      ),
    ).toBe(true);
    expect(COURSES.length).toBeGreaterThan(0);
  });
});
