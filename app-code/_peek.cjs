import fs from "node:fs";
const files = process.argv.slice(2);
for (const f of files) {
  const s = fs.readFileSync(f, "utf8");
  console.log("===", f);
  console.log("title:", (s.match(/title\s*:\s*"([^"]+)"/) || [])[1]);
  console.log("heads:", [...s.matchAll(/heading\s*:\s*"([^"]+)"/g)].map((m) => m[1]).join(" | "));
}
