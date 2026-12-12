import fs from "node:fs";
import path from "node:path";
const base = "src/content/courses";
for (const course of ["ib-phys-sl-1", "ib-phys-sl-2"]) {
  const cdir = path.join(base, course);
  for (const u of fs.readdirSync(cdir).filter((d) => d.startsWith("unit-"))) {
    for (const f of fs.readdirSync(path.join(cdir, u)).filter((f) => f.endsWith(".ts"))) {
      const p = path.join(cdir, u, f);
      const src = fs.readFileSync(p, "utf8");
      const cids = [...src.matchAll(/^ {4}id: "([^"]+)",$/gm)].map((m) => m[1]);
      const qids = [...src.matchAll(/id: "(physsl-u\d-[a-z-]+-q\d+)"/g)].map((m) => m[1]);
      const prefixes = [...new Set(qids.map((q) => q.replace(/-q\d+$/, "")))];
      const lastIds = prefixes.map((pre) => {
        const arr = qids.filter((q) => q.startsWith(pre + "-q"));
        return arr[arr.length - 1];
      });
      const respTypes = [...new Set([...src.matchAll(/type: "(mcq|numeric|open)"/g)].map((m) => m[1]))].join(",");
      const hasFig = (src.match(/figure:/g) || []).length;
      const hasNotes = /notes:/.test(src.slice(-600));
      console.log(p.split(path.sep).join("/"));
      console.log("  concepts:", cids.join(" | "));
      console.log("  prefixes:", prefixes.join(" | "), "| lastQ:", lastIds.join(","), "| resp:", respTypes, "| figs:", hasFig, "| notesTail:", hasNotes);
    }
  }
}
