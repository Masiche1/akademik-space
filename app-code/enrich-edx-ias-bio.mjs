import fs from "node:fs";
import path from "node:path";

const DIR = "src/content/courses/edx-ias-biology";

// ---- shared figure snippets -------------------------------------------------
const F = {
  prokaryote: `labeledFigure({ width: 640, height: 340 }, [{ t: "path", d: "M110 70 C 190 35 450 35 530 70 C 570 105 570 235 530 270 C 450 305 190 305 110 270 C 70 235 70 105 110 70 Z", fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 3 }, { t: "path", d: "M135 85 C 205 58 425 58 505 85 C 535 112 535 228 505 255 C 425 282 205 282 135 255 C 105 228 105 112 135 85 Z", fill: "none", stroke: "#d97706", strokeWidth: 2 }, { t: "ellipse", cx: 300, cy: 170, rx: 110, ry: 40, fill: "url(#g-violet)", stroke: "#6d28d9", strokeWidth: 2 }, { t: "circle", cx: 440, cy: 235, r: 16, fill: "none", stroke: "#6d28d9", strokeWidth: 2 }, { t: "circle", cx: 175, cy: 140, r: 6, fill: "#f59e0b" }, { t: "circle", cx: 205, cy: 200, r: 6, fill: "#f59e0b" }, { t: "circle", cx: 160, cy: 235, r: 6, fill: "#f59e0b" }, { t: "path", d: "M530 165 C 580 155 605 135 625 115", stroke: "#334155", strokeWidth: 3 }], [{ text: "Cell wall", at: [70, 60], target: [125, 55] }, { text: "Nucleoid (DNA)", at: [430, 90], target: [330, 150] }, { text: "Plasmid", at: [520, 265], target: [445, 240] }, { text: "Ribosomes", at: [80, 300], target: [180, 225] }, { text: "Flagellum", at: [600, 90], target: [610, 120] }, { text: "Cytoplasm", at: [330, 300], target: [300, 270] }], { caption: "Prokaryotic cell — DNA in nucleoid, no nucleus or membrane-bound organelles" })`,
  prokEuk: `compareTables({ title: "Prokaryotic cell", columns: ["Feature", "Prokaryote"], rows: [["Nucleus", "Absent — DNA in nucleoid"], ["Organelles", "None membrane-bound"], ["Ribosomes", "70S"], ["Plasmids", "Common"], ["Size", "About 1–5 µm"]] }, { title: "Eukaryotic cell", columns: ["Feature", "Eukaryote"], rows: [["Nucleus", "Present — DNA enclosed"], ["Organelles", "Mitochondria, ER, Golgi, lysosomes"], ["Ribosomes", "80S"], ["Plasmids", "Rare"], ["Size", "About 10–100 µm"]] }, { caption: "Prokaryotic vs eukaryotic cell structure" })`,
  cellTypes: `compareTables({ title: "Root hair cell", columns: ["Adaptation", "Benefit"], rows: [["Long thin extension", "Large surface area : volume"], ["Many mitochondria", "ATP for active transport"], ["Thin cell wall", "Short diffusion distance"]] }, { title: "Ciliated epithelial cell", columns: ["Adaptation", "Benefit"], rows: [["Many cilia on surface", "Move mucus in one direction"], ["Many mitochondria", "ATP for ciliary beating"], ["Positioned in airways", "Traps and removes particles"]] }, { caption: "Specialised cells — structure matched to function" })`,
  endomembrane: `processFigure([{ title: "Protein synthesis", subtitle: "On ribosomes of rough ER", icon: "dna" }, { title: "Vesicle transport", subtitle: "RER to Golgi", icon: "arrow-right" }, { title: "Modification & packaging", subtitle: "Golgi apparatus", icon: "flask-conical" }, { title: "Secretion / digestion", subtitle: "Secretory vesicles; lysosomes digest", icon: "check-circle" }], { caption: "The endomembrane system" })`,
  secretion: `processFigure([{ title: "Rough ER", subtitle: "Protein enters ER lumen", icon: "flask" }, { title: "Transport vesicle", subtitle: "Carries protein to Golgi", icon: "arrow-right" }, { title: "Golgi apparatus", subtitle: "Modify, sort and package", icon: "flask-conical" }, { title: "Secretory vesicle", subtitle: "Moves to cell surface", icon: "battery" }, { title: "Exocytosis", subtitle: "Protein released from cell", icon: "check-circle" }], { caption: "Pathway of a secreted protein" })`,
  carbs: `processFigure([{ title: "Monosaccharides", subtitle: "e.g. glucose, fructose", icon: "leaf" }, { title: "Disaccharides", subtitle: "Condensation removes H₂O", icon: "droplets" }, { title: "Polysaccharides", subtitle: "Starch, glycogen, cellulose", icon: "check-circle" }], { caption: "Carbohydrates form by condensation" })`,
  triglyceride: `labeledFigure({ width: 640, height: 300 }, [{ t: "rect", x: 290, y: 120, w: 60, h: 60, rx: 10, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 2 }, { t: "line", x1: 300, y1: 140, x2: 160, y2: 80, stroke: "#334155", strokeWidth: 3 }, { t: "line", x1: 320, y1: 140, x2: 320, y2: 55, stroke: "#334155", strokeWidth: 3 }, { t: "line", x1: 340, y1: 140, x2: 480, y2: 80, stroke: "#334155", strokeWidth: 3 }, { t: "circle", cx: 160, cy: 80, r: 8, fill: "none", stroke: "#334155", strokeWidth: 2 }, { t: "circle", cx: 320, cy: 55, r: 8, fill: "none", stroke: "#334155", strokeWidth: 2 }, { t: "circle", cx: 480, cy: 80, r: 8, fill: "none", stroke: "#334155", strokeWidth: 2 }], [{ text: "Glycerol", at: [320, 235], target: [320, 155] }, { text: "Fatty acid 1", at: [110, 55], target: [165, 80] }, { text: "Fatty acid 2", at: [430, 35], target: [320, 65] }, { text: "Fatty acid 3", at: [540, 55], target: [475, 80] }, { text: "Ester bonds", at: [180, 210], target: [260, 130] }], { caption: "Triglyceride — glycerol joined to three fatty acids by ester bonds" })`,
  foodTests: `acctTable(["Test", "Reagent added", "Positive result"], [["Reducing sugar", "Benedict's solution, then heat", "Brick-red precipitate"], ["Starch", "Iodine solution", "Blue-black colour"], ["Protein", "Biuret reagent", "Lilac / violet colour"], ["Lipid", "Ethanol, then water", "Cloudy white emulsion"]], { title: "Food tests", caption: "Standard reagent tests for biological molecules" })`,
  proteinLevels: `processFigure([{ title: "Primary", subtitle: "Amino acid sequence", icon: "dna" }, { title: "Secondary", subtitle: "α-helices and β-sheets (H-bonds)", icon: "repeat" }, { title: "Tertiary", subtitle: "3-D folding (bonds + interactions)", icon: "flask-conical" }, { title: "Quaternary", subtitle: "Several polypeptides", icon: "check-circle" }], { caption: "The four levels of protein structure" })`,
  denaturation: `compareTables({ title: "Native protein", columns: ["Feature", "State"], rows: [["Shape", "Specific 3-D shape"], ["Active site", "Correct shape"], ["Function", "Active enzyme/hormone"], ["Bonds", "All maintained"]] }, { title: "Denatured protein", columns: ["Feature", "State"], rows: [["Shape", "Distorted / unfolded"], ["Active site", "Lost"], ["Function", "Inactive", ], ["Bonds", "Disrupted by heat/pH"]] }, { caption: "Denaturation — heat or extreme pH disrupts protein shape" })`,
  waterProps: `acctTable(["Property of water", "Cause", "Biological importance"], [["High specific heat capacity", "Hydrogen bonds between molecules", "Buffers temperature; stable internal environment"], ["Cohesion", "H-bonding between molecules", "Transpiration stream; solvent properties"], ["Excellent solvent", "Polar molecule", "Transports dissolved substances"], ["Less dense as ice", "H-bond lattice", "Insulates water bodies"], ["High latent heat of vaporisation", "Breaking H-bonds on evaporation", "Cooling by sweating"]], { title: "Properties of water", caption: "Hydrogen bonding explains water's unusual properties" })`,
  energyDensity: `acctTable(["Fuel", "Energy per gram", "Storage form", "Use"], [["Carbohydrate", "About 17 kJ g⁻¹", "Glycogen (short-term)", "Immediate energy"], ["Lipid", "About 39 kJ g⁻¹", "Adipose tissue (long-term)", "Efficient long-term store"], ["Protein", "About 17 kJ g⁻¹", "Muscle tissue", "Structural, not fuel"]], { title: "Energy content of food molecules", caption: "Lipids store more than twice the energy of carbohydrates per gram" })`,
  thermoreg: `processFigure([{ title: "Receptors detect temperature", subtitle: "Skin and hypothalamus", icon: "thermometer" }, { title: "Hypothalamus compares to set point", subtitle: "About 37 °C", icon: "brain" }, { title: "Effectors respond", subtitle: "Skin, muscles, liver", icon: "zap" }, { title: "Temperature returns to set point", subtitle: "Negative feedback", icon: "repeat" }], { layout: "cycle", loop: true, caption: "Negative feedback in temperature regulation" })`,
  tempRate: `graphFigure({ x: [0, 80], y: [0, 55], series: [{ kind: "points", points: [[5, 5], [15, 18], [25, 35], [35, 47], [45, 40], [55, 20], [65, 8]], label: "Rate of reaction" }], points: [{ at: [37, 47], label: "optimum", labelOffset: [0.6, 0.7] }], caption: "Rate of an enzyme reaction vs temperature — optimum near 37 °C" })`,
  enzymeApps: `acctTable(["Application", "Enzyme used", "Reason"], [["Washing powders", "Proteases", "Digest protein stains"], ["Lactose-free milk", "Lactase", "Break down lactose"], ["Biological washing powder", "Proteases and lipases", "Remove protein and grease stains"], ["Fruit juice production", "Pectinase", "Clarifies juice by digesting pectin"]], { title: "Industrial uses of enzymes", caption: "Enzymes as biological catalysts in industry" })`,
  pmat: `processFigure([{ title: "Prophase", subtitle: "Chromosomes condense; spindle forms", icon: "dna" }, { title: "Metaphase", subtitle: "Chromosomes align at equator", icon: "circle-dot" }, { title: "Anaphase", subtitle: "Centromeres divide; chromatids move to poles", icon: "arrow-right" }, { title: "Telophase + cytokinesis", subtitle: "Nuclei reform; cell divides", icon: "check-circle" }], { caption: "The stages of mitosis (PMAT)" })`,
  mitMeio: `compareTables({ title: "Mitosis", columns: ["Feature", "Mitosis"], rows: [["Number of divisions", "One"], ["Cells produced", "Two"], ["Chromosome number", "Diploid — unchanged"], ["Genetic variation", "None (clones)"], ["Function", "Growth and repair"]] }, { title: "Meiosis", columns: ["Feature", "Meiosis"], rows: [["Number of divisions", "Two"], ["Cells produced", "Four"], ["Chromosome number", "Haploid — halved"], ["Genetic variation", "Crossing over + independent assortment"], ["Function", "Gamete formation"]] }, { caption: "Mitosis vs meiosis" })`,
  mitMeioTable: `acctTable(["Feature", "Mitosis", "Meiosis"], [["Divisions", "1", "2"], ["Cells produced", "2 diploid", "4 haploid"], ["Genetic variation", "None", "Crossing over, independent assortment"], ["Function", "Growth, repair, asexual reproduction", "Gamete formation"]], { title: "Mitosis vs meiosis", caption: "Two divisions in meiosis produce four genetically different haploid cells" })`,
  meiosisNumbers: `acctTable(["Stage", "Chromosomes per cell", "DNA molecules", "Key event"], [["Parent cell (2n = 46)", "46", "46", "Interphase: DNA replicates"], ["After meiosis I", "23", "46", "Homologous chromosomes separate"], ["After meiosis II", "23", "23", "Sister chromatids separate"], ["Gametes", "23", "23", "Fertilisation restores 46"]], { title: "Chromosome and DNA numbers in meiosis", caption: "Meiosis I separates homologous chromosomes; meiosis II separates chromatids" })`,
  diffusion: `diffusionFigure("Net movement of particles from high to low concentration")`,
  osmosis: `osmosisFigure("Water moves across a partially permeable membrane toward the higher solute concentration")`,
  osmosisGraph: `graphFigure({ x: [0, 1.0], y: [0, 100], series: [{ kind: "points", points: [[0, 0], [0.2, 20], [0.4, 38], [0.6, 52], [0.8, 62], [1.0, 68]], label: "Rate" }], points: [{ at: [1.0, 68], label: "gradient", labelOffset: [0.4, 0.6] }], caption: "Osmosis rate increases with the concentration gradient across the membrane" })`,
  activeTransport: `activeTransportFigure("Active transport moves substances against their concentration gradient using ATP")`,
  bulkTransport: `processFigure([{ title: "Endocytosis", subtitle: "Membrane engulfs particles (phagocytosis/pinocytosis)", icon: "flask" }, { title: "Intracellular vesicle", subtitle: "Food vacuole / vesicle", icon: "droplets" }, { title: "Lysosome", subtitle: "Hydrolytic enzymes digest contents", icon: "check-circle" }, { title: "Exocytosis", subtitle: "Membrane fuses; contents released", icon: "arrow-right" }], { caption: "Bulk transport across the cell membrane" })`,
  membraneCompare: `acctTable(["Feature", "Simple diffusion", "Facilitated diffusion", "Active transport"], [["With gradient?", "Yes", "Yes", "No — against"], ["Needs ATP?", "No", "No", "Yes"], ["Via", "Phospholipid bilayer", "Channel or carrier protein", "Carrier protein"], ["Example", "O₂, CO₂", "Glucose, ions", "Glucose in gut, mineral ions"]], { title: "Comparing membrane transport", caption: "Three ways substances cross the plasma membrane" })`,
  hypotonicHypertonic: `compareTables({ title: "Hypotonic solution", columns: ["Observation", "Explanation"], rows: [["Water enters the cell", "Lower solute concentration outside"], ["Cell swells / turgid", "Inflow exceeds efflux"], ["Plant cell", "Cell wall prevents bursting — turgor"]] }, { title: "Hypertonic solution", columns: ["Observation", "Explanation"], rows: [["Water leaves the cell", "Higher solute concentration outside"], ["Cell shrinks / plasmolyses", "Outflow exceeds inflow"], ["Plant cell", "Membrane pulls away from wall — plasmolysis"]] }, { caption: "Osmosis outcomes in animal and plant cells" })`,
  uptakeCurve: `graphFigure({ x: [0, 60], y: [0, 100], series: [{ kind: "points", points: [[0, 0], [10, 30], [20, 55], [30, 72], [40, 82], [50, 86], [60, 88]], label: "Rate of uptake" }], points: [{ at: [60, 88], label: "plateau", labelOffset: [0.4, 0.6] }], caption: "Rate of active transport vs external substrate concentration — rate plateaus when carrier proteins are saturated" })`,
  breathing: `breathingFigure({ phase: "in", caption: "Inspiration — diaphragm contracts and flattens; thoracic volume increases" })`,
  alveolus: `alveolusFigure("Alveolus adaptations — one-cell-thick wall, huge surface area, moist lining")`,
  dissociation: `graphFigure({ x: [0, 100], y: [0, 100], series: [{ kind: "points", points: [[0, 25], [10, 35], [20, 50], [30, 70], [40, 85], [50, 93], [60, 96], [80, 98], [100, 99]], label: "Saturation" }], points: [{ at: [40, 85], label: "resting tissues", labelOffset: [0.4, 0.6] }, { at: [100, 99], label: "alveolar air", labelOffset: [-0.2, -0.8] }], caption: "Oxygen dissociation curve — haemoglobin saturation vs oxygen partial pressure" })`,
  gillCounter: `labeledFigure({ width: 640, height: 260 }, [{ t: "line", x1: 60, y1: 80, x2: 580, y2: 80, stroke: "#0e7490", strokeWidth: 4 }, { t: "line", x1: 60, y1: 180, x2: 580, y2: 180, stroke: "#dc2626", strokeWidth: 4 }, { t: "path", d: "M580 80 L 610 68 M580 80 L 610 92", stroke: "#0e7490", strokeWidth: 3 }, { t: "path", d: "M60 180 L 30 168 M60 180 L 30 192", stroke: "#dc2626", strokeWidth: 3 }, { t: "rect", x: 160, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }, { t: "rect", x: 300, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }, { t: "rect", x: 440, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }], [{ text: "Water flow", at: [320, 50], anchor: "middle" }, { text: "Blood flow", at: [320, 220], anchor: "middle" }, { text: "Gill lamellae", at: [200, 190], target: [200, 168] }, { text: "Countercurrent", at: [520, 140], anchor: "middle" }], { caption: "Fish gills — countercurrent flow maintains a steep diffusion gradient" })`,
  tracheae: `processFigure([{ title: "Spiracles", subtitle: "Valves open for gas entry", icon: "arrow-right" }, { title: "Tracheae and tracheoles", subtitle: "Chitin-lined tubes to tissues", icon: "repeat" }, { title: "Cells", subtitle: "O₂ diffuses directly to cells; CO₂ out", icon: "check-circle" }], { caption: "Insect gas exchange — tracheal system delivers air directly to cells" })`,
  stomata: `stomataFigure("Gas exchange through stomata — guard cells control pore size")`,
  lungsGills: `compareTables({ title: "Human lungs", columns: ["Adaptation", "Benefit"], rows: [["Alveoli — huge number", "Large surface area (~70 m²)"], ["One-cell wall", "Short diffusion distance"], ["Moist lining + capillaries", "Efficient gas exchange"], ["Ventilation", "Renews air constantly"]] }, { title: "Fish gills", columns: ["Adaptation", "Benefit"], rows: [["Gill filaments + lamellae", "Large surface area"], ["Thin epithelium", "Short diffusion distance"], ["Countercurrent flow", "Maintains steep gradient"], ["Ventilation of water", "Renews water constantly"]] }, { caption: "Gas exchange surfaces — lungs vs gills" })`,
  transpiration: `transpirationFigure("Transpiration pull — evaporation from leaves draws water up the xylem")`,
  translocation: `processFigure([{ title: "Source", subtitle: "Leaf cells make sucrose by photosynthesis", icon: "leaf" }, { title: "Loading into phloem", subtitle: "Active transport at companion cells", icon: "zap" }, { title: "Translocation", subtitle: "Sucrose/amino acids move in sap", icon: "arrow-right" }, { title: "Sink", subtitle: "Roots, fruits, growing tissues use it", icon: "check-circle" }], { caption: "Translocation of organic solutes in phloem" })`,
  rootHair: `rootHairCellFigure("Root hair cells — long extension maximises surface area for absorption")`,
  circulation: `circulationFigure("Double circulation — pulmonary circuit to lungs, systemic circuit to body")`,
  heart: `heartFigure({ caption: "The heart — atria, ventricles and valves drive the cardiac cycle" })`,
  vessels: `compareTables({ title: "Artery", columns: ["Feature", "Artery"], rows: [["Wall", "Thick, muscular, elastic"], ["Pressure", "High"], ["Lumen", "Small"], ["Blood", "Away from heart, oxygenated (except pulmonary)"]], strongRows: [] }, { title: "Vein", columns: ["Feature", "Vein"], rows: [["Wall", "Thin, less muscular"], ["Pressure", "Low"], ["Lumen", "Large"], ["Valves", "Present — prevent backflow"]] }, { caption: "Artery vs vein structure and function" })`,
  cardiacCycle: `processFigure([{ title: "Atrial systole", subtitle: "Atria contract; ventricles fill", icon: "repeat" }, { title: "Ventricular systole", subtitle: "Ventricles contract; blood ejected", icon: "zap" }, { title: "Diastole", subtitle: "All chambers relax; ventricles fill", icon: "clock" }], { caption: "The cardiac cycle" })`,
};

