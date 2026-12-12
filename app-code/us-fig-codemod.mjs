// Codemod: add `figure:` to every section + workedExample in unfinished US
// science lesson files, and append one figure-essential question to the last
// concept's questions[]. Run from repo root: node us-fig-codemod.mjs
import fs from "node:fs";
import path from "node:path";

const BASE = "src/content/courses";
const DRY = process.argv.includes("--dry");

const STR = JSON.stringify;
const cap = (s) => STR(String(s ?? "").replace(/\s+/g, " ").trim().slice(0, 90));
const optCap = (s) => `{caption:${cap(s)}}`;
const optInner = (s) => `caption:${cap(s)}`;
const callO = (n, s) => `${n}(${optCap(s)})`; // opts-style {caption}
const callS = (n, s) => `${n}(${cap(s)})`; // string-caption style

// ---------------------------------------------------------------------------
// Figure pickers. Each returns { code, names:[imported factory names] }.
// ---------------------------------------------------------------------------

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

function processFig(terms, caption) {
  if (terms.length < 3) return null;
  const stages = terms.map((t, i) => ({
    title: t,
    icon: PROCESS_ICONS[i % PROCESS_ICONS.length],
  }));
  const code = `processFigure(${STR(stages.map((s) => ({ title: s.title, icon: s.icon })))},${optCap(caption)})`;
  // build literal manually for readability
  const lit = `[${stages
    .map((s) => `{title:${STR(s.title)},icon:${STR(s.icon)}}`)
    .join(",")}]`;
  return {
    code: `processFigure(${lit},{layout:"row",${optInner(caption)}})`,
    names: ["processFigure"],
  };
}

function cleanCell(s) {
  return unescapeTs(String(s ?? "")).replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
}

function vocabTable(vocab, sliceStart, columns, title, caption) {
  const n = vocab.length;
  if (!n) return null;
  const start = ((sliceStart % n) + n) % n;
  const slice = [];
  for (let i = 0; i < Math.min(4, n); i++) slice.push(vocab[(start + i) % n]);
  const rows = slice.map((v) => [cleanCell(v.term), cleanCell(v.definition)]);
  return {
    code: `acctTable(${STR(columns)},${STR(rows)},{title:${STR(title)},caption:${STR(caption)}})`,
    names: ["acctTable"],
  };
}

