import fs from "node:fs";
const s = fs.readFileSync("src/content/courses/cie-igcse-physics/figures.ts", "utf8").split("\n");
const out = [];
for (let i = 0; i < s.length; i++) {
  const m = s[i].match(/^export function (\w+)/);
  if (m) {
    let j = i;
    let sig = "";
    while (j < s.length && j < i + 30) {
      sig += s[j] + "\n";
      if (/\): DiagramSpecInput|\): \{|\}\):/.test(s[j])) break;
      j++;
    }
    out.push("=== " + m[1] + " ===\n" + sig);
  }
}
fs.writeFileSync("_sig.txt", out.join("\n"));
console.log("done", out.length);
