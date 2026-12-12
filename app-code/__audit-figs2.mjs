import fs from "node:fs";
import path from "node:path";
const root = "C:/Users/HP/Desktop/Akademik Space/app-code/src/content/courses";
for (const c of ["edx-chemistry-y10", "edx-chemistry-y11"]) {
  const d = path.join(root, c);
  for (const u of fs.readdirSync(d).filter((x) => x.startsWith("unit-")).sort()) {
    for (const f of fs.readdirSync(path.join(d, u)).filter((x) => x.endsWith(".ts") && x !== "index.ts").sort()) {
      const p = path.join(d, u, f);
      const lines = fs.readFileSync(p, "utf8").split("\n");
      const missing = [];
      for (let i = 0; i < lines.length; i++) {
        if (/^\s*heading:/.test(lines[i])) {
          // section object: look ahead until 'body:' for a figure: line
          let hasFig = false;
          for (let j = i + 1; j < Math.min(i + 8, lines.length); j++) {
            if (/body:/.test(lines[j])) break;
            if (/figure:/.test(lines[j])) hasFig = true;
          }
          if (!hasFig) missing.push(`sec@${i + 1}:${lines[i].trim().slice(0, 60)}`);
        }
        if (/^\s*workedExample:\s*\{/.test(lines[i])) {
          let hasFig = false;
          for (let j = i + 1; j < Math.min(i + 12, lines.length); j++) {
            if (/solution:/.test(lines[j])) break;
            if (/figure:/.test(lines[j])) hasFig = true;
          }
          if (!hasFig) missing.push(`we@${i + 1}`);
        }
      }
      if (missing.length) console.log(`${c}/${u}/${f} MISSING ${missing.length}: ${missing.join(" | ")}`);
    }
  }
}
console.log("done");
