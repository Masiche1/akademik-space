// Codemod: add `figure:` to every lesson section / workedExample that lacks
// one, and append one figure-essential question to the last concept of each
// unfinished lesson file. Run: node enrich-figures.mjs [--dry]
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
const DRY = process.argv.includes("--dry");

// ---------------------------------------------------------------------------
// Factory availability per course (must match each course's figures.ts exports)
// ---------------------------------------------------------------------------
const PRIMARY_ONLY = [
  "chainFigure",
  "dissolvingFigure",
  "flowerFigure",
  "teethFigure",
  "forcesFigure",
  "magnetFigure",
  "circuitFigure",
  "solarSystemFigure",
  "dayNightFigure",
  "earthLayersFigure",
  "volcanoFigure",
  "shadowFigure",
  "seeingFigure",
  "soundFigure",
  "seasonsFigure",
  "moonPhasesFigure",
  "plantFigure",
  "cycleFigure",
  "statesFigure",
];
const TABLES = [
  "acctTable",
  "compareTables",
  "processFigure",
  "labeledFigure",
  "graphFigure",
  "dataGraph",
];
const LS_EXTRA = ["cellFigure", "atomFigure", "particleFigure", "forceFigure"];

const SET_EDX_PRIMARY = new Set([
  ...TABLES,
  ...PRIMARY_ONLY,
  "particleFigure",
]);
const SET_US7 = new Set([...SET_EDX_PRIMARY, "cellFigure", "atomFigure", "forceFigure"]);
const SET_BTEC = new Set([...SET_EDX_PRIMARY, "cellFigure", "atomFigure", "forceFigure"]);
const SET_US8 = new Set([
  ...TABLES,
  ...LS_EXTRA,
  "statesFigure",
  "solarSystemFigure",
  "eclipseFigure",
  "starFigure",
  "galaxyFigure",
  "hrDiagram",
  "decayFigure",
  "pendulumFigure",
  "stabilityFigure",
  "hydraulicFigure",
  "buoyancyFigure",
  "eyeFigure",
  "tirPrismFigure",
  "echoFigure",
  "diffusionFigure",
  "expansionFigure",
  "radiationFigure",
  "generatorFigure",
]);

function setFor(course) {
  if (course === "us-science-g7") return SET_US7;
  if (course === "us-science-g8") return SET_US8;
  if (course === "edx-btec-health-social-care") return SET_BTEC;
  return SET_EDX_PRIMARY;
}

// ---------------------------------------------------------------------------
// Text helpers
// ---------------------------------------------------------------------------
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

/** Bullet / sentence items from a body for table rows or process stages. */
function extractItems(body, max = 4, bulletsOnly = false) {
  const items = [];
  for (const line of String(body ?? "").split("\n")) {
    const m = /^\s*(?:[-*•]|\d+[.)])\s+(.+)$/.exec(line);
    if (m) items.push(m[1].trim());
  }
  if (items.length === 0 && !bulletsOnly) {
    const sentences = String(body ?? "").match(/[^.!?\n]+[.!?]?/g) ?? [];
    for (const s of sentences) {
      const t = s.trim();
      if (t.length > 12) items.push(t);
      if (items.length >= max) break;
    }
  }
  const seen = new Set();
  return items
    .map((s) => cleanText(s, 80))
    .filter((s) => s.length > 3 && !seen.has(s) && seen.add(s))
    .slice(0, max);
}

// ---------------------------------------------------------------------------
// Figure expression generator
// ---------------------------------------------------------------------------
const BIO_GUARD =
  /child|infant|baby|adolescen|develop|patient|service user|care plan|wellbeing|lifespan|first aid|health and social|safeguard/;

function buildForces(t) {
  const f = [];
  if (/gravity|weight/.test(t)) f.push({ name: "weight", direction: "down" });
  if (/friction|air resistance|drag/.test(t))
    f.push({ name: "friction", direction: "left" });
  if (/\bpush|applied force|upward|lift/.test(t))
    f.push({ name: "push", direction: "right" });
  if (/\bpull|tension/.test(t)) f.push({ name: "pull", direction: "left" });
  if (/upward|up\b|lift|rise/.test(t) && !f.some((x) => x.direction === "up"))
    f.push({ name: "upward force", direction: "up" });
  if (f.length === 0)
    f.push(
      { name: "push", direction: "right" },
      { name: "weight", direction: "down" },
    );
  return f;
}