// --- BIO -------------------------------------------------------------------
function pickBio(ctx) {
  const t = ctx.text;
  const c = ctx.caption;
  const R = [
    [/stomata|guard cells?/, () => ({ code: callS("stomataFigure", c), names: ["stomataFigure"] })],
    [/transpir/, () => ({ code: callS("transpirationFigure", c), names: ["transpirationFigure"] })],
    [/xylem|phloem|vascular bundle|palisade|spongy|leaf|photosynth/, () => ({ code: callO("leafSectionFigure", c), names: ["leafSectionFigure"] })],
    [/heart|cardiac|pulse rate/, () => ({ code: callO("heartFigure", c), names: ["heartFigure"] })],
    [/red blood|haemoglobin|hemoglobin|blood cell/, () => ({ code: callS("redBloodCellFigure", c), names: ["redBloodCellFigure"] })],
    [/blood|circulat|arter|vein|capillar/, () => ({ code: callS("circulationFigure", c), names: ["circulationFigure"] })],
    [/kidney/, () => ({ code: callS("kidneyFigure", c), names: ["kidneyFigure"] })],
    [/nephron|urine|excretion|osmoregulat|glomerul|bowman/, () => ({ code: callO("nephronFigure", c), names: ["nephronFigure"] })],
    [/menstrual/, () => ({ code: callS("menstrualCycleFigure", c), names: ["menstrualCycleFigure"] })],
    [/placenta|pregnan|foetus|fetus|implantation/, () => ({ code: callS("placentaFigure", c), names: ["placentaFigure"] })],
    [/sperm|testis|testes|male reproductive|semen/, () => ({ code: callS("maleReproductiveFigure", c), names: ["maleReproductiveFigure"] })],
    [/ovary|ovaries|ovule|female reproductive|egg cell|oocyte|ovulation|menstrual/, () => ({ code: callS("femaleReproductiveFigure", c), names: ["femaleReproductiveFigure"] })],
    [/flower|pistil|stamen|pollinat|anther/, () => ({ code: callO("flowerFigure", c), names: ["flowerFigure"] })],
    [/alimentary|digestive system|intestin|stomach|oesophag|esophag|gullet/, () => ({ code: callS("alimentaryCanalFigure", c), names: ["alimentaryCanalFigure"] })],
    [/tooth|teeth|dental|enamel|dentine/, () => ({ code: callO("toothFigure", c), names: ["toothFigure"] })],
    [/enzyme|respiration|atp|metabolic rate|calorimetry/, () => ({ code: callS("enzymeFigure", c), names: ["enzymeFigure"] })],
    [/dna|gene|chromosom|protein synthesis|transcription|translation|rna|nucleic acid/, () => ({ code: callS("dnaFigure", c), names: ["dnaFigure"] })],
    [/punnett|monohybrid|dihybrid|genetic cross|heterozyg|homozyg/, () => ({ code: callO("punnettFigure", c), names: ["punnettFigure"] })],
    [/natural selection|artificial selection|evolution|selective breeding|darwin|speciation|variation/, () => ({ code: callS("selectionFigure", c), names: ["selectionFigure"] })],
    [/ferment|penicillin|biotechnolog|single.cell protein|yoghurt|yogurt|bread/, () => ({ code: callS("fermenterFigure", c), names: ["fermenterFigure"] })],
    [/ecosystem|food chain|food web|decomposer/, () => ({ code: callO("foodChainFigure", c), names: ["foodChainFigure"] })],
    [/pyramid of|energy pyramid|biomass pyramid|numbers pyramid/, () => ({ code: callO("pyramidFigure", c), names: ["pyramidFigure"] })],
    [/quadrat|sampling|biodiversity|mark.?recapture|transect/, () => ({ code: callS("quadratFigure", c), names: ["quadratFigure"] })],
    [/population growth|population change|carrying capacity|population curve/, () => ({ code: callS("populationCurveFigure", c), names: ["populationCurveFigure"] })],
    [/diffusion/, () => ({ code: callS("diffusionFigure", c), names: ["diffusionFigure"] })],
    [/osmosis/, () => ({ code: callS("osmosisFigure", c), names: ["osmosisFigure"] })],
    [/active transport/, () => ({ code: callS("activeTransportFigure", c), names: ["activeTransportFigure"] })],
    [/reflex/, () => ({ code: callS("reflexArcFigure", c), names: ["reflexArcFigure"] })],
    [/synapse|neurone|neuron|nervous system|impulse|myelin/, () => ({ code: callO("neuronFigure", c), names: ["neuronFigure"] })],
    [/brain|cerebr/, () => ({ code: callS("brainFigure", c), names: ["brainFigure"] })],
    [/breathing|ventilation|ventilat|inspire|expire|diaphragm/, () => ({ code: callO("breathingFigure", c), names: ["breathingFigure"] })],
    [/alveol|lung|gas exchange|respiratory surface/, () => ({ code: callO("alveolusFigure", c), names: ["alveolusFigure"] })],
    [/acid rain/, () => ({ code: callS("acidRainFigure", c), names: ["acidRainFigure"] })],
    [/eye|retina|iris|pupil|vision|sight|blind/, () => ({ code: callS("eyeFigure", c), names: ["eyeFigure"] })],
    [/root hair|root|absorption|mineral uptake|sieve tube/, () => ({ code: callS("rootHairCellFigure", c), names: ["rootHairCellFigure"] })],
    [/ph scale|\bph\b|acid|alkali|buffer|hydrogen ion|litmus|ph paper|neutralis|neutraliz/, () => ({ code: callS("phScaleFigure", c), names: ["phScaleFigure"] })],
    [/mitosis|meiosis|cell division|cell cycle|binary fission/, () => ({ code: callO("cellFigure", c), names: ["cellFigure"] })],
    [/plant cell|chloroplast|cell wall|photosynthetic cell|guard cell/, () => ({ code: `cellFigure({plant:true,${optInner(c)}})`, names: ["cellFigure"] })],
    [/animal cell|cell membrane|organelle|cell structure|cell type|prokaryot|eukaryot|nucleus|mitochondri|ribosome|endoplasmic|golgi|lysosom|vacuole|cytoplasm|nucleolus|centriole/, () => {
      const plant = /plant|chloroplast|cell wall|leaf|photosynth/.test(t);
      return { code: `cellFigure({plant:${plant},${optInner(c)}})`, names: ["cellFigure"] };
    }],
  ];
  for (const [re, fn] of R) {
    if (re.test(t)) {
      const r = fn();
      if (r) return r;
    }
  }
  return null;
}

