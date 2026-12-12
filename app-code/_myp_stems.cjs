const fs = require("fs");
const path = require("path");
const base = "src/content/courses";
const out = [];
for (const d of ["myp-sciences-y1", "myp-sciences-y2"]) {
  for (const u of ["unit-1", "unit-2", "unit-3"]) {
    const ud = path.join(base, d, u);
    for (const fn of fs.readdirSync(ud).filter((f) => f.startsWith("lesson"))) {
      const file = path.join(ud, fn);
      const lines = fs.readFileSync(file, "utf8").split("\n");
      out.push(`\n===== ${d}/${u}/${fn} =====`);
      lines.forEach((l, i) => {
        const m = l.match(/id: "([^"]+-q\d+)"/);
        if (m) {
          // find stem within next 8 lines
          let stem = "";
          for (let j = i + 1; j < Math.min(i + 10, lines.length); j++) {
            const sm = lines[j].match(/stem: "(.*)"/);
            if (sm) { stem = sm[1]; break; }
            if (/stem:/.test(lines[j])) { stem = lines[j].trim(); break; }
          }
          out.push(`${m[1]} :: ${stem.slice(0, 160)}`);
        }
      });
    }
  }
}
fs.writeFileSync("_myp_stems.txt", out.join("\n"));
console.log("wrote", out.length, "lines");
