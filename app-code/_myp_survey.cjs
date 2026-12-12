const fs = require("fs");
const path = require("path");
const base = "src/content/courses";
const dirs = ["myp-sciences-y1", "myp-sciences-y2"];
for (const d of dirs) {
  for (const u of ["unit-1", "unit-2", "unit-3"]) {
    const ud = path.join(base, d, u);
    for (const fn of fs.readdirSync(ud).filter((f) => f.startsWith("lesson"))) {
      const file = path.join(ud, fn);
      const txt = fs.readFileSync(file, "utf8");
      const lines = txt.split("\n");
      console.log(`\n===== ${d}/${u}/${fn} (${lines.length} lines) =====`);
      lines.forEach((l, i) => {
        if (/^\s*(id|title|heading|problem|code|goal):/.test(l) || /workedExample/.test(l)) {
          console.log(`${i + 1}: ${l.trim().slice(0, 140)}`);
        }
      });
    }
  }
}
