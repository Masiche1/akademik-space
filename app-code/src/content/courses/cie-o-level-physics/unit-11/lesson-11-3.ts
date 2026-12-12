import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  measuringCylinderFigure,
  vacuumFlaskFigure,
} from "../figures.ts";

export const lessonp113: Lesson = {
  id: "olphys-u11-lesson-11-3",
  code: "11-3",
  title: "Required Practicals",
  goal: "I CAN describe standard physics practical investigations and their analysis.",
  standards: ["5054 11.3"],
  vocabulary: [
    {
      term: "Practical investigation",
      definition: "Structured experiment testing a hypothesis.",
    },
    {
      term: "Independent variable",
      definition: "Variable deliberately changed.",
    },
    { term: "Dependent variable", definition: "Variable measured." },
    { term: "Control variable", definition: "Variables kept constant." },
    { term: "Anomaly", definition: "Result not fitting pattern." },
    {
      term: "Systematic error",
      definition: "Consistent error shifting all results.",
    },
    { term: "Random error", definition: "Unpredictable scatter in results." },
    { term: "Fair test", definition: "Only independent variable changed." },
  ],
  concepts: [
    {
      id: "olphys-u11-practicals",
      title: "Core practical investigations",
      skill: "Describe standard physics practicals and analysis methods.",
      lesson: {
        sections: [
          {
            heading: "Ohm's law investigation",
            figure: graphFigure({
              x: [0, 12],
              y: [0, 1.2],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [2, 0.2],
                    [4, 0.4],
                    [6, 0.6],
                    [8, 0.8],
                    [10, 1.0],
                  ],
                  color: "#2563eb",
                  label: "I vs V",
                },
              ],
              caption:
                "Vary voltage, measure current through resistor. Graph I vs V → straight line through origin → R = V/I constant. Variables: V independent, I dependent, R/temp controlled.",
            }),
            body: "Vary voltage, measure current through resistor.\n\nGraph I vs V → straight line through origin → R = V/I constant.\n\nVariables: V independent, I dependent, R/temp controlled.",
          },
          {
            heading: "Density investigation",
            figure: measuringCylinderFigure({
              caption:
                "Measure mass and volume of objects. ρ = m/V. Graph m vs V → gradient = density. Use the displacement method for irregular solids.",
            }),
            body: "Measure mass and volume of objects.\n\nρ = m/V. Graph m vs V → gradient = density.\n\nUse displacement method for irregular solids.",
          },
          {
            heading: "Specific heat investigation",
            figure: vacuumFlaskFigure({
              caption:
                "Heat a known mass of material, measure temperature rise vs energy supplied. c = Q/(mΔT). Compare heating rates of different materials.",
            }),
            body: "Heat known mass, measure temp rise vs energy input.\n\nc = Q/(mΔT). Compare materials' heating rates.",
          },
        ],
        keyFormulas: [
          { name: "Density", statement: "$\\rho = \\dfrac{m}{V}$" },
          { name: "Specific heat", statement: "$c = \\dfrac{Q}{m\\Delta T}$" },
        ],
        workedExample: {
          problem:
            "In Ohm's law practical, why does graph pass through origin?",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 1.2],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [3, 0.3],
                  [6, 0.6],
                  [9, 0.9],
                  [12, 1.2],
                ],
                color: "#dc2626",
                label: "I = V/R",
              },
            ],
            points: [{ at: [0, 0], label: "origin" }],
            caption:
              "Zero voltage → zero current, so the I–V line passes through the origin.",
          }),
          solution: "Zero voltage → zero current (no EMF, no current).",
        },
      },
      questions: [
        {
          id: "olphys-u11-practicals-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an Ohm's law practical, what is plotted on axes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "V vs I" },
              { id: "b", text: "I vs V" },
              { id: "c", text: "P vs V" },
              { id: "d", text: "R vs T" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical",
                statement: "I vs V gives gradient 1/R.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "I \\text{ vs } V",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** I vs V",
            commonErrors: ["Either order acceptable if consistent."],
          },
        },
        {
          id: "olphys-u11-practicals-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How is volume of irregular solid measured?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical",
                statement: "Displacement method.",
              },
            ],
            steps: [
              { reasoning: "Water displacement.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "By water displacement — measure volume of water before and after submerging object.",
            commonErrors: ["Using ruler for irregular."],
          },
        },
        {
          id: "olphys-u11-practicals-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In density practical, what does gradient of m vs V graph represent?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Density",
                statement: "Gradient = ρ = m/V.",
              },
            ],
            steps: [
              { reasoning: "m/V = density.", marks: 1, markCode: "M" },
              { reasoning: "Gradient gives ρ.", marks: 1, markCode: "M" },
              { reasoning: "Correct interpretation.", marks: 1, markCode: "A" },
              { reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer:
              "Density (ρ) — since m = ρV, gradient of mass vs volume equals density.",
            commonErrors: ["Thinking gradient=volume."],
          },
        },
        {
          id: "olphys-u11-practicals-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe a practical investigation and its analysis.",
          parts: [
            {
              label: "a",
              prompt: "Choose and describe one practical.",
              marks: 3,
            },
            { label: "b", prompt: "Identify variables.", marks: 3 },
            { label: "c", prompt: "Describe data analysis.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical",
                statement: "Investigation design+analysis.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Valid practical chosen.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Method described.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Independent/dependent identified.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Controls stated.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Graph/calculation described.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Result interpreted.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) valid practical (b) variables (c) analysis method",
            commonErrors: ["In (b) missing control variables."],
          },
        },
        {
          id: "olphys-u11-practicals-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "In an Ohm's law investigation, the gradient of an I vs V graph is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "R" },
              { id: "b", text: "V" },
              { id: "c", text: "P" },
              { id: "d", text: "1/R" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ohm's law",
                statement: "I = V/R so gradient of I-V = 1/R.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\frac{I}{V} = \\frac{1}{R}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 1/R",
            commonErrors: ["Gradient of V vs I would be R."],
          },
        },
        {
          id: "olphys-u11-practicals-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a density investigation, the gradient of a mass vs volume graph is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "density" },
              { id: "b", text: "1/density" },
              { id: "c", text: "volume" },
              { id: "d", text: "weight" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Density",
                statement: "m = ρV → gradient = ρ.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\rho = \\frac{m}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** density",
            commonErrors: ["Interchanging axes changes interpretation."],
          },
        },
        {
          id: "olphys-u11-practicals-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The specific heat capacity formula is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "c = mΔT/Q" },
              { id: "b", text: "c = Q/(mΔT)" },
              { id: "c", text: "c = QmΔT" },
              { id: "d", text: "c = Q/V" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "c = Q/(mΔT).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "c = \\frac{Q}{m\\Delta T}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** c = Q/(mΔT)",
            commonErrors: ["Inverting the relationship."],
          },
        },
        {
          id: "olphys-u11-practicals-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The volume of an irregular solid is measured by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "weighing it" },
              { id: "b", text: "water displacement" },
              { id: "c", text: "multiplying its dimensions" },
              { id: "d", text: "measuring its length only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement:
                  "Regular solids: dimensions; irregular: displacement.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{displacement}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** water displacement",
            commonErrors: ["Dimensions only work for regular shapes."],
          },
        },
        {
          id: "olphys-u11-practicals-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The I–V graph for an ohmic resistor passes through the origin because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "zero voltage produces zero current" },
              { id: "b", text: "the resistor is broken" },
              { id: "c", text: "the ammeter reads zero always" },
              { id: "d", text: "current cannot be negative" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ohm's law",
                statement: "I = V/R; V=0 → I=0.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "I \\propto V",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** zero voltage produces zero current",
            commonErrors: ["Origin shows proportionality."],
          },
        },
        {
          id: "olphys-u11-practicals-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A resistor has voltage 6.0 V across it and current 0.50 A. Calculate its resistance.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["V", "6.0 V"],
              ["I", "0.50 A"],
              ["R = V/I", "$\\frac{6.0}{0.50}$"],
            ],
            {
              title: "Ohm's law calculation",
              caption: "$R = \\frac{V}{I}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "resistance", answer: 12, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Ohm's law", statement: "R = V/I." },
            ],
            steps: [
              {
                reasoning: "Apply R = V/I.",
                working: "R = \\frac{6.0}{0.50}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12 Ω",
            commonErrors: ["Inverting V and I."],
          },
        },
        {
          id: "olphys-u11-practicals-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A block has mass 540 g and volume 200 cm³. Calculate its density in g/cm³.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["mass m", "540 g"],
              ["volume V", "200 cm³"],
              ["ρ = m/V", "$\\frac{540}{200}$"],
            ],
            {
              title: "Density calculation",
              caption: "$\\rho = \\frac{m}{V}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "density", answer: 2.7, unit: "g/cm³" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Density", statement: "ρ = m/V." },
            ],
            steps: [
              {
                reasoning: "ρ = m/V.",
                working: "\\rho = \\frac{540}{200}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 2.7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.7 g/cm³",
            commonErrors: ["Unit confusion."],
          },
        },
        {
          id: "olphys-u11-practicals-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Energy of 4200 J is supplied to heat a 0.20 kg block through 20 K. Calculate the specific heat capacity.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Q", "4200 J"],
              ["m", "0.20 kg"],
              ["ΔT", "20 K"],
              ["c = Q/(mΔT)", "$\\frac{4200}{0.20 \\times 20}$"],
            ],
            {
              title: "Specific heat capacity",
              caption: "$c = \\frac{Q}{m\\Delta T}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "specific heat", answer: 1050, unit: "J/kg/K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "c = Q/(mΔT).",
              },
            ],
            steps: [
              {
                reasoning: "c = Q/(mΔT).",
                working: "c = \\frac{4200}{0.20 \\times 20}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 1050",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1050 J/kg/K",
            commonErrors: ["Using grams instead of kg."],
          },
        },
        {
          id: "olphys-u11-practicals-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A 12 V battery drives a current of 2.0 A through a resistor. Calculate the power dissipated.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["V", "12 V"],
              ["I", "2.0 A"],
              ["P = VI", "$12 \\times 2.0$"],
            ],
            {
              title: "Electrical power",
              caption: "$P = VI$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "power", answer: 24, unit: "W" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = VI." },
            ],
            steps: [
              {
                reasoning: "P = VI.",
                working: "P = 12 \\times 2.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "24 W",
            commonErrors: ["Using I²R incorrectly."],
          },
        },
        {
          id: "olphys-u11-practicals-q14",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe the method for investigating Ohm's law.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ohm's law",
                statement: "Vary V, measure I, graph I-V → R constant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Set up circuit with variable voltage supply, ammeter, voltmeter, resistor.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vary voltage, record current and voltage pairs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Take repeat readings and keep temperature constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Plot I vs V — straight line through origin gives R.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Vary the supply voltage, measure current through and voltage across the resistor, repeat readings, then plot I against V — a straight line through the origin confirms Ohm's law and gives R.",
            commonErrors: ["Not controlling temperature."],
          },
        },
        {
          id: "olphys-u11-practicals-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe sources of error in a density practical and how to reduce them.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Density practical",
                statement: "Parallax, bubbles, resolution, units.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Parallax reading the balance or scale — read at eye level.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Air bubbles in displacement — ensure object fully submerged, tap to remove.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Instrument resolution — use vernier/micrometer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Unit conversion errors — convert cm³ to m³ carefully.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Reduce parallax by eye-level reading, remove air bubbles for accurate displacement, use fine-resolution instruments, and convert units carefully — repeats improve reliability.",
            commonErrors: ["Not linking fixes to specific errors."],
          },
        },
        {
          id: "olphys-u11-practicals-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe a core practical investigation and its analysis.",
          parts: [
            {
              label: "a",
              prompt: "Choose and describe the practical.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Identify variables and analysis method.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Interpret the result and suggest improvement.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical investigation",
                statement: "Method + variables + analysis.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Choose one: Ohm's law, density, or specific heat.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Describe apparatus and procedure briefly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Identify IV, DV and control variables.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Describe graph or calculation used.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Interpret gradient/result against theory.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Suggest one improvement or error source.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) valid practical described (b) variables identified, analysis via graph/calculation (c) result interpreted, improvement suggested",
            commonErrors: ["Missing variable identification or analysis."],
          },
        },
      ],
    },
    {
      id: "olphys-u11-error-analysis",
      title: "Errors and evaluation",
      skill: "Identify error types and evaluate experimental validity.",
      lesson: {
        sections: [
          {
            heading: "Error types",
            figure: compareTables(
              {
                title: "Systematic error",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Pattern", "every reading shifted the same way"],
                  ["Examples", "zero error, calibration fault"],
                  ["Fix", "calibrate instrument, check zero"],
                ],
                strongRows: [],
              },
              {
                title: "Random error",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Pattern", "unpredictable scatter"],
                  ["Examples", "parallax, reaction time, resolution"],
                  ["Fix", "repeat and average"],
                ],
                strongRows: [],
              },
              {
                caption:
                  "Systematic = consistent shift; random = unpredictable scatter; human and instrument errors contribute to both.",
              },
            ),
            body: "- **Systematic**: consistent shift (zero error, calibration)\n- **Random**: unpredictable scatter\n- **Human**: parallax, reaction time\n- **Instrument**: resolution limits",
          },
          {
            heading: "Evaluation",
            figure: acctTable(
              ["Question", "What it checks"],
              [
                ["Reliable?", "do repeats agree with each other?"],
                ["Valid?", "did we measure what we intended fairly?"],
                ["Accurate?", "are results close to the true value?"],
                [
                  "Improve by",
                  "more repeats, better instruments, control variables",
                ],
              ],
              {
                title: "Evaluating an experiment",
                caption:
                  "Assess reliability (repeats agree?), validity (measured what intended?), accuracy (close to true?). Improve: more repeats, better instruments, control variables.",
              },
            ),
            body: "Assess: reliability (repeats agree?), validity (measured what intended?), accuracy (close to true?).\n\nImprove: more repeats, better instruments, control variables.",
          },
          {
            heading: "Anomalies",
            figure: graphFigure({
              x: [0, 6],
              y: [0, 6],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [1, 1.1],
                    [2, 1.9],
                    [3, 5.4],
                    [4, 3.2],
                    [5, 4.8],
                    [6, 6.0],
                  ],
                  color: "#2563eb",
                  label: "data",
                },
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [6, 6],
                  ],
                  color: "#dc2626",
                  label: "trend",
                },
              ],
              points: [{ at: [3, 5.4], label: "anomaly" }],
              caption:
                "Results not fitting trend — repeat measurement; if persists, investigate cause (equipment fault, misreading).",
            }),
            body: "Results not fitting trend — repeat measurement; if persists, investigate cause (equipment fault, misreading).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "All readings 0.2 cm too high — what error?",
          figure: acctTable(
            ["Reading", "Expected", "Actual"],
            [
              ["1", "5.0 cm", "5.2 cm"],
              ["2", "6.0 cm", "6.2 cm"],
              ["3", "7.0 cm", "7.2 cm"],
            ],
            {
              title: "Every reading shifted",
              caption:
                "A constant +0.2 cm offset in every reading indicates a systematic error (e.g. zero error).",
            },
          ),
          solution: "Systematic error — likely zero error on instrument.",
        },
      },
      questions: [
        {
          id: "olphys-u11-error-analysis-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a systematic error?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Random scatter" },
              { id: "b", text: "No error" },
              { id: "c", text: "Consistent shift in all readings" },
              { id: "d", text: "Human mistake" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Systematic",
                statement: "Consistent shift.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{consistent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Consistent shift in all readings",
            commonErrors: ["Confusing with random."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can systematic errors be reduced?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Errors",
                statement: "Calibration/zero check.",
              },
            ],
            steps: [
              { reasoning: "Calibrate/zero check.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Calibrate instruments, check for zero error, use standard references.",
            commonErrors: ["Repeating won't fix systematic."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between random and systematic errors with examples.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Errors",
                statement: "Random=scatter; systematic=shift.",
              },
            ],
            steps: [
              { reasoning: "Random: unpredictable.", marks: 1, markCode: "M" },
              { reasoning: "Systematic: consistent.", marks: 1, markCode: "M" },
              { reasoning: "Examples given.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Random errors scatter unpredictably (reaction time); systematic errors shift all readings consistently (zero error, miscalibration).",
            commonErrors: ["Not giving examples."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Evaluate an experiment's reliability and validity.",
          parts: [
            { label: "a", prompt: "Define reliability.", marks: 3 },
            { label: "b", prompt: "Define validity.", marks: 3 },
            { label: "c", prompt: "Suggest improvements.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaluation",
                statement: "Reliability=repeats; validity=measures intended.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Repeatability.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Consistent results.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Measuring intended.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Fair test.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "More repeats.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Better instruments.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) repeatable results (b) measures intended (c) improvements",
            commonErrors: ["Swapping reliability/validity."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A zero error means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the instrument gives a non-zero reading when there is no input",
              },
              { id: "b", text: "the scale has no zero" },
              { id: "c", text: "the instrument reads zero correctly" },
              { id: "d", text: "the reading is always zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Zero error",
                statement: "Non-zero reading at zero input.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{zero error}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** the instrument gives a non-zero reading when there is no input",
            commonErrors: ["It is a systematic offset."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "An example of a human error is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "random scatter from electronics" },
              { id: "b", text: "instrument resolution" },
              { id: "c", text: "parallax when reading a scale" },
              { id: "d", text: "zero error" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Human error",
                statement: "Parallax, reaction time, misreading.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{parallax}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** parallax when reading a scale",
            commonErrors: ["Instrument faults are not human errors."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Reliability refers to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "consistency of repeated results" },
              { id: "b", text: "closeness to true value" },
              { id: "c", text: "number of readings" },
              { id: "d", text: "size of uncertainty" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reliability",
                statement: "Repeatability/consistency.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{reliable = consistent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** consistency of repeated results",
            commonErrors: [
              "Accuracy is closeness to true; reliability is consistency.",
            ],
          },
        },
        {
          id: "olphys-u11-error-analysis-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Validity means...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "data is precise" },
              { id: "b", text: "results are repeatable" },
              { id: "c", text: "all errors are zero" },
              {
                id: "d",
                text: "the experiment measured what it was intended to measure",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Validity",
                statement: "Measures the intended quantity under fair test.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{validity = intended measure}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** the experiment measured what it was intended to measure",
            commonErrors: ["Reliability ≠ validity."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A result that does not fit the trend should be...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "repeated; if it persists, its cause investigated",
              },
              { id: "b", text: "used to change the axes" },
              { id: "c", text: "averaged in anyway" },
              { id: "d", text: "deleted without comment" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Anomalies",
                statement: "Check and investigate anomalies.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{anomaly}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** repeated; if it persists, its cause investigated",
            commonErrors: ["Anomalies may reveal real effects or faults."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Five time readings are 4.9, 5.1, 5.0, 4.8 and 5.2 s. Calculate the mean.",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4", "5"],
            [["Time (s)", "4.9", "5.1", "5.0", "4.8", "5.2"]],
            {
              title: "Repeated time readings",
              caption: "Mean $= \\frac{\\text{sum}}{5}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "mean", answer: 5.0, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mean",
                statement: "Mean = sum/count.",
              },
            ],
            steps: [
              {
                reasoning: "Sum = 25.0 s.",
                working: "4.9 + 5.1 + 5.0 + 4.8 + 5.2 = 25.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 5.",
                working: "25.0 \\div 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 5.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5.0 s",
            commonErrors: ["Arithmetic error."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Repeated length readings range from 2.10 cm to 2.30 cm. Calculate the uncertainty as half the range.",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["minimum", "2.10 cm"],
              ["maximum", "2.30 cm"],
              ["range", "0.20 cm"],
              ["uncertainty", "±0.10 cm"],
            ],
            {
              title: "Uncertainty from repeats",
              caption: "Uncertainty $= \\frac{\\text{max} - \\text{min}}{2}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "uncertainty", answer: 0.1, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "Uncertainty = half range for repeats.",
              },
            ],
            steps: [
              {
                reasoning: "Half range = (max-min)/2.",
                working: "\\frac{2.30 - 2.10}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 0.10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "±0.10 cm",
            commonErrors: ["Quoting the full range."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An instrument's readings average 10.4 when the true value is 10.0. Calculate the size of the systematic error.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["measured mean", "10.4"],
              ["true value", "10.0"],
              ["systematic error", "10.4 − 10.0"],
            ],
            {
              title: "Systematic error",
              caption:
                "Systematic error $= $ measured $-$ true value (a consistent offset).",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "error", answer: 0.4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Systematic error",
                statement: "Consistent offset = mean - true.",
              },
            ],
            steps: [
              {
                reasoning: "Error = reading - true value.",
                working: "10.4 - 10.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= +0.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "+0.4 (readings 0.4 too high)",
            commonErrors: ["Giving magnitude without direction."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Counts of particle movements are 3.4, 3.6, 3.5, 3.7. Calculate the uncertainty as half the range.",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4"],
            [["Count", "3.4", "3.6", "3.5", "3.7"]],
            {
              title: "Repeated counts",
              caption:
                "Uncertainty $= \\frac{\\text{max}-\\text{min}}{2} = \\frac{3.7-3.4}{2}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "uncertainty", answer: 0.15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "Half range for repeated readings.",
              },
            ],
            steps: [
              {
                reasoning: "Half range = (3.7 - 3.4)/2.",
                working: "\\frac{0.3}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 0.15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "±0.15",
            commonErrors: ["Using the full range 0.3."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give one example each of a random and a systematic error, and state how each affects results.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Error types",
                statement: "Random = scatter; systematic = shift.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Random: reaction time, parallax — unpredictable scatter.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Systematic: zero error, miscalibration — consistent offset.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Random reduced by averaging; systematic by calibration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Random error (e.g., reaction time) scatters readings unpredictably and is reduced by averaging; systematic error (e.g., zero error) shifts all readings consistently and needs calibration.",
            commonErrors: ["Not giving examples."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how to improve the validity of an experiment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Validity",
                statement: "Fair test + correct measurement + no bias.",
              },
            ],
            steps: [
              {
                reasoning: "Ensure a fair test — only the IV changes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Measure the intended quantity with suitable instruments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Eliminate systematic errors via calibration/zero checks and control extraneous variables.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Validity improves by keeping it a fair test (only IV changes), measuring the intended quantity properly, calibrating instruments, and controlling extraneous variables.",
            commonErrors: ["Confusing validity with reliability."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Evaluate an experiment's reliability and validity.",
          parts: [
            { label: "a", prompt: "Define and assess reliability.", marks: 2 },
            { label: "b", prompt: "Define and assess validity.", marks: 2 },
            { label: "c", prompt: "Suggest improvements.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaluation",
                statement:
                  "Reliability = consistency; validity = intended measure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reliability: do repeats agree / is it consistent?",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "High reliability = small spread of repeats.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Validity: did it measure what was intended under fair test?",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Systematic errors reduce validity even if reliable.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Improvements: more repeats, better instruments, tighter controls.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State conclusion on trustworthiness.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) reliability = consistency of repeats (b) validity = measuring intended quantity fairly (c) improve via repeats, instruments, controls",
            commonErrors: ["Swapping reliability and validity."],
          },
        },
        {
          id: "olphys-u11-error-analysis-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student measures the current through a resistor six times: 0.48, 0.50, 0.52, 0.49, 0.51, 0.50 A. (a) Calculate the mean current. (b) Calculate the uncertainty as half the range. (c) State the final result with its uncertainty.",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4", "5", "6"],
            [["Current (A)", "0.48", "0.50", "0.52", "0.49", "0.51", "0.50"]],
            {
              title: "Current readings",
              caption:
                "Mean $= \\frac{\\text{sum}}{6}$; uncertainty $= \\frac{\\text{max}-\\text{min}}{2}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "mean current", answer: 0.5, unit: "A" },
              { label: "uncertainty", answer: 0.02, unit: "A" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mean",
                statement: "Mean = sum of readings / number of readings.",
              },
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "Uncertainty = half the range for repeats.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sum = 0.48 + 0.50 + 0.52 + 0.49 + 0.51 + 0.50 = 3.00; mean = 3.00/6 = 0.50 A.",
                working:
                  "\\frac{0.48 + 0.50 + 0.52 + 0.49 + 0.51 + 0.50}{6} = 0.50",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Range = 0.52 − 0.48 = 0.04 A; uncertainty = 0.04/2 = 0.02 A.",
                working: "\\frac{0.52 - 0.48}{2} = 0.02",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Report as 0.50 ± 0.02 A.",
                working: "0.50 \\pm 0.02 \\text{ A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.50 A (b) ±0.02 A (c) 0.50 ± 0.02 A",
            commonErrors: [
              "Quoting the full range instead of half the range.",
              "Forgetting to include the unit.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u11-practical-notes",
      title: "Practical skills and errors — revision notes",
      summary: "Practical investigations, error types, evaluation.",
      sections: [
        {
          heading: "Key facts",
          body: "Variables: independent/dependent/control. Systematic=shift, random=scatter. Reliability=repeats, validity=intended measure.",
        },
        {
          heading: "Exam technique",
          body: "- Fair test: only IV changes.\n- Graph gradient often = physical quantity.\n- Always evaluate errors.",
        },
      ],
    },
  ],
};
