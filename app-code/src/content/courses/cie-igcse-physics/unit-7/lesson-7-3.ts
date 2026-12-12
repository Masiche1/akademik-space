import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  graphFigure,
  halfLifeGraph,
  labeledFigure,
  processFigure,
} from "../figures.ts";

export const lessonp73: Lesson = {
  id: "ciep-u7-lesson-7-3",
  code: "7-3",
  title: "Radiation Safety and Applications",
  goal: "I CAN describe radiation protection and medical/industrial applications.",
  standards: ["0655 7.3"],
  vocabulary: [
    {
      term: "Ionising radiation",
      definition: "Radiation energetic enough to remove electrons.",
    },
    {
      term: "Background radiation",
      definition: "Natural radiation always present (~2-3 mSv/year).",
    },
    {
      term: "Dose equivalent",
      definition: "Measure of biological damage (sievert).",
    },
    {
      term: "Tracer",
      definition: "Radioactive isotope used to track processes.",
    },
    { term: "Radiotherapy", definition: "Using radiation to treat cancer." },
    {
      term: "Half-life application",
      definition: "Choosing isotope based on decay rate.",
    },
    {
      term: "Geiger counter",
      definition: "Detector measuring radiation intensity.",
    },
    {
      term: "Shielding",
      definition: "Material absorbing radiation (lead, concrete).",
    },
  ],
  concepts: [
    {
      id: "ciep-u7-radiation-safety",
      title: "Radiation protection",
      skill: "Describe protection methods and background radiation.",
      lesson: {
        sections: [
          {
            heading: "Three protection rules",
            figure: labeledFigure({
              width: 460,
              height: 240,
              shapes: [
                {
                  t: "circle",
                  cx: 60,
                  cy: 120,
                  r: 22,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "line",
                  x1: 84,
                  y1: 100,
                  x2: 190,
                  y2: 60,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 190 60 L 176 56 L 184 72 Z",
                  fill: "#334155",
                },
                {
                  t: "line",
                  x1: 84,
                  y1: 120,
                  x2: 190,
                  y2: 120,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 190 120 L 176 116 L 176 124 Z",
                  fill: "#334155",
                },
                {
                  t: "line",
                  x1: 84,
                  y1: 140,
                  x2: 190,
                  y2: 180,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 190 180 L 176 176 L 184 192 Z",
                  fill: "#334155",
                },
                {
                  t: "rect",
                  x: 240,
                  y: 96,
                  w: 50,
                  h: 48,
                  rx: 4,
                  fill: "#cbd5e1",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "line",
                  x1: 290,
                  y1: 110,
                  x2: 340,
                  y2: 110,
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "line",
                  x1: 290,
                  y1: 130,
                  x2: 340,
                  y2: 130,
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
              ],
              labels: [
                {
                  text: "radioactive source",
                  at: [60, 165],
                  target: [60, 145],
                  anchor: "middle",
                },
                {
                  text: "time — less exposure",
                  at: [120, 40],
                  target: [185, 62],
                },
                {
                  text: "distance — further means less dose (1/d²)",
                  at: [200, 96],
                  target: [185, 118],
                },
                {
                  text: "shielding — lead absorbs radiation",
                  at: [380, 100],
                  target: [292, 110],
                },
              ],
              caption:
                "Three ways to reduce dose: limit time, increase distance, use shielding.",
            }),
            body: "1. **Time**: less exposure time = less dose\n2. **Distance**: further from source = less intensity (inverse square)\n3. **Shielding**: lead/concrete absorbs radiation",
          },
          {
            heading: "Background radiation",
            figure: labeledFigure({
              width: 460,
              height: 240,
              shapes: [
                {
                  t: "circle",
                  cx: 80,
                  cy: 90,
                  r: 26,
                  fill: "url(#g-slate)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 230,
                  cy: 90,
                  r: 26,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 380,
                  cy: 90,
                  r: 26,
                  fill: "url(#g-green)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 155,
                  cy: 170,
                  r: 26,
                  fill: "url(#g-cyan)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 305,
                  cy: 170,
                  r: 26,
                  fill: "url(#g-violet)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
              ],
              labels: [
                {
                  text: "rocks / radon",
                  at: [80, 140],
                  target: [80, 118],
                  anchor: "middle",
                },
                {
                  text: "cosmic rays",
                  at: [230, 140],
                  target: [230, 118],
                  anchor: "middle",
                },
                {
                  text: "food",
                  at: [380, 140],
                  target: [380, 118],
                  anchor: "middle",
                },
                {
                  text: "medical procedures",
                  at: [155, 220],
                  target: [155, 198],
                  anchor: "middle",
                },
                {
                  text: "≈ 2–3 mSv/yr natural",
                  at: [305, 220],
                  target: [305, 198],
                  anchor: "middle",
                },
              ],
              caption:
                "Background radiation comes mostly from natural sources — about 2–3 mSv per year.",
            }),
            body: "Sources: rocks (radon), cosmic rays, food, medical procedures.\n\nNatural ~2-3 mSv/year — small compared to harmful doses.",
          },
          {
            heading: "Biological effects",
            figure: labeledFigure({
              width: 460,
              height: 240,
              shapes: [
                {
                  t: "circle",
                  cx: 300,
                  cy: 120,
                  r: 55,
                  fill: "#fefce8",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "circle",
                  cx: 300,
                  cy: 120,
                  r: 22,
                  fill: "url(#g-violet)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 288 112 q 8 -8 16 0 q 8 8 16 0 q 8 -8 16 0 q 8 8 16 0",
                  stroke: "#7c3aed",
                  strokeWidth: 2.5,
                  fill: "none",
                },
                {
                  t: "path",
                  d: "M 200 80 q 12 -14 24 0 q 12 14 24 0 q 12 -14 24 0",
                  stroke: "#dc2626",
                  strokeWidth: 2.5,
                  fill: "none",
                },
                {
                  t: "path",
                  d: "M 272 120 L 258 112 L 258 128 Z",
                  fill: "#dc2626",
                },
                {
                  t: "path",
                  d: "M 306 128 l 6 8 M 314 132 l 8 4",
                  stroke: "#dc2626",
                  strokeWidth: 2,
                },
              ],
              labels: [
                {
                  text: "cell",
                  at: [300, 195],
                  target: [300, 178],
                  anchor: "middle",
                },
                { text: "nucleus / DNA", at: [360, 100], target: [322, 118] },
                {
                  text: "ionising radiation",
                  at: [210, 40],
                  target: [230, 82],
                },
                {
                  text: "damaged DNA → mutations",
                  at: [360, 165],
                  target: [330, 140],
                },
              ],
              caption:
                "Ionising radiation damages DNA — high doses cause immediate harm; low doses over time raise cancer risk.",
            }),
            body: "Ionising radiation damages DNA → mutations, cancer.\n\nHigh dose: immediate effects (burns, death). Low dose over time: increased cancer risk.",
          },
        ],
        keyFormulas: [
          { name: "Inverse square", statement: "$I \\propto \\dfrac{1}{d^2}$" },
        ],
        workedExample: {
          problem: "Doubling distance from source — effect on intensity?",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 1.2],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 1],
                  [2, 0.25],
                  [3, 0.111],
                  [4, 0.0625],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [1, 1], label: "I₀" },
              { at: [2, 0.25], label: "I₀/4" },
            ],
            caption:
              "Intensity falls as $1/d^2$ — doubling distance quarters the intensity.",
          }),
          solution: "Intensity drops to 1/4 (inverse square law).",
        },
      },
      questions: [
        {
          id: "ciep-u7-radiation-safety-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Name the three principles of radiation protection.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shielding, colour, size" },
              { id: "b", text: "Distance, mass, charge" },
              { id: "c", text: "Time, distance, shielding" },
              { id: "d", text: "Time, speed, heat" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Protection",
                statement: "Time/distance/shielding.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{TDS}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Time, distance, shielding",
            commonErrors: ["Missing one principle."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is background radiation?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Background",
                statement: "Natural ambient radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Natural radiation present.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Radiation from natural sources (rocks, cosmic rays, food) always present in environment.",
            commonErrors: ["Saying 'man-made only'."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why distance reduces radiation dose.",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 1.2],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 1],
                  [2, 0.25],
                  [3, 0.111],
                  [4, 0.0625],
                ],
                color: "#2563eb",
              },
            ],
            points: [{ at: [2, 0.25], label: "I₀/4" }],
            caption:
              "Intensity falls steeply with distance — doubling the distance quarters the intensity.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse square",
                statement: "I ∝ 1/d².",
              },
            ],
            steps: [
              { reasoning: "Radiation spreads out.", marks: 1, markCode: "M" },
              {
                reasoning: "Intensity decreases with d².",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Less dose received.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Radiation intensity decreases with the square of distance (inverse square law) — doubling distance reduces intensity to one quarter.",
            commonErrors: ["Linear not squared relationship."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe radiation protection and effects.",
          parts: [
            { label: "a", prompt: "Three protection methods.", marks: 3 },
            { label: "b", prompt: "Background radiation sources.", marks: 3 },
            { label: "c", prompt: "Biological effects.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Safety",
                statement: "TDS; background sources; DNA damage.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Time/distance/shielding.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Explain each.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Rocks/cosmic/food.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Medical adds.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "DNA damage.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Cancer risk.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) TDS (b) natural sources (c) DNA damage→cancer",
            commonErrors: ["In (b) omitting natural sources."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which material is most suitable for shielding against gamma radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Wood" },
              { id: "b", text: "Paper" },
              { id: "c", text: "Lead" },
              { id: "d", text: "Cloth" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Shielding",
                statement: "Lead and concrete absorb radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall effective shielding materials.",
                working: "\\text{lead}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Lead",
            commonErrors: [
              "Choosing a material that only blocks visible light.",
            ],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Radiation intensity at 1 m from a source is 8 units. Using the inverse square law, calculate the intensity at 2 m.",
          response: {
            type: "numeric",
            parts: [{ label: "Intensity", answer: 2, unit: "units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "$I \\propto 1/d^2$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Doubling distance reduces intensity to one quarter.",
                working: "8/4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the intensity.",
                working: "2\\ \\text{units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$ units",
            commonErrors: ["Halving the intensity instead of quartering it."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a natural source of background radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radon in rocks" },
              { id: "b", text: "Mobile phone charger" },
              { id: "c", text: "Nuclear power station only" },
              { id: "d", text: "X-ray machine only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Background radiation",
                statement: "Includes rocks, cosmic rays and food.",
              },
            ],
            steps: [
              {
                reasoning: "Recall natural background sources.",
                working: "\\text{radon/rocks}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Radon in rocks",
            commonErrors: ["Thinking background radiation is only man-made."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Radiation intensity is 12 units at 1 m from a source. Using the inverse square law, calculate the intensity at 3 m.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Intensity",
                answer: 1.333,
                tolerance: 0.001,
                unit: "units",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "$I \\propto 1/d^2$",
              },
            ],
            steps: [
              {
                reasoning: "Distance is tripled, so intensity falls by $3^2$.",
                working: "12/9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the division.",
                working: "1.333\\ \\text{units}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the intensity.",
                working: "1.33\\ \\text{units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.33$ units",
            commonErrors: ["Dividing by 3 instead of 9."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the best way to reduce radiation dose when working near a source?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Move closer and use no shielding" },
              { id: "b", text: "Increase exposure time" },
              { id: "c", text: "Wear dark clothing" },
              {
                id: "d",
                text: "Reduce time, increase distance and use shielding",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Protection",
                statement: "Use time, distance and shielding together.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the three protection principles.",
                working: "\\text{TDS}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Reduce time, increase distance and use shielding",
            commonErrors: ["Using only one protection method."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Ionising radiation can damage cells mainly by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ionising atoms and damaging DNA" },
              { id: "b", text: "Increasing their mass" },
              { id: "c", text: "Changing their colour" },
              { id: "d", text: "Heating them only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionisation",
                statement: "Damages DNA and can cause mutations.",
              },
            ],
            steps: [
              {
                reasoning: "Recall biological effect of ionising radiation.",
                working: "\\text{DNA damage}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Ionising atoms and damaging DNA",
            commonErrors: ["Thinking radiation only heats tissue."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A worker is exposed to a radiation rate of 0.4 mSv/h for 5 hours. Calculate the total dose.",
          response: {
            type: "numeric",
            parts: [{ label: "Dose", answer: 2, unit: "mSv" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Dose",
                statement: "$D = \\text{rate} \\times \\text{time}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply dose rate by time.",
                working: "0.4 \\times 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the dose.",
                working: "2\\ \\text{mSv}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$ mSv",
            commonErrors: ["Dividing rate by time instead of multiplying."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A Geiger counter is used to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Detect and measure radiation intensity" },
              { id: "b", text: "Measure temperature" },
              { id: "c", text: "Produce X-rays" },
              { id: "d", text: "Sterilise equipment" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Geiger counter",
                statement: "Detector for ionising radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the instrument's purpose.",
                working: "\\text{detect radiation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Detect and measure radiation intensity",
            commonErrors: ["Confusing it with a thermometer or X-ray machine."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Radiation intensity at 2 m from a source is 3 units. Using the inverse square law, calculate the intensity at 1 m.",
          response: {
            type: "numeric",
            parts: [{ label: "Intensity", answer: 12, unit: "units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "$I \\propto 1/d^2$",
              },
            ],
            steps: [
              {
                reasoning: "Halving distance increases intensity fourfold.",
                working: "3 \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the intensity.",
                working: "12\\ \\text{units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12$ units",
            commonErrors: ["Doubling the intensity instead of quadrupling it."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about background radiation is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It comes only from nuclear accidents" },
              { id: "b", text: "It can be completely avoided" },
              { id: "c", text: "It is always dangerous" },
              { id: "d", text: "It is natural radiation present all the time" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Background radiation",
                statement: "Natural ambient dose always present.",
              },
            ],
            steps: [
              {
                reasoning: "Recall background radiation definition.",
                working: "\\text{natural, always present}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** It is natural radiation present all the time",
            commonErrors: ["Thinking background radiation is only artificial."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A source gives an intensity of 20 units at 1 m. Using the inverse square law, calculate the intensity at 0.5 m.",
          response: {
            type: "numeric",
            parts: [{ label: "Intensity", answer: 80, unit: "units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "$I \\propto 1/d^2$",
              },
            ],
            steps: [
              {
                reasoning: "Halving distance increases intensity by $2^2$.",
                working: "20 \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product.",
                working: "80\\ \\text{units}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the intensity.",
                working: "80\\ \\text{units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80$ units",
            commonErrors: ["Doubling the intensity instead of quadrupling it."],
          },
        },
        {
          id: "ciep-u7-radiation-safety-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe radiation protection and the biological effects of ionising radiation.",
          parts: [
            {
              label: "a",
              prompt: "Name and explain the three protection principles.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe two sources of background radiation.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how ionising radiation can damage cells.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radiation safety",
                statement:
                  "Time/distance/shielding; background sources; DNA damage.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reduce time, increase distance and use shielding.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Each reduces the dose received.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Examples include radon in rocks and cosmic rays.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Food and medical procedures can also contribute.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ionising radiation can damage DNA.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "This may cause mutations or increase cancer risk.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) time/distance/shielding reduce dose (b) rocks/cosmic/food sources (c) DNA damage→mutations/cancer",
            commonErrors: ["Forgetting that background radiation is natural."],
          },
        },
      ],
    },
    {
      id: "ciep-u7-applications",
      title: "Medical and industrial uses",
      skill: "Describe radioisotope applications in medicine and industry.",
      lesson: {
        sections: [
          {
            heading: "Medical uses",
            figure: labeledFigure({
              width: 460,
              height: 240,
              shapes: [
                {
                  t: "circle",
                  cx: 70,
                  cy: 120,
                  r: 16,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "ellipse",
                  cx: 330,
                  cy: 120,
                  rx: 55,
                  ry: 34,
                  fill: "url(#g-rose)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "line",
                  x1: 88,
                  y1: 120,
                  x2: 275,
                  y2: 120,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 275 120 L 261 114 L 261 126 Z",
                  fill: "#334155",
                },
                {
                  t: "path",
                  d: "M 380 80 q 10 -12 20 0 q 10 12 20 0",
                  stroke: "#7c3aed",
                  strokeWidth: 2.5,
                  fill: "none",
                },
                {
                  t: "path",
                  d: "M 390 160 q 10 -12 20 0 q 10 12 20 0",
                  stroke: "#7c3aed",
                  strokeWidth: 2.5,
                  fill: "none",
                },
              ],
              labels: [
                {
                  text: "I-131 capsule",
                  at: [70, 158],
                  target: [70, 138],
                  anchor: "middle",
                },
                {
                  text: "thyroid gland",
                  at: [330, 178],
                  target: [330, 158],
                  anchor: "middle",
                },
                {
                  text: "tracer travels in blood",
                  at: [180, 96],
                  target: [180, 118],
                },
                {
                  text: "gamma detected outside body",
                  at: [430, 90],
                  target: [415, 82],
                },
              ],
              caption:
                "Thyroid concentrates iodine — an I-131 tracer accumulates there for imaging.",
            }),
            body: "- **Diagnosis**: tracers (I-131 thyroid, Tc-99m organs)\n- **Treatment**: radiotherapy (gamma kills cancer cells)\n- **Sterilisation**: gamma kills bacteria on equipment",
          },
          {
            heading: "Industrial uses",
            figure: processFigure(
              [
                { title: "Radioactive source", subtitle: "β or γ emitter" },
                {
                  title: "Material passes",
                  subtitle: "paper / foil / product",
                },
                {
                  title: "Detector counts",
                  subtitle: "absorption depends on thickness",
                },
                { title: "Reading", subtitle: "thickness inferred" },
              ],
              {
                caption:
                  "Beta/gamma gauging: the fraction of radiation absorbed reveals material thickness.",
              },
            ),
            body: "- **Thickness gauging**: beta attenuation\n- **Leak detection**: tracer gases\n- **Smoke detectors**: alpha ionises air\n- **Dating**: C-14 (archaeology), U-series (geology)",
          },
          {
            heading: "Choosing isotopes",
            figure: acctTable(
              ["Application", "Half-life needed", "Example isotope"],
              [
                ["Medical tracer", "Short", "Tc-99m"],
                ["Radiotherapy", "Medium", "Co-60"],
                ["Archaeology dating", "Long", "C-14"],
                ["Leak detection", "Short–medium", "Kr-85"],
              ],
              {
                caption:
                  "The half-life must suit the application — short for medicine, long and known for dating.",
              },
            ),
            body: "Half-life must suit application: medical tracers need short half-life (decay before harm); dating needs known long half-life.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is I-131 used for thyroid scans?",
          figure: labeledFigure({
            width: 460,
            height: 240,
            shapes: [
              {
                t: "circle",
                cx: 70,
                cy: 120,
                r: 16,
                fill: "url(#g-amber)",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "ellipse",
                cx: 330,
                cy: 120,
                rx: 55,
                ry: 34,
                fill: "url(#g-rose)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "line",
                x1: 88,
                y1: 120,
                x2: 275,
                y2: 120,
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 275 120 L 261 114 L 261 126 Z",
                fill: "#334155",
              },
            ],
            labels: [
              {
                text: "I-131 tracer",
                at: [70, 158],
                target: [70, 138],
                anchor: "middle",
              },
              {
                text: "thyroid concentrates iodine",
                at: [330, 178],
                target: [330, 158],
                anchor: "middle",
              },
              {
                text: "short half-life limits dose",
                at: [240, 200],
                anchor: "middle",
              },
            ],
            caption:
              "Thyroid scans use I-131 because the gland concentrates iodine and its short half-life limits the patient's dose.",
          }),
          solution:
            "Thyroid concentrates iodine — tracer accumulates there for imaging; short half-life limits dose.",
        },
      },
      questions: [
        {
          id: "ciep-u7-applications-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a radioactive tracer used for?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Killing cells" },
              { id: "b", text: "Dating rocks" },
              { id: "c", text: "Detecting smoke" },
              { id: "d", text: "Tracking body processes" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tracer",
                statement: "Tracks processes.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{tracking}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Tracking body processes",
            commonErrors: ["Confusing with therapy."],
          },
        },
        {
          id: "ciep-u7-applications-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name one medical use of radioisotopes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Medical",
                statement: "Diagnosis/treatment.",
              },
            ],
            steps: [
              { reasoning: "Any valid use.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Medical imaging/diagnosis (tracers), radiotherapy for cancer, or sterilisation of equipment.",
            commonErrors: ["Only industrial uses."],
          },
        },
        {
          id: "ciep-u7-applications-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how gamma radiation is used in cancer treatment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radiotherapy",
                statement: "Gamma kills cancer cells.",
              },
            ],
            steps: [
              {
                reasoning: "Gamma highly penetrating.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Damages cancer cell DNA.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Healthy cells spared by targeting.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Gamma rays penetrate to tumour and damage cancer cell DNA, preventing division — targeted to minimise damage to healthy tissue.",
            commonErrors: ["Saying 'kills all cells equally'."],
          },
        },
        {
          id: "ciep-u7-applications-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe applications of radioisotopes.",
          parts: [
            { label: "a", prompt: "Medical uses.", marks: 3 },
            { label: "b", prompt: "Industrial uses.", marks: 3 },
            { label: "c", prompt: "Why half-life matters.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Applications",
                statement: "Medical/industrial; half-life selection.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Tracers/radiotherapy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Sterilisation.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Gauging/dating.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Leak detection.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Match half-life to use.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Short for medicine.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Long for dating.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) diagnosis/treatment (b) gauging/dating (c) half-life selection",
            commonErrors: ["In (c) not linking to application."],
          },
        },
        {
          id: "ciep-u7-applications-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A radioactive tracer is used mainly to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increase pressure" },
              { id: "b", text: "Track a substance through a process" },
              { id: "c", text: "Measure temperature" },
              { id: "d", text: "Destroy all cells" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tracer",
                statement: "Radioactive label used to follow a process.",
              },
            ],
            steps: [
              {
                reasoning: "Recall tracer purpose.",
                working: "\\text{track process}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Track a substance through a process",
            commonErrors: ["Confusing tracers with therapeutic radiation."],
          },
        },
        {
          id: "ciep-u7-applications-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An isotope has a half-life of 2 hours. A sample initially contains 800 undecayed nuclei. How many remain after 6 hours?",
          figure: halfLifeGraph(
            3,
            800,
            "Undecayed nuclei halve every 2 hours — three halvings by 6 hours.",
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Nuclei remaining", answer: 100, unit: "nuclei" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "$N = N_0(1/2)^n$",
              },
            ],
            steps: [
              {
                reasoning: "6 hours is 3 half-lives.",
                working: "6/2 = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate remaining nuclei.",
                working: "800 \\times (1/2)^3 = 100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100$ nuclei",
            commonErrors: ["Halving only twice instead of three times."],
          },
        },
        {
          id: "ciep-u7-applications-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Radiotherapy uses ionising radiation mainly to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Kill or damage cancer cells" },
              { id: "b", text: "Image bones" },
              { id: "c", text: "Detect smoke" },
              { id: "d", text: "Date rocks" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Radiotherapy",
                statement: "Radiation damages cancer cell DNA.",
              },
            ],
            steps: [
              {
                reasoning: "Recall radiotherapy purpose.",
                working: "\\text{kill cancer cells}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Kill or damage cancer cells",
            commonErrors: ["Confusing diagnosis with treatment."],
          },
        },
        {
          id: "ciep-u7-applications-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An isotope has a half-life of 5 days. Starting with 640 undecayed nuclei, calculate how many remain after 15 days.",
          figure: halfLifeGraph(3, 640, "Undecayed nuclei halve every 5 days."),
          response: {
            type: "numeric",
            parts: [{ label: "Nuclei remaining", answer: 80, unit: "nuclei" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "$N = N_0(1/2)^n$",
              },
            ],
            steps: [
              {
                reasoning: "15 days is 3 half-lives.",
                working: "15/5 = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate remaining nuclei.",
                working: "640 \\times (1/2)^3 = 80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80$ nuclei",
            commonErrors: ["Using 15/5 = 3 but halving only twice."],
          },
        },
        {
          id: "ciep-u7-applications-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Gamma irradiation is used to sterilise medical equipment because it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Kills bacteria and microorganisms" },
              { id: "b", text: "Makes equipment magnetic" },
              { id: "c", text: "Changes the colour of instruments" },
              { id: "d", text: "Increases their mass" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Sterilisation",
                statement: "Gamma kills microorganisms.",
              },
            ],
            steps: [
              {
                reasoning: "Recall sterilisation mechanism.",
                working: "\\text{kills microbes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Kills bacteria and microorganisms",
            commonErrors: ["Thinking sterilisation only cleans surfaces."],
          },
        },
        {
          id: "ciep-u7-applications-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Smoke detectors often use which type of radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gamma only" },
              { id: "b", text: "Neutrons only" },
              { id: "c", text: "Visible light only" },
              { id: "d", text: "Alpha" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Smoke detector",
                statement: "Alpha ionises air in detector.",
              },
            ],
            steps: [
              {
                reasoning: "Recall smoke-detector radiation type.",
                working: "\\text{alpha}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Alpha",
            commonErrors: [
              "Choosing gamma, which is too penetrating for this use.",
            ],
          },
        },
        {
          id: "ciep-u7-applications-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A sample has an activity of 320 Bq and a half-life of 4 hours. Calculate its activity after 12 hours.",
          figure: halfLifeGraph(3, 320, "Activity halves every 4 hours."),
          response: {
            type: "numeric",
            parts: [{ label: "Activity", answer: 40, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Activity halves each half-life.",
              },
            ],
            steps: [
              {
                reasoning: "12 hours is 3 half-lives.",
                working: "12/4 = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Halve three times.",
                working: "320 \\to 160 \\to 80 \\to 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the activity.",
                working: "40\\ \\text{Bq}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40$ Bq",
            commonErrors: ["Halving only twice instead of three times."],
          },
        },
        {
          id: "ciep-u7-applications-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which isotope is suitable for dating archaeological wood?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A smoke-detector alpha source" },
              { id: "b", text: "Carbon-14" },
              { id: "c", text: "Any isotope with no half-life" },
              { id: "d", text: "A very short half-life medical tracer" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Radiocarbon dating",
                statement: "C-14 used for archaeological dating.",
              },
            ],
            steps: [
              {
                reasoning: "Recall dating isotope.",
                working: "\\text{C-14}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Carbon-14",
            commonErrors: [
              "Choosing an isotope with a half-life far too short.",
            ],
          },
        },
        {
          id: "ciep-u7-applications-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An isotope has a half-life of 10 days. Starting with 480 undecayed nuclei, calculate how many remain after 30 days.",
          figure: halfLifeGraph(
            3,
            480,
            "Undecayed nuclei halve every 10 days.",
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Nuclei remaining", answer: 60, unit: "nuclei" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "$N = N_0(1/2)^n$",
              },
            ],
            steps: [
              {
                reasoning: "30 days is 3 half-lives.",
                working: "30/10 = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate remaining nuclei.",
                working: "480 \\times (1/2)^3 = 60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60$ nuclei",
            commonErrors: ["Using 30/10 = 3 but halving only twice."],
          },
        },
        {
          id: "ciep-u7-applications-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A medical tracer should usually have:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A very long half-life" },
              { id: "b", text: "No radioactivity" },
              { id: "c", text: "A short half-life so it decays quickly" },
              { id: "d", text: "The longest possible half-life" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tracer selection",
                statement: "Short half-life limits patient dose.",
              },
            ],
            steps: [
              {
                reasoning: "Recall why tracers decay quickly.",
                working: "\\text{short half-life}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** A short half-life so it decays quickly",
            commonErrors: ["Choosing a long-lived isotope for diagnosis."],
          },
        },
        {
          id: "ciep-u7-applications-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A radioactive source has an initial activity of 800 Bq and a half-life of 6 hours. Calculate its activity after 18 hours.",
          figure: halfLifeGraph(3, 800, "Activity halves every 6 hours."),
          response: {
            type: "numeric",
            parts: [{ label: "Activity", answer: 100, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Activity halves each half-life.",
              },
            ],
            steps: [
              {
                reasoning: "18 hours is 3 half-lives.",
                working: "18/6 = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Halve three times.",
                working: "800 \\to 400 \\to 200 \\to 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the activity.",
                working: "100\\ \\text{Bq}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100$ Bq",
            commonErrors: ["Halving only twice instead of three times."],
          },
        },
        {
          id: "ciep-u7-applications-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe medical and industrial uses of radioisotopes and why half-life matters.",
          parts: [
            {
              label: "a",
              prompt: "Give two medical uses of radioisotopes.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Give two industrial uses of radioisotopes.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how half-life is chosen for an application.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Applications",
                statement:
                  "Tracers/radiotherapy/sterilisation; gauging/dating; half-life selection.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Medical tracers can image organs or processes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Radiotherapy or sterilisation are also valid uses.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Industrial uses include thickness gauging and leak detection.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Radiocarbon or uranium-series dating are valid examples.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Medical tracers need short half-lives to limit dose.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Dating needs a known long half-life matched to the timescale.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) tracers/radiotherapy (b) gauging/dating (c) match half-life to use",
            commonErrors: ["Not linking isotope choice to half-life."],
          },
        },
        {
          id: "ciep-u7-applications-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table lists radioisotopes used in medicine and industry. A patient receives Tc-99m with an initial activity of 480 Bq. Calculate the activity remaining after 18 hours.",
          figure: acctTable(
            ["Isotope", "Half-life", "Use"],
            [
              ["Tc-99m", "6 h", "organ imaging"],
              ["I-131", "8 days", "thyroid scan"],
              ["C-14", "5700 years", "archaeological dating"],
            ],
            {
              caption:
                "The half-life is read from the table and matched to the application.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Activity", answer: 60, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement:
                  "Activity halves every half-life: $A = A_0 \\times (\\tfrac{1}{2})^n$.",
              },
            ],
            steps: [
              {
                reasoning: "From the table, Tc-99m has a half-life of 6 hours.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "18 hours = 3 half-lives.",
                working: "\\frac{18}{6} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Halve three times: 480 → 240 → 120 → 60 Bq.",
                working: "480 \\times \\left(\\tfrac{1}{2}\\right)^3 = 60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the activity in becquerels.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 Bq",
            commonErrors: [
              "Using the half-life of a different isotope from the table.",
              "Halving only twice instead of three times.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u7-applications-notes",
      title: "Radiation safety and applications — revision notes",
      summary: "Protection TDS, background, medical/industrial uses.",
      sections: [
        {
          heading: "Key facts",
          body: "Protection: time/distance/shielding. Background: natural ~2-3mSv/yr. Uses: tracers, radiotherapy, gauging, dating.",
        },
        {
          heading: "Exam technique",
          body: "- Distance: inverse square law.\n- Medical tracers: short half-life.\n- Dating: known long half-life.",
        },
      ],
    },
  ],
};
