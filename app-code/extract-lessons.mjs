import fs from "node:fs";
import path from "node:path";

const out = [];
const log = (...a) => out.push(a.join(" "));
const ROOT = path.resolve("src/content/courses");
const dirs = ["cie-pre-u-maths", "cie-primary-maths"];

// naive but adequate: split file into concept chunks by "    {\n      id:" at indent 4
for (const d of dirs) {
  const base = path.join(ROOT, d);
  for (const u of fs.readdirSync(base).sort()) {
    if (!u.startsWith("unit")) continue;
    const ud = path.join(base, u);
    for (const f of fs.readdirSync(ud).sort()) {
      if (!f.startsWith("lesson")) continue;
      const fp = path.join(ud, f);
      const t = fs.readFileSync(fp, "utf8");
      const title = (t.match(/title: "([^"]+)"/) || [])[1];
      const stage = (t.match(/stage: (\d)/) || [])[1];
      // concept blocks: lines "    {" at 4-space indent followed by id:
      const lines = t.split(/\r?\n/);
      const concepts = [];
      let cur = null;
      for (let i = 0; i < lines.length; i++) {
        const L = lines[i];
        if (/^    \{$/.test(L) && /id: "/.test(lines[i + 1] || "")) {
          if (cur) concepts.push(cur);
          cur = { start: i, id: (lines[i + 1].match(/id: "([^"]+)"/) || [])[1] };
        }
        if (cur) {
          const h = L.match(/^\s+heading: "([^"]+)"/);
          if (h) (cur.headings ??= []).push(h[1]);
          const p = L.match(/^\s+problem: "((?:[^"\\]|\\.)*)"/);
          if (p && !cur.weProblem) cur.weProblem = p[1].slice(0, 160);
          const q = L.match(/^\s+id: "([^"]*-q\d+)"/);
          if (q) (cur.qIds ??= []).push(q[1]);
          const sk = L.match(/^\s+skill: "([^"]+)"/);
          if (sk && !cur.skill) cur.skill = sk[1].slice(0, 140);
          const ct = L.match(/^\s+title: "([^"]+)"/);
          if (ct && !cur.ctitle && i > cur.start + 1) cur.ctitle = ct[1];
        }
      }
      if (cur) concepts.push(cur);
      log(`\n=== ${d}/${u}/${f} | stage=${stage} | ${title}`);
      for (const c of concepts) {
        log(`  CONCEPT ${c.id} | ${c.ctitle} | skill: ${c.skill}`);
        log(`    headings: ${(c.headings || []).join(" || ")}`);
        log(`    weProblem: ${c.weProblem || "(none)"}`);
        log(`    qIds(${(c.qIds || []).length}): ${(c.qIds || []).slice(0, 20).join(",")}${(c.qIds || []).length > 20 ? "…" : ""}`);
      }
    }
  }
}
fs.writeFileSync("lessons-dump.txt", out.join("\n"));
