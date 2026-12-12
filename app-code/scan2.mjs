import fs from "node:fs";
import path from "node:path";

const dirs = ["cie-pre-u-maths", "cie-primary-maths"];
const out = [];
for (const d of dirs) {
  const base = path.join("src/content/courses", d);
  for (const u of fs.readdirSync(base).sort()) {
    if (!u.startsWith("unit")) continue;
    for (const f of fs.readdirSync(path.join(base, u)).sort()) {
      if (!f.startsWith("lesson")) continue;
      const t = fs.readFileSync(path.join(base, u, f), "utf8");
      const we = (t.match(/workedExample:/g) || []).length;
      const weP = (t.match(/problem: "/g) || []).length;
      const qs = (t.match(/questions: \[/g) || []).length;
      const crlf = t.includes("\r\n") ? "CRLF" : "LF";
      out.push(`${d}/${u}/${f} | workedExample:${we} problem:${weP} questionsArr:${qs} | ${crlf}`);
    }
  }
}
fs.writeFileSync("scan2.txt", out.join("\n"));
