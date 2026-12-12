import fs from "node:fs";
import path from "node:path";
const base = path.resolve("src/content/courses");
for (const d of ["ib-phys-hl-1", "ib-phys-hl-2"]) {
  for (const u of fs.readdirSync(path.join(base, d))) {
    if (!u.startsWith("unit")) continue;
    for (const f of fs.readdirSync(path.join(base, d, u))) {
      if (!f.endsWith(".ts") || f === "index.ts") continue;
      const s = fs.readFileSync(path.join(base, d, u, f), "utf8");
      console.log("### " + path.join(d, u, f));
      const re = /id: "(physhl[^"]+)",\n\s+difficulty: "([^"]+)",\n\s+paper: "([^"]+)",\n\s+totalMarks: (\d+),\n\s+stem: "([^"]{0,110})/g;
      let m;
      while ((m = re.exec(s))) {
        console.log(m[1] + " | " + m[2] + " | p" + m[3] + " | " + m[4] + "m | " + m[5]);
      }
    }
  }
}