// --- CHEM ------------------------------------------------------------------
const ELEMENTS = [
  [/hydrogen/, "H", [1]], [/helium/, "He", [2]], [/lithium/, "Li", [2, 1]],
  [/beryllium/, "Be", [2, 2]], [/boron/, "B", [2, 3]], [/carbon/, "C", [2, 4]],
  [/nitrogen/, "N", [2, 5]], [/oxygen/, "O", [2, 6]], [/fluorine/, "F", [2, 7]],
  [/neon/, "Ne", [2, 8]], [/sodium|natrium/, "Na", [2, 8, 1]],
  [/magnesium/, "Mg", [2, 8, 2]], [/aluminium|aluminum/, "Al", [2, 8, 3]],
  [/silicon/, "Si", [2, 8, 4]], [/phosphorus/, "P", [2, 8, 5]],
  [/sulfur|sulphur/, "S", [2, 8, 6]], [/chlorine/, "Cl", [2, 8, 7]],
  [/argon/, "Ar", [2, 8, 8]], [/potassium/, "K", [2, 8, 8, 1]],
  [/calcium/, "Ca", [2, 8, 8, 2]], [/iron/, "Fe", [2, 8, 8, 8, 2]],
  [/copper/, "Cu", [2, 8, 8, 8, 1]], [/zinc/, "Zn", [2, 8, 8, 8, 2]],
  [/silver/, "Ag", [2, 8, 18, 18, 1]], [/gold/, "Au", [2, 8, 18, 32, 18, 1]],
];

function bohrFor(t, c) {
  for (const [re, sym, shells] of ELEMENTS) {
    if (re.test(t)) {
      return {
        code: `bohrFigure({symbol:${STR(sym)},shells:${STR(shells)},${optInner(c)}})`,
        names: ["bohrFigure"],
      };
    }
  }
  return {
    code: `bohrFigure({shells:[2,8,1],${optInner(c)}})`,
    names: ["bohrFigure"],
  };
}

