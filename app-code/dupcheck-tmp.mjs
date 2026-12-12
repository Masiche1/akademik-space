import fs from "fs";
import path from "path";
const courses = process.argv.slice(2);
for (const c of courses) {
  const seen = new Map();
  const dups = [];
  function walk(d) {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      const s = fs.statSync(p);
      if (s.isDirectory()) walk(p);
      else if (f.endsWith(".ts")) {
        const t = fs.readFileSync(p, "utf8");
        for (const m of t.matchAll(/\bid: "(ed[^"]+)"/g)) {
          if (seen.has(m[1])) dups.push(m[1] + " in " + p + " & " + seen.get(m[1]));
          else seen.set(m[1], p);
        }
      }
    }
  }
  walk("src/content/courses/" + c);
  console.log(c + ": " + seen.size + " ids, " + dups.length + " dups");
  dups.slice(0, 10).forEach((d) => console.log("   ", d));
}
