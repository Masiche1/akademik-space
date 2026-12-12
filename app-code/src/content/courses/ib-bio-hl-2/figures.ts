export * from "../cie-igcse-biology/figures.ts";
// IB-specific figures from Year 1 SL (named re-exports only — a star
// re-export would collide with cie/ib-bio-sl-1's own labeledFigure).
export {
  ibBioSlAntibodyFigure,
  ibBioSlBacteriumFigure,
  ibBioSlDnaReplicationFigure,
  ibBioSlMeiosisFigure,
  ibBioSlMembraneFigure,
  ibBioSlMicroscopeFigure,
  ibBioSlMitosisFigure,
  ibBioSlPedigreeFigure,
  ibBioSlPhyloTreeFigure,
} from "../ib-bio-sl-1/figures.ts";
