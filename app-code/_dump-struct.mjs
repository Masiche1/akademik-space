import { readFileSync } from "fs";
const f = process.argv[2];
const lines = readFileSync(f, "utf8").split("\n");
lines.forEach((l, i) => {
  const t = l.trim();
  if (
    /^id: "chemsl/.test(t) ||
    /^heading:/.test(t) ||
    /^problem:/.test(t) ||
    /figure:/.test(t) ||
    /^type:/.test(t) ||
    /^stem:/.test(t) ||
    /^totalMarks:/.test(t)
  ) {
    console.log(`${i + 1}: ${t.slice(0, 120)}`);
  }
});
