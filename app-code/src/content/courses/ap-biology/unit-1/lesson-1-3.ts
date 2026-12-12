import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  apBioChloroplastFigure,
  compareTables,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lesson13: Lesson = {
  id: "apbio-u1-lesson-1-3",
  code: "1-3",
  title: "Photosynthesis and Cellular Respiration",
  goal: "I CAN compare the inputs, outputs, and locations of photosynthesis and respiration.",
  standards: ["ENER-1"],
  vocabulary: [
    {
      term: "Photosynthesis",
      definition:
        "$6CO_2 + 6H_2O + \\text{light} \\to C_6H_{12}O_6 + 6O_2$ — stores energy in glucose.",
    },
    {
      term: "Chloroplast",
      definition:
        "Organelle where photosynthesis occurs; contains thylakoids and stroma.",
    },
    {
      term: "Calvin cycle",
      definition:
        "Light-independent reactions in the stroma fixing $CO_2$ into sugar.",
    },
    {
      term: "Cellular respiration",
      definition:
        "$C_6H_{12}O_6 + 6O_2 \\to 6CO_2 + 6H_2O + \\text{ATP}$ — releases energy.",
    },
    {
      term: "ATP",
      definition: "Adenosine triphosphate — the cell's energy currency.",
    },
  ],
  concepts: [
    {
      id: "apbio-u1-photosynthesis-respiration",
      title: "Energy flow in cells",
      skill:
        "Relate photosynthesis and respiration as complementary processes.",
      lesson: {
        sections: [
          {
            heading: "Photosynthesis",
            figure: apBioChloroplastFigure({
              caption:
                "Chloroplast — light reactions in thylakoids, Calvin cycle in the stroma",
            }),
            body: "In chloroplasts: light reactions in thylakoid membranes capture light energy to make ATP and NADPH; the Calvin cycle in the stroma uses them to fix $CO_2$ into glucose. Net equation: $6CO_2 + 6H_2O \\to C_6H_{12}O_6 + 6O_2$.",
          },
          {
            heading: "Respiration",
            figure: processFigure(
              [
                {
                  title: "Glycolysis",
                  subtitle: "cytoplasm — glucose → pyruvate, net 2 ATP",
                  icon: "zap",
                },
                {
                  title: "Krebs cycle",
                  subtitle: "mitochondrial matrix — CO₂ + carriers",
                  icon: "repeat",
                },
                {
                  title: "Oxidative phosphorylation",
                  subtitle: "inner membrane — ~26–28 ATP via O₂",
                  icon: "battery",
                },
              ],
              {
                layout: "row",
                caption:
                  "Aerobic respiration stages — each step releases energy as ATP",
              },
            ),
            body: "In mitochondria (and cytoplasm for glycolysis): glucose is oxidized stepwise — glycolysis, Krebs cycle, oxidative phosphorylation — producing ATP. The processes are near-mirror images: photosynthesis stores energy, respiration releases it. C$_3$, C$_4$, and CAM plants are adaptations to minimize photorespiration.",
          },
        ],
        keyFormulas: [
          {
            name: "Photosynthesis",
            statement:
              "$6CO_2 + 6H_2O + \\text{light} \\to C_6H_{12}O_6 + 6O_2$",
          },
          {
            name: "Respiration",
            statement: "$C_6H_{12}O_6 + 6O_2 \\to 6CO_2 + 6H_2O + \\text{ATP}$",
          },
        ],
        workedExample: {
          problem:
            "Where do the light reactions and Calvin cycle occur, and what do they produce?",
          figure: acctTable(
            ["Chloroplast compartment", "Reactions", "Uses", "Produces"],
            [
              ["Thylakoid membranes", "light reactions", "light, H₂O", "ATP, NADPH, O₂"],
              ["Stroma", "Calvin cycle", "CO₂, ATP, NADPH", "G3P → glucose"],
            ],
            {
              title: "Photosynthesis compartments",
              caption:
                "Light reactions capture energy; the Calvin cycle fixes carbon",
            },
          ),
          solution:
            "Light reactions occur in thylakoid membranes producing ATP, NADPH, and $O_2$. The Calvin cycle occurs in the stroma using ATP and NADPH to fix $CO_2$ into G3P (then glucose).",
        },
      },
      questions: [
        {
          id: "apbio-u1-photosynthesis-respiration-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The light reactions of photosynthesis occur in the ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "stroma",
              },
              {
                id: "b",
                text: "thylakoid membranes",
              },
              {
                id: "c",
                text: "cytoplasm",
              },
              {
                id: "d",
                text: "mitochondria",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Thylakoid",
                statement:
                  "Membrane discs inside chloroplasts housing photosystems.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Light-dependent reactions happen in thylakoids; Calvin cycle in stroma.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Thylakoid membranes",
            commonErrors: ["Mixing up thylakoid and stroma locations."],
          },
        },
        {
          id: "apbio-u1-photosynthesis-respiration-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which gas is a product of the light reactions and a reactant of respiration?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$CO_2$",
              },
              {
                id: "b",
                text: "$O_2$",
              },
              {
                id: "c",
                text: "$N_2$",
              },
              {
                id: "d",
                text: "$H_2$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Gas exchange",
                statement:
                  "Photosynthesis releases $O_2$; respiration consumes it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$O_2$ is produced by photolysis of water in light reactions and consumed in oxidative phosphorylation.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$O_2$",
            commonErrors: [
              "Thinking $CO_2$ is the shared gas — it goes the other direction.",
            ],
          },
        },
        {
          id: "apbio-u1-photosynthesis-respiration-q3",
          figure: acctTable(
            ["Calvin cycle accounting", "Value"],
            [
              ["CO₂ fixed per turn", "1"],
              ["Turns needed per glucose", "6"],
              ["ATP + NADPH consumed per glucose", "18 ATP, 12 NADPH"],
            ],
            {
              title: "Calvin cycle stoichiometry",
              caption: "One carbon is fixed per turn — six turns per glucose",
            },
          ),
          difficulty: "core",
          totalMarks: 2,
          stem: "How many $CO_2$ molecules are fixed to produce one glucose molecule in the Calvin cycle? Enter the number.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "$CO_2$ molecules",
                answer: 6,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Calvin cycle",
                statement:
                  "Each turn fixes one $CO_2$; glucose needs six turns.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$6CO_2$ per glucose — matching the photosynthesis equation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $6$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$6$",
            commonErrors: ["Forgetting each turn fixes only one carbon."],
          },
        },
        {
          id: "apbio-u1-photosynthesis-respiration-q4",
          figure: compareTables(
            {
              title: "Photosynthesis",
              columns: ["Aspect", "Detail"],
              rows: [
                ["Location", "chloroplasts (thylakoids + stroma)"],
                ["Reactants", "CO₂ + H₂O + light"],
                ["Products", "glucose + O₂"],
                ["Energy", "stores energy (endergonic)"],
              ],
            },
            {
              title: "Respiration",
              columns: ["Aspect", "Detail"],
              rows: [
                ["Location", "mitochondria + cytoplasm"],
                ["Reactants", "glucose + O₂"],
                ["Products", "CO₂ + H₂O + ATP"],
                ["Energy", "releases energy (exergonic)"],
              ],
            },
            { caption: "Photosynthesis vs respiration — near-reverse processes" },
          ),
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Compare aerobic respiration and photosynthesis in terms of location, reactants, products, and energy flow.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Complementary processes",
                statement: "Near-reverse equations.",
              },
              {
                kind: "concept",
                name: "Energy",
                statement: "Photosynthesis stores; respiration releases.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Photosynthesis: chloroplasts, uses $CO_2 + H_2O + light$, produces glucose + $O_2$, stores energy. Respiration: mitochondria/cytoplasm, uses glucose + $O_2$, produces $CO_2 + H_2O + ATP$, releases energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They are essentially reverse reactions — the $O_2$ and $CO_2$ swap roles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct comparison covering all four aspects.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Reverse processes; chloroplasts vs mitochondria; store vs release energy",
            commonErrors: [
              "Listing only the equations without locations or energy flow.",
            ],
          },
        },
        {
          id: "apbio-u1-photosynthesis-respiration-q5",
          figure: graphFigure({
            x: [-2, 62] as [number, number],
            y: [-3, 60] as [number, number],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [10, 18],
                  [20, 33],
                  [30, 44],
                  [40, 51],
                  [50, 54],
                  [60, 55],
                ],
                color: "#1d4ed8",
                label: "O₂ production rate",
              },
            ],
            points: [
              {
                at: [30, 44],
                label: "light saturation begins",
                labelOffset: [0.5, 0.6] as [number, number],
              },
            ],
            caption:
              "Rate of photosynthesis vs light intensity — rises then plateaus",
          }),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows oxygen production by a plant at increasing light intensity (other factors constant).\n\n(a) Describe the shape of the curve.\n\n(b) Explain why the rate plateaus at high light intensity, naming the limiting factor(s).",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Limiting factors",
                statement:
                  "Rate is limited by whichever factor is in shortest supply.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rate rises steeply at low light (light is limiting — more photons drive more light reactions) then levels off around 40–50 units.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At high light, light is no longer limiting — the rate is capped by another factor such as CO₂ concentration, temperature, or enzyme (Rubisco) capacity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Light saturation occurs when all photosystems/pigments are working at capacity; extra photons cannot be used.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Correctly identifies the plateau as a limiting-factor effect rather than a decline.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Rises then plateaus — light saturation; other factors (CO₂, temperature, enzymes) become limiting",
            commonErrors: [
              "Claiming the rate must fall at very high light (photoinhibition is a separate effect not shown).",
              "Saying light keeps increasing the rate indefinitely.",
            ],
          },
        },
      ],
    },
  ],
};
