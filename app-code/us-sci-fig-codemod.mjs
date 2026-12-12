// Codemod: add `figure:` to every section + workedExample in unfinished US
// elementary science lesson files (us-science-prek/g0/g1/g2), and append one
// figure-essential question to the last concept's questions[].
// Run from repo root: node us-sci-fig-codemod.mjs [--dry]
import fs from "node:fs";
import path from "node:path";

const BASE = "src/content/courses";
const DRY = process.argv.includes("--dry");
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7);

const STR = JSON.stringify;
const cap = (s) => STR(String(s ?? "").replace(/\s+/g, " ").trim().slice(0, 90));
const optCap = (s) => `{caption:${cap(s)}}`;
const optInner = (s) => `caption:${cap(s)}`;

const PROCESS_ICONS = [
  "book-open", "flask", "zap", "check-circle", "arrow-right",
  "leaf", "globe", "atom", "repeat", "network",
];

function boldTerms(text, max = 5) {
  const out = [];
  const re = /\*\*([^*]{2,60})\*\*/g;
  let m;
  while ((m = re.exec(text)) && out.length < max * 2) {
    const t = m[1].replace(/[*`[\]()]/g, "").trim();
    if (t && !out.includes(t)) out.push(t.slice(0, 40));
  }
  return out.slice(0, max);
}

// ---------------------------------------------------------------------------
// Small labeledFigure scene builders (shapes limited to rect/circle/ellipse/
// path/line — never polygon).
// ---------------------------------------------------------------------------

function scene(shapes, labels, w, h, caption) {
  return {
    code: `labeledFigure({width:${w},height:${h},shapes:[${shapes.join(",")}],labels:[${labels.join(",")}],caption:${cap(caption)}})`,
    names: ["labeledFigure"],
  };
}
const L = (text, at, target) =>
  `{text:${STR(text)},at:[${at.join(",")}],target:[${target.join(",")}]}`;

/** Sun + cloud + rain: generic weather scene. */
function weatherFig(c) {
  const shapes = [
    `{t:"circle",cx:55,cy:50,r:20,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2}`,
    `{t:"line",x1:55,y1:18,x2:55,y2:28,stroke:"#d97706",strokeWidth:3}`,
    `{t:"line",x1:55,y1:72,x2:55,y2:82,stroke:"#d97706",strokeWidth:3}`,
    `{t:"line",x1:23,y1:50,x2:33,y2:50,stroke:"#d97706",strokeWidth:3}`,
    `{t:"line",x1:77,y1:50,x2:87,y2:50,stroke:"#d97706",strokeWidth:3}`,
    `{t:"line",x1:32,y1:27,x2:39,y2:34,stroke:"#d97706",strokeWidth:3}`,
    `{t:"line",x1:78,y1:27,x2:71,y2:34,stroke:"#d97706",strokeWidth:3}`,
    `{t:"ellipse",cx:200,cy:55,rx:38,ry:18,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2}`,
    `{t:"ellipse",cx:180,cy:45,rx:24,ry:15,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2}`,
    `{t:"ellipse",cx:222,cy:46,rx:22,ry:14,fill:"#e2e8f0",stroke:"#94a3b8",strokeWidth:2}`,
    `{t:"line",x1:175,y1:80,x2:168,y2:105,stroke:"#2563eb",strokeWidth:3}`,
    `{t:"line",x1:200,y1:80,x2:193,y2:105,stroke:"#2563eb",strokeWidth:3}`,
    `{t:"line",x1:225,y1:80,x2:218,y2:105,stroke:"#2563eb",strokeWidth:3}`,
    `{t:"line",x1:55,y1:110,x2:290,y2:110,stroke:"#16a34a",strokeWidth:3}`,
  ];
  const labels = [
    L("sun", [55, 8], [55, 22]),
    L("cloud", [290, 35], [225, 45]),
    L("rain", [290, 95], [210, 95]),
  ];
  return scene(shapes, labels, 310, 140, c);
}

/** Simple animal: head, body, legs; optional motion arrow. */
function animalFig(c, moving) {
  const shapes = [
    `{t:"ellipse",cx:150,cy:120,rx:58,ry:36,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"circle",cx:218,cy:92,r:26,fill:"url(#g-green)",opacity:0.5,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"circle",cx:226,cy:86,r:4,fill:"#1f2937"}`,
    `{t:"line",x1:118,y1:148,x2:104,y2:178,stroke:"#16a34a",strokeWidth:4}`,
    `{t:"line",x1:138,y1:150,x2:132,y2:180,stroke:"#16a34a",strokeWidth:4}`,
    `{t:"line",x1:165,y1:150,x2:172,y2:180,stroke:"#16a34a",strokeWidth:4}`,
    `{t:"line",x1:190,y1:148,x2:204,y2:178,stroke:"#16a34a",strokeWidth:4}`,
    `{t:"line",x1:90,y1:120,x2:60,y2:110,stroke:"#16a34a",strokeWidth:4}`,
  ];
  if (moving) {
    shapes.push(
      `{t:"line",x1:255,y1:60,x2:295,y2:60,stroke:"#2563eb",strokeWidth:3}`,
      `{t:"path",d:"M295 60 L285 55 M295 60 L285 65",fill:"none",stroke:"#2563eb",strokeWidth:3}`,
    );
  }
  const labels = [
    L("head", [255, 60], [224, 78]),
    L("body", [40, 60], [120, 100]),
    L("legs", [40, 185], [140, 170]),
    ...(moving ? [L("moves!", [300, 40], [285, 58])] : []),
  ];
  return scene(shapes, labels, 320, 200, c);
}

/** Habitat scene: tree, pond, sun, grass. */
function habitatFig(c) {
  const shapes = [
    `{t:"circle",cx:50,cy:45,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2}`,
    `{t:"line",x1:105,y1:120,x2:105,y2:175,stroke:"#92400e",strokeWidth:8}`,
    `{t:"circle",cx:105,cy:90,r:32,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"circle",cx:80,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"circle",cx:132,cy:105,r:20,fill:"url(#g-green)",opacity:0.7,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"ellipse",cx:250,cy:165,rx:48,ry:18,fill:"#7dd3fc",opacity:0.7,stroke:"#0284c7",strokeWidth:2}`,
    `{t:"line",x1:20,y1:178,x2:300,y2:178,stroke:"#16a34a",strokeWidth:3}`,
    `{t:"line",x1:30,y1:178,x2:30,y2:168,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"line",x1:60,y1:178,x2:60,y2:168,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"line",x1:270,y1:178,x2:270,y2:168,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"line",x1:290,y1:178,x2:290,y2:168,stroke:"#16a34a",strokeWidth:2}`,
  ];
  const labels = [
    L("tree — food & shelter", [160, 45], [105, 70]),
    L("pond — water", [310, 150], [275, 158]),
    L("habitat", [160, 200], [150, 185]),
  ];
  return scene(shapes, labels, 320, 215, c);
}

/** Simple person for body-parts lessons. */
function bodyFig(c) {
  const shapes = [
    `{t:"circle",cx:120,cy:52,r:28,fill:"url(#g-amber)",opacity:0.5,stroke:"#d97706",strokeWidth:2}`,
    `{t:"circle",cx:111,cy:48,r:3,fill:"#1f2937"}`,
    `{t:"circle",cx:129,cy:48,r:3,fill:"#1f2937"}`,
    `{t:"path",d:"M112 62 Q120 68 128 62",fill:"none",stroke:"#b45309",strokeWidth:2}`,
    `{t:"rect",x:98,y:84,w:44,h:62,rx:14,fill:"#93c5fd",stroke:"#2563eb",strokeWidth:2}`,
    `{t:"line",x1:100,y1:96,x2:70,y2:120,stroke:"#93c5fd",strokeWidth:10}`,
    `{t:"line",x1:140,y1:96,x2:170,y2:120,stroke:"#93c5fd",strokeWidth:10}`,
    `{t:"line",x1:110,y1:146,x2:104,y2:196,stroke:"#1e3a8a",strokeWidth:9}`,
    `{t:"line",x1:130,y1:146,x2:136,y2:196,stroke:"#1e3a8a",strokeWidth:9}`,
    `{t:"line",x1:20,y1:205,x2:220,y2:205,stroke:"#16a34a",strokeWidth:3}`,
  ];
  const labels = [
    L("head", [175, 30], [135, 45]),
    L("body", [190, 105], [142, 110]),
    L("arms", [30, 95], [78, 108]),
    L("legs", [30, 170], [92, 172]),
  ];
  return scene(shapes, labels, 230, 225, c);
}

/** Three material blocks: wood, metal, plastic. */
function materialsFig(c) {
  const shapes = [
    `{t:"rect",x:35,y:80,w:70,h:70,rx:6,fill:"#b45309",stroke:"#78350f",strokeWidth:2}`,
    `{t:"line",x1:45,y1:95,x2:95,y2:95,stroke:"#78350f",strokeWidth:1.5}`,
    `{t:"line",x1:45,y1:115,x2:95,y2:115,stroke:"#78350f",strokeWidth:1.5}`,
    `{t:"rect",x:135,y:80,w:70,h:70,rx:6,fill:"#94a3b8",stroke:"#475569",strokeWidth:2}`,
    `{t:"line",x1:150,y1:95,x2:190,y2:95,stroke:"#475569",strokeWidth:1.5}`,
    `{t:"line",x1:150,y1:115,x2:190,y2:115,stroke:"#475569",strokeWidth:1.5}`,
    `{t:"rect",x:235,y:80,w:70,h:70,rx:6,fill:"#f9a8d4",stroke:"#db2777",strokeWidth:2}`,
    `{t:"line",x1:35,y1:175,x2:305,y2:175,stroke:"#64748b",strokeWidth:3}`,
  ];
  const labels = [
    L("wood — hard, comes from trees", [70, 40], [70, 76]),
    L("metal — shiny, strong", [170, 40], [170, 76]),
    L("plastic — light, bends", [270, 40], [270, 76]),
  ];
  return scene(shapes, labels, 320, 195, c);
}

/** Two objects side by side for compare lessons. */
function compareFig(c, big = "big", small = "small") {
  const shapes = [
    `{t:"rect",x:40,y:70,w:150,h:95,rx:8,fill:"#93c5fd",stroke:"#2563eb",strokeWidth:2}`,
    `{t:"rect",x:230,y:105,w:75,h:50,rx:6,fill:"#93c5fd",opacity:0.6,stroke:"#2563eb",strokeWidth:2}`,
    `{t:"line",x1:30,y1:180,x2:320,y2:180,stroke:"#64748b",strokeWidth:3}`,
  ];
  const labels = [
    L(big, [115, 40], [115, 68]),
    L(small, [267, 85], [267, 103]),
  ];
  return scene(shapes, labels, 330, 200, c);
}

/** Light travelling in straight lines to an eye. */
function lightFig(c) {
  const shapes = [
    `{t:"circle",cx:45,cy:60,r:18,fill:"url(#g-amber)",stroke:"#d97706",strokeWidth:2}`,
    `{t:"line",x1:75,y1:50,x2:280,y2:50,stroke:"#f59e0b",strokeWidth:3}`,
    `{t:"line",x1:75,y1:80,x2:280,y2:80,stroke:"#f59e0b",strokeWidth:3}`,
    `{t:"line",x1:75,y1:110,x2:280,y2:110,stroke:"#f59e0b",strokeWidth:3}`,
    `{t:"circle",cx:290,cy:80,r:24,fill:"#fef3c7",stroke:"#b45309",strokeWidth:2}`,
    `{t:"circle",cx:296,cy:80,r:9,fill:"#1f2937"}`,
    `{t:"path",d:"M310 70 Q322 80 310 90",fill:"none",stroke:"#b45309",strokeWidth:3}`,
  ];
  const labels = [
    L("light source", [45, 25], [45, 40]),
    L("light travels in straight lines", [180, 35], [180, 48]),
    L("eye", [325, 55], [296, 62]),
  ];
  return scene(shapes, labels, 340, 145, c);
}

/** Mirror reflection: incident and reflected rays. */
function mirrorFig(c) {
  const shapes = [
    `{t:"line",x1:170,y1:30,x2:170,y2:190,stroke:"#475569",strokeWidth:5}`,
    `{t:"line",x1:50,y1:60,x2:170,y2:125,stroke:"#f59e0b",strokeWidth:3}`,
    `{t:"line",x1:170,y1:125,x2:295,y2:60,stroke:"#f59e0b",strokeWidth:3}`,
    `{t:"line",x1:170,y1:30,x2:170,y2:190,stroke:"#94a3b8",strokeWidth:1,dashed:true}`,
  ];
  const labels = [
    L("mirror", [185, 200], [170, 185]),
    L("light ray in", [95, 45], [105, 88]),
    L("light ray out (bounces)", [245, 45], [240, 88]),
  ];
  return scene(shapes, labels, 320, 215, c);
}

/** Object floating / sinking in water. */
function floatFig(c, sink) {
  const shapes = [
    `{t:"rect",x:30,y:120,w:270,h:70,rx:6,fill:"#bae6fd",opacity:0.6,stroke:"#0284c7",strokeWidth:2}`,
    `{t:"rect",x:135,y:${sink ? 150 : 95},w:60,h:${sink ? 40 : 55},rx:6,fill:"#f97316",stroke:"#c2410c",strokeWidth:2}`,
    `{t:"line",x1:30,y1:120,x2:300,y2:120,stroke:"#0284c7",strokeWidth:2}`,
  ];
  const labels = [
    L("water", [40, 105], [60, 118]),
    L("object", [230, 80], [165, sink ? 155 : 100]),
    L(sink ? "sinks" : "floats!", [270, 175], [220, 168]),
  ];
  return scene(shapes, labels, 330, 205, c);
}

/** Observation tools: magnifier + thermometer + notebook. */
function toolsFig(c) {
  const shapes = [
    `{t:"circle",cx:85,cy:70,r:30,fill:"none",stroke:"#2563eb",strokeWidth:5}`,
    `{t:"line",x1:108,y1:93,x2:140,y2:125,stroke:"#2563eb",strokeWidth:6}`,
    `{t:"rect",x:200,y:50,w:18,h:80,rx:8,fill:"#fef3c7",stroke:"#b45309",strokeWidth:2}`,
    `{t:"circle",cx:209,cy:95,r:10,fill:"#ef4444",stroke:"#b91c1c",strokeWidth:2}`,
    `{t:"rect",x:250,y:60,w:60,h:80,rx:6,fill:"#fde68a",stroke:"#b45309",strokeWidth:2}`,
    `{t:"line",x1:262,y1:80,x2:298,y2:80,stroke:"#b45309",strokeWidth:2}`,
    `{t:"line",x1:262,y1:100,x2:298,y2:100,stroke:"#b45309",strokeWidth:2}`,
    `{t:"line",x1:262,y1:120,x2:288,y2:120,stroke:"#b45309",strokeWidth:2}`,
  ];
  const labels = [
    L("magnifier — see small things", [60, 25], [70, 42]),
    L("thermometer — measure temperature", [330, 70], [225, 60]),
    L("notebook — record what you see", [320, 125], [280, 118]),
  ];
  return scene(shapes, labels, 330, 160, c);
}

/** Motion path: dashed trail with a ball and direction arrow. */
function motionFig(c) {
  const shapes = [
    `{t:"path",d:"M40 150 Q170 60 300 150",fill:"none",stroke:"#94a3b8",strokeWidth:2,dashed:true}`,
    `{t:"circle",cx:300,cy:150,r:14,fill:"#e11d48",stroke:"#9f1239",strokeWidth:2}`,
    `{t:"line",x1:40,y1:190,x2:310,y2:190,stroke:"#16a34a",strokeWidth:3}`,
    `{t:"line",x1:120,y1:60,x2:120,y2:80,stroke:"#2563eb",strokeWidth:3}`,
    `{t:"path",d:"M120 80 L115 70 M120 80 L125 70",fill:"none",stroke:"#2563eb",strokeWidth:3}`,
  ];
  const labels = [
    L("path the ball takes", [160, 45], [170, 78]),
    L("ball", [315, 135], [302, 140]),
    L("push makes it move", [80, 55], [118, 72]),
  ];
  return scene(shapes, labels, 340, 220, c);
}

/** Rocks and minerals scene. */
function rocksFig(c) {
  const shapes = [
    `{t:"ellipse",cx:70,cy:120,rx:45,ry:35,fill:"#94a3b8",stroke:"#475569",strokeWidth:2}`,
    `{t:"ellipse",cx:200,cy:110,rx:50,ry:40,fill:"#cbd5e1",stroke:"#475569",strokeWidth:2}`,
    `{t:"path",d:"M280 150 L310 80 L340 150 Z",fill:"#fcd34d",opacity:0.8,stroke:"#b45309",strokeWidth:2}`,
    `{t:"line",x1:20,y1:160,x2:340,y2:160,stroke:"#16a34a",strokeWidth:3}`,
    `{t:"line",x1:40,y1:160,x2:40,y2:150,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"line",x1:150,y1:160,x2:150,y2:150,stroke:"#16a34a",strokeWidth:2}`,
    `{t:"line",x1:260,y1:160,x2:260,y2:150,stroke:"#16a34a",strokeWidth:2}`,
  ];
  const labels = [
    L("rock", [70, 80], [70, 88]),
    L("mineral — shiny crystal", [330, 60], [310, 85]),
    L("ground", [180, 185], [180, 170]),
  ];
  return scene(shapes, labels, 360, 200, c);
}

/** Needs table helpers (acctTable). */
function needsTable(kind, c) {
  const rows =
    kind === "plant"
      ? [
          ["Water", "roots drink it up"],
          ["Sunlight", "makes food"],
          ["Air", "for breathing"],
          ["Soil", "holds roots, gives nutrients"],
        ]
      : [
          ["Food", "energy to grow and play"],
          ["Water", "stay healthy"],
          ["Air", "to breathe"],
          ["Shelter", "a safe place to rest"],
        ];
  return {
    code: `acctTable(["Need","Why it matters"],${STR(rows)},{title:${STR(`${kind === "plant" ? "Plants" : "Animals"} need`)},caption:${cap(c)}})`,
    names: ["acctTable"],
  };
}

/** Animal groups classification table. */
function groupsFig(c) {
  const rows = [
    ["Mammals", "hair or fur", "dog, cat, whale"],
    ["Birds", "feathers and beaks", "robin, duck, owl"],
    ["Fish", "scales and fins", "goldfish, shark"],
    ["Reptiles", "scaly skin", "snake, turtle, lizard"],
    ["Insects", "six legs", "ant, butterfly, bee"],
  ];
  return {
    code: `acctTable(["Group","Body covering","Examples"],${STR(rows)},{title:"Animal groups",caption:${cap(c)}})`,
    names: ["acctTable"],
  };
}

/** Simple machines table. */
function machinesFig(c) {
  const rows = [
    ["Lever", "lifts heavy things"],
    ["Wheel and axle", "rolls things easily"],
    ["Pulley", "lifts with a rope"],
    ["Inclined plane", "helps you go up"],
    ["Wedge", "splits or holds"],
  ];
  return {
    code: `acctTable(["Machine","What it helps us do"],${STR(rows)},{title:"Simple machines",caption:${cap(c)}})`,
    names: ["acctTable"],
  };
}

/** Five senses table. */
function sensesFig(c) {
  const rows = [
    ["Sight", "eyes", "light and color"],
    ["Hearing", "ears", "sounds"],
    ["Touch", "skin", "feel and temperature"],
    ["Smell", "nose", "odors"],
    ["Taste", "tongue", "flavors"],
  ];
  return {
    code: `acctTable(["Sense","Body part","What it notices"],${STR(rows)},{title:"Our five senses",caption:${cap(c)}})`,
    names: ["acctTable"],
  };
}

/** Observation / investigation process figure. */
function processFig(stages, caption, layout = "row", loop) {
  const lit = `[${stages
    .map((s, i) => {
      const ic = typeof s === "string" ? PROCESS_ICONS[i % PROCESS_ICONS.length] : s.icon;
      const title = typeof s === "string" ? s : s.title;
      const detail = typeof s === "string" ? undefined : s.detail;
      return `{title:${STR(title)},${detail ? `subtitle:${STR(detail)},` : ""}icon:${STR(ic)}}`;
    })
    .join(",")}]`;
  return {
    code: `processFigure(${lit},{layout:${STR(layout)},${loop ? "loop:true," : ""}${optInner(caption)}})`,
    names: ["processFigure"],
  };
}

function cycleFig(stages, caption) {
  const lit = `[${stages.map((s) => `{title:${STR(s.title)},detail:${STR(s.detail ?? "")}}`).join(",")}]`;
  return {
    code: `cycleFigure(${lit},{caption:${cap(caption)}})`,
    names: ["cycleFigure"],
  };
}

function forcesFig(forceList, objectLabel, caption) {
  const lit = `[${forceList
    .map((f) => `{name:${STR(f.name)},direction:${STR(f.direction)}}`)
    .join(",")}]`;
  return {
    code: `forcesFigure({forces:${lit},objectLabel:${STR(objectLabel)},${optInner(caption)}})`,
    names: ["forcesFigure"],
  };
}

function particleFig(state, caption) {
  return {
    code: `particleFigure(${STR(state)},{caption:${cap(caption)}})`,
    names: ["particleFigure"],
  };
}

function statesFig(caption) {
  return { code: `statesFigure(${optCap(caption)})`, names: ["statesFigure"] };
}
function dissolvingFig(caption, solute) {
  return {
    code: `dissolvingFigure({${solute ? `solute:${STR(solute)},` : ""}${optInner(caption)}})`,
    names: ["dissolvingFigure"],
  };
}
function magnetFig(arrangement, caption) {
  return {
    code: `magnetFigure(${STR(arrangement)},{caption:${cap(caption)}})`,
    names: ["magnetFigure"],
  };
}
function circuitFig(caption, opts = {}) {
  const inner = [
    opts.open ? "open:true" : "",
    opts.broken ? "broken:true" : "",
    `caption:${cap(caption)}`,
  ]
    .filter(Boolean)
    .join(",");
  return { code: `circuitFigure({${inner}})`, names: ["circuitFigure"] };
}
function shadowFig(caption, lowSun) {
  return {
    code: `shadowFigure({${lowSun ? "lowSun:true," : ""}${optInner(caption)}})`,
    names: ["shadowFigure"],
  };
}
function seasonsFig(caption) {
  return { code: `seasonsFigure(${optCap(caption)})`, names: ["seasonsFigure"] };
}
function dayNightFig(caption) {
  return { code: `dayNightFigure(${optCap(caption)})`, names: ["dayNightFigure"] };
}
function solarSystemFig(caption) {
  return { code: `solarSystemFigure(${optCap(caption)})`, names: ["solarSystemFigure"] };
}
function moonPhasesFig(caption) {
  return { code: `moonPhasesFigure(${optCap(caption)})`, names: ["moonPhasesFigure"] };
}
function earthLayersFig(caption) {
  return { code: `earthLayersFigure(${optCap(caption)})`, names: ["earthLayersFigure"] };
}
function volcanoFig(caption) {
  return { code: `volcanoFigure(${optCap(caption)})`, names: ["volcanoFigure"] };
}
function soundFig(caption) {
  return { code: `soundFigure(${optCap(caption)})`, names: ["soundFigure"] };
}
function seeingFig(caption) {
  return { code: `seeingFigure(${optCap(caption)})`, names: ["seeingFigure"] };
}
function teethFig(caption) {
  return { code: `teethFigure(${optCap(caption)})`, names: ["teethFigure"] };
}
function plantFig(caption) {
  return { code: `plantFigure(${optCap(caption)})`, names: ["plantFigure"] };
}
function flowerFig(caption) {
  return { code: `flowerFigure(${optCap(caption)})`, names: ["flowerFigure"] };
}
function chainFig(items, caption) {
  const lit = `[${items.map((i) => STR(i)).join(",")}]`;
  return {
    code: `chainFigure(${lit},{caption:${cap(caption)}})`,
    names: ["chainFigure"],
  };
}

// ---------------------------------------------------------------------------
// Topic picker for US elementary science.
// ---------------------------------------------------------------------------
function pickUS(ctx) {
  const t = ctx.text;
  const c = ctx.caption;
  const R = [
    // --- seasons first (distinctive; avoids "fall"/weather collisions) ---
    [/\bseasons?\b|spring|summer|autumn|winter/, () => seasonsFig(c)],

    // --- space & earth ---
    [/moon phase|phases of the moon|lunar/, () => moonPhasesFig(c)],
    [/day and night|night and day|day or night|sunrise|sunset|daytime|nighttime|night sky|day sky|daily pattern|each day|every day|why.*dark/, () => dayNightFig(c)],
    [/inside the earth|earth.?s layers|earth.?s inside|\bcore\b|\bmantle\b|\bcrust\b/, () => earthLayersFig(c)],
    [/volcano|lava|eruption/, () => volcanoFig(c)],
    [/shadow|blocked light|blocks the light/, () => shadowFig(c, /low|morning|evening/.test(t))],
    [/\bconstellations?\b|\bstars?\b|\bplanets?\b|\bmoons?\b|\bsun\b|solar system|outer space|eclipse/, () => solarSystemFig(c)],

    // --- weather (before generic "sky") ---
    [/weather tool|rain gauge|wind vane|barometer|measure.*weather/, () => ({
      code: `acctTable(["Tool","What it measures"],${STR([["thermometer","temperature"],["rain gauge","amount of rain"],["wind vane","wind direction"],["barometer","air pressure"]])},{title:"Weather tools",caption:${cap(c)}})`,
      names: ["acctTable"],
    })],
    [/weather|\bclouds?\b|\brain\b|\bsnow\b|\bwind\b|storm|forecast|temperature|sunny|cloudy/, () => weatherFig(c)],
    [/\bsky\b|changes in the sky/, () => solarSystemFig(c)],

    // --- matter ---
    [/\bparticles?\b/, () => particleFig(/solid/.test(t) ? "solid" : /liquid/.test(t) ? "liquid" : "gas", c)],
    [/dissolv|solution(s)? (of|in) (water|salt|sugar|mixture)|mix.*(water|salt|sugar)|disappear/, () => dissolvingFig(c)],
    [/\bfloat|\bsink\b|buoyan/, () => floatFig(c, /sink|heavy/.test(t))],
    [/\bmaterials?\b|\bwood\b|\bmetal\b|plastic|\bglass\b|\bpaper\b|fabric|rubber|propert/, () => materialsFig(c)],
    [/states? of matter|state of matter|three states|solid.*liquid.*gas|liquid.*gas.*solid|\bsolid\b.*\bliquid\b|\bliquid\b.*\bgas\b|\bgas\b.*\bsolid\b|\bmatter\b/, () => statesFig(c)],

    // --- plants & animals ---
    [/flower|pistil|stamen|petal|sepal|pollinat|ovule/, () => flowerFig(c)],
    [/life cycle|metamorphosis|grow.*(seed|egg|baby)|seed.*sprout/, () => {
      if (/plant|seed|flower/.test(t)) {
        return cycleFig(
          [
            { title: "seed", detail: "rests in the soil" },
            { title: "sprout", detail: "root and shoot appear" },
            { title: "seedling", detail: "grows leaves" },
            { title: "adult plant", detail: "makes seeds" },
          ],
          c,
        );
      }
      return cycleFig(
        [
          { title: "baby", detail: "newborn animal" },
          { title: "young", detail: "grows and learns" },
          { title: "adult", detail: "can have babies" },
        ],
        c,
      );
    }],
    [/parts of a plant|plant part|\broots?\b|\bstem\b|\bleaves?\b|photosynthesis|\bseeds?\b/, () => plantFig(c)],
    [/what plants need|plants need|plant needs/, () => needsTable("plant", c)],
    [/what animals need|animals need|animal needs/, () => needsTable("animal", c)],
    [/animal groups?|\bmammals?\b|\bbirds?\b|\bfish\b|\breptiles?\b|amphibian|\binsects?\b|classif|sort.*animal/, () => groupsFig(c)],
    [/body parts?|animal bod|how animals move|\bfly|\bswim|\bhop|slither|crawl|\blegs?\b|\bwings?\b|\bfins?\b|beak|\btail\b/, () => animalFig(c, /move|fly|swim|hop|slither|crawl/.test(t))],
    [/habitat|home of|where.*live|live in/, () => habitatFig(c)],
    [/food chain|food web|what.*eat|predator|prey|who eats/, () =>
      chainFig(boldTerms(ctx.body || ctx.text, 4).length >= 3
        ? boldTerms(ctx.body || ctx.text, 4)
        : ["plant", "small animal", "big animal"], c)],
    [/living things?|\balive\b|nonliving|living vs|needs.*food.*water.*air/, () => ({
      code: `acctTable(["Living things","Nonliving things"],${STR([["grow and change","do not grow"],["need food, water and air","need none of these"],["can have babies","cannot have babies"],["respond to the world","do not respond"]])},{title:"Living vs nonliving",caption:${cap(c)}})`,
      names: ["acctTable"],
    })],

    // --- body & senses ---
    [/teeth|dental|brush|\btooth\b/, () =>
      /conserv|reuse|recycle|reduce/.test(t) ? null : teethFig(c)],
    [/\bheart\b|\blungs?\b|\bbones?\b|muscles?|\bbrain\b|\bblood\b|digest|stomach|exercise|healthy bod|body parts?|parts of the body|body and sense|five senses|\bsenses?\b/, () =>
      /sense/.test(t) && !/body|bod(y|ies)/.test(t) ? sensesFig(c) : bodyFig(c)],
    [/\bsmell\b|\btaste\b|\bnose\b|tongue|odor|flavor/, () => sensesFig(c)],
    [/touch|feel|texture|\bsoft\b|\bhard\b|\brough\b|\bsmooth\b|temperature/, () => ({
      code: `acctTable(["Word","What it means"],${STR([["soft","easy to squish"],["hard","firm, does not bend"],["rough","bumpy surface"],["smooth","flat surface"],["hot","high temperature"],["cold","low temperature"]])},{title:"Describing how things feel",caption:${cap(c)}})`,
      names: ["acctTable"],
    })],

    // --- light & sound (late: plant/animal/body/matter text often mentions
    //     "see", "light" or "sound" — their figures win first) ---
    [/reflect|bounce|\bmirror\b/, () => mirrorFig(c)],
    [/how light|light travel|ray of light|light beam|straight line.*light|\blight\b.*(travel|ray|beam|straight)/, () => lightFig(c)],
    [/\bsound\b|\bhear\b|\bears?\b|noise|loud|quiet|pitch|vibrat|echo/, () => soundFig(c)],
    [/bright|dark|\bsee\b|\bsight\b|\beyes?\b|\blook\b|\bwatch\b|colour?|vision/, () => seeingFig(c)],

    // --- forces & motion ---
    [/friction|\brough\b|smooth surface|slow down|speed up/, () =>
      forcesFig(
        [
          { name: "push", direction: "right" },
          { name: "friction", direction: "left" },
          { name: "gravity", direction: "down" },
        ],
        "object",
        c,
      )],
    [/\bgravity\b/, () =>
      forcesFig(
        [
          { name: "gravity", direction: "down" },
          { name: "push", direction: "right" },
        ],
        "object",
        c,
      )],
    [/\bpush|\bpull|\bforces?\b|move it|slide|\broll/, () =>
      forcesFig(
        [
          { name: "push", direction: "right" },
          { name: "pull", direction: "left" },
          { name: "gravity", direction: "down" },
        ],
        "object",
        c,
      )],
    [/\bmotion\b|\bmove|speed|fast|slow|direction|\bpatterns?\b/, () => motionFig(c)],
    [/\bmachines?\b|lever|pulley|wheel|incline|wedge|screw/, () => machinesFig(c)],
    [/magnet|attract|repel|north pole|south pole/, () => magnetFig(/repel/.test(t) ? "repel" : "attract", c)],
    [/open circuit|broken circuit|does not work|no light/, () => circuitFig(c, { open: true })],
    [/circuit|battery|bulb|electric|wire|\bswitch\b/, () => circuitFig(c)],

    // --- observing & engineering ---
    [/tool|magnifier|observ|notice|detail|record|investigate|experiment|\btest|predict|question|\bdata\b|measure|compare|bigger|smaller|longer|heavier|lighter|estimate|sort|classif|\bpatterns?\b/, () => {
      if (/design|engineer|plan|problem|solution|build|improv|prototype/.test(t))
        return cycleFig([
          { title: "ask", detail: "what is the problem?" },
          { title: "plan", detail: "how will we solve it?" },
          { title: "build", detail: "make a model" },
          { title: "test & improve", detail: "try it and fix it" },
        ], c);
      if (/tool|magnifier|observ|notice/.test(t)) return toolsFig(c);
      if (/sort|classif|group/.test(t))
        return processFig(["look closely", "compare", "group alike things", "name the group"], c);
      if (/measure|compare|bigger|smaller|longer|heavier|lighter|estimate/.test(t))
        return compareFig(c);
      if (/investigate|experiment|test|predict|question|record|data/.test(t))
        return processFig(["ask a question", "predict", "observe carefully", "record what you see"], c);
      return processFig(["look", "compare", "sort", "record"], c);
    }],
    [/natural resources?|\bconserv|reuse|recycle|reduce|earth.?s resource|use.*resource/, () => ({
      code: `acctTable(["Resource","We use it for"],${STR([["sunlight","grows plants, warms us"],["water","drinking, growing food"],["soil","growing plants"],["rocks and minerals","building, making things"],["air","breathing, wind power"]])},{title:"Earth's resources",caption:${cap(c)}})`,
      names: ["acctTable"],
    })],
    [/\brocks?\b|mineral|fossil/, () => rocksFig(c)],
  ];
  for (const [re, fn] of R) {
    if (re.test(t)) {
      const r = fn();
      if (r) return r;
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Fallbacks + file processing (adapted from us-fig-codemod.mjs)
// ---------------------------------------------------------------------------

function unescapeTs(s) {
  return s.replace(/\\n/g, " ").replace(/\\"/g, '"').replace(/\\\\/g, "\\");
}

function parseVocab(src) {
  const vocab = [];
  const re = /term\s*:\s*"((?:[^"\\]|\\[\s\S])*)"\s*,\s*definition\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/g;
  let m;
  while ((m = re.exec(src))) {
    vocab.push({ term: m[1], definition: m[2] });
    if (vocab.length > 12) break;
  }
  return vocab;
}

function parseKeyFormulas(src) {
  const out = [];
  const kfStart = src.indexOf("keyFormulas:");
  const weStart = src.indexOf("workedExample:", kfStart);
  const region = kfStart >= 0 ? src.slice(kfStart, weStart > kfStart ? weStart : kfStart + 3000) : "";
  const re = /name\s*:\s*"((?:[^"\\]|\\[\s\S])*)"\s*,\s*statement\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/g;
  let m;
  while ((m = re.exec(region))) out.push({ name: m[1], statement: m[2] });
  return out;
}

function cleanCell(s) {
  return unescapeTs(String(s ?? "")).replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
}

function fallbackFig(ctx, counter) {
  const terms = boldTerms(ctx.body || ctx.text, 5);
  if (terms.length >= 3) {
    return {
      code: `processFigure(${STR(terms.map((t, i) => ({ title: t, icon: PROCESS_ICONS[i % PROCESS_ICONS.length] })))},${optCap(ctx.caption)})`,
      names: ["processFigure"],
    };
  }
  if (ctx.vocab.length) {
    const n = ctx.vocab.length;
    const start = (counter * 2) % n;
    const slice = [];
    for (let i = 0; i < Math.min(4, n); i++) slice.push(ctx.vocab[(start + i) % n]);
    const rows = slice.map((v) => [cleanCell(v.term), cleanCell(v.definition)]);
    return {
      code: `acctTable(["Term","Definition"],${STR(rows)},{title:${STR(ctx.caption)},caption:${STR(`Key terms for ${ctx.lessonTitle}`.slice(0, 90))}})`,
      names: ["acctTable"],
    };
  }
  if (ctx.keyFormulas.length) {
    const rows = ctx.keyFormulas.slice(0, 4).map((k) => [STR(k.name), STR(k.statement)]);
    return {
      code: `acctTable(["Quantity","Relationship"],${STR(rows)},{title:${STR(ctx.caption)},caption:${STR(`Key relationships for ${ctx.lessonTitle}`.slice(0, 90))}})`,
      names: ["acctTable"],
    };
  }
  return null;
}

function pickFigure(ctx, counter) {
  const hit = pickUS(ctx);
  if (hit) return hit;
  return fallbackFig(ctx, counter);
}

function processFile(file) {
  let src = fs.readFileSync(file, "utf8");
  const hadFig = /figure:/.test(src);
  const lessonTitle = (src.match(/title\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/) || [])[1] || "Lesson";
  const vocab = parseVocab(src);
  const keyFormulas = parseKeyFormulas(src);
  const conceptIds = [...src.matchAll(/^ {6}id: "([^"]+)"/gm)].map((m) => m[1]);
  const conceptTitles = [...src.matchAll(/^ {6}title: "([^"]+)"/gm)].map((m) => m[1]);
  const lastConceptId = conceptIds[conceptIds.length - 1];
  const lastConceptTitle = conceptTitles[conceptTitles.length - 1] || lastConceptId;
  const names = new Set();
  let counter = 0;
  let edits = 0;

  const mkCtx = (text, caption, body) => ({
    text: text.toLowerCase(),
    caption,
    body: (body || "").toLowerCase(),
    lessonTitle: unescapeTs(lessonTitle),
    vocab,
    keyFormulas,
  });

  // --- sections ---
  const heads = [...src.matchAll(/heading\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/g)];
  const inserts = [];
  for (let i = 0; i < heads.length; i++) {
    const h = heads[i];
    const hEnd = h.index + h[0].length;
    let boundary = src.length;
    for (const key of ["keyFormulas:", "workedExample:", "questions:"]) {
      const p = src.indexOf(key, hEnd);
      if (p > 0 && p < boundary) boundary = p;
    }
    if (i + 1 < heads.length && heads[i + 1].index < boundary) boundary = heads[i + 1].index;
    const sectionSlice = src.slice(hEnd, boundary);
    if (/figure:/.test(sectionSlice)) continue;
    const bodyMatch = /body\s*:/.exec(src.slice(hEnd, boundary));
    if (!bodyMatch) {
      console.log(`  !! no body after heading in ${file}`);
      continue;
    }
    const bodyIdx = hEnd + bodyMatch.index;
    const lineStart = src.lastIndexOf("\n", bodyIdx) + 1;
    const indent = src.slice(lineStart, bodyIdx).match(/^\s*/)[0];
    const bodyTextM = /body\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/.exec(src.slice(hEnd, boundary));
    const bodyText = bodyTextM ? bodyTextM[1] : "";
    const headingText = unescapeTs(h[1]);
    const ctx = mkCtx(`${lessonTitle} ${headingText} ${bodyText.slice(0, 400)}`, headingText, bodyText);
    const fig = pickFigure(ctx, counter++);
    if (!fig) {
      console.log(`  !! no figure for section "${headingText}" in ${file}`);
      continue;
    }
    fig.names.forEach((n) => names.add(n));
    inserts.push({ pos: lineStart, text: `${indent}figure: ${fig.code},\n` });
    edits++;
  }

  // --- workedExamples ---
  const wes = [...src.matchAll(/workedExample\s*:\s*\{/g)];
  for (const we of wes) {
    const weEnd = we.index + we[0].length;
    let boundary = src.length;
    for (const key of ["workedExample:", "questions:", "concepts:"]) {
      const p = src.indexOf(key, weEnd);
      if (p > 0 && p < boundary) boundary = p;
    }
    const slice = src.slice(weEnd, boundary);
    if (/figure:/.test(slice)) continue;
    const lineEnd = src.indexOf("\n", weEnd);
    const weLineStart = src.lastIndexOf("\n", we.index) + 1;
    const weIndent = src.slice(weLineStart, we.index).match(/^\s*/)[0] + "  ";
    const probM = /problem\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/.exec(slice);
    const solM = /solution\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/.exec(slice);
    const ctxText = `${lessonTitle} ${(probM ? probM[1] : "")} ${(solM ? solM[1] : "")}`.slice(0, 800);
    const ctx = mkCtx(ctxText, `Worked example — ${unescapeTs(lessonTitle)}`, solM ? solM[1] : "");
    const fig = pickFigure(ctx, counter++);
    if (!fig) {
      console.log(`  !! no figure for workedExample in ${file}`);
      continue;
    }
    fig.names.forEach((n) => names.add(n));
    inserts.push({ pos: lineEnd + 1, text: `${weIndent}figure: ${fig.code},\n` });
    edits++;
  }

  // --- append figure-essential question to LAST concept ---
  let appended = false;
  if (lastConceptId && /^ {6}title:/m.test(src)) {
    const tailRe = /\n( +)\],\n +\},\n +\],\n\};\s*$/;
    const tm = tailRe.exec(src);
    if (tm) {
      const qCloseIndent = tm[1].length;
      const insertPos = src.length - tm[0].length + 1;
      const itemIndent = " ".repeat(qCloseIndent + 2);
      const propIndent = " ".repeat(qCloseIndent + 4);
      const before = src.slice(Math.max(0, insertPos - 12000), insertPos);
      const lastQStart = before.lastIndexOf(`\n${itemIndent}{`);
      const lastQ = lastQStart >= 0 ? before.slice(lastQStart) : before;
      if (!/figure:/.test(lastQ)) {
        const qre = new RegExp(lastConceptId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "-q(\\d+)", "g");
        let maxQ = 0;
        let mm;
        while ((mm = qre.exec(src))) maxQ = Math.max(maxQ, parseInt(mm[1], 10));
        const qid = `${lastConceptId}-q${maxQ + 1}`;
        const t1 = vocab[0] ? unescapeTs(vocab[0].term) : unescapeTs(lastConceptTitle);
        const t2 = vocab[1] ? unescapeTs(vocab[1].term) : t1;
        const lt = unescapeTs(lessonTitle);
        const ct = unescapeTs(lastConceptTitle);
        const rows = vocab.slice(0, 6).map((v) => [STR(v.term), STR(v.definition)]);
        const qFig = `acctTable(["Term","Definition"],${STR(rows)},{title:${STR(lt)},caption:${STR(`Key vocabulary for ${lt}`.slice(0, 90))}})`;
        names.add("acctTable");
        const stem = `The table lists the key vocabulary for "${lt}". Using the meanings given in the table, (i) state the meaning of "${t1}"; and (ii) explain how "${t2}" is relevant to ${ct}.`;
        const q = [
          `${itemIndent}{`,
          `${propIndent}id: ${STR(qid)},`,
          `${propIndent}difficulty: "core",`,
          `${propIndent}totalMarks: 3,`,
          `${propIndent}stem: ${STR(stem)},`,
          `${propIndent}figure: ${qFig},`,
          `${propIndent}response: { type: "open" },`,
          `${propIndent}markscheme: {`,
          `${propIndent}  principles: [`,
          `${propIndent}    {`,
          `${propIndent}      kind: "definition",`,
          `${propIndent}      name: "Table terms",`,
          `${propIndent}      statement: "Each term's meaning is given in the figure table.",`,
          `${propIndent}    },`,
          `${propIndent}  ],`,
          `${propIndent}  steps: [`,
          `${propIndent}    {`,
          `${propIndent}      reasoning: ${STR(`Recall the definition of "${t1}" exactly as given in the table.`)},`,
          `${propIndent}      marks: 1,`,
          `${propIndent}      markCode: "B",`,
          `${propIndent}    },`,
          `${propIndent}    {`,
          `${propIndent}      reasoning: ${STR(`Apply the meaning of "${t1}" to explain its role in ${ct}.`)},`,
          `${propIndent}      marks: 1,`,
          `${propIndent}      markCode: "R",`,
          `${propIndent}    },`,
          `${propIndent}    {`,
          `${propIndent}      reasoning: ${STR(`Use the definition of "${t2}" from the table to explain its relevance to ${ct}.`)},`,
          `${propIndent}      marks: 1,`,
          `${propIndent}      markCode: "A",`,
          `${propIndent}    },`,
          `${propIndent}  ],`,
          `${propIndent}  finalAnswer: ${STR(`"${t1}" and "${t2}" defined and applied using the table.`)},`,
          `${propIndent}  commonErrors: [${STR("Answering from memory instead of using the table.")},${STR("Confusing the two terms.")}],`,
          `${propIndent}},`,
          `${itemIndent}},`,
        ].join("\n");
        inserts.push({ pos: insertPos, text: q + "\n" });
        appended = true;
        edits++;
      }
    } else {
      console.log(`  !! tail pattern not found in ${file}`);
    }
  }

  if (!edits) {
    console.log(`  -- nothing to do in ${file}`);
    return { file, edits: 0 };
  }

  inserts.sort((a, b) => b.pos - a.pos);
  for (const ins of inserts) {
    src = src.slice(0, ins.pos) + ins.text + src.slice(ins.pos);
  }

  const sorted = [...names].sort();
  const importRe = /import\s*\{([^}]*)\}\s*from\s*"\.\.\/figures\.ts";/;
  const im = importRe.exec(src);
  if (im) {
    const existing = im[1].split(",").map((s) => s.trim()).filter(Boolean);
    const merged = [...new Set([...existing, ...sorted])].sort();
    src = src.replace(im[0], `import {\n  ${merged.join(",\n  ")},\n} from "../figures.ts";`);
  } else {
    const typeImport = /import type \{ Lesson \} from "[^"]+";\n/;
    const ni = typeImport.exec(src);
    const imp = `import {\n  ${sorted.join(",\n  ")},\n} from "../figures.ts";\n`;
    if (ni) src = src.replace(ni[0], ni[0] + imp);
    else src = imp + src;
  }

  if (!DRY) fs.writeFileSync(file, src);
  console.log(`${DRY ? "[dry] " : ""}${file}: +${edits} figures/question${appended ? " (+q)" : ""}, imports: ${sorted.join(", ")}${hadFig ? " (had some figures)" : ""}`);
  return { file, edits };
}

// ---------------------------------------------------------------------------
const COURSES = [
  "us-science-prek",
  "us-science-g0",
  "us-science-g1",
  "us-science-g2",
];

let total = 0;
const failures = [];
for (const dir of COURSES) {
  if (ONLY && dir !== ONLY) continue;
  const root = path.join(BASE, dir);
  if (!fs.existsSync(root)) continue;
  const files = [];
  (function walk(p) {
    for (const e of fs.readdirSync(p, { withFileTypes: true })) {
      const fp = path.join(p, e.name);
      if (e.isDirectory()) walk(fp);
      else if (/^lesson-.*\.ts$/.test(e.name)) files.push(fp);
    }
  })(root);
  files.sort();
  for (const f of files) {
    const src = fs.readFileSync(f, "utf8");
    const heads = (src.match(/heading\s*:/g) || []).length;
    const wes = (src.match(/workedExample\s*:/g) || []).length;
    // count figures that belong to sections/workedExamples only (rough):
    // process every file; per-section checks skip already-figured ones.
    void heads;
    void wes;
    try {
      const r = processFile(f);
      total += r.edits;
    } catch (e) {
      failures.push(`${f}: ${e.message}`);
      console.log(`  !! ERROR ${f}: ${e.message}`);
    }
  }
}
console.log(`\nDone. Total insertions: ${total}. Failures: ${failures.length}`);
failures.forEach((f) => console.log("FAIL " + f));
