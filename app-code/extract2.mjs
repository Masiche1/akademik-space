import fs from "node:fs";
import path from "node:path";

const dirs = ["cie-pre-u-maths", "cie-primary-maths"];
const out = [];

function grab(t, key) {
  // find `key:` then the string literal (possibly on next line)
  const re = new RegExp(key + ':\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"', "");
  const m = t.match(re);
  return m ? m[1].slice(0, 220) : null;
}

for (const d of dirs) {
  const base = path.join("src/content/courses", d);
  for (const u of fs.readdirSync(base).sort()) {
    if (!u.startsWith("unit")) continue;
    for (const f of fs.readdirSync(path.join(base, u)).sort()) {
      if (!f.startsWith("lesson")) continue;
      const t = fs.readFileSync(path.join(base, u, f), "utf8").replace(/\r\n/g, "\n");
      // split into concept chunks at "\n    {\n      id:"
      const chunks = t.split(/\n    \{\n      id: "/);
      out.push(`\n=== ${d}/${u}/${f}`);
      for (const ch of chunks.slice(1)) {
        const id = (ch.match(/^([^",\n]+)"/) || [])[1];
        if (!id || id.includes("-notes")) continue;
        const ctitle = grab(ch, "title");
        const skill = grab(ch, "skill");
        const weIdx = ch.indexOf("workedExample:");
        const we = weIdx >= 0 ? ch.slice(weIdx, weIdx + 1600) : "";
        const prob = (we.match(/problem:\s*\n?\s*"((?:[^"\\]|\\.)*)"/) || [])[1];
        const sol = (we.match(/solution:\s*\n?\s*"((?:[^"\\]|\\.)*)"/) || [])[1];
        const heads = [...ch.matchAll(/heading: "([^"]+)"/g)].map((m) => m[1]);
        const qids = [...ch.matchAll(/id: "([^"]+-q\d+)"/g)].map((m) => m[1]);
        out.push(`  [${id}] ${ctitle}`);
        out.push(`    skill: ${skill}`);
        out.push(`    heads: ${heads.join(" | ")}`);
        out.push(`    WE: ${prob || "NONE"}`);
        out.push(`    WS: ${(sol || "").slice(0, 200)}`);
        out.push(`    lastQ: ${qids[qids.length - 1] || "NONE"} n=${qids.length}`);
      }
    }
  }
}
fs.writeFileSync("lessons-dump2.txt", out.join("\n"));
