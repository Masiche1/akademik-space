import katex from "katex";
import { unit7 } from "./src/content/courses/shared-practice-bank/unit-7/index.ts";
import { diagramSpec } from "./src/explainer/schema.ts";

const MATH = /\$\$([\s\S]+?)\$\$|(?<!\\)\$((?:\\\$|[^$])+?)\$/g;
function lt(value: unknown, key = "root"): string[] {
  const out: string[] = [];
  if (typeof value === "string") {
    const segs =
      key === "working"
        ? [value]
        : [...value.matchAll(MATH)].map((m) => m[1] ?? m[2] ?? "");
    for (const tex of segs) {
      try {
        katex.renderToString(tex, { throwOnError: true, strict: "ignore" });
      } catch (e) {
        out.push(`${key}: ${tex} -> ${(e as Error).message}`);
      }
      if (/[\t\f\v\b\r]/.test(tex))
        out.push(`${key}: control char in ${JSON.stringify(tex)}`);
    }
  } else if (Array.isArray(value)) {
    for (const v of value) out.push(...lt(v, key));
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) out.push(...lt(v, k));
  }
  return out;
}
function figs(value: unknown, path: string, out: [string, unknown][]): void {
  if (Array.isArray(value))
    value.forEach((v, i) => figs(v, `${path}[${i}]`, out));
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) {
      if (k === "figure" && v !== undefined) out.push([`${path}.${k}`, v]);
      else figs(v, `${path}.${k}`, out);
    }
}
function qErrs(q: any): string[] {
  const errs: string[] = [];
  const sm = q.markscheme.steps.reduce((s: number, st: any) => s + st.marks, 0);
  if (sm !== q.totalMarks)
    errs.push(`${q.id}: steps ${sm} != total ${q.totalMarks}`);
  if (q.markscheme.principles.length === 0)
    errs.push(`${q.id}: no principles`);
  if (q.parts) {
    const ps = q.parts.reduce((s: number, p: any) => s + p.marks, 0);
    if (ps !== q.totalMarks)
      errs.push(`${q.id}: parts ${ps} != total ${q.totalMarks}`);
    for (const p of q.parts) {
      const m = q.markscheme.steps
        .filter((s: any) => s.part === p.label)
        .reduce((s: number, st: any) => s + st.marks, 0);
      if (m !== p.marks)
        errs.push(`${q.id}: part ${p.label} steps ${m} != ${p.marks}`);
    }
  }
  return errs;
}

const units = (unit7 as any).units ?? [unit7];
const allQs: any[] = [];
const allFigs: [string, unknown][] = [];
for (const u of units)
  for (const l of u.lessons)
    for (const c of l.concepts) allQs.push(...c.questions);
const ids = allQs.map((q) => q.id);
const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
for (const u of units) figs(u, u.id, allFigs);
const errs: string[] = [...new Set(dupes.map((d) => `dup ${d}`))];
for (const u of units) errs.push(...lt(u));
for (const [p, f] of allFigs) {
  const r = diagramSpec.safeParse(f);
  if (!r.success)
    errs.push(`${p}: ${r.error.issues.map((i) => i.message).join(";")}`);
}
for (const q of allQs) errs.push(...qErrs(q));
console.log(
  "questions:",
  allQs.length,
  "figs:",
  allFigs.length,
  "errors:",
  errs.length,
);
for (const e of errs.slice(0, 60)) console.log(e);