function forcesCode(factory, t, capJson) {
  const forces = JSON.stringify(buildForces(t));
  if (factory === "forcesFigure")
    return `forcesFigure({ forces: ${forces}, objectLabel: "object", caption: ${capJson} })`;
  return `forceFigure({ forces: ${forces}, blockLabel: "object", caption: ${capJson} })`;
}

function fallbackTable(heading, body, capText) {
  const items = extractItems(body, 4);
  const rows = (items.length ? items : [cleanText(heading, 70) || "Key point"]).map(
    (s) => [s],
  );
  return `acctTable(${JSON.stringify(["Key point"])}, ${JSON.stringify(rows)}, { caption: ${JSON.stringify(capText)} })`;
}

function fallbackProcess(heading, body, capText, bulletsOnly = false) {
  const items = extractItems(body, 5, bulletsOnly);
  if (items.length < 2) return null;
  const icons = ["arrow-right", "flask", "check-circle", "book-open", "leaf", "globe", "atom", "repeat", "network", "zap"];
  const stages = items.map((t, i) => ({ title: cleanText(t, 36), icon: icons[i % icons.length] }));
  return `processFigure(${JSON.stringify(stages)}, { caption: ${JSON.stringify(capText)} })`;
}

/** Returns { expr, factory } or null. */
function figFor(set, heading, body, ctx) {
  const t = `${heading} ${body}`.toLowerCase();
  const capText = cleanText(heading, 70) || "Key ideas";
  const capJson = JSON.stringify(capText);
  const C = `{ caption: ${capJson} }`;
  const bio = ctx === "btec" && BIO_GUARD.test(t);

  // BTEC health & social care: keyword science figures do not apply — use
  // generic process/table figures only.
  if (ctx === "btec") {
    if (/step|process|stage|cycle|first|then|next|finally|order|sequence|how to|method|pathway|procedure|plan|assessment|support|intervention|referral/.test(t)) {
      const p = fallbackProcess(heading, body, capText);
      if (p) return { expr: p, factory: "processFigure" };
    }
    return { expr: fallbackTable(heading, body, capText), factory: "acctTable" };
  }

  // Generic / boilerplate sections (lesson intros, enquiry-skills sections)
  // mention many topics incidentally — keyword figures would misfire.
  const hLower = heading.toLowerCase();
  const GENERIC_HEAD =
    /what you will learn|how to succeed|risk assessment|safety|enquir|evaluat|real-world|applications|tips|exam|revision|overview|summary|recap|introduction|uses of|types of|engineering for|sustainab|check your understanding|key words|glossary|boilerplate/;
  if (GENERIC_HEAD.test(hLower) || /^in this lesson you will/i.test(body.trim())) {
    if (/how to|step|process|method|order|sequence|first|then|next|stage|pathway/.test(t)) {
      const p = fallbackProcess(heading, body, capText);
      if (p) return { expr: p, factory: "processFigure" };
    }
    return { expr: fallbackTable(heading, body, capText), factory: "acctTable" };
  }

  // --- biology first (life-science content should not get space/physics figs) ---
  if (!bio) {
    if (/life ?cycle|metamorphos|from egg|grow from egg|egg .{0,20}adult/.test(t) && set.has("cycleFigure")) {
      let stages = null;
      if (/butterfl|moth/.test(t)) stages = ["Egg", "Larva", "Pupa", "Adult"];
      else if (/frog/.test(t)) stages = ["Egg", "Tadpole", "Froglet", "Adult frog"];
      else if (/mosquito/.test(t)) stages = ["Egg", "Larva", "Pupa", "Adult"];
      else if (/chicken|\bhen\b/.test(t)) stages = ["Egg", "Chick", "Adult hen"];
      else if (/sunflower|plant|seed/.test(t)) stages = ["Seed", "Seedling", "Adult plant", "Flower and seed"];
      if (stages)
        return {
          expr: `cycleFigure(${JSON.stringify(stages.map((s) => ({ title: s })))}, ${C})`,
          factory: "cycleFigure",
        };
    }
    if (/water cycle/.test(t) && set.has("cycleFigure"))
      return {
        expr: `cycleFigure(${JSON.stringify(["Evaporation", "Condensation", "Precipitation", "Collection"].map((s) => ({ title: s })))}, ${C})`,
        factory: "cycleFigure",
      };
    if (/rock cycle/.test(t) && set.has("cycleFigure"))
      return {
        expr: `cycleFigure(${JSON.stringify(["Weathering and erosion", "Transportation", "Deposition", "Compaction and cementation"].map((s) => ({ title: s })))}, ${C})`,
        factory: "cycleFigure",
      };
    if (/carbon cycle|carbon dioxide cycle/.test(t) && set.has("cycleFigure"))
      return {
        expr: `cycleFigure(${JSON.stringify(["Taken in by plants", "Passed along food chains", "Released by respiration", "Returns to the atmosphere"].map((s) => ({ title: s })))}, ${C})`,
        factory: "cycleFigure",
      };
    if (/food chain|food web|producer|consumer|herbivore|carnivore|decomposer|predator|\bprey\b/.test(t) && set.has("chainFigure"))
      return {
        expr: `chainFigure(${JSON.stringify(["Producer", "Herbivore", "Carnivore", "Decomposer"])}, { caption: ${capJson}, arrowLabel: "energy" })`,
        factory: "chainFigure",
      };
    if (/flower|pollinat|stamen|pistil|ovule|petal|sepal/.test(t) && set.has("flowerFigure"))
      return { expr: `flowerFigure(${C})`, factory: "flowerFigure" };
    if (/teeth|tooth|dentist|dental/.test(t) && set.has("teethFigure"))
      return { expr: `teethFigure(${C})`, factory: "teethFigure" };
    const plantRe =
      /plants?\b|photosynthesis|seedling|germination|roots?\b|petals?|leaves|\bleaf\b|\bstem\b|\bseeds?\b|dispersal|grow(ing|s|th)?\s+(up|well|quickly|slowly)/g;
    const plantHits = (body.match(plantRe) || []).length;
    const plantHeading = /plant|grow|leaf|root|seed|flower|stem|garden|crop/.test(heading.toLowerCase());
    if ((plantHeading || plantHits >= 2) && set.has("plantFigure"))
      return { expr: `plantFigure(${C})`, factory: "plantFigure" };
    if (/\bcell|organelle|microscope|magnification|nucleus|chloroplast/.test(t)) {
      const cellStrong =
        /organelle|microscope|magnification|nucleus|chloroplast|cell membrane|cell wall|unicellular|multicellular|tissue|organism/.test(t);
      if (cellStrong && set.has("cellFigure")) {
        const kind = /plant|leaf|root|chloroplast|cell wall/.test(t) ? "plant" : "animal";
        return { expr: `cellFigure("${kind}", ${C})`, factory: "cellFigure" };
      }
      if (cellStrong && set.has("particleFigure"))
        return { expr: `particleFigure("solid", ${C})`, factory: "particleFigure" };
    }
  }

  // --- matter ---
  if (/dissolv|solute|solvent|\bstir|\bsalt\b|\bsugar\b|powder/.test(t) && set.has("dissolvingFigure"))
    return { expr: `dissolvingFigure(${C})`, factory: "dissolvingFigure" };
  const stateHits = (
    t.match(/states? of matter|solid|liquid|\bgas\b|melting|freezing|evaporat|condens|\bparticles?\b/g) || []
  ).length;
  if (stateHits >= 2 || /states? of matter/.test(t)) {
    if (/states? of matter|solid.{0,20}liquid|three states/.test(t) && set.has("statesFigure"))
      return { expr: `statesFigure(${C})`, factory: "statesFigure" };
    if (set.has("particleFigure")) {
      const st = /liquid/.test(t) ? "liquid" : /\bgas\b|evaporat|vapour|vapor/.test(t) ? "gas" : "solid";
      return { expr: `particleFigure("${st}", ${C})`, factory: "particleFigure" };
    }
    if (set.has("statesFigure")) return { expr: `statesFigure(${C})`, factory: "statesFigure" };
  }
  if (/diffusion|diffuse|osmosis|spread through/.test(t) && set.has("diffusionFigure"))
    return { expr: `diffusionFigure(${C})`, factory: "diffusionFigure" };

  // --- forces & electricity ---
  if (
    /\bforce|\bpush|\bpull|friction|gravity|\bweight\b|\bmotion\b|\bspeed\b|newton|acceleration|momentum|kinetic energy|potential energy/.test(t) &&
    (set.has("forcesFigure") || set.has("forceFigure"))
  ) {
    const factory = set.has("forcesFigure") ? "forcesFigure" : "forceFigure";
    return { expr: forcesCode(factory, t, capJson), factory };
  }

  // --- earth & space ---
  if (/moon|lunar/.test(t) && set.has("moonPhasesFigure"))
    return { expr: `moonPhasesFigure(${C})`, factory: "moonPhasesFigure" };
  if (/season/.test(t) && set.has("seasonsFigure"))
    return { expr: `seasonsFigure(${C})`, factory: "seasonsFigure" };
  const solarRe = set.has("starFigure")
    ? /solar system|planets?\b|orbit/
    : /solar system|planets?\b|orbit|\bsun\b/;
  if (solarRe.test(t) && set.has("solarSystemFigure"))
    return { expr: `solarSystemFigure(${C})`, factory: "solarSystemFigure" };
  if (/day and night|day\/night|rotation of|earth.{0,12}(spin|rotat)/.test(t) && set.has("dayNightFigure"))
    return { expr: `dayNightFigure(${C})`, factory: "dayNightFigure" };
  if (/layers? of|earth'?s layer|crust|mantle|inside the earth|geolog/.test(t) && set.has("earthLayersFigure"))
    return {
      expr: `earthLayersFigure({ boundary: ${/volcano|magma|earthquake/.test(t)}, caption: ${capJson} })`,
      factory: "earthLayersFigure",
    };
  if (/volcano|volcanic|eruption|lava|magma/.test(t) && set.has("volcanoFigure"))
    return { expr: `volcanoFigure(${C})`, factory: "volcanoFigure" };
  if (/shadow/.test(t) && set.has("shadowFigure"))
    return {
      expr: `shadowFigure({ lowSun: ${/low|evening|sunset|long|short day/.test(t)}, caption: ${capJson} })`,
      factory: "shadowFigure",
    };
  if (/how we see|seeing|reflected light|reflection of light|light.{0,10}reflect/.test(t) && set.has("seeingFigure"))
    return { expr: `seeingFigure(${C})`, factory: "seeingFigure" };
  if (/\bsound\b|echo|vibration|pitch|volume|loudness|\bear\b/.test(t)) {
    if (set.has("soundFigure")) return { expr: `soundFigure(${C})`, factory: "soundFigure" };
    if (set.has("echoFigure")) return { expr: `echoFigure(${C})`, factory: "echoFigure" };
  }
  if (/magnet/.test(t)) {
    if (set.has("magnetFigure"))
      return { expr: `magnetFigure(${/repel/.test(t) ? '"repel"' : '"attract"'}, ${C})`, factory: "magnetFigure" };
    if (set.has("barMagnetFigure")) return { expr: `barMagnetFigure(${C})`, factory: "barMagnetFigure" };
  }
  if (/circuit|electric|electricity|battery|torch|\bbulb\b|\blamp\b|\bwires?\b/.test(t) && set.has("circuitFigure"))
    return {
      expr: `circuitFigure({ open: ${/open|break|not complete|loose|gap/.test(t)}, caption: ${capJson} })`,
      factory: "circuitFigure",
    };
  if (/atom|element|proton|neutron|electron|periodic/.test(t) && set.has("atomFigure"))
    return { expr: `atomFigure(${C})`, factory: "atomFigure" };

  // --- g8 physics extras ---
  if (/galaxy|nebula|universe|constellation/.test(t) && set.has("galaxyFigure"))
    return { expr: `galaxyFigure(${C})`, factory: "galaxyFigure" };
  if (/\bstar|\bsun\b|solar/.test(t) && set.has("starFigure"))
    return { expr: `starFigure(${C})`, factory: "starFigure" };
  if (/hertzsprung|hr diagram|luminosity|main sequence/.test(t) && set.has("hrDiagram"))
    return { expr: `hrDiagram(${C})`, factory: "hrDiagram" };
  if (/radioactive|decay|half.?life|isotope|nuclear|radiation.*atom/.test(t) && set.has("decayFigure"))
    return { expr: `decayFigure(${C})`, factory: "decayFigure" };
  if (/eclipse|umbra|penumbra/.test(t) && set.has("eclipseFigure"))
    return {
      expr: `eclipseFigure({ type: ${/lunar|moon/.test(t) ? '"lunar"' : '"solar"'}, caption: ${capJson} })`,
      factory: "eclipseFigure",
    };
  if (/pendulum|swing|oscillat/.test(t) && set.has("pendulumFigure"))
    return { expr: `pendulumFigure(${C})`, factory: "pendulumFigure" };
  if (/stability|stable|unstable|centre of gravity|center of gravity|toppl/.test(t) && set.has("stabilityFigure"))
    return { expr: `stabilityFigure(${C})`, factory: "stabilityFigure" };
  if (/buoyan|float|sink|density/.test(t) && set.has("buoyancyFigure"))
    return { expr: `buoyancyFigure(${C})`, factory: "buoyancyFigure" };
  if (/\beye\b|vision|sight|short.?sighted|long.?sighted|near point|far point|retina|cornea|lens of the eye/.test(t) && set.has("eyeFigure"))
    return { expr: `eyeFigure(${C})`, factory: "eyeFigure" };
  if (/expand|contract|thermal expansion/.test(t) && set.has("expansionFigure"))
    return { expr: `expansionFigure(${C})`, factory: "expansionFigure" };
  if (/radiation|conduction|convection|heat transfer|insulat/.test(t) && set.has("radiationFigure"))
    return { expr: `radiationFigure(${C})`, factory: "radiationFigure" };
  if (/generator|generate|induc/.test(t) && set.has("generatorFigure"))
    return { expr: `generatorFigure(${C})`, factory: "generatorFigure" };

  // --- fallback: process chain for sequential content, else key-point table ---
  if (/step|process|stage|cycle|first|then|next|finally|order|sequence|how to|method|investigation/.test(t)) {
    const p = fallbackProcess(heading, body, capText);
    if (p) return { expr: p, factory: "processFigure" };
  }
  return { expr: fallbackTable(heading, body, capText), factory: "acctTable" };
}

// ---------------------------------------------------------------------------
// AST helpers
// ---------------------------------------------------------------------------
function propOf(objLit, name) {
  for (const p of objLit.properties) {
    if (ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && p.name.text === name)
      return p;
  }
  return null;
}
function hasProp(objLit, name) {
  return !!propOf(objLit, name);
}
function indentAt(text, pos) {
  const ls = text.lastIndexOf("\n", pos - 1) + 1;
  const seg = text.slice(ls, pos);
  return /^[ \t]*$/.test(seg) ? seg : "";
}
/** Insert `figure: expr` after the last relevant property of an object literal. */
function figInsert(text, objLit, anchorName, expr, sf) {
  const anchor = propOf(objLit, anchorName) ?? objLit.properties[objLit.properties.length - 1];
  if (!anchor || !ts.isPropertyAssignment(anchor)) return null;
  const initEnd = anchor.initializer.getEnd();
  const indent = indentAt(text, anchor.getStart(sf));
  // look for a comma after the initializer
  let i = initEnd;
  while (i < text.length && /\s/.test(text[i])) i++;
  if (text[i] === ",") {
    return { pos: i + 1, text: `\n${indent}figure: ${expr},` };
  }
  return { pos: initEnd, text: `,\n${indent}figure: ${expr}` };
}

// ---------------------------------------------------------------------------
// New figure-essential question
// ---------------------------------------------------------------------------
let qCounter = 0;
function newQuestion(id, difficulty, marks, title, indent) {
  qCounter++;
  const totalMarks = marks;
  const steps =
    totalMarks === 3
      ? [
          ["Reads the overall trend correctly — the values rise from about 2 to 9 across the five trials", 1, "B"],
          ["Describes the pattern as a steady/overall increase (allow 'goes up' with reference to the graph)", 1, "B"],
          ["Suggests a plausible explanation linked to the trend, e.g. the measured quantity increases over the trials", 1, "R"],
        ]
      : [
          ["Reads individual values from the graph correctly (e.g. about 2 at trial 1 and 9 at trial 5)", 1, "B"],
          ["Identifies the overall upward trend across the five trials", 1, "B"],
          ["Describes the pattern precisely as an increase/steady rise rather than listing every point", 1, "B"],
          ["Suggests a plausible explanation that links to the increasing pattern", 1, "R"],
        ];
  const bi = indent;        // question object brace
  const pi = indent + "  "; // question properties
  const ii = indent + "    "; // markscheme members
  const si = indent + "      "; // markscheme arrays items
  const lines = [
    `${bi}{`,
    `${pi}id: ${JSON.stringify(id)},`,
    `${pi}difficulty: ${JSON.stringify(difficulty)},`,
    `${pi}totalMarks: ${totalMarks},`,
    `${pi}stem: ${JSON.stringify("The figure shows a line graph of readings recorded in five trials. Describe the overall trend in the data and suggest one reason that could explain it.")},`,
    `${pi}figure: dataGraph(`,
    `${pi}  [[1, 2], [2, 4], [3, 5], [4, 7], [5, 9]],`,
    `${pi}  {`,
    `${pi}    x: [0, 6],`,
    `${pi}    y: [0, 10],`,
    `${pi}    label: ${JSON.stringify("readings")},`,
    `${pi}    caption: ${JSON.stringify(cleanText(title, 60) + " — trial measurements.")},`,
    `${pi}  },`,
    `${pi}),`,
    `${pi}response: { type: "open" },`,
    `${pi}markscheme: {`,
    `${ii}principles: [`,
    `${si}{`,
    `${si}  kind: "skill",`,
    `${si}  name: "Reading a line graph",`,
    `${si}  statement: ${JSON.stringify("A line graph shows how a measured quantity changes; describe the overall trend before interpreting what it means.")},`,
    `${si}},`,
    `${ii}],`,
    `${ii}steps: [`,
    ...steps.map(
      ([reasoning, marks, code]) =>
        `${si}{ reasoning: ${JSON.stringify(reasoning)}, marks: ${marks}, markCode: "${code}" },`,
    ),
    `${ii}],`,
    `${ii}finalAnswer: ${JSON.stringify("The readings rise steadily from about 2 to 9 across the five trials, so the measured quantity increases over the trials.")},`,
    `${ii}commonErrors: [`,
    `${si}${JSON.stringify("Listing each point instead of describing the overall trend.")},`,
    `${si}${JSON.stringify("Suggesting an explanation that is not linked to the increasing pattern.")},`,
    `${ii}],`,
    `${ii}examinerNote: ${JSON.stringify("B marks for reading the trend; R mark for a plausible linked explanation.")},`,
    `${pi}},`,
    `${bi}}`,
  ];
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Per-file processing
// ---------------------------------------------------------------------------
function processFile(file, course, stats) {
  const text = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const set = setFor(course);
  const btecCtx = course === "edx-btec-health-social-care" ? "btec" : "science";
  const edits = []; // {pos, del, text}
  const used = new Set();
  let unfinished = false;
  let lastQuestionsArr = null;
  let lessonTitle = "";

  function walk(node) {
    // lesson title
    if (ts.isPropertyAssignment(node) && ts.isIdentifier(node.name) && node.name.text === "title" && ts.isStringLiteral(node.initializer)) {
      if (!lessonTitle) lessonTitle = node.initializer.text;
    }
    if (ts.isPropertyAssignment(node)) {
      const name = ts.isIdentifier(node.name) ? node.name.text : "";
      if (name === "questions" && ts.isArrayLiteralExpression(node.initializer)) {
        lastQuestionsArr = node.initializer;
      }
      if (name === "sections" && ts.isArrayLiteralExpression(node.initializer)) {
        // only lesson sections: parent obj must be value of `lesson` prop
        const parentObj = node.parent;
        const gp = parentObj && parentObj.parent;
        if (gp && ts.isPropertyAssignment(gp) && ts.isIdentifier(gp.name) && gp.name.text === "lesson") {
          for (const el of node.initializer.elements) {
            if (!ts.isObjectLiteralExpression(el)) continue;
            if (hasProp(el, "figure")) continue;
            const headingP = propOf(el, "heading");
            const bodyP = propOf(el, "body");
            const heading = strVal(headingP?.initializer);
            const body = strVal(bodyP?.initializer);
            const { expr, factory } = figFor(set, heading, body, btecCtx);
            const ins = figInsert(text, el, "body", expr, sf);
            if (ins) {
              edits.push(ins);
              used.add(factory);
              unfinished = true;
              stats.figures++;
            }
          }
        }
      }
      if (name === "workedExample" && ts.isObjectLiteralExpression(node.initializer)) {
        const we = node.initializer;
        const gp = we.parent;
        if (!hasProp(we, "figure")) {
          const probP = propOf(we, "problem");
          const solP = propOf(we, "solution");
          const heading = strVal(probP?.initializer);
          const body = strVal(solP?.initializer);
          const { expr, factory } = figFor(set, heading, body, btecCtx);
          const ins = figInsert(text, we, "solution", expr, sf);
          if (ins) {
            edits.push(ins);
            used.add(factory);
            unfinished = true;
            stats.figures++;
          }
        }
      }
    }
    ts.forEachChild(node, walk);
  }
  walk(sf);

  // Append figure-essential question to last concept's questions
  if (unfinished && lastQuestionsArr) {
    const els = lastQuestionsArr.elements.filter(ts.isObjectLiteralExpression);
    const lastEl = els[els.length - 1];
    let prefix = null;
    let n = 0;
    if (lastEl) {
      const idP = propOf(lastEl, "id");
      const idText = strVal(idP?.initializer);
      const m = /^(.*)-q(\d+)$/.exec(idText);
      if (m) {
        prefix = m[1];
        n = parseInt(m[2], 10);
      }
    }
    if (!prefix) {
      // fallback: derive from file name
      const base = path.basename(file, ".ts").replace(/[^a-z0-9]+/gi, "-");
      prefix = `${course}-${base}-q`;
      n = 0;
    }
    const id = `${prefix}-q${n + 1}`;
    const difficulty = course.startsWith("us-") ? "challenge" : "core";
    const marks = qCounter % 2 === 0 ? 3 : 4;

    // element indent: from last element or closing bracket
    let elemIndent;
    if (lastEl) {
      elemIndent = indentAt(text, lastEl.getStart(sf));
    } else {
      const closePos = lastQuestionsArr.getEnd() - 1;
      const closeIndent = indentAt(text, closePos);
      elemIndent = closeIndent + "  ";
    }
    const qText = newQuestion(id, difficulty, marks, lessonTitle, elemIndent);

    // insertion point: after last element's trailing comma, before `]`
    let pos;
    if (lastEl) {
      let i = lastEl.getEnd();
      while (i < text.length && /\s/.test(text[i])) i++;
      if (text[i] === ",") i++;
      pos = i;
    } else {
      pos = lastQuestionsArr.getStart(sf) + 1; // right after '['
    }
    edits.push({ pos, text: `\n${qText},` });
    used.add("dataGraph");
    stats.questions++;
  }

  if (!unfinished) {
    stats.skipped++;
    return;
  }

  // --- imports ---
  let importDecl = null;
  let lastImportEnd = -1;
  function findImports(node) {
    if (ts.isImportDeclaration(node)) {
      lastImportEnd = Math.max(lastImportEnd, node.getEnd());
      const ms = node.moduleSpecifier;
      if (ts.isStringLiteral(ms) && ms.text === "../figures.ts") importDecl = node;
    }
    ts.forEachChild(node, findImports);
  }
  findImports(sf);

  if (used.size) {
    if (importDecl && importDecl.importClause?.namedBindings && ts.isNamedImports(importDecl.importClause.namedBindings)) {
      const existing = importDecl.importClause.namedBindings.elements.map((e) => e.name.text);
      const merged = [...existing];
      for (const n of [...used].sort()) if (!merged.includes(n)) merged.push(n);
      const newText = `import { ${merged.join(", ")} } from "../figures.ts";`;
      edits.push({ pos: importDecl.getStart(sf), del: importDecl.getEnd() - importDecl.getStart(sf), text: newText });
    } else {
      const names = [...used].sort().join(", ");
      const ins = `\nimport { ${names} } from "../figures.ts";`;
      edits.push({ pos: lastImportEnd >= 0 ? lastImportEnd : 0, del: 0, text: ins });
    }
  }

  // apply edits descending
  edits.sort((a, b) => b.pos - a.pos);
  let out = text;
  for (const e of edits) {
    out = out.slice(0, e.pos) + e.text + out.slice(e.pos + (e.del ?? 0));
  }
  if (!DRY) fs.writeFileSync(file, out);
  stats.files++;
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

const stats = { files: 0, skipped: 0, figures: 0, questions: 0, factories: {} };
for (const course of COURSES) {
  const dir = path.join(ROOT, course);
  const files = collectFiles(dir).sort();
  console.log(`${course}: ${files.length} lesson files`);
  for (const f of files) {
    try {
      processFile(f, course, stats);
    } catch (err) {
      console.error(`ERROR ${f}: ${err.message}`);
      stats.errors = (stats.errors ?? 0) + 1;
    }
  }
}
console.log("DONE", JSON.stringify(stats));
