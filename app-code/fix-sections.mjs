import fs from "node:fs";
const file = "enrich-olphys.mjs";
let s = fs.readFileSync(file, "utf8");
const re = /("unit-[^"]+\.ts": \{\s*sections: \[)([\s\S]*?)(\n    \],\s*worked:)/g;
s = s.replace(re, (m, pre, body, post) => {
  const lines = body.split("\n");
  const exprIdx = [];
  lines.forEach((line, i) => {
    if (/^\s*`.*`,\s*$/.test(line)) exprIdx.push(i);
  });
  if (exprIdx.length === 8 && !pre.includes("unit-1/")) {
    const remove = new Set([exprIdx[3], exprIdx[7]]);
    const kept = lines.filter((_, i) => !remove.has(i));
    return pre + kept.join("\n") + post;
  }
  return m;
});
fs.writeFileSync(file, s);
console.log("fixed section counts");
