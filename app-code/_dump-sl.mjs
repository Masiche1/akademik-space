import fs from "node:fs";
import path from "node:path";
const base = "src/content/courses";
const out = [];
for (const course of ["ib-phys-sl-1", "ib-phys-sl-2"]) {
  const cdir = path.join(base, course);
  for (const u of fs.readdirSync(cdir).filter((d) => d.startsWith("unit-"))) {
    for (const f of fs.readdirSync(path.join(cdir, u)).filter((f) => f.endsWith(".ts"))) {
      const p = path.join(cdir, u, f);
      const src = fs.readFileSync(p, "utf8");
      out.push("\n===== " + p.split(path.sep).join("/") + " =====");
      // split into concept blocks by '      id: "physsl' at 6 spaces
      const blocks = src.split(/\n(?= {6}id: "physsl)/);
      for (const b of blocks) {
        if (!b.includes('id: "physsl')) continue;
        const cid = (b.match(/id: "([^"]+)"/) || [])[1];
        out.push("-- CONCEPT " + cid);
        for (const m of b.matchAll(/heading: "([^"]+)"/g)) out.push("   SEC: " + m[1]);
        for (const m of b.matchAll(/problem:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g))
          out.push("   WORKED: " + m[1].slice(0, 140));
        // questions: id + stem first line + response type + totalMarks
        for (const m of b.matchAll(/\{\s*\n\s*id: "(physsl[^"]+)"[\s\S]*?stem: "((?:[^"\\]|\\.)*)"[\s\S]*?response: \{\s*type: "(\w+)"/g)) {
          out.push(`   Q ${m[1]} [${m[3]}] ${m[2].slice(0, 110)}`);
        }
      }
    }
  }
}
fs.writeFileSync("_sl-dump.txt", out.join("\n"));
console.log("wrote", out.length, "lines");
