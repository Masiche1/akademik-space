import fs from "node:fs";
import path from "node:path";
import prettier from "prettier";

const DIRS = ["src/content/courses/us-math-g3", "src/content/courses/us-math-g5"];
const files = [];
for (const d of DIRS) {
  for (const u of fs.readdirSync(d)) {
    const ud = path.join(d, u);
    if (!fs.statSync(ud).isDirectory()) continue;
    for (const f of fs.readdirSync(ud)) {
      if (f.endsWith(".ts")) files.push(path.join(ud, f));
    }
  }
}
let changed = 0;
for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  const out = await prettier.format(src, { parser: "typescript" });
  if (out !== src) {
    fs.writeFileSync(f, out);
    changed++;
  }
}
console.log("formatted", changed, "of", files.length);
