// Inserts figure-based questions into lesson files.
// Each entry: { file, qs: [snippets] } — one snippet per concept (in order).
// Snippet is raw TS for one question object; __ID__ is replaced by the next id.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { entries as y2 } from "./figq-y2.mjs";
import { entries as y4a } from "./figq-y4a.mjs";
import { entries as y4b } from "./figq-y4b.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "src/content/courses");
const END = "\n      ],\n    },";

function nextId(block) {
  const ids = [...block.matchAll(/id: "([^"]+-q)(\d+)"/g)];
  if (!ids.length) return null;
  const last = ids[ids.length - 1];
  return `${last[1]}${Number(last[2]) + 1}`;
}

let ok = 0;
const failed = [];
for (const { file, qs } of [...y2, ...y4a, ...y4b]) {
  const path = join(root, file);
  let src;
  try {
    src = readFileSync(path, "utf8");
  } catch {
    failed.push(`${file}: missing`);
    continue;
  }
  // Split at each concept end (questions array close + concept close).
  const parts = src.split(END);
  if (parts.length - 1 !== qs.length) {
    failed.push(`${file}: ${parts.length - 1} concepts but ${qs.length} questions`);
    continue;
  }
  let out = parts[0];
  for (let i = 0; i < qs.length; i++) {
    const block = parts[i + 1]; // text after this concept's END marker... actually END belongs to concept i
    // The concept i block is parts[i] + END? Re-split properly below.
    out += END + parts[i + 1];
  }
  // Rebuild correctly: parts[0] is before first END; concept i content ends at END i.
  // We need per-concept question blocks; redo with indices.
  out = parts[0];
  let conceptStart = 0;
  // Simpler: iterate matches of END, for each concept i insert before END.
  const matches = [...src.matchAll(/\n      \],\n    \},/g)];
  if (matches.length !== qs.length) {
    failed.push(`${file}: match count ${matches.length} != ${qs.length}`);
    continue;
  }
  let cursor = 0;
  let result = "";
  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    const conceptBlock = src.slice(conceptStart, m.index);
    const id = nextId(conceptBlock);
    if (!id) {
      failed.push(`${file}: no q-id in concept ${i}`);
      break;
    }
    result += src.slice(cursor, m.index);
    result += ",\n" + qs[i].replaceAll("__ID__", id);
    cursor = m.index;
    conceptStart = m.index + END.length;
  }
  if (cursor === 0) continue;
  result += src.slice(cursor);
  writeFileSync(path, result);
  ok++;
}
console.log(`inserted into ${ok} files`);
if (failed.length) console.log("FAILED:\n" + failed.join("\n"));