function pickChem(ctx) {
  const t = ctx.text;
  const c = ctx.caption;
  const R = [
    [/diamond/, () => ({ code: callO("diamondFigure", c), names: ["diamondFigure"] })],
    [/graphite/, () => ({ code: callO("graphiteFigure", c), names: ["graphiteFigure"] })],
    [/metallic bond|metallic lattice|metal structure|delocalised electrons/, () => ({ code: callO("metallicFigure", c), names: ["metallicFigure"] })],
    [/ionic bond|ionic lattice|ionic compound|giant ionic|lattice energy/, () => ({ code: callO("ionicLatticeFigure", c), names: ["ionicLatticeFigure"] })],
    [/rust|corrosion|sacrificial|oxidation of iron/, () => ({ code: callO("rustingFigure", c), names: ["rustingFigure"] })],
    [/greenhouse|climate change|global warming/, () => ({ code: callO("greenhouseFigure", c), names: ["greenhouseFigure"] })],
    [/blast furnace|iron extraction|haematite|hematite|steel|coke/, () => ({ code: callO("blastFurnaceFigure", c), names: ["blastFurnaceFigure"] })],
    [/aluminium|aluminum|bauxite|electrolytic extraction/, () => ({ code: callO("aluminiumCellFigure", c), names: ["aluminiumCellFigure"] })],
    [/electrolysis/, () => ({ code: callO("electrolysisCellFigure", c), names: ["electrolysisCellFigure"] })],
    [/simple cell|voltaic|battery|dry cell|fuel cell/, () => ({ code: callO("simpleCellFigure", c), names: ["simpleCellFigure"] })],
    [/filtration|filter funnel/, () => ({ code: callO("filtrationFigure", c), names: ["filtrationFigure"] })],
    [/distillation|condensation|evaporation|separating.*mixture|mixture.*separat/, () => ({ code: callO("distillationFigure", c), names: ["distillationFigure"] })],
    [/chromatography|rf value|retention factor|paper chromat/, () => ({ code: callO("chromatographyFigure", c), names: ["chromatographyFigure"] })],
    [/crystallis|crystal|growing crystals/, () => ({ code: callO("crystallisationFigure", c), names: ["crystallisationFigure"] })],
    [/salt preparation|preparing salts|making salts|salt prep/, () => ({ code: callO("saltPrepFigure", c), names: ["saltPrepFigure"] })],
    [/burette|pipette|conical flask|titration apparatus/, () => ({ code: callO("titrationApparatusFigure", c), names: ["titrationApparatusFigure"] })],
    [/titration/, () => ({ code: callO("titrationCurveFigure", c), names: ["titrationCurveFigure"] })],
    [/ph scale|\bph\b|litmus|acid.base indicator|ph paper/, () => ({ code: callO("phScaleFigure", c), names: ["phScaleFigure"] })],
    [/energy profile|exothermic|endothermic|enthalpy|activation energy|energy level|energy change|bond energy/, () => {
      const exo = !/endothermic|endo-/.test(t);
      return { code: `energyProfileFigure({exo:${exo},catalyst:${/catalyst/.test(t)},${optInner(c)}})`, names: ["energyProfileFigure"] };
    }],
    [/calorimetry|specific heat capacity|heat capacity|calorimeter/, () => ({ code: callO("calorimeterFigure", c), names: ["calorimeterFigure"] })],
    [/heating curve|cooling curve|change of state|melting point|boiling point|state change|freezing point/, () => ({ code: callO("tempCurveFigure", c), names: ["tempCurveFigure"] })],
    [/boyle/, () => ({ code: callO("boyleFigure", c), names: ["boyleFigure"] })],
    [/charles/, () => ({ code: callO("charlesFigure", c), names: ["charlesFigure"] })],
    [/gas law|ideal gas|pressure.*temperature|temperature.*pressure|gas pressure/, () => ({ code: callO("pressureTempFigure", c), names: ["pressureTempFigure"] })],
    [/gas jar|gas collection|collect.*gas|limewater|test for (oxygen|hydrogen|carbon dioxide)|hydrogen|oxygen|carbon dioxide/, () => ({ code: callO("gasCollectionFigure", c), names: ["gasCollectionFigure"] })],
    [/gas jar|diffusion of gases/, () => ({ code: callO("gasJarsFigure", c), names: ["gasJarsFigure"] })],
    [/diffusion/, () => ({ code: callO("diffusionFigure", c), names: ["diffusionFigure"] })],
    [/particle|state of matter|solid|liquid|gas|kinetic theory|brownian|arrangement of particles/, () => ({ code: callO("particleStatesFigure", c), names: ["particleStatesFigure"] })],
    [/limiting reactant|limiting reagent/, () => ({ code: callO("limitingReactantFigure", c), names: ["limitingReactantFigure"] })],
    [/collision theory|\brates?\b|activation energy/, () => ({ code: callO("collisionFigure", c), names: ["collisionFigure"] })],
    [/mole|stoichiometry|relative atomic|relative formula|conservation of mass|yield|ar |mr |empirical|molecular formula/, () => ({ code: callO("moleConceptFigure", c), names: ["moleConceptFigure"] })],
    [/solubility|solution|concentration|molarity|dilut|solvent/, () => ({ code: callO("moleConceptFigure", c), names: ["moleConceptFigure"] })],
    [/atom|electron|proton|neutron|isotope|subatomic|atomic|bohr|electron configuration|electron arrangement/, () => bohrFor(t, c)],
    [/ion|ionic/, () => bohrFor(t, c)],
    [/periodic table|group|period|element|alkali|halogen|noble gas|transition metal|metal.*non.metal/, () => ({ code: callO("periodicTableFigure", c), names: ["periodicTableFigure"] })],
    [/reversible|equilibrium|dynamic equilibrium/, null],
  ];
  for (const [re, fn] of R) {
    if (typeof fn === "function" && re.test(t)) {
      const r = fn();
      if (r) return r;
    }
  }
  return null;
}

// --- PHYS ------------------------------------------------------------------
function forceFig(t, c) {
  const forces = [];
  if (/weight|gravity|mass/.test(t)) forces.push({ label: "W", deg: 270, len: 2.4 });
  if (/friction|resist|rough|drag/.test(t)) forces.push({ label: "f", deg: 180, len: 1.8 });
  if (/normal|reaction|support|contact|floor|ground/.test(t)) forces.push({ label: "N", deg: 90, len: 2.2 });
  if (/applied|push|pull|horizontal|engine|tension|string|horizontal force/.test(t)) forces.push({ label: "F", deg: 0, len: 2.2 });
  if (/vertical|upward/.test(t)) forces.push({ label: "F", deg: 90, len: 2 });
  if (!forces.length) {
    forces.push({ label: "W", deg: 270, len: 2.4 }, { label: "F", deg: 0, len: 2.2 });
  }
  const lit = `[${forces.map((f) => `{label:${STR(f.label)},deg:${f.deg},len:${f.len}}`).join(",")}]`;
  return {
    code: `forceDiagram({forces:${lit},${optInner(c)}})`,
    names: ["forceDiagram"],
  };
}

