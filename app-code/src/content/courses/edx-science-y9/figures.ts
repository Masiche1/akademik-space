// Figure factories for Edexcel Combined Science (Year 9 / KS3).
//
// Re-exports the lower-secondary science figure set plus the extra
// primary-science factories (circuits, forces, light, sound, food chains,
// life cycles). cie-ls-science/figures.ts and cie-primary-science/figures.ts
// both export labeledFigure / graphFigure / dataGraph / particleFigure, so
// explicit named re-exports are used instead of `export *` to avoid
// ambiguous re-exports.
export {
  acctTable,
  compareTables,
  processFigure,
  labeledFigure,
  graphFigure,
  dataGraph,
  forceFigure,
  leverFigure,
  cellFigure,
  atomFigure,
  particleFigure,
} from "../cie-ls-science/figures.ts";
export {
  statesFigure,
  dissolvingFigure,
  chainFigure,
  flowerFigure,
  teethFigure,
  forcesFigure,
  magnetFigure,
  circuitFigure,
  solarSystemFigure,
  dayNightFigure,
  earthLayersFigure,
  volcanoFigure,
  shadowFigure,
  seeingFigure,
  soundFigure,
  seasonsFigure,
  moonPhasesFigure,
  plantFigure,
  cycleFigure,
} from "../cie-primary-science/figures.ts";
