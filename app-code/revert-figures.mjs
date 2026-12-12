// Revert pass for enrich-figures.mjs v1: removes the generated single-line
// `figure:` properties (identified by caption === cleaned heading/problem),
// the appended data-graph question, and prunes now-unused figure imports.
import ts from "typescript";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(
  "C:/Users/HP/Desktop/Akademik Space/app-code/src/content/courses",
);
const COURSES = [
  "us-science-g7",
  "us-science-g8",
  "edx-primary-science-y1",
  "edx-primary-science-y2",
  "edx-primary-science-y3",
  "edx-primary-science-y4",
  "edx-primary-science-y5",
  "edx-primary-science-y6",
  "edx-btec-health-social-care",
];

const QUESTION_STEM =
  "The figure shows a line graph of readings recorded in five trials. Describe the overall trend in the data and suggest one reason that could explain it.";

function cleanText(s, max = 90) {
  let t = String(s ?? "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\$\$?([^$]*)\$\$?/g, "$1")
    .replace(/\\[a-zA-Z]+/g, " ")
    .replace(/[{}_^&%#]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (t.length > max) t = t.slice(0, max - 1).replace(/[\s,;:.!?-]+$/, "") + "…";
  return t;
}
function strVal(node) {
  if (!node) return "";
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    return node.text;
  return node.getText ? node.getText() : "";
}
function propOf(objLit, name) {
  for (const p of objLit.properties) {
    if (ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && p.name.text === name)
      return p;
  }
  return null;
}
function collectFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...collectFiles(p));
    else if (/^lesson-.*\.ts$/.test(e.name)) out.push(p);
  }
  return out;
}

let changed = 0;
for (const course of COURSES) {
  for (const file of collectFiles(path.join(ROOT, course)).sort()) {
    const text = fs.readFileSync(file, "utf8");
    if (!text.includes(QUESTION_STEM)) continue; // not touched by v1
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const edits = [];

    function isMineFigure(prop, capSource) {
      const init = prop.initializer;
      const src = init.getText(sf);
      if (src.includes("\n")) return false; // hand-written figures are multi-line
      const cap = cleanText(capSource, 70);
      return src.includes(`caption: ${JSON.stringify(cap)}`);
    }
    function removeProp(prop) {
      const start = prop.getStart(sf);
      const lineStart = text.lastIndexOf("\n", start - 1) + 1;
      let end = prop.getEnd();
      // include trailing comma
      let i = end;
      while (i < text.length && /\s/.test(text[i])) i++;
      // prop.getEnd() is at end of initializer; comma may immediately follow
      let j = prop.getEnd();
      while (j < text.length && /\s/.test(text[j])) j++;
      if (text[j] === ",") j++;
      end = j;
      // include the newline after the comma so no blank line remains
      if (text[end] === "\r") end++;
      if (text[end] === "\n") end++;
      edits.push({ pos: lineStart, del: end - lineStart });
    }

    // 1) remove generated figure props in sections / workedExamples
    function walk(node) {
      if (ts.isPropertyAssignment(node)) {
        const name = ts.isIdentifier(node.name) ? node.name.text : "";
        if (name === "sections" && ts.isArrayLiteralExpression(node.initializer)) {
          const gp = node.parent && node.parent.parent;
          if (gp && ts.isPropertyAssignment(gp) && ts.isIdentifier(gp.name) && gp.name.text === "lesson") {
            for (const el of node.initializer.elements) {
              if (!ts.isObjectLiteralExpression(el)) continue;
              const fig = propOf(el, "figure");
              const head = propOf(el, "heading");
              if (fig && isMineFigure(fig, strVal(head?.initializer))) removeProp(fig);
            }
          }
        }
        if (name === "workedExample" && ts.isObjectLiteralExpression(node.initializer)) {
          const we = node.initializer;
          const fig = propOf(we, "figure");
          const prob = propOf(we, "problem");
          if (fig && isMineFigure(fig, strVal(prob?.initializer))) removeProp(fig);
        }
        if (name === "questions" && ts.isArrayLiteralExpression(node.initializer)) {
          for (const el of node.initializer.elements) {
            if (!ts.isObjectLiteralExpression(el)) continue;
            const stemP = propOf(el, "stem");
            if (strVal(stemP?.initializer) === QUESTION_STEM) removeProp(el);
          }
        }
      }
      ts.forEachChild(node, walk);
    }
    walk(sf);

    // 2) apply, then prune unused names from the figures import
    edits.sort((a, b) => b.pos - a.pos);
    let out = text;
    for (const e of edits) out = out.slice(0, e.pos) + out.slice(e.pos + e.del);

    // find figures import and prune names no longer called in the file
    const sf2 = ts.createSourceFile(file, out, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    let imp = null;
    function findImp(n) {
      if (
        ts.isImportDeclaration(n) &&
        ts.isStringLiteral(n.moduleSpecifier) &&
        n.moduleSpecifier.text === "../figures.ts" &&
        n.importClause?.namedBindings &&
        ts.isNamedImports(n.importClause.namedBindings)
      )
        imp = n;
      ts.forEachChild(n, findImp);
    }
    findImp(sf2);
    if (imp) {
      const names = imp.importClause.namedBindings.elements.map((e) => e.name.text);
      const used = names.filter((n) => new RegExp(`\\b${n}\\s*\\(`).test(out));
      if (used.length !== names.length) {
        if (used.length === 0) {
          // remove whole import line
          const s = imp.getStart(sf2);
          const ls = out.lastIndexOf("\n", s - 1) + 1;
          let e = imp.getEnd();
          if (out[e] === "\r") e++;
          if (out[e] === "\n") e++;
          out = out.slice(0, ls) + out.slice(e);
        } else {
          const s = imp.getStart(sf2);
          const e = imp.getEnd();
          out = out.slice(0, s) + `import { ${used.join(", ")} } from "../figures.ts";` + out.slice(e);
        }
      }
    }
    fs.writeFileSync(file, out);
    changed++;
  }
}
console.log("reverted", changed, "files");
