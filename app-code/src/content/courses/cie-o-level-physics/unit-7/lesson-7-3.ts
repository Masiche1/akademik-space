import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  halfLifeGraph,
  labeledFigure,
  processFigure,
} from "../figures.ts";

export const lessonp73: Lesson = {
  id: "olphys-u7-lesson-7-3",
  code: "7-3",
  title: "Radiation Safety and Applications",
  goal: "I CAN describe radiation protection and medical/industrial applications.",
  standards: ["5054 7.3"],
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
      id: "olphys-u7-radiation-safety",
      title: "Radiation protection",
      skill: "Describe protection methods and background radiation.",
      lesson: {
        sections: [
          {
            heading: "Three protection rules",
            figure: processFigure(
              [
                {
                  title: "Time",
                  subtitle: "Shorter exposure → smaller total dose",
                },
                {
                  title: "Distance",
                  subtitle: "Intensity falls as 1/d² from a point source",
                },
                {
                  title: "Shielding",
                  subtitle: "Lead, concrete or clothing absorbs radiation",
                },
              ],
              {
                layout: "row",
                caption:
                  "The three rules of radiation protection: minimise time, maximise distance, use shielding.",
              },
            ),
            body: "1. **Time**: less exposure time = less dose\n2. **Distance**: further from source = less intensity (inverse square)\n3. **Shielding**: lead/concrete absorbs radiation",
          },
          {
            heading: "Background radiation",
            figure: acctTable(
              ["Source", "Origin", "Note"],
              [
                [
                  "Rocks (radon gas)",
                  "Soil and building materials",
                  "Main terrestrial source",
                ],
                ["Cosmic rays", "Space", "Increases with altitude"],
                [
                  "Food and drink",
                  "Naturally occurring isotopes",
                  "E.g. K-40 in bananas",
                ],
                [
                  "Medical procedures",
                  "X-rays, radiotherapy",
                  "Man-made contribution",
                ],
              ],
              {
                title: "Sources of background radiation",
                caption:
                  "Natural background dose is about 2–3 mSv per year — small compared with harmful doses.",
              },
            ),
            body: "Sources: rocks (radon), cosmic rays, food, medical procedures.\n\nNatural ~2-3 mSv/year — small compared to harmful doses.",
          },
          {
            heading: "Biological effects",
            figure: acctTable(
              ["Dose level", "Typical effect"],
              [
                ["Natural background (~2–3 mSv/yr)", "Negligible risk"],
                ["Low dose over time", "Slightly increased cancer risk"],
                ["Moderate dose", "Radiation sickness symptoms"],
                ["Very high dose", "Cell destruction, burns, death"],
              ],
              {
                title: "Effects of ionising radiation",
                caption:
                  "Ionising radiation damages DNA → mutations and cancer; severity grows with dose.",
              },
            ),
            body: "Ionising radiation damages DNA → mutations, cancer.\n\nHigh dose: immediate effects (burns, death). Low dose over time: increased cancer risk.",
          },
        ],
        keyFormulas: [
          { name: "Inverse square", statement: "$I \\propto \\dfrac{1}{d^2}$" },
        ],
        workedExample: {
          problem: "Doubling distance from source — effect on intensity?",
          figure: graphFigure({
            x: [0, 4],
            y: [0, 18],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 16],
                  [2, 4],
                  [3, 1.8],
                  [4, 1],
                ],
                color: "#dc2626",
                label: "intensity",
              },
            ],
            caption:
              "Intensity vs distance for a point source — $I \\propto 1/d^2$, so doubling $d$ quarters $I$.",
          }),
          solution: "Intensity drops to 1/4 (inverse square law).",
        },
      },
      questions: [
        {
          id: "olphys-u7-radiation-safety-q1",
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
          id: "olphys-u7-radiation-safety-q2",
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
          id: "olphys-u7-radiation-safety-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why distance reduces radiation dose.",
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
          id: "olphys-u7-radiation-safety-q4",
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
          id: "olphys-u7-radiation-safety-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Moving further away from a point source of radiation causes the intensity to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "increase linearly" },
              { id: "b", text: "decrease as 1/d²" },
              { id: "c", text: "increase then decrease" },
              { id: "d", text: "stay the same" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse square",
                statement: "I ∝ 1/d².",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "I \\propto \\frac{1}{d^2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Decrease as $1/d^2$",
            commonErrors: ["Thinking intensity falls only as 1/d."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The radiation intensity at a distance of 1 m from a point source is 16 units. Calculate the intensity at 4 m, assuming the inverse square law applies.",
          figure: graphFigure({
            x: [0, 4],
            y: [0, 18],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 16],
                  [2, 4],
                  [4, 1],
                ],
                color: "#dc2626",
                label: "intensity",
              },
            ],
            caption:
              "Intensity at 1 m is 16 units; it falls as $1/d^2$ with distance.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "intensity", answer: 1, unit: "units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "I ∝ 1/d².",
              },
            ],
            steps: [
              {
                reasoning:
                  "Distance quadrupled → intensity divided by 4² = 16.",
                working: "I = \\frac{16}{4^2} = \\frac{16}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 1 unit.",
                working: "I = 1 \\text{ unit}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 unit",
            commonErrors: ["Dividing by 4 instead of 16."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Lead is effective for shielding against radiation because it...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "produces no heat" },
              { id: "b", text: "reflects all radiation" },
              { id: "c", text: "absorbs ionising radiation strongly" },
              { id: "d", text: "is very light" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Shielding",
                statement: "Dense materials absorb radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{lead absorbs}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Absorbs ionising radiation strongly",
            commonErrors: ["Saying lead reflects — it absorbs."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two sources of background radiation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Background",
                statement:
                  "Natural sources: rocks/radon, cosmic rays, food; plus medical.",
              },
            ],
            steps: [
              { reasoning: "Any two valid sources.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Rock/radon gas, cosmic rays, food, or medical procedures.",
            commonErrors: ["Listing only man-made sources."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A radioactive source produces an intensity of 8 units at a distance of 2 m. Assuming the inverse square law, (a) calculate the intensity at 4 m and (b) calculate the intensity at 1 m.",
          figure: graphFigure({
            x: [0, 4],
            y: [0, 36],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 32],
                  [2, 8],
                  [4, 2],
                ],
                color: "#dc2626",
                label: "intensity",
              },
            ],
            points: [{ at: [2, 8], label: "8 units" }],
            caption: "Intensity is 8 units at 2 m and varies as $1/d^2$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "intensity at 4 m", answer: 2, unit: "units" },
              { label: "intensity at 1 m", answer: 32, unit: "units" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "I ∝ 1/d².",
              },
            ],
            steps: [
              {
                reasoning: "At 4 m: distance doubled → intensity ÷4: 8/4 = 2.",
                working: "I = 8 \\times \\left(\\frac{2}{4}\\right)^2 = 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At 1 m: distance halved → intensity ×4: 8 × 4 = 32.",
                working: "I = 8 \\times \\left(\\frac{2}{1}\\right)^2 = 32",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 units at 4 m; 32 units at 1 m",
            commonErrors: ["Applying the ratio incorrectly — I₂ = I₁(d₁/d₂)²."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the inverse square law as applied to radiation from a point source.",
          parts: [
            { label: "a", prompt: "State the law.", marks: 2 },
            {
              label: "b",
              prompt: "Explain the effect of doubling the distance.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse square",
                statement: "I ∝ 1/d² — doubling d reduces I to 1/4.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Radiation spreads out evenly in all directions from a point.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Same power spread over area ∝ d² → I ∝ 1/d².",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Doubling distance → d² becomes 4d².",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Intensity falls to one quarter of original.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) I ∝ 1/d² since radiation spreads over area growing as d² (b) doubling distance → intensity ÷4",
            commonErrors: [
              "Saying intensity halves when distance doubles — it quarters.",
            ],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "The radiation dose at 1 m from a source is 40 units. Calculate the dose at 5 m, assuming the inverse square law applies.",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 45],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 40],
                  [2, 10],
                  [4, 2.5],
                  [5, 1.6],
                ],
                color: "#dc2626",
                label: "dose",
              },
            ],
            caption: "Dose is 40 units at 1 m and falls as $1/d^2$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "dose", answer: 1.6, unit: "units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "I₂ = I₁(d₁/d₂)².",
              },
            ],
            steps: [
              {
                reasoning: "I = 40 × (1/5)² = 40/25.",
                working: "I = 40 \\times \\left(\\frac{1}{5}\\right)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 1.6 units.",
                working: "I = 1.6 \\text{ units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1.6 units",
            commonErrors: ["Dividing by 5 instead of 25."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Ionising radiation damages living tissue mainly by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "heating the cells" },
              { id: "b", text: "blocking blood flow" },
              { id: "c", text: "changing cell colour" },
              { id: "d", text: "ionising atoms and damaging DNA" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Biological effect",
                statement: "Ionisation damages DNA → mutations/cancer.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ionise DNA}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Ionising atoms and damaging DNA",
            commonErrors: ["Thinking radiation only heats tissue."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain why people living at high altitude receive slightly more background radiation than those at sea level.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Background",
                statement:
                  "Cosmic rays increase with altitude (less atmosphere).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cosmic rays come from space and are partly absorbed by the atmosphere.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At high altitude there is less atmosphere above → more cosmic radiation reaches the person.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Less atmosphere at high altitude means more cosmic rays reach the surface, increasing background dose.",
            commonErrors: ["Saying radiation comes from rocks only."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A radiation source gives an intensity of 12 units at 3 m. Calculate the intensity at 6 m, assuming the inverse square law applies.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 55],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1.5, 48],
                  [3, 12],
                  [6, 3],
                ],
                color: "#dc2626",
                label: "intensity",
              },
            ],
            caption:
              "Intensity is 12 units at 3 m; $I \\propto 1/d^2$ gives 108 units at 1 m.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "intensity", answer: 3, unit: "units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse square",
                statement: "I₂ = I₁(d₁/d₂)².",
              },
            ],
            steps: [
              {
                reasoning: "Distance doubled → intensity ÷4: 12/4.",
                working:
                  "I = 12 \\times \\left(\\frac{3}{6}\\right)^2 = 12 \\times \\frac{1}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 3 units.",
                working: "I = 3 \\text{ units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 units",
            commonErrors: ["Halving instead of quartering."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "A Geiger counter is used to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "detect and measure radiation intensity" },
              { id: "b", text: "measure temperature" },
              { id: "c", text: "produce X-rays" },
              { id: "d", text: "shield workers" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Geiger counter",
                statement: "Detector for radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{radiation detector}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Detect and measure radiation intensity",
            commonErrors: ["Confusing it with a thermometer."],
          },
        },
        {
          id: "olphys-u7-radiation-safety-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why workers handling radioactive sources use tongs, lead-lined gloves and work quickly.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Protection",
                statement:
                  "Distance, shielding and reduced time all lower dose.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tongs keep hands at greater distance from the source.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lead-lined gloves shield against radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Working quickly reduces exposure time → smaller dose.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Tongs increase distance, gloves shield, and speed reduces time — all three lower the radiation dose.",
            commonErrors: [
              "Describing only one protection method when all three apply.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u7-applications",
      title: "Medical and industrial uses",
      skill: "Describe radioisotope applications in medicine and industry.",
      lesson: {
        sections: [
          {
            heading: "Medical uses",
            figure: acctTable(
              ["Application", "Isotope / radiation", "Purpose"],
              [
                [
                  "Thyroid scan",
                  "I-131",
                  "Thyroid concentrates iodine — tracer image",
                ],
                [
                  "Organ imaging",
                  "Tc-99m",
                  "Short half-life tracer for diagnosis",
                ],
                [
                  "Cancer treatment",
                  "Gamma / radiotherapy",
                  "Kills tumour cells",
                ],
                [
                  "Sterilisation",
                  "Gamma",
                  "Kills microbes on sealed equipment",
                ],
              ],
              {
                title: "Medical applications",
                caption:
                  "Tracers must have a short half-life so the patient's dose is minimised.",
              },
            ),
            body: "- **Diagnosis**: tracers (I-131 thyroid, Tc-99m organs)\n- **Treatment**: radiotherapy (gamma kills cancer cells)\n- **Sterilisation**: gamma kills bacteria on equipment",
          },
          {
            heading: "Industrial uses",
            figure: acctTable(
              ["Application", "Radiation used", "Principle"],
              [
                [
                  "Thickness gauging",
                  "Beta",
                  "Attenuation depends on material thickness",
                ],
                [
                  "Leak detection",
                  "Tracer gas",
                  "Radioactive gas traces leaks",
                ],
                [
                  "Smoke detector",
                  "Alpha",
                  "Smoke absorbs alpha-ionised air → alarm",
                ],
                [
                  "Archaeology dating",
                  "C-14 (beta)",
                  "Known 5700-year half-life",
                ],
                ["Geology dating", "U-series", "Very long half-lives"],
              ],
              {
                title: "Industrial applications",
                caption:
                  "Industrial isotopes are chosen for penetration and half-life suited to the task.",
              },
            ),
            body: "- **Thickness gauging**: beta attenuation\n- **Leak detection**: tracer gases\n- **Smoke detectors**: alpha ionises air\n- **Dating**: C-14 (archaeology), U-series (geology)",
          },
          {
            heading: "Choosing isotopes",
            figure: compareTables(
              {
                title: "Short half-life",
                columns: ["Feature", "Example use"],
                rows: [
                  [
                    "Decays away quickly",
                    "Medical tracers — limits patient dose",
                  ],
                  ["Detectable briefly", "Tc-99m organ scans"],
                  ["Activity drops fast", "Not suitable for dating"],
                ],
              },
              {
                title: "Long half-life",
                columns: ["Feature", "Example use"],
                rows: [
                  [
                    "Activity stays steady",
                    "Smoke detectors, thickness gauges",
                  ],
                  [
                    "Survives the age of sample",
                    "C-14 archaeology, U-series geology",
                  ],
                  ["Higher dose risk", "Needs careful shielding in medicine"],
                ],
              },
              {
                caption:
                  "Half-life must match the application — short for medicine, long and known for dating.",
              },
            ),
            body: "Half-life must suit application: medical tracers need short half-life (decay before harm); dating needs known long half-life.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is I-131 used for thyroid scans?",
          figure: labeledFigure({
            width: 440,
            height: 280,
            shapes: [
              // simple front view of head/neck/shoulders
              {
                t: "circle",
                cx: 220,
                cy: 60,
                r: 34,
                fill: "#f1f5f9",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "path",
                d: "M 150 110 Q 220 88 290 110 L 320 250 L 120 250 Z",
                fill: "#f1f5f9",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              // thyroid butterfly at base of neck
              {
                t: "ellipse",
                cx: 220,
                cy: 118,
                rx: 26,
                ry: 12,
                fill: "#fca5a5",
                stroke: "#dc2626",
                strokeWidth: 2,
              },
              // tracer arrows into thyroid
              {
                t: "line",
                x1: 170,
                y1: 90,
                x2: 205,
                y2: 112,
                stroke: "#dc2626",
                strokeWidth: 2.5,
              },
              {
                t: "line",
                x1: 270,
                y1: 90,
                x2: 235,
                y2: 112,
                stroke: "#dc2626",
                strokeWidth: 2.5,
              },
              {
                t: "path",
                d: "M 205 112 L 196 106 L 196 118 Z",
                fill: "#dc2626",
              },
              {
                t: "path",
                d: "M 235 112 L 244 106 L 244 118 Z",
                fill: "#dc2626",
              },
            ],
            labels: [
              {
                text: "thyroid concentrates iodine",
                at: [220, 100],
                target: [220, 116],
              },
              {
                text: "I-131 tracer accumulates here → detectable image",
                at: [330, 160],
                target: [246, 120],
              },
              {
                text: "short half-life limits the patient's dose",
                at: [90, 200],
                target: [160, 200],
              },
            ],
            caption:
              "The thyroid takes up iodine, so an I-131 tracer concentrates there and can be imaged.",
          }),
          solution:
            "Thyroid concentrates iodine — tracer accumulates there for imaging; short half-life limits dose.",
        },
      },
      questions: [
        {
          id: "olphys-u7-applications-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a radioactive tracer used for?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Killing cells" },
              { id: "b", text: "Dating rocks" },
              { id: "c", text: "Tracking body processes" },
              { id: "d", text: "Detecting smoke" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Tracking body processes",
            commonErrors: ["Confusing with therapy."],
          },
        },
        {
          id: "olphys-u7-applications-q2",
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
          id: "olphys-u7-applications-q3",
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
          id: "olphys-u7-applications-q4",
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
          id: "olphys-u7-applications-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Radiotherapy treats cancer by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "using ionising radiation to damage cancer cells",
              },
              { id: "b", text: "freezing the tumour" },
              { id: "c", text: "using drugs to shrink tumours" },
              { id: "d", text: "removing the tumour surgically" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Radiotherapy",
                statement: "Radiation damages cancer cells.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{radiation kills cells}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Using ionising radiation to damage cancer cells",
            commonErrors: ["Confusing with chemotherapy (drugs)."],
          },
        },
        {
          id: "olphys-u7-applications-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A smoke detector typically contains a small amount of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "alpha-emitting isotope" },
              { id: "b", text: "gamma source" },
              { id: "c", text: "uranium" },
              { id: "d", text: "plutonium" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Smoke detector",
                statement: "Alpha ionises air; smoke disrupts current.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\alpha \\text{ source}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Alpha-emitting isotope",
            commonErrors: [
              "Choosing gamma — alpha is used because it's easily stopped.",
            ],
          },
        },
        {
          id: "olphys-u7-applications-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which of these is an industrial use of radioisotopes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radiotherapy" },
              { id: "b", text: "Sterilising surgical tools" },
              { id: "c", text: "Thickness gauging of metal sheet" },
              { id: "d", text: "Medical imaging" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Industrial",
                statement: "Gauging, leak detection, dating.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gauging}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Thickness gauging of metal sheet",
            commonErrors: ["Choosing medical uses — question asks industrial."],
          },
        },
        {
          id: "olphys-u7-applications-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why radioisotopes used as medical tracers should have a short half-life.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tracer",
                statement:
                  "Short half-life → decays quickly → less dose to patient.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tracer must remain active long enough to be detected.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Short half-life means it decays quickly → minimal radiation dose remains.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A short half-life lets the tracer be detected during the scan but decay quickly afterwards, minimising the patient's radiation dose.",
            commonErrors: [
              "Choosing a long half-life would expose the patient longer.",
            ],
          },
        },
        {
          id: "olphys-u7-applications-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Technetium-99m has a half-life of 6 hours. What fraction of a sample remains after 24 hours?",
          figure: halfLifeGraph(
            4,
            100,
            "Tc-99m decays with a 6-hour half-life: 24 h is 4 half-lives.",
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "fraction remaining", answer: 0.0625, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Fraction = (1/2)^(t/T).",
              },
            ],
            steps: [
              {
                reasoning: "24/6 = 4 half-lives → (1/2)⁴.",
                working: "\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 0.0625 (1/16).",
                working: "= 0.0625",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.0625",
            commonErrors: [
              "Dividing 24 by 6 then stopping — must apply (1/2)^n.",
            ],
          },
        },
        {
          id: "olphys-u7-applications-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how iodine-131 is used to investigate the thyroid gland.",
          parts: [
            {
              label: "a",
              prompt: "Describe how the tracer reaches the thyroid.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe how the image is formed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Tracer",
                statement:
                  "I-131 concentrates in thyroid; gamma detected externally.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "I-131 is administered (drunk/injected) and absorbed into the bloodstream.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The thyroid naturally concentrates iodine, so tracer accumulates there.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The isotope emits gamma rays which pass out of the body.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A detector outside the neck records the gamma → image of thyroid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) I-131 absorbed by thyroid which concentrates iodine (b) emitted gamma detected externally forms image",
            commonErrors: [
              "Saying the tracer 'paints' the thyroid — it concentrates naturally.",
            ],
          },
        },
        {
          id: "olphys-u7-applications-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Carbon-14 is suitable for dating archaeological samples because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "it has a very short half-life" },
              { id: "b", text: "it is harmless" },
              {
                id: "c",
                text: "its half-life of ~5700 years matches archaeological timescales",
              },
              { id: "d", text: "it only exists in living things" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Dating",
                statement: "C-14 half-life suits archaeological timescales.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{T}_{1/2} = 5700 \\text{ y}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Its half-life of ~5700 years matches archaeological timescales",
            commonErrors: [
              "Choosing 'short half-life' — C-14 is actually long-lived.",
            ],
          },
        },
        {
          id: "olphys-u7-applications-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A radioactive tracer has a half-life of 8 days. What fraction of the original sample remains after 32 days?",
          figure: halfLifeGraph(
            4,
            100,
            "Tracer with an 8-day half-life: 32 days is 4 half-lives.",
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "fraction remaining", answer: 0.0625, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Fraction = (1/2)^(t/T).",
              },
            ],
            steps: [
              {
                reasoning: "32/8 = 4 half-lives → (1/2)⁴ = 1/16.",
                working: "\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 0.0625.",
                working: "= 0.0625",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.0625",
            commonErrors: ["Using 32/8 = 4 as the fraction instead of (1/2)⁴."],
          },
        },
        {
          id: "olphys-u7-applications-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how beta radiation is used to measure the thickness of a metal sheet in a factory.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Gauging",
                statement: "Beta attenuation depends on material thickness.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A beta source is placed on one side of the moving sheet.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Thicker sheet absorbs more beta; detector on far side measures transmitted amount.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Lower reading → thicker sheet; used for continuous quality control.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Beta source and detector on opposite sides; thicker sheet absorbs more beta → detector reading indicates thickness.",
            commonErrors: [
              "Saying gamma is used — beta is chosen because thickness affects it measurably.",
            ],
          },
        },
        {
          id: "olphys-u7-applications-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which isotope would be most suitable for a medical tracer injected into a patient?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Technetium-99m (half-life ~6 hours)" },
              { id: "b", text: "Uranium-238 (half-life 4.5 billion years)" },
              { id: "c", text: "Carbon-14 (half-life ~5700 years)" },
              { id: "d", text: "Plutonium-239 (half-life ~24 000 years)" },
            ],
            correctChoiceId: "a",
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
                reasoning: "Recall.",
                working: "\\text{short } T_{1/2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Technetium-99m (half-life ~6 hours)",
            commonErrors: [
              "Choosing long half-lives — they would irradiate the patient for years.",
            ],
          },
        },
        {
          id: "olphys-u7-applications-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "State one advantage of using gamma radiation to sterilise medical equipment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Sterilisation",
                statement: "Gamma kills microorganisms without heat damage.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gamma penetrates packaging and kills bacteria/viruses.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No high temperature needed so heat-sensitive items are safe.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gamma sterilises without heat, so even heat-sensitive equipment and sealed packaging are treated safely.",
            commonErrors: ["Saying gamma melts the equipment."],
          },
        },
        {
          id: "olphys-u7-applications-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A sample of radioactive tracer has an activity of 800 Bq. Its half-life is 3 hours. Calculate its activity after 9 hours.",
          figure: halfLifeGraph(
            4,
            800,
            "Activity 800 Bq with a 3-hour half-life falls over successive half-lives.",
          ),
          response: {
            type: "numeric",
            parts: [{ label: "activity", answer: 100, unit: "Bq" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Activity halves per half-life.",
              },
            ],
            steps: [
              {
                reasoning: "9/3 = 3 half-lives: 800 → 400 → 200 → 100.",
                working:
                  "800 \\rightarrow 400 \\rightarrow 200 \\rightarrow 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 100 Bq.",
                working: "A = 100 \\text{ Bq}",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "State with unit.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "100 Bq",
            commonErrors: ["Halving only once or twice."],
          },
        },
        {
          id: "cieolp-u7-applications-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A hospital prepares a Technetium-99m dose. The initial activity is 480 MBq and the half-life is 6 hours. (a) Calculate the activity after 12 hours. (b) Calculate the activity after 24 hours.",
          figure: halfLifeGraph(
            4,
            480,
            "Tc-99m dose: activity 480 MBq, half-life 6 h.",
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "activity after 12 h", answer: 120, unit: "MBq" },
              { label: "activity after 24 h", answer: 30, unit: "MBq" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-life",
                statement: "Activity halves every half-life.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "12 h = 2 half-lives: 480 → 240 → 120.",
                working: "480 \\rightarrow 240 \\rightarrow 120",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "24 h = 4 half-lives: 480 → 240 → 120 → 60 → 30.",
                working:
                  "480 \\rightarrow 240 \\rightarrow 120 \\rightarrow 60 \\rightarrow 30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "120 MBq after 12 h; 30 MBq after 24 h",
            commonErrors: [
              "Halving once per hour instead of per 6-hour half-life.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u7-applications-notes",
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
