import { T, TC, P, G, fn, pts, gp, F, L, R, CIRC, ELL, PATH, LN, LB } from "./_ibbio-helpers.mjs";

// IB BIO HL 1 — unit 1 lessons 1-3, unit 2 lessons 2-1, 2-2, 2-3.

export default {
  // ------------------------------------------------------------------ 1-3
  "unit-1/lesson-1-3": {
    "biohl-u1-transcriptional-control": {
      sections: {
        "Transcription factors and the promoter": P(
          [
            ["Transcription factor binds", "activator docks at promoter / enhancer", "circle-dot"],
            ["Mediator + pol II recruited", "pre-initiation complex assembles", "book-open"],
            ["Transcription begins", "rate set by bound factors", "repeat"],
            ["Basal vs activated", "activators raise, repressors lower rate", "arrow-right"],
          ],
          "row",
          "Transcription factors and the promoter control gene expression.",
        ),
        "Enhancers and silencers": L(
          { width: 640, height: 300 },
          [
            LN(30, 200, 610, 200, { stroke: "#334155", strokeWidth: 5 }),
            R(60, 185, 70, 30, { rx: 6, fill: "url(#g-blue)", stroke: "#1d4ed8" }),
            R(300, 185, 70, 30, { rx: 6, fill: "url(#g-amber)", stroke: "#b45309" }),
            R(520, 185, 70, 30, { rx: 6, fill: "url(#g-rose)", stroke: "#be123c" }),
            PATH("M95 200 C 95 60, 535 60, 555 200", { fill: "none", stroke: "#7c3aed", strokeWidth: 3, dashed: true }),
            CIRC(315, 62, 16, { fill: "url(#g-violet)", stroke: "#6d28d9" }),
          ],
          [
            LB("promoter", [95, 230], [95, 200], "middle"),
            LB("gene body", [335, 230], [335, 200], "middle"),
            LB("enhancer", [555, 230], [555, 200], "middle"),
            LB("silencer", [95, 60], [95, 200], "end"),
            LB("activator protein", [315, 40], [315, 62], "middle"),
            LB("DNA loops so the distant enhancer reaches the promoter", [320, 285], [320, 75]),
          ],
          "DNA looping brings a distant enhancer/silencer into contact with the promoter.",
        ),
        "Combinatorial control": T(
          ["Bound regulators", "Effect on transcription"],
          [
            ["No factors bound", "basal (leak) rate only"],
            ["Activators only", "rate rises with number bound"],
            ["Repressors only", "rate falls below basal"],
            ["Activators + repressors", "net rate = activated rate $\\times$ repression factor"],
          ],
          "Combinatorial control: activators and repressors together set the rate.",
        ),
      },
      we: T(
        ["Rate calculation", "Rule"],
        [
          ["Activated rate", "basal rate $\\times$ activator fold-increase"],
          ["Rate with repressor", "activated rate $\\times$ fraction remaining"],
          ["Binding states", "$2^{n}$ for $n$ independent on/off sites"],
        ],
        "Worked example data: fold-changes and binding-state counting.",
      ),
      numFig: T(
        ["Transcription-control calculation", "Formula"],
        [
          ["Activated rate", "basal $\\times$ fold-increase per activator"],
          ["Repressed rate", "activated $\\times$ remaining fraction"],
          ["Possible binding states", "$2^{(\\text{activator} + \\text{repressor sites})}$"],
          ["Combinations meeting a threshold", "sum of binomial coefficients $\\binom{n}{k}$"],
        ],
        "Rate and combinatorics bookkeeping for gene-control questions.",
      ),
    },
    "biohl-u1-epigenetic-control": {
      sections: {
        "Epigenetic marks": TC(
          ["DNA methylation", ["Feature", "Detail"], [
            ["Mark", "methyl group on cytosine (CpG)"],
            ["Effect", "represses transcription"],
            ["Maintenance", "copied during DNA replication"],
          ]],
          ["Histone acetylation", ["Feature", "Detail"], [
            ["Mark", "acetyl groups on histone tails"],
            ["Effect", "loosens chromatin, activates transcription"],
            ["Maintenance", "dynamic, enzyme-controlled"],
          ]],
          "Two major epigenetic marks and their effects.",
        ),
        "RNA interference": P(
          [
            ["dsRNA trigger", "long double-stranded RNA enters cell", "dna"],
            ["Dicer", "cuts dsRNA into siRNA duplexes", "repeat"],
            ["RISC complex", "siRNA guides RISC to target mRNA", "circle-dot"],
            ["mRNA degraded", "translation of target gene blocked", "x-circle"],
          ],
          "row",
          "RNA interference: siRNA directs RISC to degrade target mRNA.",
        ),
        "Epigenetic inheritance": P(
          [
            ["Marks set", "during development or by environment", "book-open"],
            ["DNA replication", "methylation patterns copied to daughter strands", "repeat"],
            ["Cell division", "daughter cells inherit the same marks", "arrow-right"],
            ["Generations", "marks can persist through mitosis and meiosis", "check-circle"],
          ],
          "row",
          "Epigenetic marks are copied through cell division.",
        ),
      },
      we: T(
        ["Methylation calculation", "Rule"],
        [
          ["Methylated cytosines", "total C $\\times$ methylation fraction"],
          ["CpG sites in a region", "region length $\\div$ site spacing"],
          ["Methylated CpG sites", "CpG sites $\\times$ methylation fraction"],
        ],
        "Worked example data: counting methylated cytosines and CpG sites.",
      ),
      numFig: T(
        ["Epigenetic calculation", "Formula"],
        [
          ["Methylated cytosines", "cytosine count $\\times$ methylated fraction"],
          ["CpG site count", "region length $\\div$ spacing between sites"],
          ["mRNA remaining after siRNA", "initial mRNA $\\times$ fraction remaining"],
          ["Transcription fold-change", "new rate $=$ basal $\\times$ fold factor"],
        ],
        "Counting and fold-change rules for epigenetic-control questions.",
      ),
      newq: {
        difficulty: "core",
        paper: "2",
        totalMarks: 3,
        stem: "A promoter CpG island contains 240 cytosine bases, of which 15% are methylated. A drug treatment reduces the methylation level to 5%. Using the data in the figure, calculate (a) the number of methylated cytosines before treatment, (b) the number after treatment, and (c) the reduction in methylated cytosines expressed as a percentage of the original number.",
        figure: T(
          ["Promoter data", "Value"],
          [
            ["Cytosine bases in CpG island", "240"],
            ["Methylation before treatment", "15%"],
            ["Methylation after treatment", "5%"],
          ],
          "CpG methylation data for the question.",
        ),
        response: {
          type: "numeric",
          parts: [
            { label: "(a) Methylated cytosines before treatment", answer: 36 },
            { label: "(b) Methylated cytosines after treatment", answer: 12 },
            { label: "(c) Reduction as % of original", answer: 66.67, tolerance: 0.1 },
          ],
        },
        markscheme: {
          principles: [
            { kind: "formula", name: "Methylated count", statement: "Methylated cytosines $=$ total cytosines $\\times$ methylated fraction." },
          ],
          steps: [
            { reasoning: "Before treatment: $240 \\times 0.15$.", working: "240 \\times 0.15 = 36", marks: 1, markCode: "M" },
            { reasoning: "After treatment: $240 \\times 0.05$.", working: "240 \\times 0.05 = 12", marks: 1, markCode: "A" },
            { reasoning: "Reduction $= 36 - 12 = 24$; percentage of original $= 24/36 \\times 100$.", working: "\\frac{24}{36} \\times 100 = 66.7", marks: 1, markCode: "A" },
          ],
          finalAnswer: "(a) 36; (b) 12; (c) $66.7\\%$",
          commonErrors: ["Reporting the new methylation percentage (5%) instead of the percentage reduction.", "Calculating 10% as the reduction instead of comparing methylated counts."],
        },
      },
    },
  },

  // ------------------------------------------------------------------ 2-1
  "unit-2/lesson-2-1": {
    "biohl-u2-glycolysis": {
      sections: {
        "Investment and payoff": TC(
          ["Investment phase", ["Item", "Per glucose"], [
            ["ATP used", "2 (hexokinase, PFK-1)"],
            ["Products so far", "2 triose phosphates"],
          ]],
          ["Payoff phase", ["Item", "Per glucose"], [
            ["ATP produced", "4 (substrate-level)"],
            ["NADH produced", "2"],
            ["Pyruvate", "2"],
          ]],
          "Glycolysis energy bookkeeping per glucose molecule.",
        ),
        "Pyruvate and $NAD^+$ regeneration": P(
          [
            ["Glycolysis", "glucose $\\to$ 2 pyruvate, 2 NADH, net 2 ATP", "dna"],
            ["Lactate fermentation", "muscle: pyruvate $\\to$ lactate, regenerates $NAD^+$", "repeat"],
            ["Alcoholic fermentation", "yeast: pyruvate $\\to$ ethanol $+$ $CO_2$", "flask-conical"],
            ["$NAD^+$ restored", "glycolysis can continue without $O_2$", "check-circle"],
          ],
          "row",
          "Anaerobic fates of pyruvate regenerate $NAD^+$ so glycolysis continues.",
        ),
        "Control of glycolysis": T(
          ["Regulator", "Effect on PFK-1 / glycolysis"],
          [
            ["ATP, citrate", "inhibit — energy is plentiful"],
            ["AMP, ADP, F-2,6-BP", "activate — energy is scarce"],
            ["PFK-1", "key regulatory enzyme of glycolysis"],
            ["Hexokinase", "inhibited by its product glucose-6-phosphate"],
          ],
          "Allosteric control points of glycolysis.",
        ),
      },
      we: T(
        ["Per-glucose yields", "Value"],
        [
          ["ATP invested", "2"],
          ["ATP produced (payoff)", "4"],
          ["Net ATP", "2"],
          ["Pyruvate", "2"],
          ["NADH", "2"],
        ],
        "Worked example data: standard glycolysis yields per glucose.",
      ),
      numFig: T(
        ["Glycolysis calculation", "Per glucose $\\to$ multiply by $n$"],
        [
          ["Pyruvate", "2"],
          ["Net ATP", "2"],
          ["NADH", "2"],
          ["ATP invested (total)", "$2n$"],
          ["ATP produced before subtraction", "$4n$"],
          ["Lactate / ethanol", "2 per glucose anaerobically"],
        ],
        "Scale every per-glucose yield by the number of glucose molecules.",
      ),
    },
    "biohl-u2-krebs-etc": {
      sections: {
        "Link reaction and Krebs cycle": T(
          ["Per turn of Krebs cycle", "Products"],
          [
            ["Per pyruvate (link reaction)", "$1\\ NADH$, $1\\ CO_2$, acetyl-CoA"],
            ["Per turn", "$3\\ NADH$, $1\\ FADH_2$, $1\\ GTP$, $2\\ CO_2$"],
            ["Per glucose (2 turns)", "$6\\ NADH$, $2\\ FADH_2$, $2\\ GTP$, $4\\ CO_2$ from Krebs + link"],
          ],
          "Products of the link reaction and each turn of the Krebs cycle.",
        ),
        "Electron transport chain and chemiosmosis": P(
          [
            ["NADH / FADH$_2$", "donate electrons to complexes I / II", "zap"],
            ["Electron flow", "complexes I–IV pump $H^+$ into intermembrane space", "battery"],
            ["Proton gradient", "$H^+$ flows back through ATP synthase", "droplets"],
            ["ATP made", "chemiosmosis — about 2.5 ATP per NADH, 1.5 per FADH$_2$", "check-circle"],
          ],
          "row",
          "Oxidative phosphorylation: electron flow pumps protons; chemiosmosis makes ATP.",
        ),
        "The electron transport chain in detail": T(
          ["P/O ratio", "ATP per reduced coenzyme"],
          [
            ["NADH", "2.5 ATP"],
            ["FADH$_2$", "1.5 ATP"],
            ["Substrate-level ATP", "4 per glucose (2 glycolysis + 2 Krebs)"],
            ["Final acceptor", "$O_2$ — forms water"],
          ],
          "P/O ratios and ATP yield bookkeeping for aerobic respiration.",
        ),
      },
      we: T(
        ["ATP yield per glucose", "Value"],
        [
          ["NADH total", "10 (glycolysis 2 + link 2 + Krebs 6)"],
          ["FADH$_2$ total", "2"],
          ["ATP from NADH", "$10 \\times 2.5 = 25$"],
          ["ATP from FADH$_2$", "$2 \\times 1.5 = 3$"],
          ["Substrate-level ATP", "4"],
          ["Total", "32 (or 30 if glycolytic NADH yields less)"],
        ],
        "Worked example data: complete aerobic respiration ATP yield.",
      ),
      numFig: T(
        ["Respiration calculation", "Formula"],
        [
          ["ATP from NADH", "NADH count $\\times$ 2.5"],
          ["ATP from FADH$_2$", "FADH$_2$ count $\\times$ 1.5"],
          ["Total ATP per glucose", "NADH ATP $+$ FADH$_2$ ATP $+$ substrate-level ATP"],
          ["CO$_2$ per glucose", "6 total (2 glycolysis/link + 4 Krebs)"],
        ],
        "P/O-ratio bookkeeping for aerobic respiration questions.",
      ),
      newq: {
        difficulty: "core",
        paper: "2",
        totalMarks: 4,
        stem: "Complete aerobic respiration of 4 molecules of glucose produces, per glucose, 10 NADH, 2 FADH2 and 4 substrate-level ATP. Using the P/O ratios in the figure, calculate (a) the total NADH produced, (b) the ATP generated from that NADH, and (c) the total ATP yield for all 4 glucose molecules.",
        figure: T(
          ["Per glucose", "Value"],
          [
            ["NADH", "10"],
            ["FADH$_2$", "2"],
            ["Substrate-level ATP", "4"],
            ["P/O ratio NADH", "2.5 ATP"],
            ["P/O ratio FADH$_2$", "1.5 ATP"],
          ],
          "Respiration products per glucose for the question.",
        ),
        response: {
          type: "numeric",
          parts: [
            { label: "(a) Total NADH produced", answer: 40 },
            { label: "(b) ATP from NADH", answer: 100 },
            { label: "(c) Total ATP yield for 4 glucose", answer: 128 },
          ],
        },
        markscheme: {
          principles: [
            { kind: "formula", name: "ATP yield", statement: "Total ATP $=$ NADH $\\times$ 2.5 $+$ FADH$_2$ $\\times$ 1.5 $+$ substrate-level ATP, scaled by glucose count." },
          ],
          steps: [
            { reasoning: "Total NADH $= 4 \\times 10$.", working: "4 \\times 10 = 40", marks: 1, markCode: "M" },
            { reasoning: "ATP from NADH $= 40 \\times 2.5$; per glucose total $= 25 + 3 + 4 = 32$ ATP.", working: "40 \\times 2.5 = 100", marks: 1, markCode: "M" },
            { reasoning: "Total ATP $= 4 \\times 32 = 128$? Check: per glucose $25+3+4=32$, so $4 \\times 32 = 128$. Recompute: NADH ATP total $100$, FADH$_2$ ATP $= 4 \\times 2 \\times 1.5 = 12$, substrate $= 16$; total $= 128$.", working: "100 + 12 + 16 = 128", marks: 1, markCode: "A" },
            { reasoning: "State the final yield.", working: "128", marks: 1, markCode: "A" },
          ],
          finalAnswer: "(a) 40 NADH; (b) 100 ATP; (c) 128 ATP",
          commonErrors: ["Forgetting to multiply per-glucose yields by 4.", "Using a P/O ratio of 3 for NADH instead of 2.5."],
        },
      },
    },
  },

  // ------------------------------------------------------------------ 2-2
  "unit-2/lesson-2-2": {
    "biohl-u2-photosystems": {
      sections: {
        "Photosystem II and photolysis": P(
          [
            ["Light hits PSII", "P680 reaction centre oxidised", "zap"],
            ["Photolysis of water", "$2H_2O \\to 4H^+ + 4e^- + O_2$", "droplets"],
            ["Electrons to ETC", "replace lost PSII electrons", "arrow-right"],
            ["Oxygen released", "from water splitting", "check-circle"],
          ],
          "row",
          "Photosystem II photolyses water, releasing oxygen and feeding electrons to the ETC.",
        ),
        "Photosystem I and NADPH": P(
          [
            ["Light hits PSI", "P700 reaction centre oxidised", "zap"],
            ["Re-energised electrons", "passed to ferredoxin", "repeat"],
            ["Ferredoxin $\\to$ NADP$^+$", "reduced to NADPH", "dna"],
            ["NADPH to Calvin cycle", "reducing power for carbon fixation", "leaf"],
          ],
          "row",
          "Photosystem I re-energises electrons for NADPH formation.",
        ),
        "Accessory pigments and light harvesting": T(
          ["Pigment", "Role in light harvesting"],
          [
            ["Chlorophyll a", "reaction centre pigment in PSII and PSI"],
            ["Chlorophyll b", "accessory — absorbs different wavelengths"],
            ["Carotenoids", "accessory — broaden absorption, protect from photo-oxidation"],
            ["Light-harvesting complex", "funnels energy to reaction centre"],
          ],
          "Accessory pigments widen the spectrum of light usable for photosynthesis.",
        ),
      },
      we: T(
        ["Photolysis stoichiometry", "Per $n$ water molecules"],
        [
          ["Oxygen", "$n/2$ molecules ($2H_2O \\to O_2 + \\dots$)"],
          ["Electrons", "$2n$"],
          ["NADPH", "$n$ (2 electrons each)"],
          ["Protons", "$2n$"],
        ],
        "Worked example data: products of water photolysis.",
      ),
      numFig: T(
        ["Photolysis calculation", "Per $n$ H$_2$O"],
        [
          ["O$_2$ molecules", "$n/2$"],
          ["Electrons released", "$2n$"],
          ["NADPH formed", "$n$"],
          ["CO$_2$ fixable", "NADPH $\\div$ 2 per CO$_2$"],
          ["O$_2$ volume at RTP", "moles $\\times$ 24 $\\mathrm{dm}^3$"],
        ],
        "Water-splitting stoichiometry used in the questions.",
      ),
    },
    "biohl-u2-photophosphorylation": {
      sections: {
        "Non-cyclic electron flow": P(
          [
            ["H$_2$O photolysed", "PSII P680 oxidised, O$_2$ released", "droplets"],
            ["ETC + proton pumping", "electrons via plastoquinone to PSI", "battery"],
            ["PSI P700", "electrons re-energised to ferredoxin", "zap"],
            ["NADP$^+$ reduced", "NADPH formed; ATP made by chemiosmosis", "dna"],
          ],
          "row",
          "Non-cyclic photophosphorylation: water $\\to$ O$_2$, NADPH and ATP.",
        ),
        "Cyclic electron flow": P(
          [
            ["PSI only", "electrons leave PSI to ferredoxin", "zap"],
            ["Return via Cyt b6f", "electrons cycle back to PSI", "repeat"],
            ["No NADPH", "no water splitting, no O$_2$", "x-circle"],
            ["ATP only", "proton gradient still makes ATP", "battery"],
          ],
          "cycle",
          "Cyclic photophosphorylation yields ATP without NADPH or oxygen.",
        ),
        "Chemiosmosis in the chloroplast": T(
          ["Feature", "Detail"],
          [
            ["Proton source", "photolysis of water + ETC pumping into thylakoid lumen"],
            ["Gradient", "high $H^+$ in lumen, low in stroma"],
            ["ATP synthase", "CF$_0$CF$_1$ lets $H^+$ flow back, making ATP"],
            ["Products", "ATP + NADPH (non-cyclic) or ATP only (cyclic)"],
          ],
          "Chemiosmosis in the thylakoid membrane produces ATP.",
        ),
      },
      we: TC(
        ["Non-cyclic", ["Product", "Yield"], [
          ["Oxygen", "yes (from water)"],
          ["NADPH", "yes"],
          ["ATP", "yes"],
        ]],
        ["Cyclic", ["Product", "Yield"], [
          ["Oxygen", "no"],
          ["NADPH", "no"],
          ["ATP", "yes"],
        ]],
        "Worked example data: cyclic vs non-cyclic photophosphorylation products.",
      ),
      numFig: T(
        ["Light-reaction calculation", "Rule"],
        [
          ["NADPH from photolysis", "1 NADPH per H$_2$O (2 e$^-$ each)"],
          ["O$_2$ from photolysis", "1 O$_2$ per 2 H$_2$O"],
          ["ATP : NADPH supply", "about 3 ATP : 2 NADPH for the Calvin cycle"],
          ["Cyclic contribution", "extra ATP only, no NADPH/O$_2$"],
        ],
        "Stoichiometry of cyclic and non-cyclic photophosphorylation.",
      ),
      newq: {
        difficulty: "core",
        paper: "2",
        totalMarks: 4,
        stem: "During non-cyclic photophosphorylation, 8 molecules of water are photolysed. Using the data in the figure, calculate (a) the oxygen molecules produced, (b) the NADPH molecules formed, (c) the number of CO2 molecules that could be fixed if each CO2 requires 2 NADPH, and (d) the ATP molecules required for that fixation if each CO2 also needs 3 ATP.",
        figure: T(
          ["Photolysis data", "Value"],
          [
            ["Water photolysed", "8 molecules"],
            ["O$_2$ per 2 H$_2$O", "1 molecule"],
            ["NADPH per H$_2$O", "1 molecule (2 e$^-$)"],
            ["CO$_2$ fixation cost", "2 NADPH + 3 ATP per CO$_2$"],
          ],
          "Non-cyclic photophosphorylation data for the question.",
        ),
        response: {
          type: "numeric",
          parts: [
            { label: "(a) Oxygen molecules produced", answer: 4 },
            { label: "(b) NADPH molecules formed", answer: 8 },
            { label: "(c) CO2 molecules fixed", answer: 4 },
            { label: "(d) ATP molecules required", answer: 12 },
          ],
        },
        markscheme: {
          principles: [
            { kind: "formula", name: "Photolysis stoichiometry", statement: "$2H_2O \\to O_2 + 4H^+ + 4e^-$; each NADPH takes 2 electrons, so 1 NADPH per H$_2$O." },
          ],
          steps: [
            { reasoning: "Oxygen: $8 \\div 2$ molecules.", working: "8 \\div 2 = 4", marks: 1, markCode: "M" },
            { reasoning: "NADPH: 1 per water molecule.", working: "8 \\times 1 = 8", marks: 1, markCode: "A" },
            { reasoning: "CO$_2$ fixed $= 8 \\div 2$; ATP required $= 4 \\times 3$.", working: "4 \\times 3 = 12", marks: 1, markCode: "M" },
            { reasoning: "State all four answers.", working: "4 ; 8 ; 4 ; 12", marks: 1, markCode: "A" },
          ],
          finalAnswer: "(a) 4 O$_2$; (b) 8 NADPH; (c) 4 CO$_2$; (d) 12 ATP",
          commonErrors: ["Using 4 NADPH per O$_2$ instead of 2 NADPH per O$_2$.", "Forgetting that each CO$_2$ costs 3 ATP as well as 2 NADPH."],
        },
      },
    },
  },

  // ------------------------------------------------------------------ 2-3
  "unit-2/lesson-2-3": {
    "biohl-u2-calvin-cycle": {
      sections: {
        "Carboxylation and reduction": P(
          [
            ["CO$_2$ + RuBP", "RuBisCO carboxylates RuBP $\\to$ 2 × 3-PGA", "leaf"],
            ["Reduction", "ATP + NADPH convert 3-PGA $\\to$ G3P", "zap"],
            ["Regeneration", "most G3P rebuilds RuBP", "repeat"],
            ["Export", "every 6 turns: 1 glucose-equivalent exported", "arrow-right"],
          ],
          "cycle",
          "The Calvin cycle: carboxylation, reduction, RuBP regeneration.",
        ),
        "Stoichiometry of carbon fixation": T(
          ["Per 3 CO$_2$ fixed", "Amount"],
          [
            ["ATP consumed", "9"],
            ["NADPH consumed", "6"],
            ["G3P produced", "6 (1 exported, 5 regenerate RuBP)"],
            ["Per CO$_2$", "3 ATP + 2 NADPH"],
          ],
          "Calvin cycle stoichiometry: 3 ATP and 2 NADPH per CO$_2$.",
        ),
        "Photorespiration": T(
          ["Feature", "Detail"],
          [
            ["Trigger", "RuBisCO acts as oxygenase at high O$_2$ / low CO$_2$"],
            ["Cost", "wastes ATP and NADPH, releases CO$_2$ without fixing carbon"],
            ["C4 plants", "spatial separation concentrates CO$_2$ at RuBisCO"],
            ["CAM plants", "temporal separation — fix CO$_2$ at night"],
          ],
          "Photorespiration and the C4/CAM adaptations that minimise it.",
        ),
      },
      we: T(
        ["Per CO$_2$ fixed", "Cost"],
        [
          ["ATP", "3"],
          ["NADPH", "2"],
          ["G3P per 3 CO$_2$", "6 produced, 1 net exported"],
          ["Glucose", "6 CO$_2$ fixed $=$ 1 turn-set per glucose"],
        ],
        "Worked example data: Calvin cycle costs per CO$_2$.",
      ),
      numFig: T(
        ["Calvin cycle calculation", "Per CO$_2$ $\\to$ scale"],
        [
          ["ATP required", "3 per CO$_2$"],
          ["NADPH required", "2 per CO$_2$"],
          ["G3P produced", "2 per CO$_2$ (6 per 3 CO$_2$)"],
          ["Glucose from CO$_2$", "6 CO$_2$ per glucose"],
        ],
        "Carbon-fixation stoichiometry for the questions.",
      ),
    },
    "biohl-u2-limiting-factors": {
      sections: {
        "Factors that limit the rate": G(
          [0, 120], [-2, 12],
          [pts([[0, 0], [20, 4], [40, 7], [60, 8.5], [80, 9.2], [100, 9.5]], "rate vs light intensity — rises then plateaus")],
          [gp([40, 7], "linear region"), gp([100, 9.5], "plateau: another factor limits")],
          "Rate of photosynthesis limited by light at low intensity, then by CO$_2$ or temperature.",
        ),
        "Compensation point and data analysis": G(
          [0, 110], [-4, 8],
          [pts([[0, -3], [20, -1], [40, 0], [60, 2], [80, 5], [100, 6]], "net carbon exchange vs light intensity")],
          [gp([40, 0], "compensation point"), gp([100, 6], "net gain")],
          "Net exchange is negative below the compensation point, positive above it.",
        ),
        "Interactions between factors": TC(
          ["Light limiting", ["Condition", "Effect"], [
            ["Low light", "rate rises almost linearly with intensity"],
            ["High light", "plateaus — CO$_2$/temperature now limit"],
          ]],
          ["CO$_2$ / temperature", ["Condition", "Effect"], [
            ["Low CO$_2$", "rate limited even in bright light"],
            ["High temperature", "enzymes denature; photorespiration rises"],
          ]],
          "Limiting factors interact: the scarcest resource sets the rate.",
        ),
      },
      we: T(
        ["Net exchange", "Rule"],
        [
          ["Net exchange", "photosynthesis $-$ respiration"],
          ["Compensation point", "light intensity where net exchange $= 0$"],
          ["Photosynthetic rate", "net exchange $+$ respiratory rate"],
        ],
        "Worked example data: net carbon exchange bookkeeping.",
      ),
      numFig: T(
        ["Limiting-factor calculation", "Formula"],
        [
          ["Net exchange", "gross photosynthesis $-$ respiration"],
          ["Photosynthetic (gross) rate", "net exchange $+$ respiration"],
          ["Compensation point", "light intensity where net $= 0$"],
          ["Saturation", "rate caps when another factor limits"],
        ],
        "Net-exchange and compensation-point calculations.",
      ),
      newq: {
        difficulty: "core",
        paper: "2",
        totalMarks: 3,
        stem: "A leaf's net carbon exchange was measured at different light intensities, shown in the figure. Respiration is constant at 3 units per hour. Using the graph, calculate (a) the photosynthetic rate at a light intensity of 60 units, (b) the photosynthetic rate at 100 units, and (c) the light intensity of the compensation point.",
        figure: G(
          [0, 110], [-4, 8],
          [pts([[20, -1], [40, 0], [60, 2], [80, 5], [100, 6]], "net carbon exchange (units h$^{-1}$) vs light intensity")],
          [gp([60, 2], "net $=+2$"), gp([100, 6], "net $=+6$"), gp([40, 0], "compensation point")],
          "Net carbon exchange data for the leaf.",
        ),
        response: {
          type: "numeric",
          parts: [
            { label: "(a) Photosynthetic rate at 60 units", answer: 5 },
            { label: "(b) Photosynthetic rate at 100 units", answer: 9 },
            { label: "(c) Compensation-point light intensity", answer: 40 },
          ],
        },
        markscheme: {
          principles: [
            { kind: "formula", name: "Gross rate", statement: "Photosynthetic rate $=$ net exchange $+$ respiratory rate (3 units h$^{-1}$)." },
            { kind: "definition", name: "Compensation point", statement: "The light intensity at which net carbon exchange is zero." },
          ],
          steps: [
            { reasoning: "At 60 units net exchange is $+2$; add respiration 3.", working: "2 + 3 = 5", marks: 1, markCode: "A" },
            { reasoning: "At 100 units net exchange is $+6$; add respiration 3.", working: "6 + 3 = 9", marks: 1, markCode: "A" },
            { reasoning: "Net exchange is zero at a light intensity of 40 units.", working: "40", marks: 1, markCode: "B" },
          ],
          finalAnswer: "(a) 5; (b) 9; (c) 40 units",
          commonErrors: ["Reporting net exchange instead of adding respiration.", "Reading the compensation point at 20 units where net is $-1$."],
        },
      },
    },
  },
};
