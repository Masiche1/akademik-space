import { COURSES, firstQuestionId, plainPreview } from "./catalog.ts";
import type { Concept, Course, Lesson, Question, Unit } from "./types.ts";

export type SearchResultKind = "course" | "unit" | "lesson" | "concept" | "question";

export type SearchResult = {
  kind: SearchResultKind;
  id: string;
  title: string;
  context: string;
  href: string;
  snippet?: string;
  detail?: string;
};

type SearchDoc = SearchResult & {
  titleText: string;
  contextText: string;
  bodyText: string;
  extraText: string;
};

const KIND_ORDER: Record<SearchResultKind, number> = {
  question: 0,
  concept: 1,
  lesson: 2,
  unit: 3,
  course: 4,
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/\$\$?/g, " ")
    .replace(/\\[a-zA-Z]+/g, " ")
    .replace(/[^a-z0-9^_+\-*/=().,;:'"[\]{}\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function questionHref(question: Question): string {
  return `/practice/${question.id}`;
}

function conceptHref(concept: Concept): string {
  return `/practice/${firstQuestionId(concept) ?? ""}`;
}

function lessonHref(lesson: Lesson): string {
  const question = lesson.concepts.flatMap((c) => c.questions)[0];
  return question ? `/practice/${question.id}` : "";
}

function conceptContext(course: Course, lesson: Lesson, concept?: Concept): string {
  return [course.title, `Lesson ${lesson.code} ${lesson.title}`, concept?.title].filter(Boolean).join(" / ");
}

function questionBody(question: Question): string {
  return [
    question.stem,
    ...(question.parts ?? []).map((p) => p.prompt),
    ...(question.response.type === "mcq" ? question.response.choices.map((c) => c.text) : []),
    question.extract?.title,
    question.extract?.author,
    question.extract?.source,
  ]
    .filter(Boolean)
    .join("\n");
}

function conceptBody(concept: Concept): string {
  return [
    concept.title,
    concept.skill,
    ...concept.lesson.sections.flatMap((s) => [s.heading, s.body]),
    ...(concept.lesson.keyFormulas ?? []).flatMap((f) => [f.name, f.statement]),
    concept.lesson.workedExample?.problem,
    concept.lesson.workedExample?.solution,
  ]
    .filter(Boolean)
    .join("\n");
}

function lessonBody(lesson: Lesson): string {
  return [
    lesson.goal,
    ...lesson.standards,
    ...lesson.vocabulary.flatMap((v) => [v.term, v.definition]),
    ...lesson.concepts.map(conceptBody),
    ...(lesson.notes ?? []).flatMap((n) => [n.title, n.summary ?? "", ...n.sections.flatMap((s) => [s.heading, s.body])]),
  ]
    .filter(Boolean)
    .join("\n");
}

function makeDoc(
  result: SearchResult,
  fields: { title?: string; context?: string; body?: string; extra?: string },
): SearchDoc {
  return {
    ...result,
    titleText: normalize(fields.title ?? result.title),
    contextText: normalize(fields.context ?? result.context),
    bodyText: normalize(fields.body ?? ""),
    extraText: normalize(fields.extra ?? ""),
  };
}

export function createSearchIndex(courses: Course[]): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const course of courses) {
    const courseExtra = [
      course.grade,
      course.framework,
      course.ib ? `${course.ib.subject} ${course.ib.level}` : "",
      course.edexcel ? `${course.edexcel.stage} year ${course.edexcel.year}` : "",
      course.us ? `grade ${course.us.grade}` : "",
      course.bank?.pathways.join(" "),
      course.bank?.levels.join(" "),
    ].filter(Boolean).join(" ");
    docs.push(makeDoc(
      {
        kind: "course",
        id: course.id,
        title: course.title,
        context: `${course.grade} / ${course.framework}`,
        href: `/courses/${course.id}`,
        snippet: plainPreview(course.description),
      },
      { title: [course.title, course.shortTitle ?? ""].filter(Boolean).join(" "), body: course.description, extra: courseExtra },
    ));

    for (const unit of course.units) {
      docs.push(makeDoc(
        {
          kind: "unit",
          id: unit.id,
          title: `Unit ${unit.code}: ${unit.title}`,
          context: course.title,
          href: `/courses/${course.id}`,
          snippet: plainPreview(unit.description),
        },
        { title: `${unit.code} ${unit.title}`, context: course.title, body: unit.description },
      ));

      for (const lesson of unit.lessons) {
        docs.push(makeDoc(
          {
            kind: "lesson",
            id: lesson.id,
            title: `Lesson ${lesson.code}: ${lesson.title}`,
            context: `${course.title} / Unit ${unit.code}: ${unit.title}`,
            href: lessonHref(lesson) || `/courses/${course.id}`,
            snippet: plainPreview(lesson.goal),
          },
          { title: `${lesson.code} ${lesson.title}`, context: course.title, body: lessonBody(lesson) },
        ));

        for (const concept of lesson.concepts) {
          docs.push(makeDoc(
            {
              kind: "concept",
              id: concept.id,
              title: concept.title,
              context: conceptContext(course, lesson, concept),
              href: conceptHref(concept),
              snippet: plainPreview(concept.skill),
              detail: `${concept.questions.length} questions`,
            },
            { title: concept.title, context: course.title, body: conceptBody(concept) },
          ));

          for (const question of concept.questions) {
            docs.push(makeDoc(
              {
                kind: "question",
                id: question.id,
                title: plainPreview(question.stem, 90),
                context: conceptContext(course, lesson, concept),
                href: questionHref(question),
                snippet: plainPreview(questionBody(question), 140),
                detail: `${question.totalMarks} marks / ${question.difficulty}`,
              },
              { title: question.stem, context: course.title, body: questionBody(question) },
            ));
          }
        }
      }
    }
  }

  return docs;
}

let defaultIndex: SearchDoc[] | undefined;

function getDefaultIndex(): SearchDoc[] {
  defaultIndex ??= createSearchIndex(COURSES);
  return defaultIndex;
}

export function searchCatalog(query: string, courses?: Course[]): SearchResult[] {
  const q = normalize(query);
  if (!q) return [];
  const terms = q.split(" ").filter(Boolean);
  const docs = courses ? createSearchIndex(courses) : getDefaultIndex();
  const results: (SearchResult & { score: number })[] = [];

  for (const doc of docs) {
    let score = 0;
    let matched = true;
    for (const term of terms) {
      let termScore = 0;
      if (doc.titleText.includes(term)) termScore += 12;
      if (doc.contextText.includes(term)) termScore += 5;
      if (doc.bodyText.includes(term)) termScore += 3;
      if (doc.extraText.includes(term)) termScore += 2;
      if (termScore === 0) {
        matched = false;
        break;
      }
      score += termScore;
    }
    if (!matched) continue;
    if (doc.titleText.includes(q)) score += 30;
    results.push({ ...doc, score });
  }

  return results
    .sort((a, b) => b.score - a.score || KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.title.localeCompare(b.title))
    .map(({ score: _score, titleText: _t, contextText: _c, bodyText: _b, extraText: _e, ...result }) => result);
}
