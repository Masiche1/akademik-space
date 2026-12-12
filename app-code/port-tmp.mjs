import fs from "fs";
import path from "path";

const ROOT = "src/content/courses";

// dst entries: { course, units: { dstUnit: srcUnit } , srcCourse, srcPrefix, dstPrefix }
// For each dst unit U and lesson V in 1..3, source is srcCourse/unit-{srcUnit}/lesson-{srcUnit}-{V}.ts
const jobs = [
  // ial-pure-maths: units 1-4 <- ial-maths same units; units 5-7 <- ial-further-maths units 1-3
  { course: "edx-ial-pure-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edialpm-", map: { 1: 1, 2: 2, 3: 3, 4: 4 } },
  { course: "edx-ial-pure-maths", srcCourse: "edx-ial-further-maths", srcPrefix: "edialfm-", dstPrefix: "edialpm-", map: { 5: 1, 6: 2, 7: 3 } },
  // ias-pure-maths: u1-2 <- ial-maths u1-2; u3 <- ial-further-maths u1
  { course: "edx-ias-pure-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "ediaspm-", map: { 1: 1, 2: 2 } },
  { course: "edx-ias-pure-maths", srcCourse: "edx-ial-further-maths", srcPrefix: "edialfm-", dstPrefix: "ediaspm-", map: { 3: 1 } },
  // ias-maths: u2 <- ial-maths u2; u3 <- ial-maths u5; u4 <- ial-maths u6; u5 <- ial-maths u7
  { course: "edx-ias-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edias-maths-", map: { 2: 2 } },
  { course: "edx-ias-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edias-maths-", map: { 3: 5 } },
  { course: "edx-ias-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edias-maths-", map: { 4: 6 } },
  { course: "edx-ias-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edias-maths-", map: { 5: 7 } },
  // ial-further-maths: u4 <- ial-maths u5; u7 <- ial-maths u6; u10 <- ial-maths u7
  { course: "edx-ial-further-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edialfm-", map: { 4: 5 } },
  { course: "edx-ial-further-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edialfm-", map: { 7: 6 } },
  { course: "edx-ial-further-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edialfm-", map: { 10: 7 } },
  // ias-further-maths: u3 <- ial-further-maths u3 (same unit); u4 <- ial-maths u5; u7 <- ial-maths u6; u10 <- ial-maths u7
  { course: "edx-ias-further-maths", srcCourse: "edx-ial-further-maths", srcPrefix: "edialfm-", dstPrefix: "edxifm-", map: { 3: 3 } },
  { course: "edx-ias-further-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edxifm-", map: { 4: 5 } },
  { course: "edx-ias-further-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edxifm-", map: { 7: 6 } },
  { course: "edx-ias-further-maths", srcCourse: "edx-ial-maths", srcPrefix: "edial-maths-", dstPrefix: "edxifm-", map: { 10: 7 } },
];

const dryRun = process.argv.includes("--check");
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7);

function extractStems(text) {
  const out = [];
  const re = /\b(?:stem|problem|prompt):\s*"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = re.exec(text))) out.push(m[1]);
  return out;
}

function extractIds(text) {
  const out = [];
  const re = /\bid: "([^"]+)"/g;
  let m;
  while ((m = re.exec(text))) out.push(m[1]);
  return out;
}

let ok = 0,
  skipped = 0,
  failed = 0;
const failures = [];

for (const job of jobs) {
  for (const [duStr, su] of Object.entries(job.map)) {
    const du = Number(duStr);
    for (let lv = 1; lv <= 3; lv++) {
      const srcPath = path.join(ROOT, job.srcCourse, `unit-${su}`, `lesson-${su}-${lv}.ts`);
      const dstPath = path.join(ROOT, job.course, `unit-${du}`, `lesson-${du}-${lv}.ts`);
      const tag = `${job.course}/unit-${du}/lesson-${du}-${lv}.ts <= ${job.srcCourse}/unit-${su}/lesson-${su}-${lv}.ts`;
      if (only && !tag.includes(only)) continue;
      if (!fs.existsSync(srcPath)) {
        failures.push(`${tag}: SRC MISSING`);
        failed++;
        continue;
      }
      if (!fs.existsSync(dstPath)) {
        failures.push(`${tag}: DST MISSING`);
        failed++;
        continue;
      }
      let src = fs.readFileSync(srcPath, "utf8");
      const dst = fs.readFileSync(dstPath, "utf8");

      // sanity: source must already contain figures
      if (!src.includes("figure:")) {
        failures.push(`${tag}: SRC HAS NO FIGURES`);
        failed++;
        continue;
      }

      // 1) lesson-N-M inside lesson id
      src = src.replaceAll(`lesson-${su}-${lv}`, `lesson-${du}-${lv}`);
      // careful: this also hits export const? export is lessonXY digits, no dash. ok.

      // 2) unit-scoped id prefix: {sp}u{su}- -> {dp}u{du}-
      src = src.replaceAll(`${job.srcPrefix}u${su}-`, `${job.dstPrefix}u${du}-`);
      // 3) bare prefix
      src = src.replaceAll(job.srcPrefix, job.dstPrefix);

      // 4) export const name: lesson{du}{lv}
      const exportName = `lesson${du}${lv}`;
      src = src.replace(/export const lesson\d+:/, `export const ${exportName}:`);

      // 5) preserve dst code line
      const dstCode = dst.match(/^  code: ".*",$/m)?.[0];
      if (dstCode) src = src.replace(/^  code: ".*",$/m, dstCode);

      // 6) verify dst stems subset of candidate stems
      const dstStems = extractStems(dst);
      const srcStems = new Set(extractStems(src));
      const missing = dstStems.filter((s) => !srcStems.has(s));
      if (missing.length) {
        failures.push(`${tag}: ${missing.length} dst stems missing e.g. ${missing[0].slice(0, 80)}`);
        failed++;
        continue;
      }

      // 7) duplicate id check within candidate
      const ids = extractIds(src).filter((v) => v.startsWith("ed"));
      const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
      if (dup.length) {
        failures.push(`${tag}: DUP IDS ${[...new Set(dup)].join(",")}`);
        failed++;
        continue;
      }

      if (dryRun) {
        console.log(`OK(dry) ${tag}  figures=${(src.match(/figure:/g) || []).length} qs=${ids.length}`);
        ok++;
      } else {
        fs.writeFileSync(dstPath, src);
        console.log(`WROTE ${tag}`);
        ok++;
      }
    }
  }
}

console.log(`\n${ok} ok, ${failed} failed`);
for (const f of failures) console.log("FAIL:", f);