function vectorFig(t, c) {
  const vectors = [
    { label: "a", deg: 0, len: 3 },
    { label: "b", deg: 55, len: 2.2 },
  ];
  let res = "";
  if (/resultant|sum|total|add/.test(t)) {
    res = `,resultant:{label:"R",deg:25,len:4}`;
  }
  const lit = `[${vectors.map((v) => `{label:${STR(v.label)},deg:${v.deg},len:${v.len}}`).join(",")}]`;
  return {
    code: `vectorFigure({vectors:${lit}${res},${optInner(c)}})`,
    names: ["vectorFigure"],
  };
}

function gasLawFor(t, c) {
  let law = '"pressure"';
  if (/boyle/.test(t)) law = '"boyle"';
  else if (/charles/.test(t)) law = '"charles"';
  return { code: `gasLawGraph({law:${law},${optCap(c).slice(1)}`, names: ["gasLawGraph"] };
}

function pickPhys(ctx) {
  const t = ctx.text;
  const c = ctx.caption;
  const R = [
    [/echo|sonar/, () => ({ code: callO("echoFigure", c), names: ["echoFigure"] })],
    [/longitudinal|sound wave|compression|rarefaction|sound/, () => ({ code: callO("longitudinalWaveFigure", c), names: ["longitudinalWaveFigure"] })],
    [/transverse|wavefront|wavelength|amplitude|frequency|wave speed|wave/, () => ({ code: callO("transverseWaveFigure", c), names: ["transverseWaveFigure"] })],
    [/total internal|critical angle/, () => ({ code: callO("tirPrismFigure", c), names: ["tirPrismFigure"] })],
    [/prism|dispersion|split.*light|spectrum of light|rainbow/, () => ({ code: callO("prismDispersionFigure", c), names: ["prismDispersionFigure"] })],
    [/refraction|refractive index|snell|critical angle|optical density/, () => ({ code: callO("refractionFigure", c), names: ["refractionFigure"] })],
    [/concave|diverging/, () => ({ code: callO("concaveLensFigure", c), names: ["concaveLensFigure"] })],
    [/convex|converging|magnifying|real image|virtual image|lens/, () => ({ code: callO("convexLensFigure", c), names: ["convexLensFigure"] })],
    [/mirror|reflection|plane mirror/, () => ({ code: callO("mirrorFigure", c), names: ["mirrorFigure"] })],
    [/parallel circuit|parallel|branch/, () => ({ code: callO("parallelCircuit", c), names: ["parallelCircuit"] })],
    [/series circuit|series/, () => ({ code: callO("seriesCircuit", c), names: ["seriesCircuit"] })],
    [/transformer/, () => ({ code: callO("transformerFigure", c), names: ["transformerFigure"] })],
    [/electromagnetic induction|generator|dynamo|induced emf/, () => ({ code: callO("generatorFigure", c), names: ["generatorFigure"] })],
    [/motor effect|motor|fleming/, () => ({ code: callO("motorEffectFigure", c), names: ["motorEffectFigure"] })],
    [/electromagnet|solenoid|relay/, () => ({ code: callO("electromagnetFigure", c), names: ["electromagnetFigure"] })],
    [/magnetic field|bar magnet|magnet|compass|flux/, () => ({ code: callO("barMagnetFigure", c), names: ["barMagnetFigure"] })],
    [/eye|retina|vision|sight|long.?sighted|short.?sighted/, () => ({ code: callO("eyeFigure", c), names: ["eyeFigure"] })],
    [/pendulum|oscillat|simple harmonic|swing/, () => ({ code: callO("pendulumFigure", c), names: ["pendulumFigure"] })],
    [/lever|moment|pivot|fulcrum/, () => ({ code: callO("leverFigure", c), names: ["leverFigure"] })],
    [/stability|centre of gravity|center of gravity|topple|equilibrium/, () => ({ code: callO("stabilityFigure", c), names: ["stabilityFigure"] })],
    [/hydraulic|pascal|brake|jack|press/, () => ({ code: callO("hydraulicFigure", c), names: ["hydraulicFigure"] })],
    [/fluid pressure|pressure in liquid|pressure.*depth|dam|diving|barometer/, () => ({ code: callO("fluidPressureFigure", c), names: ["fluidPressureFigure"] })],
    [/inclined plane|ramp|slope|incline/, () => ({ code: callO("inclinedPlaneFigure", c), names: ["inclinedPlaneFigure"] })],
    [/spring|hooke|elastic|extension|springs?/, () => ({ code: callO("springFigure", c), names: ["springFigure"] })],
    [/buoyan|float|upthrust|sink|archimedes|density of (liquid|water|oil)/, () => ({ code: callO("buoyancyFigure", c), names: ["buoyancyFigure"] })],
    [/vacuum flask|dewars|thermos|insulation|keep.*warm|keep.*cool/, () => ({ code: callO("vacuumFlaskFigure", c), names: ["vacuumFlaskFigure"] })],
    [/thermometer|temperature measurement|clinical/, () => ({ code: callO("thermometerFigure", c), names: ["thermometerFigure"] })],
    [/measuring cylinder|meniscus|graduated cylinder/, () => ({ code: callO("measuringCylinderFigure", c), names: ["measuringCylinderFigure"] })],
    [/conduction/, () => ({ code: callO("conductionFigure", c), names: ["conductionFigure"] })],
    [/convection/, () => ({ code: callO("convectionFigure", c), names: ["convectionFigure"] })],
    [/radiation|infrared|thermal radiation|em radiation/, () => ({ code: callO("radiationFigure", c), names: ["radiationFigure"] })],
    [/heat transfer|thermal energy/, () => ({ code: callO("heatTransferFigure", c), names: ["heatTransferFigure"] })],
    [/states of matter|kinetic theory|particle model|melting|boiling|evaporat|condens|sublim|solid|liquid|gas/, () => ({ code: callO("statesFigure", c), names: ["statesFigure"] })],
    [/half.life/, () => ({ code: `halfLifeGraph(4,100,${cap(c)})`, names: ["halfLifeGraph"] })],
    [/fission/, () => ({ code: `nuclearProcessFigure({type:"fission",${optCap(c).slice(1)}`, names: ["nuclearProcessFigure"] })],
    [/fusion/, () => ({ code: `nuclearProcessFigure({type:"fusion",${optCap(c).slice(1)}`, names: ["nuclearProcessFigure"] })],
    [/radioactive|decay|nuclear|isotope|binding energy|proton.neutron/, () => (/binding/.test(t) ? { code: callO("bindingEnergyFigure", c), names: ["bindingEnergyFigure"] } : { code: callO("decayFigure", c), names: ["decayFigure"] })],
    [/hr diagram|main sequence|supergiant|white dwarf|red giant|stellar evolution/, () => ({ code: callO("hrDiagram", c), names: ["hrDiagram"] })],
    [/star|nucleosynthesis|supernova|galaxy|universe|nebula|big bang/, () => ({ code: /galaxy|universe|nebula|big bang/.test(t) ? callO("galaxyFigure", c) : callO("starFigure", c), names: [/galaxy|universe|nebula|big bang/.test(t) ? "galaxyFigure" : "starFigure"].flat() })],
    [/solar system|planet|orbit|moon|satellite|eclipse/, () => ({ code: /eclipse/.test(t) ? callO("eclipseFigure", c) : callO("solarSystemFigure", c), names: [/eclipse/.test(t) ? "eclipseFigure" : "solarSystemFigure"].flat() })],
    [/em spectrum|electromagnetic spectrum|radio wave|microwave|x-ray|ultraviolet/, () => ({ code: callO("emSpectrumFigure", c), names: ["emSpectrumFigure"] })],
    [/diffraction|double slit|interference/, () => ({ code: callO("diffractionFigure", c), names: ["diffractionFigure"] })],
    [/cooling curve|heating curve|specific latent|specific heat capacity|thermal capacity/, () => ({ code: callO("coolingCurveFigure", c), names: ["coolingCurveFigure"] })],
    [/iv graph|current.voltage|voltage.current|resistance.*graph|ohm.s law/, () => ({ code: callO("ivGraph", c), names: ["ivGraph"] })],
    [/gas law|boyle|charles|ideal gas|gas pressure|pressure.volume|p-v/, () => gasLawFor(t, c)],
    [/diffusion|brownian/, () => ({ code: callO("diffusionFigure", c), names: ["diffusionFigure"] })],
    [/expansion|bimetallic|liquid.*expand/, () => ({ code: callO("expansionFigure", c), names: ["expansionFigure"] })],
    [/electric|circuit|current|voltage|resistance|ohm|ammeter|voltmeter|charge/, () => ({ code: callO("seriesCircuit", c), names: ["seriesCircuit"] })],
    [/force|newton|weight|friction|push|pull|resultant|momentum|work|energy|power|speed|velocity|acceleration|distance|displacement|kinematic|deceleration|terminal|gravity|pressure|density|upthrust|moment/, () => (/vector|resultant|component|addition of/.test(t) ? vectorFig(t, c) : /moment|pivot|lever/.test(t) ? { code: callO("leverFigure", c), names: ["leverFigure"] } : forceFig(t, c))],
  ];
  for (const [re, fn] of R) {
    if (re.test(t)) {
      const r = fn();
      if (r) return r;
    }
  }
  return null;
}

