const fs = require("fs");
const file = process.argv[2];
const src = fs.readFileSync(file, "utf8");
let depth = 0, line = 1, col = 0;
let inStr = null, esc = false, inLC = false, inBC = false;
const stack = [];
for (let i = 0; i < src.length; i++) {
  const c = src[i], n = src[i + 1];
  if (c === "\n") { line++; col = 0; inLC = false; continue; }
  col++;
  if (inLC) continue;
  if (inBC) { if (c === "*" && n === "/") { inBC = false; i++; col++; } continue; }
  if (inStr) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === inStr) inStr = null; continue; }
  if (c === "/" && n === "/") { inLC = true; continue; }
  if (c === "/" && n === "*") { inBC = true; i++; col++; continue; }
  if (c === '"' || c === "'") { inStr = c; continue; }
  if (c === "`") { inStr = "`"; continue; }
  if ("([{".includes(c)) { stack.push({ c, line, col }); }
  if (")]}".includes(c)) {
    const top = stack.pop();
    const match = { ")": "(", "]": "[", "}": "{" }[c];
    if (!top || top.c !== match) {
      console.log("mismatch at", line, col, "got", c, "expected close for", top ? top.c + " opened at " + top.line + ":" + top.col : "nothing");
      process.exit(0);
    }
  }
}
console.log("unclosed:", stack.slice(-5));
