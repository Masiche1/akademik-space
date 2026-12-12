import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lesson12: Lesson = {
  id: "bio11-u1-lesson-1-2",
  code: "1-2",
  title: "Cell Processes",
  goal: "I CAN explain photosynthesis, cellular respiration and cell division.",
  standards: ["HS-LS1-5", "HS-LS1-6", "HS-LS1-7"],
  vocabulary: [
    { term: "Photosynthesis", definition: "Making glucose from light." },
    { term: "Respiration", definition: "Breaking glucose for ATP." },
    { term: "Mitosis", definition: "Cell division for growth." },
    { term: "ATP", definition: "Energy currency." },
    { term: "Enzyme", definition: "Speeds reactions." },
  ],
  concepts: [
    {
      id: "bio11-u1-cell-processes",
      title: "Cell processes",
      skill: "Explain photosynthesis, respiration and division.",
      lesson: {
        sections: [
          {
            heading: "Photosynthesis vs respiration",
            figure: compareTables(
              {
                title: "Photosynthesis",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Location", "Chloroplasts"],
                  ["Inputs", "$6CO_2 + 6H_2O +$ light"],
                  ["Outputs", "$C_6H_{12}O_6 + 6O_2$"],
                ],
              },
              {
                title: "Cellular respiration",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Location", "Mitochondria"],
                  ["Inputs", "Glucose + $O_2$"],
                  ["Outputs", "ATP + $CO_2 + H_2O$"],
                ],
              },
              {
                caption:
                  "Photosynthesis builds glucose and releases oxygen; respiration breaks glucose down to release ATP.",
              },
            ),
            body: "Photosynthesis (in chloroplasts): $6CO_2 + 6H_2O + light \\rightarrow C_6H_{12}O_6 + 6O_2$ — makes glucose, releases oxygen. Cellular respiration (in mitochondria): glucose + oxygen → ATP + CO2 + water — releases energy.",
          },
          {
            heading: "Cell division",
            figure: acctTable(
              ["Feature", "Mitosis", "Meiosis"],
              [
                ["Number of divisions", "1", "2"],
                ["Daughter cells", "2", "4"],
                ["Genetic identity", "Identical", "Different (recombined)"],
                ["Ploidy", "Diploid", "Haploid"],
                ["Purpose", "Growth and repair", "Gamete formation"],
              ],
              {
                caption:
                  "Mitosis makes two identical diploid cells; meiosis makes four different haploid cells.",
              },
            ),
            body: "Mitosis produces two identical daughter cells for growth and repair (diploid). Meiosis produces four genetically different cells for reproduction (haploid).",
          },
        ],
        keyFormulas: [
          { name: "Photosynthesis", statement: "CO2 + H2O → glucose + O2." },
          { name: "Respiration", statement: "Glucose + O2 → ATP + CO2 + H2O." },
          { name: "Mitosis", statement: "2 identical diploid cells." },
        ],
        workedExample: {
          problem: "Where does most ATP production occur in a cell?",
          figure: processFigure(
            [
              {
                title: "Chloroplast",
                subtitle: "Photosynthesis makes glucose",
                icon: "leaf",
              },
              {
                title: "Glucose + O₂",
                subtitle: "Fuel for respiration",
                icon: "battery",
              },
              {
                title: "Mitochondrion",
                subtitle: "Respiration releases energy",
                icon: "zap",
              },
              {
                title: "ATP + CO₂ + H₂O",
                subtitle: "Energy currency + waste",
                icon: "check-circle",
              },
            ],
            {
              layout: "cycle",
              loop: true,
              caption:
                "Photosynthesis and respiration are complementary cycles linked through glucose and oxygen.",
            },
          ),
          solution: "Mitochondria — cellular respiration generates ATP there.",
        },
      },
      questions: [
        {
          id: "bio11-u1-cell-processes-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Photosynthesis produces ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "carbon dioxide",
              },
              {
                id: "b",
                text: "glucose and oxygen",
              },
              {
                id: "c",
                text: "only water",
              },
              {
                id: "d",
                text: "ATP only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Photosynthesis",
                statement: "Makes glucose + releases O2.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Photosynthesis produces glucose and releases oxygen.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** glucose and oxygen",
            commonErrors: ["Thinking it consumes oxygen."],
          },
        },
        {
          id: "bio11-u1-cell-processes-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Mitosis produces ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "4 different cells",
              },
              {
                id: "b",
                text: "2 identical cells",
              },
              {
                id: "c",
                text: "1 cell",
              },
              {
                id: "d",
                text: "gametes",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitosis",
                statement: "2 identical diploid daughter cells.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mitosis produces two genetically identical diploid cells.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 2 identical cells",
            commonErrors: ["Confusing with meiosis."],
          },
        },
        {
          id: "bio11-u1-cell-processes-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Photosynthesis uses 6 CO2 + 6 H2O to make glucose. How many CO2 molecules?",
          figure: acctTable(
            ["Species", "Coefficient in equation"],
            [
              ["$CO_2$ (reactant)", "6"],
              ["$H_2O$ (reactant)", "6"],
              ["Light", "energy input"],
              ["$C_6H_{12}O_6$ (product)", "1"],
              ["$O_2$ (product)", "6"],
            ],
            {
              caption:
                "Balanced photosynthesis equation: $6CO_2 + 6H_2O +$ light $\\rightarrow C_6H_{12}O_6 + 6O_2$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "CO2",
                answer: 6,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Photosynthesis",
                statement: "$6CO_2$ in equation.",
              },
            ],
            steps: [
              {
                reasoning: "6 CO2 molecules.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$",
            commonErrors: ["Counting products instead of reactants."],
          },
        },
        {
          id: "bio11-u1-cell-processes-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Distinguish mitosis from meiosis: number of divisions, daughter cells produced, and purpose.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitosis",
                statement: "1 division → 2 identical diploid.",
              },
              {
                kind: "definition",
                name: "Meiosis",
                statement: "2 divisions → 4 different haploid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mitosis: one division, two identical diploid cells for growth/repair. Meiosis: two divisions, four genetically different haploid cells for reproduction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "All three distinctions correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mitosis: 2 identical; meiosis: 4 different.**",
            commonErrors: ["Mixing up the outcomes."],
          },
        },
        {
          id: "bio11-u1-cell-processes-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows the rate of photosynthesis (in arbitrary units) measured at different light intensities for a leaf kept at a constant temperature and $CO_2$ level.\n\n(a) State the rate of photosynthesis at a light intensity of $30$.\n(b) State the rate of photosynthesis at a light intensity of $20$.\n(c) Calculate the percentage increase in rate when the light intensity rises from $20$ to $30$.",
          figure: graphFigure({
            x: [0, 40],
            y: [0, 70],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [10, 20],
                  [20, 40],
                  [30, 55],
                  [40, 60],
                ],
                color: "#16a34a",
                label: "rate vs light intensity",
              },
            ],
            points: [
              { at: [20, 40], label: "40" },
              { at: [30, 55], label: "55" },
            ],
            caption:
              "Rate of photosynthesis against light intensity; temperature and $CO_2$ are held constant.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Rate at light intensity 30",
                answer: 55,
              },
              {
                label: "Rate at light intensity 20",
                answer: 40,
              },
              {
                label: "Percentage increase",
                answer: 37.5,
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reading a graph",
                statement:
                  "Read values directly from the plotted points on the rate–light graph.",
              },
              {
                kind: "formula",
                name: "Percentage increase",
                statement:
                  "$\\%\\ \\text{increase} = \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the graph, the rate at light intensity $30$ is $55$ units.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "From the graph, the rate at light intensity $20$ is $40$ units.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Percentage increase $= \\frac{55 - 40}{40} \\times 100 = 37.5\\%$.",
                working:
                  "\\frac{55 - 40}{40} \\times 100 = \\frac{15}{40} \\times 100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$55$, $40$, $37.5\\%$",
            commonErrors: [
              "Dividing by the new value $55$ instead of the original value $40$.",
              "Giving the raw difference $15$ instead of a percentage.",
            ],
            examinerNote:
              "B1 each graph reading. M1 for correct percentage formula, A1 for $37.5\\%$.",
          },
        },
      ],
    },
  ],
};
