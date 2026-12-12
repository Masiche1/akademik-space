import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("src/content/courses");
const dirs = ["cie-pre-u-maths", "cie-primary-maths"];
for (const d of dirs) {
  const base = path.join(ROOT, d);
  for (const u of fs.readdirSync(base).sort()) {
    if (!u.startsWith("unit")) continue;
    const ud = path.join(base, u);
    for (const f of fs.readdirSync(ud).sort()) {
      if (!f.startsWith("lesson")) continue;
      const t = fs.readFileSync(path.join(ud, f), "utf8");
      const conceptIds = [...t.matchAll(/^\s*id: "([^"]+)",$/gm)].map((m) => m[1]);
      const qIds = conceptIds.filter((id) => /-q\d+$/.test(id));
      const headings = (t.match(/heading: /g) || []).length;
      const hasFig = (t.match(/figure:/g) || []).length;
      const concepts = (t.match(/title: "/g) || []).length;
      console.log(
        `${d}/${u}/${f} | bytes=${t.length} | headings=${headings} | figures=${hasFig} | qIds=${qIds.length} | ids=${conceptIds.slice(0, 3).join(",")}...`,
      );
    }
  }
}