// ---- per-file config --------------------------------------------------------
const FILES = {
  "unit-1/lesson-1-1.ts": {
    sections: [F.prokaryote, F.prokEuk, F.cellTypes, F.endomembrane, `cellFigure({ plant: false, caption: "Mitochondria with cristae — folded inner membrane increases surface area for respiration" })`, F.secretion],
    worked: [`cellFigure({ plant: true, caption: "Chloroplasts contain chlorophyll — required for photosynthesis; absent in prokaryotes" })`, F.secretion],
    qfigs: { "ediasbio-org-q4": F.prokEuk },
    newq: {
      id: "ediasbio-org-q5",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure shows the relative abundance of organelles in four animal cell types. A student observes a cell containing very many mitochondria, a flagellum, and almost no rough ER or Golgi apparatus. (a) Identify the most likely cell type. (b) Explain how two of its structural features match its function.",
      figure: `acctTable(["Cell type", "Mitochondria", "Rough ER", "Golgi", "Lysosomes"], [["Pancreatic cell (secretes enzymes)", "Many", "Very many", "Many", "Few"], ["Ciliated epithelial cell", "Many", "Moderate", "Moderate", "Many"], ["Sperm cell", "Very many", "Few", "Few", "Few"], ["Red blood cell", "None", "None", "None", "None"]], { title: "Organelle abundance in animal cells", caption: "Relative numbers of organelles reflect each cell's function" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Cell specialisation",
                statement: "Organelle abundance matches the cell's role.",
              },
            ],
            steps: [
              {
                reasoning: "Very many mitochondria + flagellum + little RER/Golgi = sperm cell.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Flagellum propels the sperm to the ovum; mitochondria supply ATP for swimming.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Few RER/Golgi because sperm do not secrete large amounts of protein.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the identification and two correct structure-function links clearly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Sperm cell — flagellum for motility, many mitochondria for ATP, little secretory machinery",
            commonErrors: ["Choosing pancreatic cell — it has abundant RER and Golgi."],
          }`,
    },
  },
  "unit-1/lesson-1-2.ts": {
    sections: [F.carbs, F.triglyceride, F.foodTests, F.proteinLevels, F.denaturation, F.waterProps],
    worked: [F.energyDensity, F.thermoreg],
    qfigs: { "ediasbio-prot-q4": `acctTable(["Level", "Description", "Stabilised by"], [["Primary", "Sequence of amino acids", "Peptide bonds"], ["Secondary", "α-helices and β-sheets", "Hydrogen bonds"], ["Tertiary", "Overall 3-D folding of one chain", "Ionic, disulfide, hydrophobic interactions"], ["Quaternary", "Several polypeptide chains", "Same interactions between subunits"]], { title: "Levels of protein structure", caption: "Each level adds a layer of folding" })` },
    newq: {
      id: "ediasbio-prot-q5",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure summarises the four levels of protein structure and the bonds that maintain them. A protein is heated to 80 °C and permanently loses its biological activity. (a) Explain which bonds are most likely disrupted and why. (b) Explain why the protein cannot recover its activity on cooling.",
      figure: `acctTable(["Level", "Stabilised by", "Heat stability"], [["Primary", "Peptide bonds", "Stable — peptide bonds resist moderate heat"], ["Secondary", "Hydrogen bonds", "Disrupted — weak bonds break"], ["Tertiary", "Ionic, disulfide, hydrophobic interactions", "Disrupted — shape lost"], ["Quaternary", "Interactions between subunits", "Subunits may separate"]], { title: "Bonds stabilising each protein structure level", caption: "Heat disrupts the weak bonds that hold the 3-D shape" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Denaturation",
                statement: "Heat disrupts bonds maintaining 3-D shape; active site lost.",
              },
            ],
            steps: [
              {
                reasoning: "Peptide bonds (primary structure) survive; hydrogen bonds, ionic bonds and hydrophobic interactions are disrupted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Tertiary and quaternary shape unfolds — the active site loses its specific shape.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Denaturation is usually permanent at high temperature — bonds do not reform correctly on cooling.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Link the structural change to loss of biological activity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Weak bonds (H-bonds, ionic, hydrophobic) disrupted → active site lost → irreversible denaturation",
            commonErrors: ["Saying peptide bonds break — primary structure survives."],
          }`,
    },
  },
  "unit-1/lesson-1-3.ts": {
    sections: ["enzymeFigure(\"Enzyme action — substrate fits the active site; products released\")", F.tempRate, F.enzymeApps, F.pmat, F.mitMeio, F.mitMeioTable],
    worked: [`graphFigure({ x: [0, 60], y: [0, 100], series: [{ kind: "points", points: [[0, 0], [10, 30], [20, 55], [30, 72], [40, 82], [50, 86], [60, 88]], label: "Rate" }], caption: "Rate plateaus when all active sites are occupied — substrate concentration no longer limits" })`, F.meiosisNumbers],
    qfigs: { "ediasbio-div-q4": `acctTable(["Stage", "Key events"], [["Prophase", "Chromosomes condense; nuclear envelope breaks down; spindle forms"], ["Metaphase", "Chromosomes align at the equator"], ["Anaphase", "Centromeres divide; sister chromatids move to opposite poles"], ["Telophase", "Nuclear envelopes reform; chromosomes decondense; cytokinesis"]], { title: "Stages of mitosis", caption: "PMAT — the order of mitotic stages" })` },
    newq: {
      id: "ediasbio-div-q5",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure shows chromosome and DNA numbers during division in an organism with 2n = 8. (a) Explain why each cell has half the chromosomes after meiosis I even though the DNA content is unchanged. (b) Explain why gametes must be haploid for sexual reproduction.",
      figure: `acctTable(["Stage", "Chromosomes per cell", "DNA molecules"], [["Parent cell", "8", "8"], ["After meiosis I", "4", "8"], ["Gamete", "4", "4"], ["Zygote after fertilisation", "8", "8"]], { title: "Chromosome and DNA numbers (2n = 8)", caption: "Meiosis I halves chromosome number but not DNA until meiosis II" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Meiosis",
                statement: "Two divisions halve chromosome number; fertilisation restores it.",
              },
            ],
            steps: [
              {
                reasoning: "Meiosis I separates homologous chromosomes → 4 chromosomes per cell, but each still has two chromatids (8 DNA molecules).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Meiosis II separates sister chromatids → 4 chromosomes, 4 DNA molecules.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gametes are haploid so fertilisation fuses two sets → diploid zygote with correct chromosome number.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State conclusion clearly using the figure's numbers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Meiosis I separates homologous pairs; gametes haploid so fertilisation restores diploid number",
            commonErrors: ["Saying DNA halves after meiosis I — it halves after meiosis II."],
          }`,
    },
  },
  "unit-2/lesson-2-1.ts": {
    sections: [F.diffusion, F.osmosis, F.osmosisGraph, F.activeTransport, F.bulkTransport, F.membraneCompare],
    worked: [F.hypotonicHypertonic, F.activeTransport],
    qfigs: { "ediasbio-active-q4": F.membraneCompare },
    newq: {
      id: "ediasbio-active-q5",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The graph shows the rate of glucose uptake by root hair cells at different external glucose concentrations. (a) Describe the trend shown. (b) Explain why the rate levels off at high external concentration.",
      figure: F.uptakeCurve,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "principle",
                name: "Carrier saturation",
                statement: "Transport rate is limited by the number of carrier proteins.",
              },
            ],
            steps: [
              {
                reasoning: "Rate rises steeply at low concentration — steeper gradient speeds diffusion/carrier cycling.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rate levels off at high concentration — all carrier proteins are saturated/occupied.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Further increase in concentration cannot increase rate because carrier number is fixed.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the plateau and link it to limited carrier availability.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Rate rises then plateaus — limited by the fixed number of carrier proteins",
            commonErrors: ["Saying the membrane becomes saturated with glucose."],
          }`,
    },
  },
  "unit-2/lesson-2-2.ts": {
    sections: [F.breathing, F.alveolus, F.dissociation, F.gillCounter, F.tracheae, F.stomata],
    worked: [F.alveolus, F.gillCounter],
    qfigs: { "ediasbio-fish-q4": F.lungsGills },
    newq: {
      id: "ediasbio-fish-q5",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The table gives the partial pressures of oxygen and carbon dioxide in inspired air, alveolar air and expired air. (a) Explain why the oxygen percentage in expired air (about 16%) is higher than in alveolar air (about 14%). (b) Explain why carbon dioxide in alveolar air is much higher than in inspired air.",
      figure: `acctTable(["Gas", "Inspired air (%)", "Alveolar air (%)", "Expired air (%)"], [["Oxygen", "21", "14", "16"], ["Carbon dioxide", "0.04", "5.5", "4"], ["Nitrogen and water vapour", "79", "80.5", "80"]], { title: "Partial pressures of gases in the lungs", caption: "Gas composition changes as air passes through the alveoli" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Gas exchange",
                statement: "Gases move by diffusion down partial pressure gradients.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen diffuses from alveolar air into blood; some dead-space air that never reached alveoli mixes in, raising expired O₂ above alveolar.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Carbon dioxide diffuses from blood into alveoli, raising alveolar CO₂ far above inspired air.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Expired air is a mixture of alveolar air and dead-space air — not identical to alveolar air.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Link both observations to diffusion gradients and dead space.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "O₂ drops in alveoli then mixes with dead-space air; CO₂ rises via diffusion from blood",
            commonErrors: ["Saying expired air equals alveolar air."],
          }`,
    },
  },
  "unit-2/lesson-2-3.ts": {
    sections: [F.transpiration, F.translocation, F.rootHair, F.circulation, F.heart, F.vessels],
    worked: [F.transpiration, F.vessels],
    qfigs: { "ediasbio-circ-q4": F.cardiacCycle },
    newq: {
      id: "ediasbio-circ-q5",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure compares three types of blood vessel. A vessel is found with a pressure of about 1.3 kPa, a wall only one cell thick, and a lumen barely wider than a red blood cell. (a) Identify the vessel. (b) Explain how two of its structural features suit its function.",
      figure: `acctTable(["Vessel", "Pressure (kPa)", "Wall thickness", "Lumen width"], [["Aorta / artery", "About 16", "Thick, muscular", "Small relative to wall"], ["Capillary", "About 1.3", "One cell thick", "Just wider than a red blood cell"], ["Vein", "About 2", "Thin", "Large"]], { title: "Blood vessel structure and pressure", caption: "Structure matches the pressure and exchange demands of each vessel" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Blood vessels",
                statement: "Structure matches pressure and exchange function.",
              },
            ],
            steps: [
              {
                reasoning: "The data match a capillary exactly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One-cell-thick wall → very short diffusion distance for exchange.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Narrow lumen → red cells squeeze through single file, maximising contact time/surface area.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State identification plus two correct adaptations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Capillary — thin wall for diffusion, narrow lumen for exchange",
            commonErrors: ["Choosing a vein — pressure and lumen do not match."],
          }`,
    },
  },
};

// Unit-3 templated files -------------------------------------------------------
const U3 = {
  "unit-3/lesson-3-1.ts": {
    sections: [
      `acctTable(["Variable", "Osmosis in dialysis tubing", "Enzyme-rate investigation"], [["Independent", "External sucrose concentration", "Temperature or substrate concentration"], ["Dependent", "Percentage mass change of tubing", "Rate of reaction"], ["Controls", "Volume of solution, tubing length, time", "pH, enzyme volume, substrate volume, temperature (if not IV)"]], { title: "Variables in the core practicals", caption: "Identify what is changed, what is measured and what is kept constant" })`,
      `acctTable(["Measure", "Improves reliability", "Improves validity"], [["Repeats and averaging", "Yes", "—"], ["Calibrating the balance", "Yes", "Yes"], ["Correct wavelength/filter", "—", "Yes"], ["Blanks and controls", "—", "Yes"], ["Identifying systematic error", "—", "Yes"]], { title: "Improving reliability and validity", caption: "Reliability = consistency; validity = measuring what you intend" })`,
      `processFigure([{ title: "Identify the anomaly", subtitle: "Result that does not fit the pattern", icon: "x-circle" }, { title: "Investigate cause", subtitle: "Check apparatus, technique, calculations", icon: "ruler" }, { title: "Decide", subtitle: "Exclude only if justified", icon: "check-circle" }, { title: "Report", subtitle: "State effect on mean", icon: "book-open" }], { caption: "Handling anomalous results" })`,
      `acctTable(["Variable", "Enzyme-rate investigation", "Why it matters"], [["Independent", "Temperature / substrate concentration / pH", "The factor being tested"], ["Dependent", "Rate — e.g. volume of gas per minute or colour change", "What is measured"], ["Controls", "Enzyme and substrate volumes, pH buffer", "Only the IV should affect the rate"]], { title: "Variables in an enzyme-rate investigation", caption: "A fair test changes one variable at a time" })`,
      `acctTable(["Trial", "Mass change (%)", "Note"], [["1", "+4.1", "Acceptable"], ["2", "+4.3", "Acceptable"], ["3", "+9.8", "Anomalous — investigate"], ["4", "+4.2", "Acceptable"], ["Mean (excl. anomaly)", "+4.2", "Report with uncertainty"]], { title: "Repeat osmosis results", caption: "Trial 3 does not fit the pattern — check before excluding" })`,
      `acctTable(["Error type", "Example", "Effect on results"], [["Systematic", "Balance not zeroed", "All readings shifted the same way"], ["Random", "Timing readings by hand", "Results scatter about the mean"], ["Gross", "Spillage or misreading meniscus", "Single anomalous value"]], { title: "Types of experimental error", caption: "Identify whether an error is systematic or random" })`,
    ],
    worked: [
      `acctTable(["Measurement", "Instrument", "Uncertainty"], [["Mass", "Top-pan balance", "± 0.01 g"], ["Length", "Ruler", "± 0.1 cm"], ["Volume", "Measuring cylinder", "± 0.5 cm³"], ["Temperature", "Thermometer", "± 0.5 °C"]], { title: "Estimating uncertainty", caption: "Uncertainty is half the smallest division, or stated precision" })`,
      `acctTable(["Reading", "Value (%)", "Check"], [["1", "8.1", ""], ["2", "8.3", ""], ["3", "2.4", "Anomalous — check"], ["4", "8.2", ""], ["Mean (excl.)", "8.2", "(8.1+8.3+8.2)/3"]], { title: "Mean and anomalous result", caption: "Exclude only after checking; state the effect on the mean" })`,
    ],
    qfigs: { "ediasbio-u3-l1c2-q4": `acctTable(["Trial", "Osmosis rate (arbitrary units)"], [["1", "8.1"], ["2", "8.3"], ["3", "2.4"], ["4", "8.2"]], { title: "Raw repeat data", caption: "Trial 3 is the anomalous result" })` },
    newq: {
      id: "ediasbio-u3-l1c2-q5",
      difficulty: "core",
      totalMarks: 3,
      stem: "The figure shows the final mass of a dialysis-tubing bag initially containing 1.0 mol dm⁻³ sucrose, placed in different external sucrose concentrations. Calculate the percentage mass change of the bag in 0.4 mol dm⁻³ sucrose.",
      figure: `acctTable(["External sucrose / mol dm⁻³", "Final mass of bag / g"], [["0.0", "5.70"], ["0.2", "5.40"], ["0.4", "5.25"], ["0.8", "4.95"]], { title: "Osmosis in dialysis tubing", caption: "Initial mass of the bag = 5.00 g" })`,
      response: '{ type: "numeric", parts: [{ label: "Answer", answer: 5.0, tolerance: 0.1, unit: "%" }] }',
      markscheme: `{
            principles: [
              {
                kind: "method",
                name: "Percentage change",
                statement: "% change = (final − initial) / initial × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Mass gain = $5.25 - 5.00 = 0.25$ g.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage change = $0.25 / 5.00 \\times 100 = 5.0$%.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer = +5.0% (mass increased — water entered the bag).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "+5.0%",
            commonErrors: ["Using final mass instead of initial mass as denominator."],
          }`,
    },
  },
  "unit-3/lesson-3-2.ts": {
    sections: [
      `acctTable(["Variable", "Light microscopy / colorimetry / gas-volume", "Example"], [["Independent", "The factor being tested — e.g. magnification, wavelength, temperature", "Wavelength of colourimeter"], ["Dependent", "What is measured — e.g. cell count, absorbance, gas volume", "Volume of gas collected"], ["Controls", "Kept constant — e.g. stain, cell density, pressure", "Same slide preparation"]], { title: "Variables in the practical techniques", caption: "Fair testing applies to every core practical" })`,
      `acctTable(["Measure", "Effect"], [["Repeating measurements and averaging", "Improves reliability"], ["Calibrating instruments", "Improves both reliability and validity"], ["Using the correct wavelength/filter", "Improves validity"], ["Checking zero error", "Removes systematic error"], ["Blanks and controls", "Improves validity"]], { title: "Reliability and validity in measurement", caption: "Reliability = consistency; validity = measuring the intended quantity" })`,
      `processFigure([{ title: "Spot the anomaly", subtitle: "Value outside the expected range", icon: "x-circle" }, { title: "Check apparatus", subtitle: "Zero error, calibration, meniscus", icon: "ruler" }, { title: "Check technique", subtitle: "Timing, mixing, reading", icon: "flask-conical" }, { title: "Check calculations", subtitle: "Units, conversion, significant figures", icon: "calculator" }], { caption: "Investigating anomalous results" })`,
      `acctTable(["Technique", "Apparatus", "What it measures"], [["Light microscopy", "Light microscope + slide", "Cell structure and count"], ["Colorimetry", "Colorimeter + cuvette", "Concentration via absorbance"], ["Gas-volume measurement", "Gas syringe / eudiometer", "Volume of gas produced over time"]], { title: "Core practical techniques", caption: "Choose apparatus that measures the intended variable" })`,
      `acctTable(["Reading", "Gas volume / cm³", "Note"], [["1", "24.0", ""], ["2", "24.2", ""], ["3", "41.5", "Anomalous — check"], ["4", "24.1", ""], ["Mean (excl.)", "24.1", "Report with uncertainty"]], { title: "Repeat gas-volume readings", caption: "One result does not fit — investigate before excluding" })`,
      `acctTable(["Error source", "Example in these techniques", "Effect"], [["Systematic", "Colorimeter not zeroed with blank", "All absorbances shifted"], ["Random", "Reading gas volume at slightly different times", "Scatter in results"], ["Gross", "Leak in gas syringe", "One very low reading"]], { title: "Sources of error", caption: "Identify whether an error is systematic or random" })`,
    ],
    worked: [
      `acctTable(["Instrument", "Smallest division", "Uncertainty (±)"], [["Ruler", "1 mm", "0.5 mm"], ["Balance", "0.01 g", "0.005 g"], ["Gas syringe", "1 cm³", "0.5 cm³"], ["Thermometer", "1 °C", "0.5 °C"], ["Colorimeter", "0.01 absorbance", "0.005 absorbance"]], { title: "Instrument precision", caption: "Uncertainty ≈ half the smallest division" })`,
      `acctTable(["Quantity", "Measurement", "Uncertainty", "% uncertainty"], [["Length", "25.4 mm", "± 0.5 mm", "about 2%"], ["Mass", "3.62 g", "± 0.005 g", "about 0.14%"], ["Volume", "50 cm³", "± 0.5 cm³", "about 1%"]], { title: "Percentage uncertainty", caption: "Largest % uncertainty dominates the result" })`,
    ],
    qfigs: { "ediasbio-u3-l2c2-q4": `acctTable(["Trial", "Absorbance"], [["1", "0.42"], ["2", "0.44"], ["3", "0.90"], ["4", "0.43"]], { title: "Colorimeter repeat data", caption: "Trial 3 is anomalous" })` },
    newq: {
      id: "ediasbio-u3-l2c2-q5",
      difficulty: "core",
      totalMarks: 3,
      stem: "The figure shows gas-syringe readings taken every 30 s in an enzyme-rate investigation. The initial volume was 0.0 cm³. Calculate the mean rate of gas production over the first 90 s, excluding any anomalous reading.",
      figure: `acctTable(["Time / s", "Gas volume / cm³"], [["0", "0.0"], ["30", "6.1"], ["60", "12.0"], ["90", "18.4"], ["120", "36.9"]], { title: "Gas produced vs time", caption: "Reading at 120 s is anomalous — far above the trend" })`,
      response: '{ type: "numeric", parts: [{ label: "Answer", answer: 6.1, tolerance: 0.1, unit: "cm³ s⁻¹" }] }',
      markscheme: `{
            principles: [
              {
                kind: "method",
                name: "Rate calculation",
                statement: "Rate = volume change / time.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the anomaly at 120 s ($36.9$ cm³ breaks the trend) and exclude it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rate over 90 s = $18.4 / 90 = 0.204$ cm³ s⁻¹, or per-interval mean $18.4/3 \\approx 6.1$ cm³ per 30 s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean rate = $0.20$ cm³ s⁻¹ (accept $6.1$ cm³ per 30 s interval).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "About 0.20 cm³ s⁻¹",
            commonErrors: ["Including the anomalous 120 s reading."],
          }`,
    },
  },
  "unit-3/lesson-3-3.ts": {
    sections: [
      `acctTable(["Variable", "Rates of reaction / population density", "Example"], [["Independent", "The factor varied — e.g. temperature, time, quadrat position", "Temperature of reaction"], ["Dependent", "What is measured — e.g. rate, number of organisms", "Number of woodlice per quadrat"], ["Controls", "Kept constant — e.g. pH, volumes, sampling method", "Same quadrat size and habitat"]], { title: "Variables in data-processing practicals", caption: "Data must come from a fair test" })`,
      `acctTable(["Measure", "Improves reliability", "Improves validity"], [["Repeats and averaging", "Yes", "—"], ["Calibration of instruments", "Yes", "Yes"], ["Correct sampling method", "—", "Yes"], ["Random / systematic sampling", "—", "Yes"], ["Blanks and controls", "—", "Yes"]], { title: "Reliability and validity in data collection", caption: "Consistency and measuring what you intend" })`,
      `processFigure([{ title: "Spot the anomaly", subtitle: "Value off the trend or pattern", icon: "x-circle" }, { title: "Check data collection", subtitle: "Apparatus, timing, technique", icon: "ruler" }, { title: "Check processing", subtitle: "Units, conversions, calculations", icon: "calculator" }, { title: "Decide and report", subtitle: "Exclude only if justified", icon: "book-open" }], { caption: "Handling anomalous data" })`,
      `acctTable(["Presentation", "Best for", "Example"], [["Table", "Raw data and means", "Concentration vs rate"], ["Line graph", "Continuous change", "Rate vs temperature"], ["Bar chart", "Comparing categories", "Species counts per quadrat"], ["Scatter plot", "Two continuous variables", "Height vs leaf area"]], { title: "Presenting practical data", caption: "Choose the display that shows the pattern clearly" })`,
      `acctTable(["Concentration / mol dm⁻³", "Rate / s⁻¹"], [["0.0", "0.0"], ["0.2", "4.1"], ["0.4", "7.8"], ["0.6", "10.9"], ["0.8", "12.4"], ["1.0", "13.0"]], { title: "Rate vs substrate concentration", caption: "Rate rises then plateaus as enzyme active sites saturate" })`,
      `acctTable(["Error type", "Example", "Effect on data"], [["Systematic", "Balance zero error", "All values shifted"], ["Random", "Timing readings by hand", "Scatter about the trend"], ["Gross", "Misread meniscus", "Single anomalous value"]], { title: "Errors in processed data", caption: "Identify systematic vs random error" })`,
    ],
    worked: [
      `acctTable(["Temperature / °C", "Rate / s⁻¹"], [["10", "2.1"], ["20", "5.4"], ["30", "11.8"], ["40", "21.6"], ["50", "24.0"]], { title: "Processing rate data", caption: "Plot rate against temperature; describe the trend" })`,
      `acctTable(["Evaluation point", "Example improvement", "Why it helps"], [["Reliability", "More repeats, use mean", "Reduces effect of random error"], ["Validity", "Use correct wavelength", "Measures the intended quantity"], ["Uncertainty", "Use more precise balance", "Smaller percentage uncertainty"], ["Anomalies", "Investigate before excluding", "Avoids bias in the mean"]], { title: "Evaluating an investigation", caption: "A good evaluation links improvements to specific weaknesses" })`,
    ],
    qfigs: { "ediasbio-u3-l3c2-q4": `acctTable(["Quadrat", "Woodlice counted"], [["1", "12"], ["2", "14"], ["3", "47"], ["4", "13"]], { title: "Population density sampling", caption: "Quadrat 3 is anomalous — check the sample" })` },
    newq: {
      id: "ediasbio-u3-l3c2-q5",
      difficulty: "core",
      totalMarks: 3,
      stem: "The figure shows the rate of an enzyme reaction at different substrate concentrations. The substrate concentration of 1.0 mol dm⁻³ gave a rate of 0.0 s⁻¹ because the enzyme had been boiled. (a) Explain why boiling the enzyme stopped the reaction. (b) State what the plateau at high substrate concentration shows about the enzyme.",
      figure: `acctTable(["Substrate concentration / mol dm⁻³", "Rate / s⁻¹", "Note"], [["0.0", "0.0", "No substrate"], ["0.2", "4.1", ""], ["0.4", "7.8", ""], ["0.6", "10.9", ""], ["0.8", "12.4", ""], ["1.0", "0.0", "Enzyme boiled — denatured"]], { title: "Rate vs substrate concentration", caption: "The 1.0 mol dm⁻³ result is anomalous — the enzyme was boiled" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Enzymes",
                statement: "Enzymes are proteins; heat denatures them.",
              },
            ],
            steps: [
              {
                reasoning: "Boiling disrupts the bonds maintaining the enzyme's 3-D shape — denaturation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The active site loses its shape, so substrate can no longer bind — rate falls to zero.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Plateau = all active sites saturated; rate limited by enzyme concentration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Boiling denatures the enzyme (active site lost); plateau shows saturation of active sites",
            commonErrors: ["Saying the substrate was used up."],
          }`,
    },
  },
};

// Units 4-5: 9 headings each (6 lesson + 3 notes), 2 worked examples ----------
const U45 = {
  "unit-4/lesson-4-1.ts": {
    sections: [
      `alimentaryCanalFigure("Food's route through the alimentary canal — mouth to anus")`,
      `acctTable(["Enzyme", "Site of action", "Substrate → product"], [["Amylase", "Saliva and pancreas", "Starch → maltose"], ["Protease", "Stomach and pancreas", "Protein → amino acids"], ["Lipase", "Pancreas", "Triglyceride → fatty acids + glycerol"], ["Maltase", "Small intestine", "Maltose → glucose"]], { title: "Digestive enzymes", caption: "Each enzyme hydrolyses a specific food molecule" })`,
      `enzymeFigure("Enzyme specificity — each enzyme fits only its substrate")`,
      `acctTable(["Product", "Absorption route", "Destination"], [["Glucose and amino acids", "Blood capillaries in villi", "Liver via hepatic portal vein"], ["Fatty acids and glycerol", "Lacteals (lymph vessels)", "Thoracic duct → blood"], ["Water and minerals", "Blood capillaries", "Bloodstream directly"], ["Vitamins", "Blood capillaries or lacteals", "Depends on solubility"]], { title: "Absorption routes in the ileum", caption: "Glucose and amino acids enter blood; lipids enter lymph" })`,
      `acctTable(["Adaptation", "Benefit"], [["Villi and microvilli", "Huge surface area for absorption"], ["One-cell-thick epithelium", "Short diffusion distance"], ["Dense capillary network", "Maintains concentration gradient"], ["Lacteals", "Absorb lipid products"], ["Peristalsis", "Mixes and moves food along gut"]], { title: "Adaptations of the ileum", caption: "Structure maximises absorption rate" })`,
      `processFigure([{ title: "Glucose and amino acids → liver", subtitle: "Via hepatic portal vein", icon: "droplets" }, { title: "Assimilation", subtitle: "Glucose → glycogen; amino acids → protein", icon: "check-circle" }, { title: "Urea → kidneys", subtitle: "Excess amino group removed", icon: "arrow-right" }, { title: "Egestion", subtitle: "Undigested material leaves as faeces", icon: "book-open" }], { caption: "Assimilation and egestion" })`,
      `acctTable(["Food", "Enzyme(s)", "Final products"], [["Starch", "Amylase then maltase", "Glucose"], ["Protein", "Protease", "Amino acids"], ["Lipid", "Lipase (with bile)", "Fatty acids and glycerol"]], { title: "Enzyme summary", caption: "All digestion ends in monomers small enough to absorb" })`,
      `compareTables({ title: "Water-soluble products", columns: ["Product", "Route"], rows: [["Glucose", "Blood capillary"], ["Amino acids", "Blood capillary"], ["Destination", "Liver via hepatic portal vein"]] }, { title: "Fat-soluble products", columns: ["Product", "Route"], rows: [["Fatty acids", "Lacteal (lymph)"], ["Glycerol", "Lacteal (lymph)"], ["Destination", "Thoracic duct → bloodstream"]] }, { caption: "Two absorption routes out of the ileum" })`,
      `processFigure([{ title: "Food in gut lumen", subtitle: "Large insoluble molecules", icon: "flask" }, { title: "Bile emulsifies lipids", subtitle: "Tiny droplets, more surface area", icon: "droplets" }, { title: "Enzymes hydrolyse", subtitle: "Lipase acts on droplets", icon: "zap" }, { title: "Products absorbed", subtitle: "Fatty acids via lacteals", icon: "check-circle" }], { caption: "Why bile is essential for lipid digestion" })`,
    ],
    worked: [
      `processFigure([{ title: "Large lipid droplets", subtitle: "Insoluble, small surface area", icon: "droplets" }, { title: "Bile salts emulsify", subtitle: "Break droplets into tiny spheres", icon: "flask-conical" }, { title: "Lipase acts faster", subtitle: "Huge increase in surface area", icon: "zap" }, { title: "Fatty acids + glycerol", subtitle: "Absorbed via lacteals", icon: "check-circle" }], { caption: "Bile has no enzymes but is essential for lipid digestion" })`,
      `acctTable(["Stage", "What happens", "Key feature"], [["Ingestion", "Food enters mouth", "Mechanical + chemical digestion begins"], ["Digestion", "Enzymes hydrolyse food", "Specific enzymes per substrate"], ["Absorption", "Monomers cross ileum wall", "Villi maximise surface area"], ["Assimilation", "Products used by body", "Glucose → glycogen, amino acids → protein"], ["Egestion", "Undigested faeces leave", "Rectum and anus"]], { title: "Stages of nutrition", caption: "From ingestion to egestion" })`,
    ],
    qfigs: { "ediasbio-u4-abs-q6": `acctTable(["Product", "Route out of ileum", "First destination"], [["Glucose", "Blood capillary", "Liver"], ["Amino acids", "Blood capillary", "Liver"], ["Fatty acids", "Lacteal → lymph", "Thoracic duct"], ["Glycerol", "Lacteal → lymph", "Thoracic duct"]], { title: "Absorption routes", caption: "Water-soluble products enter blood; lipids enter lymph" })` },
    newq: {
      id: "ediasbio-u4-abs-q7",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure compares the rate of glucose absorption across the ileum wall under three conditions. (a) Explain why absorption is fastest when both a steep concentration gradient exists and the blood flow is rapid. (b) Suggest one reason why lipid absorption is slower than glucose absorption.",
      figure: `acctTable(["Condition", "Glucose absorption rate", "Explanation"], [["Low blood glucose, fast blood flow", "Fastest", "Steep gradient maintained; glucose carried away"], ["High blood glucose, fast blood flow", "Slower", "Gradient reduced"], ["Low blood glucose, slow blood flow", "Slower", "Glucose accumulates in blood — gradient reduced"]], { title: "Factors affecting absorption rate", caption: "Rate depends on maintaining the diffusion gradient" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "principle",
                name: "Absorption",
                statement: "Rate of absorption depends on the concentration gradient and removal of products.",
              },
            ],
            steps: [
              {
                reasoning: "Steep gradient → faster diffusion of glucose from gut lumen into blood.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rapid blood flow carries glucose away, maintaining the gradient (sink effect).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lipids are insoluble — must be emulsified and absorbed as droplets via lacteals, an extra step.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State both points clearly with reference to the figure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Fastest with steep gradient + rapid removal; lipids slower due to emulsification and lymph route",
            commonErrors: ["Saying blood flow slows absorption."],
          }`,
    },
  },
  "unit-4/lesson-4-2.ts": {
    sections: [
      `nephronFigure({ caption: "The nephron — glomerulus, Bowman's capsule, tubules and collecting duct" })`,
      `processFigure([{ title: "Afferent arteriole", subtitle: "High pressure blood enters glomerulus", icon: "droplets" }, { title: "Glomerulus + Bowman's capsule", subtitle: "Small molecules forced out — ultrafiltration", icon: "flask-conical" }, { title: "Proximal convoluted tubule", subtitle: "Selective reabsorption begins", icon: "arrow-right" }, { title: "Loop of Henle", subtitle: "Concentrates the medulla", icon: "repeat" }, { title: "Collecting duct", subtitle: "Water balance controlled by ADH", icon: "check-circle" }], { caption: "Urine formation in the nephron" })`,
      `acctTable(["Substance", "Fate in proximal tubule", "Mechanism"], [["Glucose", "100% reabsorbed", "Active transport"], ["Amino acids", "Mostly reabsorbed", "Active transport"], ["Water", "Much reabsorbed", "Osmosis"], ["Urea", "Some reabsorbed", "Diffusion"], ["Ions (Na⁺, Cl⁻)", "Regulated reabsorption", "Active transport"]], { title: "Selective reabsorption", caption: "Useful substances return to blood; wastes stay in filtrate" })`,
      `processFigure([{ title: "Osmoreceptors in hypothalamus", subtitle: "Detect blood water potential", icon: "brain" }, { title: "Posterior pituitary releases ADH", subtitle: "Into the bloodstream", icon: "droplets" }, { title: "Collecting duct walls permeable", subtitle: "More water reabsorbed into blood", icon: "arrow-right" }, { title: "Blood water potential restored", subtitle: "Negative feedback reduces ADH", icon: "repeat" }], { layout: "cycle", loop: true, caption: "ADH and osmoregulation" })`,
      `compareTables({ title: "ADH present (dehydrated)", columns: ["Feature", "State"], rows: [["Collecting duct", "Very permeable to water"], ["Water reabsorption", "Maximum"], ["Urine produced", "Small volume, concentrated"], ["Blood water potential", "Restored toward set point"]] }, { title: "ADH absent (well hydrated)", columns: ["Feature", "State"], rows: [["Collecting duct", "Less permeable to water"], ["Water reabsorption", "Reduced"], ["Urine produced", "Large volume, dilute"], ["Blood water potential", "Restored toward set point"]] }, { caption: "Action of ADH on the collecting duct" })`,
      `processFigure([{ title: "Blood water potential falls", subtitle: "Dehydration / salty meal", icon: "thermometer" }, { title: "Osmoreceptors detect change", subtitle: "Hypothalamus", icon: "brain" }, { title: "ADH released → water saved", subtitle: "Concentrated urine", icon: "droplets" }, { title: "Water potential rises", subtitle: "Feedback reduces ADH", icon: "repeat" }], { layout: "cycle", loop: true, caption: "Negative feedback in osmoregulation" })`,
      `acctTable(["Stage", "What is formed", "Key events"], [["Ultrafiltration", "Glomerular filtrate", "Water, glucose, ions, urea pass; proteins and cells retained"], ["Selective reabsorption", "Modified filtrate", "Glucose, amino acids, water and ions returned to blood"], ["Water reabsorption", "Concentrated filtrate", "Loop of Henle + ADH-controlled collecting duct"], ["Urine", "Final product", "Water, urea, excess ions — no glucose"]], { title: "Urine formation", caption: "Filtration, reabsorption, then water balance" })`,
      `processFigure([{ title: "Osmoreceptors detect low water potential", subtitle: "Hypothalamus", icon: "brain" }, { title: "ADH released from pituitary", subtitle: "Into blood", icon: "droplets" }, { title: "Collecting duct permeable", subtitle: "Water reabsorbed", icon: "arrow-right" }, { title: "Set point restored", subtitle: "ADH release falls", icon: "repeat" }], { layout: "cycle", loop: true, caption: "The ADH feedback loop" })`,
      `compareTables({ title: "Concentrated urine", columns: ["Feature", "State"], rows: [["When produced", "Dehydrated / high blood solute"], ["ADH level", "High"], ["Collecting duct", "Permeable — water reabsorbed"], ["Volume / concentration", "Small volume, concentrated"]] }, { title: "Dilute urine", columns: ["Feature", "State"], rows: [["When produced", "Well hydrated / low blood solute"], ["ADH level", "Low"], ["Collecting duct", "Less permeable"], ["Volume / concentration", "Large volume, dilute"]] }, { caption: "ADH determines urine concentration" })`,
    ],
    worked: [
      `acctTable(["Substance", "Normal urine", "Glucose in urine indicates"], [["Glucose", "Absent — fully reabsorbed", "Blood glucose above renal threshold"], ["Protein", "Absent — too large to filter", "Damaged glomerulus"], ["Urea", "Present", "Normal — waste product"], ["Water", "Variable — ADH controlled", "Depends on hydration"]], { title: "Urine composition", caption: "Glucose in urine is abnormal" })`,
      `compareTables({ title: "High blood water potential", columns: ["Step", "Response"], rows: [["Osmoreceptors", "Detect high water potential"], ["ADH release", "Decreases"], ["Collecting duct", "Less permeable"], ["Urine", "Large volume, dilute — water lost"]] }, { title: "Low blood water potential", columns: ["Step", "Response"], rows: [["Osmoreceptors", "Detect low water potential"], ["ADH release", "Increases"], ["Collecting duct", "More permeable"], ["Urine", "Small volume, concentrated — water saved"]] }, { caption: "Negative feedback keeps blood water potential constant" })`,
    ],
    qfigs: { "ediasbio-u4-adh-q6": `acctTable(["Hormone", "Source", "Target", "Effect"], [["ADH", "Posterior pituitary", "Collecting duct cells", "Increases water permeability"], ["Aldosterone", "Adrenal cortex", "Kidney tubules", "Increases Na⁺ reabsorption (and water follows)"], ["Renin", "Kidney (juxtaglomerular)", "Blood / adrenal", "Starts cascade raising aldosterone"]], { title: "Hormones acting on the kidney", caption: "ADH controls water; aldosterone controls salts" })` },
    newq: {
      id: "ediasbio-u4-adh-q7",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The graph shows urine production in a person who drank 1 litre of water at time 0. (a) Describe the trend in urine production after drinking. (b) Explain the hormonal mechanism that produces this trend.",
      figure: `graphFigure({ x: [0, 4], y: [0, 12], series: [{ kind: "points", points: [[0, 8], [0.5, 11], [1, 12], [2, 9], [3, 6], [4, 5]], label: "Urine / cm³ min⁻¹" }], points: [{ at: [1, 12], label: "peak", labelOffset: [0.4, 0.6] }, { at: [4, 5], label: "baseline", labelOffset: [0.3, -0.8] }], caption: "Urine production rises after drinking, then returns to baseline" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "principle",
                name: "Osmoregulation",
                statement: "ADH adjusts water reabsorption to keep blood water potential constant.",
              },
            ],
            steps: [
              {
                reasoning: "Drinking water raises blood water potential → less ADH released → collecting duct less permeable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less water reabsorbed → urine volume rises to a peak (dilute urine).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "As excess water is excreted, blood water potential falls → ADH rises again → water reabsorption increases.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Urine production returns to baseline — negative feedback restores the set point.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Urine peaks then falls — falling ADH after drinking, then negative feedback restores balance",
            commonErrors: ["Saying more ADH is released after drinking."],
          }`,
    },
  },
  "unit-4/lesson-4-3.ts": {
    sections: [
      `acctTable(["State", "Blood glucose / mmol dm⁻³", "Hormone action"], [["Fasting (set point)", "4–6", "Insulin and glucagon balanced"], ["After a meal", "Rises to about 8–10", "Insulin from beta cells"], ["Between meals / exercise", "Falls toward 4", "Glucagon from alpha cells"], ["Fasting diabetic", "Chronically high", "Insulin absent or ineffective"]], { title: "Blood glucose control", caption: "A set point near 5 mmol dm⁻³ is maintained by insulin and glucagon" })`,
      `processFigure([{ title: "Blood glucose rises after meal", subtitle: "Glucose absorbed from gut", icon: "leaf" }, { title: "Beta cells release insulin", subtitle: "Pancreas detects high glucose", icon: "droplets" }, { title: "Cells take up glucose", subtitle: "Glycogen and fat formed in liver/muscle", icon: "check-circle" }, { title: "Glucose falls to set point", subtitle: "Insulin secretion reduced", icon: "repeat" }], { layout: "cycle", loop: true, caption: "Insulin lowers blood glucose" })`,
      `compareTables({ title: "Type 1 diabetes", columns: ["Feature", "Type 1"], rows: [["Cause", "Autoimmune destruction of beta cells"], ["Insulin", "None produced"], ["Treatment", "Insulin injections"], ["Onset", "Usually childhood / adolescence"]] }, { title: "Type 2 diabetes", columns: ["Feature", "Type 2"], rows: [["Cause", "Insulin resistance / reduced secretion", ], ["Insulin", "Produced but ineffective", ], ["Treatment", "Diet, exercise, drugs", ], ["Onset", "Usually adulthood, linked to obesity"]] }, { caption: "Two forms of diabetes mellitus" })`,
      `processFigure([{ title: "Receptors detect temperature", subtitle: "Skin receptors + hypothalamus", icon: "thermometer" }, { title: "Hypothalamus compares to set point", subtitle: "About 37 °C", icon: "brain" }, { title: "Effectors respond", subtitle: "Blood vessels, sweat glands, muscles, liver", icon: "zap" }, { title: "Temperature restored", subtitle: "Negative feedback", icon: "repeat" }], { layout: "cycle", loop: true, caption: "The thermoregulatory centre" })`,
      `compareTables({ title: "Cooling mechanisms (too hot)", columns: ["Effector", "Response"], rows: [["Blood vessels in skin", "Vasodilation — more heat loss"], ["Sweat glands", "Secrete sweat — evaporation cools"], ["Hairs", "Lie flat — no insulation"], ["Liver/metabolism", "Slows — less heat produced"]] }, { title: "Warming mechanisms (too cold)", columns: ["Effector", "Response"], rows: [["Blood vessels in skin", "Vasoconstriction — less heat loss"], ["Muscles", "Shivering — generates heat"], ["Hairs", "Stand up — trap air insulation"], ["Liver/metabolism", "Speeds up — more heat produced"]] }, { caption: "Cooling vs warming responses" })`,
      `compareTables({ title: "Endotherm (mammal/bird)", columns: ["Feature", "Endotherm"], rows: [["Body temperature", "Constant (~37 °C)"], ["Heat source", "Internal metabolism"], ["Cost", "High energy demand"], ["Example", "Active in cold conditions"]] }, { title: "Ectotherm (reptile/amphibian)", columns: ["Feature", "Ectotherm"], rows: [["Body temperature", "Varies with surroundings"], ["Heat source", "External environment", ], ["Cost", "Low energy demand"], ["Behaviour", "Basks or shelters to regulate"]] }, { caption: "Endothermy vs ectothermy" })`,
      `acctTable(["Glucose level", "Hormone released", "Effect", "Result"], [["High (after meal)", "Insulin (beta cells)", "Glucose → glycogen/fat", "Glucose falls"], ["Low (between meals)", "Glucagon (alpha cells)", "Glycogen → glucose", "Glucose rises"], ["Very low", "Adrenaline", "Glycogen → glucose (emergency)", "Glucose rises quickly"]], { title: "Glucose homeostasis", caption: "Two pancreatic hormones hold the set point" })`,
      `acctTable(["Body temperature", "Response", "Mechanism"], [["Too hot", "Vasodilation, sweating, hairs flat", "Increase heat loss"], ["Too cold", "Vasoconstriction, shivering, hairs erect", "Reduce heat loss / generate heat"], ["Set point", "Hypothalamus", "Negative feedback loop"]], { title: "Temperature regulation summary", caption: "Effectors return temperature to the set point" })`,
      `processFigure([{ title: "Temperature deviates from set point", subtitle: "Detected by receptors + hypothalamus", icon: "thermometer" }, { title: "Effectors correct it", subtitle: "Vessels, sweat glands, muscles", icon: "zap" }, { title: "Set point restored", subtitle: "Negative feedback", icon: "repeat" }], { layout: "cycle", loop: true, caption: "Homeostasis by negative feedback" })`,
    ],
    worked: [
      `processFigure([{ title: "Glucose rises after meal", subtitle: "Absorbed into blood", icon: "leaf" }, { title: "Insulin released by beta cells", subtitle: "Pancreas", icon: "droplets" }, { title: "Glucose stored as glycogen", subtitle: "Liver and muscle", icon: "check-circle" }, { title: "Glucose returns to set point", subtitle: "Insulin falls", icon: "repeat" }], { layout: "cycle", loop: true, caption: "Insulin action in glucose homeostasis" })`,
      `compareTables({ title: "Too hot", columns: ["Response", "Effect"], rows: [["Vasodilation", "More blood near skin — heat loss"], ["Sweating", "Evaporation removes heat"], ["Hairs flat", "No insulating air layer"], ["Reduced metabolism", "Less heat produced"]] }, { title: "Too cold", columns: ["Response", "Effect"], rows: [["Vasoconstriction", "Less blood near skin — heat conserved"], ["Shivering", "Muscle activity generates heat"], ["Hairs erect", "Trapped air insulates"], ["Increased metabolism", "More heat produced"]] }, { caption: "Homeostatic responses to temperature change" })`,
    ],
    qfigs: { "ediasbio-u4-temp-q6": `acctTable(["Variable", "Set point", "Example effectors", "Result of deviation"], [["Blood glucose", "4–6 mmol dm⁻³", "Pancreas (insulin/glucagon)", "Hyper- or hypoglycaemia"], ["Body temperature", "About 37 °C", "Skin vessels, sweat glands, muscles", "Hyper- or hypothermia"], ["Water potential", "Constant", "Kidney (ADH)", "Dehydration or overhydration"]], { title: "Homeostatic variables", caption: "All are controlled by negative feedback" })` },
    newq: {
      id: "ediasbio-u4-temp-q7",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The graph shows core body temperature of a mammal moved into a cold room at time 0. (a) Describe and explain the temperature change. (b) Explain why the temperature does not fall to room temperature.",
      figure: `graphFigure({ x: [0, 6], y: [35, 40], series: [{ kind: "points", points: [[0, 37], [0.5, 36.4], [1, 36.0], [2, 36.3], [3, 36.7], [4, 37.0], [6, 37.0]], label: "Core temperature / °C" }], points: [{ at: [1, 36.0], label: "minimum", labelOffset: [0.4, -0.8] }, { at: [4, 37.0], label: "set point restored", labelOffset: [0.5, 0.7] }], caption: "Core temperature dips then returns to the set point in a cold room" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "principle",
                name: "Homeostasis",
                statement: "Negative feedback returns a variable to its set point.",
              },
            ],
            steps: [
              {
                reasoning: "Cold → heat loss exceeds production → core temperature falls below 37 °C.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Receptors and hypothalamus detect the drop → vasoconstriction, shivering, increased metabolism reduce heat loss and generate heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Heat production rises above loss → temperature climbs back toward the set point.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Set point restored → feedback reduces the responses; temperature stays near 37 °C despite cold room.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Temperature dips then recovers — thermoregulatory effectors restore the 37 °C set point",
            commonErrors: ["Saying the mammal cannot regulate temperature."],
          }`,
    },
  },
};

const U5 = {
  "unit-5/lesson-5-1.ts": {
    sections: [
      `compareTables({ title: "Sensory neurone", columns: ["Feature", "Sensory"], rows: [["Direction", "Receptor → CNS"], ["Cell body", "Outside CNS"], ["Dendrites", "Connected to receptor cells"]] }, { title: "Motor neurone", columns: ["Feature", "Motor"], rows: [["Direction", "CNS → effector"], ["Cell body", "Inside CNS"], ["Axon", "Long — to muscle/gland"], ["Myelin", "Saltatory conduction — fast"]] }, { caption: "Types of neurone" })`,
      `neuronFigure({ caption: "Motor neurone — dendrites, cell body, axon and myelin sheath" })`,
      `processFigure([{ title: "Impulse reaches presynaptic knob", subtitle: "Action potential arrives", icon: "zap" }, { title: "Ca²⁺ enters the knob", subtitle: "Voltage-gated channels open", icon: "droplets" }, { title: "Vesicles fuse; neurotransmitter released", subtitle: "e.g. acetylcholine", icon: "flask-conical" }, { title: "Receptors bind; impulse continues", subtitle: "Across the synaptic cleft", icon: "arrow-right" }], { caption: "Synaptic transmission" })`,
      `compareTables({ title: "CNS", columns: ["Feature", "CNS"], rows: [["Parts", "Brain + spinal cord"], ["Role", "Processes information"], ["Protection", "Skull and vertebrae"], ["Relay neurones", "Found here"]] }, { title: "PNS", columns: ["Feature", "PNS"], rows: [["Parts", "Cranial and spinal nerves"], ["Role", "Carries impulses to/from CNS"], ["Neurones", "Sensory and motor"], ["Connects", "Receptors and effectors to CNS"]] }, { caption: "Central vs peripheral nervous system" })`,
      `reflexArcFigure("The reflex arc — stimulus, receptor, sensory neurone, relay neurone, motor neurone, effector")`,
      `compareTables({ title: "Nervous system", columns: ["Feature", "Nervous"], rows: [["Speed", "Very fast (ms)"], ["Duration", "Short-lived impulses"], ["Specificity", "Specific pathways"], ["Example", "Touching a hot pan"]] }, { title: "Hormonal system", columns: ["Feature", "Hormonal"], rows: [["Speed", "Slower (seconds–minutes)"], ["Duration", "Longer-lasting effects"], [ "Specificity", "Target cells with receptors"], ["Example", "Adrenaline, insulin"]] }, { caption: "Nervous vs hormonal coordination" })`,
      `compareTables({ title: "Sensory neurone", columns: ["Feature", "Sensory"], rows: [["Cell body position", "Outside CNS (dorsal root ganglion)"], ["Dendrites", "Connected to receptor cells"], ["Carries", "Impulses toward CNS"]] }, { title: "Motor neurone", columns: ["Feature", "Motor"], rows: [["Cell body position", "Inside CNS"], ["Axon", "Long, to effector"], ["Carries", "Impulses away from CNS"]] }, { caption: "Sensory vs motor neurones" })`,
      `processFigure([{ title: "Impulse arrives at presynaptic knob", subtitle: "Action potential", icon: "zap" }, { title: "Ca²⁺ influx", subtitle: "Triggers vesicle fusion", icon: "droplets" }, { title: "Acetylcholine released", subtitle: "Diffuses across cleft", icon: "flask-conical" }, { title: "Postsynaptic receptors", subtitle: "New impulse generated", icon: "arrow-right" }, { title: "Acetylcholinesterase", subtitle: "Breaks down transmitter — stops signal", icon: "check-circle" }], { caption: "Synapse detail" })`,
      `acctTable(["Stage", "Location", "Event"], [["Stimulus", "Skin", "Heat detected by receptor"], ["Sensory neurone", "To spinal cord", "Impulse travels to CNS"], ["Relay neurone", "Spinal cord", "Synapse relays impulse"], ["Motor neurone", "To muscle", "Impulse triggers contraction"], ["Effector", "Muscle", "Hand withdrawn"]], { title: "Tracing a reflex arc", caption: "Reflexes bypass the brain — faster responses" })`,
    ],
    worked: [
      `neuronFigure({ caption: "The motor neurone — structure adapted for fast impulse conduction" })`,
      `reflexArcFigure("Touching a hot pan — the hand is withdrawn before the brain processes the pain")`,
    ],
    qfigs: { "ediasbio-u5-ref-q6": `acctTable(["Component", "Role in the reflex arc"], [["Receptor", "Detects the stimulus"], ["Sensory neurone", "Carries impulse to CNS"], ["Relay neurone", "Relays impulse within spinal cord"], ["Motor neurone", "Carries impulse to effector"], ["Effector", "Muscle/gland produces response"]], { title: "Components of a reflex arc", caption: "Five components in a fixed order" })` },
    newq: {
      id: "ediasbio-u5-ref-q7",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure shows the time taken for each stage of a withdrawal reflex after touching a hot object. (a) Explain why the reflex response is faster than a conscious withdrawal. (b) Explain the role of the relay neurone.",
      figure: `acctTable(["Stage", "Time after stimulus / ms"], [["Stimulus detected by receptor", "0"], ["Impulse along sensory neurone", "5"], ["Relay in spinal cord", "15"], ["Impulse along motor neurone", "25"], ["Muscle contraction begins", "40"]], { title: "Timing of a withdrawal reflex", caption: "The whole arc completes in about 40 ms" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Reflex arc",
                statement: "Reflexes use a short pathway through the spinal cord.",
              },
            ],
            steps: [
              {
                reasoning: "Reflex arc synapses only in the spinal cord — fewer synapses and a shorter pathway than conscious processing in the brain.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Myelinated neurones give saltatory conduction — very fast impulse transmission.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Relay neurone passes the impulse between sensory and motor neurones within the CNS — it does not reach the brain for the fast response.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Link timing to fewer synapses + myelination.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Short spinal pathway + myelinated neurones → ~40 ms response; relay neurone links sensory to motor neurone",
            commonErrors: ["Saying the impulse goes to the brain first."],
          }`,
    },
  },
  "unit-5/lesson-5-2.ts": {
    sections: [
      `compareTables({ title: "Endocrine gland", columns: ["Feature", "Endocrine"], rows: [["Ducts", "Ductless"], ["Secretion route", "Into blood"], ["Speed", "Slower, longer-lasting"], ["Examples", "Pituitary, thyroid, adrenal, pancreas"]] }, { title: "Exocrine gland", columns: ["Feature", "Exocrine"], rows: [["Ducts", "Has ducts"], ["Secretion route", "Into a body cavity or surface"], ["Speed", "Fast, local effect"], ["Examples", "Salivary, sweat, digestive glands"]] }, { caption: "Endocrine vs exocrine glands" })`,
      `processFigure([{ title: "Gland releases hormone", subtitle: "Into the bloodstream", icon: "droplets" }, { title: "Blood carries it everywhere", subtitle: "But only target cells respond", icon: "arrow-right" }, { title: "Target cell receptor binds", subtitle: "Specific hormone-receptor fit", icon: "check-circle" }, { title: "Cell response", subtitle: "E.g. gene expression, enzyme activity", icon: "zap" }], { caption: "How hormones act on target cells" })`,
      `acctTable(["Gland", "Hormone(s)", "Main effect"], [["Pituitary", "TSH, ACTH, GH, FSH/LH", "Master gland — controls other glands"], ["Thyroid", "Thyroxine", "Controls metabolic rate"], ["Adrenal medulla", "Adrenaline", "Fight-or-flight response"], ["Pancreas", "Insulin, glucagon", "Controls blood glucose"], ["Ovary / testis", "Oestrogen / testosterone", "Reproduction and secondary characteristics"]], { title: "Key endocrine glands", caption: "Hormones coordinate slow, widespread responses" })`,
      `processFigure([{ title: "Hormone level rises", subtitle: "Gland stimulated", icon: "droplets" }, { title: "Target response occurs", subtitle: "Effect achieved", icon: "check-circle" }, { title: "Effect reduces stimulation", subtitle: "Negative feedback", icon: "repeat" }, { title: "Hormone level falls", subtitle: "Set point maintained", icon: "arrow-right" }], { layout: "cycle", loop: true, caption: "Negative feedback in hormonal control" })`,
      `acctTable(["Adrenaline effect", "Benefit in 'fight or flight'"], [["Increased heart rate", "More oxygen to muscles"], ["Bronchodilation", "More air into lungs"], ["Glycogen → glucose", "More respiration substrate"], ["Pupil dilation", "Better vision"], ["Sweating", "Cooling during exertion"]], { title: "Effects of adrenaline", caption: "Prepares the body for rapid action" })`,
      `processFigure([{ title: "TSH from pituitary", subtitle: "Stimulates thyroid", icon: "droplets" }, { title: "Thyroid releases thyroxine", subtitle: "Raises metabolic rate", icon: "zap" }, { title: "Negative feedback", subtitle: "Thyroxine inhibits TSH release", icon: "repeat" }], { layout: "cycle", loop: true, caption: "Thyroxine control by TSH" })`,
      `compareTables({ title: "Endocrine", columns: ["Feature", "Endocrine"], rows: [["Secretion", "Hormones into blood"], ["Target", "Cells with specific receptors"], ["Speed", "Slower onset, longer duration"], ["Example", "Insulin, thyroxine"]] }, { title: "Exocrine", columns: ["Feature", "Exocrine"], rows: [["Secretion", "Enzymes/sweat via ducts"], ["Target", "Local — body cavity/surface"], ["Speed", "Immediate local effect"], ["Example", "Saliva, sweat, gastric juice"]] }, { caption: "Endocrine vs exocrine" })`,
      `acctTable(["Hormone", "Source", "Key effect"], [["Insulin", "Pancreas (beta)", "Lowers blood glucose"], ["Glucagon", "Pancreas (alpha)", "Raises blood glucose"], ["Adrenaline", "Adrenal medulla", "Fight-or-flight"], ["Thyroxine", "Thyroid", "Metabolic rate"], ["TSH", "Pituitary", "Stimulates thyroxine release"]], { title: "Key hormones at a glance", caption: "Hormones coordinate distant target cells" })`,
      `processFigure([{ title: "Hormone released", subtitle: "Gland stimulated", icon: "droplets" }, { title: "Target cells respond", subtitle: "Specific receptors only", icon: "check-circle" }, { title: "Response reduces stimulus", subtitle: "Negative feedback", icon: "repeat" }, { title: "Set point maintained", subtitle: "Hormone level stable", icon: "arrow-right" }], { layout: "cycle", loop: true, caption: "Hormonal negative feedback" })`,
    ],
    worked: [
      `processFigure([{ title: "Hormone secreted into blood", subtitle: "From endocrine gland", icon: "droplets" }, { title: "Travels to all tissues", subtitle: "But only target cells have receptors", icon: "arrow-right" }, { title: "Receptor binding", subtitle: "Specific fit triggers response", icon: "check-circle" }], { caption: "Hormones act only on target cells" })`,
      `processFigure([{ title: "Thyroxine rises", subtitle: "Metabolic rate increases", icon: "zap" }, { title: "Negative feedback", subtitle: "Thyroxine inhibits TSH", icon: "repeat" }, { title: "TSH falls", subtitle: "Less thyroxine released", icon: "arrow-right" }, { title: "Set point restored", subtitle: "Stable metabolic rate", icon: "check-circle" }], { layout: "cycle", loop: true, caption: "Negative feedback control of thyroxine" })`,
    ],
    qfigs: { "ediasbio-u5-fb-q6": `acctTable(["System", "Speed", "Duration", "Example"], [["Nervous", "Milliseconds", "Short-lived", "Reflex arc"], ["Hormonal", "Seconds to minutes", "Longer-lasting", "Insulin, adrenaline"], ["Both", "—", "—", "Work together in stress responses"]], { title: "Nervous vs hormonal coordination", caption: "Speed and duration differ but both use specific pathways" })` },
    newq: {
      id: "ediasbio-u5-fb-q7",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure shows adrenaline concentration and heart rate after a person is suddenly frightened. (a) Explain the rise in heart rate. (b) Explain why heart rate returns to normal after about 30 minutes even though the fright has passed.",
      figure: `acctTable(["Time after scare", "Adrenaline (relative)", "Heart rate / bpm"], [["0 min (rest)", "1", "70"], ["1 min (scare)", "8", "130"], ["5 min", "5", "110"], ["15 min", "2", "85"], ["30 min", "1", "72"]], { title: "Adrenaline response to a sudden scare", caption: "Adrenaline and heart rate rise together, then fall" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Adrenaline",
                statement: "Adrenaline prepares the body for fight-or-flight.",
              },
            ],
            steps: [
              {
                reasoning: "Fear stimulates adrenal medulla → adrenaline released into blood.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Adrenaline binds receptors on heart muscle → increased heart rate and force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Once the threat passes, adrenaline is broken down (by enzymes) and its effect fades.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Heart rate returns toward baseline — hormone level falls; negative feedback / degradation restores set point.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Adrenaline raises heart rate for fight-or-flight; it is then degraded so rate returns to normal",
            commonErrors: ["Saying heart rate stays elevated permanently."],
          }`,
    },
  },
  "unit-5/lesson-5-3.ts": {
    sections: [
      `maleReproductiveFigure("Male reproductive system — testes, sperm ducts and associated glands")`,
      `femaleReproductiveFigure("Female reproductive system — ovaries, oviducts, uterus and vagina")`,
      `processFigure([{ title: "Sperm reaches ovum in oviduct", subtitle: "Capacitation enables fertilisation", icon: "droplets" }, { title: "Acrosome enzymes digest zona pellucida", subtitle: "One sperm fuses with ovum", icon: "flask-conical" }, { title: "Zygote forms", subtitle: "Nuclei fuse — diploid cell", icon: "dna" }, { title: "Implantation in uterus", subtitle: "Embryo embeds in endometrium", icon: "check-circle" }], { caption: "Fertilisation and implantation" })`,
      `placentaFigure("The placenta — exchanges gases, nutrients and wastes between mother and fetus")`,
      `acctTable(["Hormone", "Role in labour"], [["Oxytocin", "Stimulates uterine contractions"], ["Prostaglandins", "Soften and dilate the cervix"], ["Relaxin", "Loosens pelvic ligaments"], ["Adrenaline", "Prepares baby for birth (lung maturation)"]], { title: "Hormones of labour", caption: "Positive feedback drives contractions until birth" })`,
      `acctTable(["Method", "How it works", "Protects against STIs?"], [["Male condom", "Barrier — blocks sperm", "Yes"], ["Combined pill", "Hormonal — prevents ovulation", "No"], ["IUD", "Prevents implantation / sperm entry", "No"], ["Sterilisation", "Blocks/vasectomy", "No"], ["Natural methods", "Timing of fertile window", "No"]], { title: "Contraception methods", caption: "Only barrier methods protect against STIs" })`,
      `processFigure([{ title: "Sperm + ovum meet in oviduct", subtitle: "Fertilisation", icon: "droplets" }, { title: "Zygote divides by mitosis", subtitle: "Becomes embryo", icon: "repeat" }, { title: "Embryo implants in uterus", subtitle: "Around day 7", icon: "check-circle" }, { title: "Placenta and umbilical cord form", subtitle: "Exchange with mother", icon: "leaf" }], { caption: "From fertilisation to implantation" })`,
      `placentaFigure("Placental exchange — O₂ and nutrients to fetus; CO₂ and wastes to mother")`,
      `acctTable(["Barrier method", "STI protection", "Reliability"], [["Male condom", "Yes", "High if used correctly"], ["Female condom", "Yes", "High"], ["Diaphragm/cervical cap", "Partial", "Moderate"]], { title: "Barrier contraception", caption: "Barrier methods are the only contraceptives that protect against STIs" })`,
    ],
    worked: [
      `femaleReproductiveFigure("Fertilisation occurs in the oviduct; implantation in the uterus")`,
      `placentaFigure("The umbilical cord links fetus to placenta — essential for exchange of gases and nutrients")`,
    ],
    qfigs: { "ediasbio-u5-dev-q6": `acctTable(["Stage", "Approximate time", "Key event"], [["Fertilisation", "Day 0", "Sperm fuses with ovum in oviduct"], ["Implantation", "Day 6–7", "Embryo embeds in endometrium"], ["Organogenesis", "Weeks 3–8", "Major organs form"], ["Fetus", "Week 9–40", "Growth and maturation"]], { title: "Human development timeline", caption: "From fertilisation to birth in about 40 weeks" })` },
    newq: {
      id: "ediasbio-u5-dev-q7",
      difficulty: "challenge",
      totalMarks: 4,
      stem: "The figure shows how oestrogen, progesterone and the uterine lining change during the menstrual cycle. (a) Explain why menstruation occurs at the end of the cycle. (b) Explain the role of progesterone in maintaining pregnancy.",
      figure: `acctTable(["Day of cycle", "Oestrogen", "Progesterone", "Uterine lining"], [["Day 1", "Low", "Low", "Menstruation begins"], ["Day 14", "Peak", "Low", "Proliferation"], ["Day 21", "Moderate", "Peak", "Secretory — ready for implantation"], ["Day 28", "Falling", "Falling", "Breakdown → menstruation"]], { title: "Hormones and the uterine lining across the cycle", caption: "Without pregnancy, falling hormones trigger menstruation" })`,
      response: '{ type: "open" }',
      markscheme: `{
            principles: [
              {
                kind: "property",
                name: "Menstrual cycle",
                statement: "Hormone levels control the uterine lining; pregnancy maintains progesterone.",
              },
            ],
            steps: [
              {
                reasoning: "If no implantation occurs, the corpus luteum degenerates → progesterone and oestrogen fall.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Falling hormones → endometrium breaks down → menstruation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "In pregnancy, the placenta/ovary keeps progesterone high → maintains endometrium, prevents menstruation.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Progesterone maintains the secretory endometrium and inhibits uterine contractions throughout pregnancy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Menstruation = breakdown of lining when hormones fall without pregnancy; progesterone maintains the lining in pregnancy",
            commonErrors: ["Saying oestrogen maintains the lining — progesterone does."],
          }`,
    },
  },
};

Object.assign(FILES, U3, U45, U5);

// ---- apply ------------------------------------------------------------------
const KNOWN = [
  "acctTable","cellFigure","compareTables","dataTable","labeledFigure","processFigure","graphFigure",
  "redBloodCellFigure","rootHairCellFigure","leafSectionFigure","heartFigure","nephronFigure","flowerFigure",
  "stomataFigure","enzymeFigure","dnaFigure","phScaleFigure","diffusionFigure","osmosisFigure",
  "activeTransportFigure","neuronFigure","reflexArcFigure","alveolusFigure","breathingFigure","toothFigure",
  "alimentaryCanalFigure","circulationFigure","transpirationFigure","punnettFigure","menstrualCycleFigure",
  "foodChainFigure","quadratFigure","populationCurveFigure","pyramidFigure","fermenterFigure","selectionFigure",
  "kidneyFigure","brainFigure","eyeFigure","maleReproductiveFigure","femaleReproductiveFigure","placentaFigure","acidRainFigure",
];

let failures = 0;
for (const [rel, cfg] of Object.entries(FILES)) {
  const file = path.join(DIR, rel);
  let src = fs.readFileSync(file, "utf8");
  const orig = src;

  // 1. section figures — one per `heading:` occurrence, in order
  const headingRe = /^(\s*)heading: "/gm;
  const headings = [...src.matchAll(headingRe)];
  if (headings.length !== cfg.sections.length) {
    console.error(`FAIL ${rel}: expected ${cfg.sections.length} headings, found ${headings.length}`);
    failures++;
    continue;
  }
  // insert from last to first so indices stay valid
  for (let i = headings.length - 1; i >= 0; i--) {
    const m = headings[i];
    const lineEnd = src.indexOf("\n", m.index);
    const indent = m[1];
    src = src.slice(0, lineEnd + 1) + `${indent}figure: ${cfg.sections[i]},\n` + src.slice(lineEnd + 1);
  }

  // 2. worked example figures — one per `workedExample: {`
  const weRe = /^(\s*)workedExample: \{\s*$/gm;
  const wes = [...src.matchAll(weRe)];
  if (wes.length !== cfg.worked.length) {
    console.error(`FAIL ${rel}: expected ${cfg.worked.length} workedExamples, found ${wes.length}`);
    failures++;
    continue;
  }
  for (let i = wes.length - 1; i >= 0; i--) {
    const m = wes[i];
    const lineEnd = src.indexOf("\n", m.index);
    const indent = m[1] + "  ";
    src = src.slice(0, lineEnd + 1) + `${indent}figure: ${cfg.worked[i]},\n` + src.slice(lineEnd + 1);
  }

  // 3. question figures — insert before `response:` of the named question
  for (const [qid, fig] of Object.entries(cfg.qfigs ?? {})) {
    const idIdx = src.indexOf(`id: "${qid}"`);
    if (idIdx === -1) { console.error(`FAIL ${rel}: question ${qid} not found`); failures++; continue; }
    const respIdx = src.indexOf("response:", idIdx);
    if (respIdx === -1) { console.error(`FAIL ${rel}: response for ${qid} not found`); failures++; continue; }
    const lineStart = src.lastIndexOf("\n", respIdx) + 1;
    const indent = src.slice(lineStart, respIdx).match(/^\s*/)[0];
    src = src.slice(0, lineStart) + `${indent}figure: ${fig},\n` + src.slice(lineStart);
  }

  // 4. new question — insert before the `      ],` closing the LAST concept's
  //    questions array (the one followed by `    },\n  ],` then `  notes:` or `};`)
  const nq = cfg.newq;
  const anchorRe = /\n      \],\n    \},\n  \],\n(?=  notes:|};)/g;
  const matches = [...src.matchAll(anchorRe)];
  if (matches.length === 0) {
    console.error(`FAIL ${rel}: questions-array anchor not found`);
    failures++;
    continue;
  }
  // prefer the match followed by `  notes:` (concepts end), else last match
  let chosen = matches[matches.length - 1];
  for (const m of matches) {
    const after = src.slice(m.index + m[0].length, m.index + m[0].length + 20);
    if (after.startsWith("  notes:")) { chosen = m; break; }
  }
  const insertAt = chosen.index + 1; // just after the leading \n
  const objLines = [
    "        {",
    `          id: "${nq.id}",`,
    `          difficulty: "${nq.difficulty}",`,
    `          totalMarks: ${nq.totalMarks},`,
    `          stem: ${JSON.stringify(nq.stem)},`,
    `          figure: ${nq.figure},`,
    `          response: ${nq.response},`,
    `          markscheme: ${nq.markscheme},`,
    "        },",
    "",
  ];
  src = src.slice(0, insertAt) + objLines.join("\n") + src.slice(insertAt);

  // 5. import — collect used factories
  const used = KNOWN.filter((n) => new RegExp(`\\b${n}\\s*\\(`).test(src));
  if (used.length > 0 && !src.includes('from "../figures.ts"')) {
    const imp = `import {\n${used.map((u) => `  ${u},`).join("\n")}\n} from "../figures.ts";\n`;
    const firstLineEnd = src.indexOf("\n");
    src = src.slice(0, firstLineEnd + 1) + imp + src.slice(firstLineEnd + 1);
  }

  if (src !== orig) {
    fs.writeFileSync(file, src);
    console.log(`OK ${rel} — ${used.length} imports, ${cfg.sections.length} sections, ${cfg.worked.length} worked, ${Object.keys(cfg.qfigs ?? {}).length} qfigs, +${nq.id}`);
  }
}
console.log(failures === 0 ? "ALL DONE" : `${failures} FAILURES`);
