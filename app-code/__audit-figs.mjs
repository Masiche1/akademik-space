import fs from "node:fs";
import path from "node:path";
const root = "C:/Users/HP/Desktop/Akademik Space/app-code/src/content/courses";
for (const c of ["edx-chemistry-y10", "edx-chemistry-y11"]) {
  const d = path.join(root, c);
  for (const u of fs.readdirSync(d).filter((x) => x.startsWith("unit-")).sort()) {
    for (const f of fs.readdirSync(path.join(d, u)).filter((x) => x.endsWith(".ts") && x !== "index.ts").sort()) {
      const s = fs.readFileSync(path.join(d, u, f), "utf8");
      const figs = (s.match(/figure:\s/g) || []).length;
      const sec = (s.match(/heading:\s/g) || []).length;
      const we = (s.match(/workedExample:\s*\{/g) || []).length;
      const resp = (s.match(/response:\s*"/g) || []).length;
      const lastQ = [...s.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]).slice(-5).join(",");
      console.log(`${c} ${u}/${f} figs=${figs} headings=${sec} we=${we} resp=${resp} lastIds=${lastQ}`);
    }
  }
}