// --- EARTH 9 (ls-science + phys subset) ------------------------------------
function lsCell(t, c) {
  const plant = /plant|chloroplast|cell wall|leaf|photosynth/.test(t);
  return { code: `cellFigure("${plant ? "plant" : "animal"}",${optCap(c)})`, names: ["cellFigure"] };
}
function lsParticle(t, c) {
  const state = /solid/.test(t) ? "solid" : /liquid/.test(t) ? "liquid" : "gas";
  return { code: `particleFigure("${state}",${optCap(c)})`, names: ["particleFigure"] };
}
function lsForce(t, c) {
  const dirs = [];
  if (/push|right|forward/.test(t)) dirs.push({ n: "push", d: "right" });
  if (/pull|left|backward/.test(t)) dirs.push({ n: "pull", d: "left" });
  if (/lift|up|raise/.test(t)) dirs.push({ n: "lift", d: "up" });
  dirs.push({ n: "weight", d: "down" });
  if (!dirs.some((d) => d.d !== "down")) dirs.push({ n: "push", d: "right" });
  const lit = `[${dirs.map((f) => `{name:${STR(f.n)},direction:${STR(f.d)}}`).join(",")}]`;
  return { code: `forceFigure({forces:${lit},blockLabel:"object",${optCap(c).slice(1)}`, names: ["forceFigure"] };
}
function lsLever(c) {
  return {
    code: `leverFigure({fulcrumAt:5,weights:[{at:3,label:"load"},{at:7,label:"load"}],effortAt:9,effortLabel:"effort",${optCap(c).slice(1)}`,
    names: ["leverFigure"],
  };
}

