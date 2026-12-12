import fs from "node:fs";
import path from "node:path";

const d = "src/content/courses";
const done = [];
for (const c of ["us-science-prek", "us-science-g0", "us-science-g1", "us-science-g2"]) {
  const files = [];
  (function walk(p) {
    for (const e of fs.readdirSync(p, { withFileTypes: true })) {
      const fp = path.join(p, e.name);
      if (e.isDirectory()) walk(fp);
      else if (/^lesson-.*\.ts$/.test(e.name)) files.push(fp);
    }
  })(path.join(d, c));
  for (const f of files) {
    const s = fs.readFileSync(f, "utf8");
    const heads = (s.match(/heading\s*:/g) || []).length;
    const wes = (s.match(/workedExample\s*:/g) || []).length;
    const figs = (s.match(/figure:/g) || []).length;
    if (figs >= heads + wes && figs > 0) done.push(f);
  }
}
for (const f of done) {
  try {
    await import("./" + f);
    console.log("ok  ", f);
  } catch (e) {
    console.log("FAIL", f, "->", e.message.split("\n")[0]);
  }
}
