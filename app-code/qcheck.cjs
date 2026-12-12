const fs = require("fs");
const file = process.argv[2];
const lines = fs.readFileSync(file, "utf8").split("\n");
lines.forEach((l, i) => {
  let n = 0;
  for (let j = 0; j < l.length; j++) {
    if (l[j] === '"' && l[j - 1] !== "\\") n++;
  }
  if (n % 2 === 1) console.log(i + 1, l.trim().slice(0, 110));
});
