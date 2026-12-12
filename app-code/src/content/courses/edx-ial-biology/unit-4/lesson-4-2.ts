import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lesson42: Lesson = {
  id: "edialbio-u4-lesson-4-2",
  code: "4-2",
  title: "Photosynthesis and Respiration",
  goal: "I CAN describe photosynthesis, aerobic/anaerobic respiration and their relationship.",
  standards: ["IB4 Metabolism, homeostasis and response", "Respiration"],
  vocabulary: [
    {
      term: "Photosynthesis",
      definition:
        "Process converting light energy to chemical energy in glucose.",
    },
    {
      term: "Aerobic respiration",
      definition: "Glucose + oxygen → CO₂ + water + ATP (38 molecules).",
    },
    {
      term: "Anaerobic respiration",
      definition:
        "Glucose → lactic acid (animals) or ethanol + CO₂ (plants/yeast).",
    },
    {
      term: "Calvin cycle",
      definition: "Light-independent reactions fixing CO₂ into glucose.",
    },
  ],
  concepts: [
    {
      id: "edialbio-u4-photosynthesis",
      title: "Photosynthesis",
      skill:
        "Describe light-dependent and light-independent reactions and limiting factors.",
      lesson: {
        sections: [
          {
            heading: "Light-dependent reactions",
            figure: processFigure(
              [
                { title: "Light", subtitle: "absorbed by chlorophyll", icon: "zap" },
                { title: "Photosystems", subtitle: "PSII then PSI (Z-scheme)", icon: "leaf" },
                { title: "Photolysis", subtitle: "water split → O₂ released", icon: "droplets" },
                { title: "ATP + NADPH", subtitle: "energy carriers made", icon: "battery" },
              ],
              { layout: "row", caption: "Light-dependent reactions in thylakoid membranes" },
            ),
            body: "In thylakoid membranes of chloroplasts. Chlorophyll absorbs light → splits water (photolysis) → O₂ released; generates ATP and NADPH. Occurs in photosystems II and I (Z-scheme).",
          },
          {
            heading: "Light-independent (Calvin cycle)",
            figure: processFigure(
              [
                { title: "CO₂ + RuBP", subtitle: "RuBisCO fixes carbon", icon: "flask" },
                { title: "Unstable 6C", subtitle: "splits into 2× 3C GP", icon: "repeat" },
                { title: "Reduction", subtitle: "ATP + NADPH → triose phosphate", icon: "zap" },
                { title: "Glucose + RuBP", subtitle: "TP → glucose; rest regenerates RuBP", icon: "leaf" },
              ],
              { layout: "cycle", loop: true, caption: "The Calvin cycle in the stroma" },
            ),
            body: "In stroma. CO₂ fixed by RuBisCO onto RuBP → reduced using ATP + NADPH → glucose formed. Cycle regenerates RuBP. Net: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (overall).",
          },
          {
            heading: "Limiting factors",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 10],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0], [2, 3.5], [4, 6], [6, 7.5], [8, 8.5], [10, 9],
                  ],
                  color: "#1d4ed8",
                  label: "rate vs light intensity (plateaus)",
                },
                {
                  kind: "points",
                  points: [
                    [0, 1], [2, 3], [4, 5], [6, 6.5], [8, 8], [10, 9.5],
                  ],
                  color: "#7c3aed",
                  label: "rate vs CO₂ concentration",
                  dashed: true,
                },
              ],
              caption: "Photosynthesis rate plateaus when another factor becomes limiting",
            }),
            body: "Light intensity, CO₂ concentration, temperature each limit rate. At low light: more light → faster; CO₂-limited plateaus; temperature affects enzyme rate (optimum ~25-30°C). Greenhouses optimise all three.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light energy)",
          },
        ],
        workedExample: {
          problem: "Why do plants release oxygen during photosynthesis?",
          figure: processFigure(
            [
              { title: "Light energy", subtitle: "drives photolysis", icon: "zap" },
              { title: "H₂O split", subtitle: "photolysis in thylakoids", icon: "droplets" },
              { title: "O₂ released", subtitle: "byproduct of water splitting", icon: "check-circle" },
            ],
            { layout: "row", caption: "Oxygen comes from water, not CO₂" },
          ),
          solution:
            "Photolysis of water in light-dependent reactions releases O₂ as byproduct — water provides electrons for the electron transport chain.",
        },
      },
      questions: [
        {
          id: "edialbio-photo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where do light-dependent reactions occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mitochondria" },
              { id: "b", text: "Cytoplasm" },
              { id: "c", text: "Stroma" },
              { id: "d", text: "Thylakoid membranes" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Light-dependent",
                statement: "Thylakoid membranes.",
              },
            ],
            steps: [
              {
                reasoning: "Photosystems in thylakoids.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Thylakoid membranes",
          },
        },
        {
          id: "edialbio-photo-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the products of the light-dependent reactions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Light-dependent",
                statement: "ATP, NADPH, O₂.",
              },
            ],
            steps: [
              {
                reasoning: "ATP produced (phosphorylation).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "NADPH produced (reduced NADP⁺).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "O₂ released from water photolysis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "ATP + NADPH + O₂",
            commonErrors: ["Saying glucose is made here."],
          },
        },
        {
          id: "edialbio-photo-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the effect of increasing CO₂ concentration on photosynthesis rate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Limiting factor",
                statement: "CO₂ is substrate for Calvin cycle.",
              },
            ],
            steps: [
              {
                reasoning: "CO₂ is fixed by RuBisCO in Calvin cycle.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More CO₂ → faster carbon fixation → more glucose.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Rate rises until another factor limits (light/temperature).",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Plateaus at saturation.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "More CO₂ → faster until other factor limits",
            commonErrors: ["Saying CO₂ has no effect."],
          },
        },
        {
          id: "edialbio-photo-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the light-independent reactions of photosynthesis.",
          figure: processFigure(
            [
              { title: "RuBisCO", subtitle: "catalyses carbon fixation", icon: "flask" },
              { title: "RuBP + CO₂", subtitle: "forms unstable 6C compound", icon: "repeat" },
              { title: "Triose phosphate", subtitle: "reduced by ATP + NADPH", icon: "zap" },
              { title: "Glucose", subtitle: "some TP assembled into sugar", icon: "leaf" },
            ],
            { layout: "row", caption: "Carbon fixation in the Calvin cycle" },
          ),
          parts: [
            { label: "a", prompt: "Location and overall purpose.", marks: 2 },
            { label: "b", prompt: "Carbon fixation.", marks: 4 },
            { label: "c", prompt: "Role of ATP and NADPH.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Calvin cycle",
                statement: "Fix CO₂ → glucose using ATP/NADPH.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Occurs in stroma of chloroplast.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Converts CO₂ to organic molecules (glucose).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "CO₂ combines with RuBP (5C) via RuBisCO.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Forms unstable 6C compound → splits into 2×3C (GP).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "GP reduced to triose phosphate using ATP + NADPH.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Some TP → glucose; rest → regenerate RuBP.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "ATP provides energy for reduction steps.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "NADPH provides hydrogen/reducing power.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Both produced in light-dependent reactions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Cycle needs light products but not light itself.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Calvin cycle: CO₂ + RuBP → glucose using ATP/NADPH",
            commonErrors: ["Saying it needs light directly."],
          },
        },
      ],
    },
    {
      id: "edialbio-u4-respiration",
      title: "Aerobic and anaerobic respiration",
      skill:
        "Describe glycolysis, aerobic respiration stages and anaerobic pathways.",
      lesson: {
        sections: [
          {
            heading: "Aerobic respiration",
            figure: processFigure(
              [
                { title: "Glycolysis", subtitle: "cytoplasm — 2 ATP net", icon: "flask" },
                { title: "Link reaction", subtitle: "pyruvate → acetyl-CoA", icon: "arrow-right" },
                { title: "Krebs cycle", subtitle: "matrix — NADH, FADH₂, CO₂", icon: "repeat" },
                { title: "Oxidative phosphorylation", subtitle: "inner membrane — ~34 ATP", icon: "battery" },
              ],
              { layout: "row", caption: "Stages of aerobic respiration (~38 ATP total)" },
            ),
            body: "Glycolysis (cytoplasm): glucose → 2 pyruvate, net 2 ATP + 2 NADH. Link reaction: pyruvate → acetyl-CoA + CO₂. Krebs cycle (mitochondrial matrix): produces CO₂, NADH, FADH₂, ATP. Oxidative phosphorylation (inner membrane): electron transport chain → ~34 ATP. Total ~38 ATP.",
          },
          {
            heading: "Anaerobic respiration",
            figure: compareTables(
              {
                title: "Animal muscle",
                columns: ["Step", "Detail"],
                rows: [
                  ["Pyruvate fate", "→ lactate (lactic acid)"],
                  ["Purpose", "Regenerates NAD⁺ for glycolysis"],
                  ["ATP yield", "Only 2 ATP (glycolysis only)"],
                  ["Aftermath", "Oxygen debt repaid post-exercise"],
                ],
              },
              {
                title: "Yeast / plants",
                columns: ["Step", "Detail"],
                rows: [
                  ["Pyruvate fate", "→ ethanol + CO₂"],
                  ["Purpose", "Regenerates NAD⁺ for glycolysis"],
                  ["ATP yield", "Only 2 ATP"],
                  ["Use", "Fermentation — bread, brewing"],
                ],
              },
              { caption: "Anaerobic pathways" },
            ),
            body: "When O₂ absent, glycolysis continues but pyruvate can't enter mitochondria. Animals: pyruvate → lactate (lactic acid) — regenerates NAD⁺ for glycolysis, only 2 ATP. Yeast/plants: pyruvate → ethanol + CO₂ (fermentation). Lactate causes muscle fatigue; oxygen debt repaid after exercise.",
          },
          {
            heading: "Comparison",
            figure: compareTables(
              {
                title: "Aerobic respiration",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Oxygen", "Required as final electron acceptor"],
                  ["Oxidation", "Complete → CO₂ + H₂O"],
                  ["ATP yield", "~38 ATP per glucose"],
                  ["Location", "Cytoplasm + mitochondria"],
                ],
              },
              {
                title: "Anaerobic respiration",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Oxygen", "Not required"],
                  ["Oxidation", "Partial → lactate or ethanol + CO₂"],
                  ["ATP yield", "2 ATP per glucose"],
                  ["Location", "Cytoplasm only"],
                ],
              },
              { caption: "Aerobic vs anaerobic respiration" },
            ),
            body: "Aerobic: complete oxidation, ~38 ATP, needs O₂. Anaerobic: partial oxidation, 2 ATP, no O₂. Anaerobic is inefficient but allows ATP production without oxygen — crucial for short bursts of activity.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ~38 ATP",
          },
        ],
        workedExample: {
          problem: "Why is aerobic respiration more efficient?",
          figure: compareTables(
            {
              title: "Aerobic",
              columns: ["Feature", "Detail"],
              rows: [
                ["Glucose oxidation", "Complete → CO₂ + H₂O"],
                ["ATP per glucose", "~38"],
                ["Uses oxygen", "Yes — final electron acceptor"],
              ],
            },
            {
              title: "Anaerobic",
              columns: ["Feature", "Detail"],
              rows: [
                ["Glucose oxidation", "Partial → lactate/ethanol"],
                ["ATP per glucose", "2"],
                ["Uses oxygen", "No"],
              ],
            },
            { caption: "Efficiency of aerobic vs anaerobic respiration" },
          ),
          solution:
            "Fully oxidises glucose extracting all energy (~38 ATP vs 2 ATP anaerobic) using oxygen as final electron acceptor in oxidative phosphorylation.",
        },
      },
      questions: [
        {
          id: "edialbio-resp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where does glycolysis occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cytoplasm" },
              { id: "b", text: "Mitochondrial matrix" },
              { id: "c", text: "Inner mitochondrial membrane" },
              { id: "d", text: "Nucleus" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Glycolysis",
                statement: "Cytoplasm.",
              },
            ],
            steps: [
              {
                reasoning: "First stage in cytoplasm.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Cytoplasm",
          },
        },
        {
          id: "edialbio-resp-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "What are the products of anaerobic respiration in animal muscle?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Anaerobic",
                statement: "Lactate + 2 ATP.",
              },
            ],
            steps: [
              {
                reasoning: "Pyruvate converted to lactate (lactic acid).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Net 2 ATP only.", marks: 1, markCode: "A" },
              {
                reasoning: "NAD⁺ regenerated to continue glycolysis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Lactate + 2 ATP",
            commonErrors: ["Saying ethanol in animals."],
          },
        },
        {
          id: "edialbio-resp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why anaerobic respiration produces fewer ATP than aerobic.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Respiration efficiency",
                statement: "Only glycolysis → 2 ATP vs full oxidation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Anaerobic only glycolysis → pyruvate not fully oxidised.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No Krebs cycle or oxidative phosphorylation without O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only net 2 ATP vs ~38 ATP aerobic.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Most energy remains in lactate/ethanol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Only glycolysis → 2 ATP vs 38",
            commonErrors: ["Saying anaerobic doesn't use oxygen."],
          },
        },
        {
          id: "edialbio-resp-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the stages of aerobic respiration.",
          figure: processFigure(
            [
              { title: "Glucose", subtitle: "substrate entering glycolysis", icon: "flask" },
              { title: "Pyruvate", subtitle: "2 molecules formed", icon: "arrow-right" },
              { title: "Acetyl-CoA", subtitle: "enters Krebs cycle", icon: "repeat" },
              { title: "CO₂ + H₂O", subtitle: "complete oxidation products", icon: "check-circle" },
            ],
            { layout: "row", caption: "Overall flow of aerobic respiration" },
          ),
          parts: [
            { label: "a", prompt: "Glycolysis.", marks: 3 },
            { label: "b", prompt: "Link reaction and Krebs cycle.", marks: 4 },
            { label: "c", prompt: "Oxidative phosphorylation.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Aerobic respiration",
                statement: "Glycolysis → Krebs → ETC.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Glucose → 2 pyruvate in cytoplasm.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Net 2 ATP + 2 NADH produced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Doesn't need oxygen.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Pyruvate → acetyl-CoA + CO₂ (link).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Acetyl-CoA enters Krebs cycle in matrix.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Produces CO₂, NADH, FADH₂, small ATP.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Cycle turns twice per glucose.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "NADH/FADH₂ donate electrons to ETC on inner membrane.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "O₂ is final electron acceptor → water formed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Energy pumps H⁺ → ATP synthase makes ~34 ATP.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Glycolysis→Krebs→ETC; ~38 ATP total",
            commonErrors: ["Wrong location of Krebs cycle."],
          },
        },
        {
          id: "edialbio-resp-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows ATP yield at each stage of aerobic respiration. (a) Calculate the percentage of total ATP produced by oxidative phosphorylation. (b) Explain why glycolysis alone cannot meet the ATP demands of a contracting muscle.",
          figure: acctTable(
            ["Stage", "Location", "ATP yield per glucose"],
            [
              ["Glycolysis", "Cytoplasm", "2 (net)"],
              ["Link reaction + Krebs cycle", "Mitochondrial matrix", "2"],
              ["Oxidative phosphorylation", "Inner mitochondrial membrane", "34"],
              ["Total", "—", "38"],
            ],
            { title: "ATP yield by stage of aerobic respiration", caption: "Respiration data" },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "ATP yield",
                statement: "Oxidative phosphorylation produces most ATP.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Oxidative phosphorylation share = $34 \\div 38 \\times 100 \\approx 89\\%$ of total ATP.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Glycolysis alone yields only 2 ATP — far below sustained muscle demand.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Without oxygen the cell can only run glycolysis → anaerobic respiration.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Conclusion: aerobic respiration is needed for high ATP output; anaerobic only as a short-term fallback.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$\\approx 89\\%$ of ATP comes from oxidative phosphorylation; glycolysis alone (2 ATP) is insufficient",
            commonErrors: ["Quoting ATP yields without linking to the calculation."],
          },
        },
      ],
    },
  ],
};