function pickEarth9(ctx) {
  const t = ctx.text;
  const c = ctx.caption;
  const R = [
    [/cell|organelle|nucleus|mitochondri/, () => lsCell(t, c)],
    [/atom|proton|neutron|electron|isotope/, () => ({ code: callO("atomFigure", c), names: ["atomFigure"] })],
    [/particle|state of matter|solid|liquid|gas/, () => lsParticle(t, c)],
    [/lever|pivot|moment|fulcrum/, () => lsLever(c)],
    [/force|weight|friction|push|pull|gravity|newton/, () => lsForce(t, c)],
    [/solar system|planet|orbit|moon|satellite/, () => ({ code: callO("solarSystemFigure", c), names: ["solarSystemFigure"] })],
    [/eclipse/, () => ({ code: callO("eclipseFigure", c), names: ["eclipseFigure"] })],
    [/galaxy|universe|nebula/, () => ({ code: callO("galaxyFigure", c), names: ["galaxyFigure"] })],
    [/hr diagram|main sequence|star|supernova/, () => ({ code: /hr/.test(t) ? callO("hrDiagram", c) : callO("starFigure", c), names: [/hr/.test(t) ? "hrDiagram" : "starFigure"].flat() })],
    [/em spectrum|electromagnetic|radio wave|microwave|x-ray/, () => ({ code: callO("emSpectrumFigure", c), names: ["emSpectrumFigure"] })],
    [/decay|radioactive|half.life|nuclear|isotope/, () => ({ code: /half.life/.test(t) ? `halfLifeGraph(4,100,${cap(c)})` : callO("decayFigure", c), names: [/half.life/.test(t) ? "halfLifeGraph" : "decayFigure"].flat() })],
    [/gas law|boyle|charles|gas pressure|pressure.volume/, () => gasLawFor(t, c)],
    [/vector|resultant|component/, () => vectorFig(t, c)],
    [/magnet|electromagnet|flux/, () => ({ code: /electromagnet/.test(t) ? callO("electromagnetFigure", c) : callO("barMagnetFigure", c), names: [/electromagnet/.test(t) ? "electromagnetFigure" : "barMagnetFigure"].flat() })],
    [/radiation|infrared|heat/, () => ({ code: callO("radiationFigure", c), names: ["radiationFigure"] })],
    [/conduction|convection|heat transfer|thermal/, () => ({ code: callO("heatTransferFigure", c), names: ["heatTransferFigure"] })],
    [/diffusion|brownian/, () => ({ code: callO("diffusionFigure", c), names: ["diffusionFigure"] })],
    [/expansion|bimetallic/, () => ({ code: callO("expansionFigure", c), names: ["expansionFigure"] })],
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
// File processing
// ---------------------------------------------------------------------------

const COURSE_KIND = {
  "us-biology-g9": "bio",
  "us-biology-g10": "bio",
  "us-biology-g11": "bio",
  "us-chemistry-g10": "chem",
  "us-chemistry-g11": "chem",
  "us-physics-g10": "phys",
  "us-physics-g11": "phys",
  "us-physics-g12": "phys",
  "us-earth-space-g9": "earth9",
  "us-earth-space-g12": "phys",
};

const pickers = { bio: pickBio, chem: pickChem, phys: pickPhys, earth9: pickEarth9 };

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

function unescapeTs(s) {
  return s.replace(/\\n/g, " ").replace(/\\"/g, '"').replace(/\\\\/g, "\\");
}

function fallbackFig(ctx, counter) {
  const pf = processFig(boldTerms(ctx.body || ctx.text, 5), ctx.caption);
  if (pf) return pf;
  if (ctx.vocab.length) {
    const vt = vocabTable(ctx.vocab, counter * 2, ["Term", "Definition"], ctx.caption, `Key terms for ${ctx.lessonTitle}`.slice(0, 90));
    if (vt) return vt;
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

function pickFigure(kind, ctx, counter) {
  const hit = pickers[kind](ctx);
  if (hit) return hit;
  return fallbackFig(ctx, counter);
}

function processFile(file, kind) {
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

  // --- sections: insert figure before each `body:` line that lacks one ---
  const heads = [...src.matchAll(/heading\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/g)];
  const inserts = []; // {pos, text}
  for (let i = 0; i < heads.length; i++) {
    const h = heads[i];
    const hEnd = h.index + h[0].length;
    // boundary: next heading, keyFormulas, workedExample or questions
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
    // extract body text for context
    const bodyTextM = /body\s*:\s*"((?:[^"\\]|\\[\s\S])*)"/.exec(src.slice(hEnd, boundary));
    const bodyText = bodyTextM ? bodyTextM[1] : "";
    const headingText = unescapeTs(h[1]);
    const ctx = mkCtx(`${lessonTitle} ${headingText} ${bodyText.slice(0, 400)}`, headingText, bodyText);
    const fig = pickFigure(kind, ctx, counter++);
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
    const fig = pickFigure(kind, ctx, counter++);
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
      const insertPos = src.length - tm[0].length + 1; // start of `      ],` line
      const itemIndent = " ".repeat(qCloseIndent + 2);
      const propIndent = " ".repeat(qCloseIndent + 4);
      // check last question already has figure
      const before = src.slice(Math.max(0, insertPos - 12000), insertPos);
      const lastQStart = before.lastIndexOf(`\n${itemIndent}{`);
      const lastQ = lastQStart >= 0 ? before.slice(lastQStart) : before;
      if (!/figure:/.test(lastQ)) {
        // next q number for this concept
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

  // apply inserts from end to start
  inserts.sort((a, b) => b.pos - a.pos);
  for (const ins of inserts) {
    src = src.slice(0, ins.pos) + ins.text + src.slice(ins.pos);
  }

  // ensure import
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
  console.log(`${DRY ? "[dry] " : ""}${file}: +${edits} figures/question, imports: ${sorted.join(", ")}${hadFig ? " (had some figures)" : ""}`);
  return { file, edits };
}

// ---------------------------------------------------------------------------
let total = 0;
const failures = [];
for (const [dir, kind] of Object.entries(COURSE_KIND)) {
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
  for (const f of files) {
    const src = fs.readFileSync(f, "utf8");
    // skip files already complete (every heading + workedExample has figure)
    const heads = (src.match(/heading\s*:/g) || []).length;
    const wes = (src.match(/workedExample\s*:/g) || []).length;
    const figs = (src.match(/figure:/g) || []).length;
    if (figs >= heads + wes && figs > 0) {
      // still ensure last-concept figure question? assume done files have it
      continue;
    }
    try {
      const r = processFile(f, kind);
      total += r.edits;
    } catch (e) {
      failures.push(`${f}: ${e.message}`);
      console.log(`  !! ERROR ${f}: ${e.message}`);
    }
  }
}
console.log(`\nDone. Total insertions: ${total}. Failures: ${failures.length}`);
failures.forEach((f) => console.log("FAIL " + f));
