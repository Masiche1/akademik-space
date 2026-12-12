import { diagramSpec } from "./src/explainer/schema.ts";

const courses = ["us-science-prek", "us-science-g0", "us-science-g1", "us-science-g2"];

function collectFigures(value, path, out) {
  if (Array.isArray(value)) {
    value.forEach((v, i) => collectFigures(v, `${path}[${i}]`, out));
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "figure" && v !== undefined) out.push([`${path}.${k}`, v]);
      else collectFigures(v, `${path}.${k}`, out);
    }
  }
}

let fails = 0;
for (const c of courses) {
  for (let u = 1; u <= 8; u++) {
    const mod = await import(`./src/content/courses/${c}/unit-${u}/index.ts`);
    const unit = mod[`unit${u}`];
    const errs = [];
    // every section + workedExample must have a figure
    for (const lesson of unit.lessons) {
      for (const con of lesson.concepts) {
        for (const s of con.lesson?.sections ?? []) {
          if (!s.figure) errs.push(`${lesson.id}: section "${s.heading}" missing figure`);
        }
        if (con.lesson?.workedExample && !con.lesson.workedExample.figure)
          errs.push(`${lesson.id}: workedExample missing figure`);
        // last question of last concept must have a figure
        const qs = con.questions ?? [];
        if (qs.length && con === lesson.concepts[lesson.concepts.length - 1]) {
          const last = qs[qs.length - 1];
          if (!last.figure) errs.push(`${lesson.id}: last question ${last.id} missing figure`);
        }
      }
    }
    // all figures must parse
    const figs = [];
    collectFigures(unit, "unit", figs);
    for (const [p, fig] of figs) {
      const r = diagramSpec.safeParse(fig);
      if (!r.success)
        errs.push(`${p}: ${r.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
    }
    // duplicate question ids
    const ids = unit.lessons.flatMap((l) => l.concepts.flatMap((c2) => c2.questions.map((q) => q.id)));
    const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
    for (const d of new Set(dup)) errs.push(`duplicate id ${d}`);
    if (errs.length) {
      fails++;
      console.log(`FAIL ${c} unit-${u}:`);
      errs.slice(0, 10).forEach((e) => console.log("   ", e));
    } else {
      console.log(`ok   ${c} unit-${u} (${figs.length} figures)`);
    }
  }
}
console.log(fails ? `\n${fails} units failed` : "\nALL UNITS VALID");
