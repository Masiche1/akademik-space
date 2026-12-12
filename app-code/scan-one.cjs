const fs = require("fs");
const file = process.argv[2];
const s = fs.readFileSync(file, "utf8");
// single-backslash LaTeX command whose first letter is a JS string escape char
const re = /(?<!\\)\\[bfnrtvux0-9][a-zA-Z]*/g;
let m;
const seen = {};
while ((m = re.exec(s))) {
  const line = s.slice(0, m.index).split("\n").length;
  (seen[m[0]] = seen[m[0]] || []).push(line);
}
for (const k of Object.keys(seen).sort()) {
  console.log(JSON.stringify(k), "lines:", seen[k].slice(0, 15).join(","), seen[k].length > 15 ? `…+${seen[k].length - 15}` : "");
}
