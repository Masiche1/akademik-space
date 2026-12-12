// Codemod: inserts `figure` fields and appends new figure-based questions
// into us-math-prek / us-math-g0 lesson files, driven by spec-*.js files.
const ts = require("typescript");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const spec = Object.assign(
  {},
  require("./spec-prek.js"),
  require("./spec-g0.js"),
);

function propOf(objLit, name) {
  return objLit.properties.find(
    (p) => ts.isPropertyAssignment(p) && p.name.getText() === name,
  );
}

function lineIndent(text, pos) {
  const ls = text.lastIndexOf("\n", pos - 1) + 1;
  const m = text.slice(ls, pos).match(/^[ \t]*/);
  return m ? m[0] : "";
}

// Insert `name: <json>,` as the last property of an object literal.
function insertPropEdit(sf, text, objLit, name, value) {
  // last non-whitespace char before the closing brace
  let i = objLit.end - 2;
  while (i > objLit.getStart() && /\s/.test(text[i])) i--;
  const firstProp = objLit.properties[0];
  const indent = firstProp
    ? lineIndent(text, firstProp.getStart(sf))
    : lineIndent(text, objLit.getStart(sf)) + "  ";
  return {
    pos: i + 1,
    text: `\n${indent}${name}: ${JSON.stringify(value)},`,
  };
}

// Append question objects to a questions array literal.
function appendQuestionsEdit(sf, text, arrLit, questions) {
  const els = arrLit.elements;
  if (!els || els.length === 0) return null;
  const itemIndent = lineIndent(text, els[0].getStart(sf));
  const pos = els[els.length - 1].end;
  const hasTrailingComma = text[pos] === ",";
  let ins = questions.map((q) => `,\n${itemIndent}${JSON.stringify(q)}`).join("");
  if (!hasTrailingComma) ins += ",";
  return { pos, text: ins };
}

let failures = 0;
for (const [rel, s] of Object.entries(spec)) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    console.log("MISSING FILE", rel);
    failures++;
    continue;
  }
  let text = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);

  let lessonObj = null;
  (function visit(n) {
    if (
      ts.isVariableDeclaration(n) &&
      n.type &&
      n.type.getText(sf).includes("Lesson") &&
      n.initializer &&
      ts.isObjectLiteralExpression(n.initializer)
    ) {
      lessonObj = n.initializer;
    }
    ts.forEachChild(n, visit);
  })(sf);

  if (!lessonObj) {
    console.log("NO LESSON OBJ", rel);
    failures++;
    continue;
  }

  const edits = [];
  try {
    const conceptsProp = propOf(lessonObj, "concepts");
    const conceptObj = conceptsProp.initializer.elements[0];
    const lessonProp = propOf(conceptObj, "lesson");
    const lessonLit = lessonProp.initializer;

    // Section figures
    const sectionsProp = propOf(lessonLit, "sections");
    const sectionsArr = sectionsProp.initializer;
    for (const sfSpec of s.sections || []) {
      const secNode = sectionsArr.elements[sfSpec.i];
      if (!secNode || !ts.isObjectLiteralExpression(secNode)) {
        console.log("BAD SECTION", rel, sfSpec.i);
        failures++;
        continue;
      }
      edits.push(insertPropEdit(sf, text, secNode, "figure", sfSpec.f));
    }

    // Worked example figure
    if (s.we) {
      const weProp = propOf(lessonLit, "workedExample");
      if (weProp && ts.isObjectLiteralExpression(weProp.initializer)) {
        edits.push(insertPropEdit(sf, text, weProp.initializer, "figure", s.we));
      } else {
        console.log("NO WORKED EXAMPLE", rel);
      }
    }

    // Questions
    if (s.qs && s.qs.length) {
      const qProp = propOf(conceptObj, "questions");
      const qArr = qProp.initializer;
      const e = appendQuestionsEdit(sf, text, qArr, s.qs);
      if (e) edits.push(e);
      else {
        console.log("EMPTY QUESTIONS", rel);
        failures++;
      }
    }
  } catch (err) {
    console.log("ERROR", rel, err.message);
    failures++;
    continue;
  }

  // apply edits right-to-left
  edits.sort((a, b) => b.pos - a.pos);
  for (const e of edits) {
    text = text.slice(0, e.pos) + e.text + text.slice(e.pos);
  }
  fs.writeFileSync(file, text);
  console.log("OK", rel, `(${edits.length} edits)`);
}
console.log(failures ? `FAILURES: ${failures}` : "ALL DONE");
