const fs = require("fs"), path = require("path");
const roots = [
  "cie-a-level-biology", "cie-a-level-chemistry", "cie-a-level-physics",
  "cie-pre-u-biology", "cie-pre-u-chemistry", "cie-pre-u-physics",
  "cie-primary-science",
  "cie-o-level-biology", "cie-o-level-chemistry", "cie-o-level-physics",
  "cie-igcse-biology", "cie-igcse-chemistry", "cie-igcse-physics", "cie-ls-science",
];
const re = /(?<!\\)\\[bfnrtvux0-9]/g;
function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else if (f.endsWith(".ts")) {
      const s = fs.readFileSync(p, "utf8");
      s.split("\n").forEach((l, i) => {
        const m = l.match(re);
        if (m) console.log(p.replace(/\\/g, "/") + ":" + (i + 1) + " " + JSON.stringify(m[0]) + " :: " + l.trim().slice(0, 110));
      });
    }
  }
}
for (const c of roots) walk(path.join("src/content/courses", c));
