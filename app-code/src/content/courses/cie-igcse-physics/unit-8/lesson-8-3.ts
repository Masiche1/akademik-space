import type { Lesson } from "../../../types.ts";
import {
  expansionFigure,
  labeledFigure,
  thermometerFigure,
  vacuumFlaskFigure,
} from "../figures.ts";

export const lessonp83: Lesson = {
  id: "ciep-u8-lesson-8-3",
  code: "8-3",
  title: "Thermal Expansion and Insulation",
  goal: "I CAN explain thermal expansion and describe insulation methods.",
  standards: ["0655 8.3"],
  vocabulary: [
    { term: "Thermal expansion", definition: "Materials expand when heated." },
    {
      term: "Linear expansion",
      definition: "Length increase with temperature.",
    },
    {
      term: "Expansion gap",
      definition: "Space left for thermal expansion (bridges).",
    },
    {
      term: "Bimetallic strip",
      definition: "Two metals bonded — bends when heated.",
    },
    {
      term: "Insulation",
      definition: "Reducing heat transfer to/from object.",
    },
    {
      term: "Vacuum flask",
      definition: "Insulated container minimizing all heat transfer.",
    },
    { term: "Conductor", definition: "Material allowing easy heat flow." },
    { term: "Insulator", definition: "Material resisting heat flow." },
  ],
  concepts: [
    {
      id: "ciep-u8-expansion",
      title: "Thermal expansion",
      skill: "Explain expansion and its applications/problems.",
      lesson: {
        sections: [
          {
            heading: "Expansion",
            figure: expansionFigure({
              caption:
                "Heating makes particles vibrate more — the average separation grows and the material expands.",
            }),
            body: "Heating → particles vibrate more → average spacing increases → expansion.\n\n- Solids: linear expansion\n- Liquids/gases: volume expansion\n- Metals expand most",
          },
          {
            heading: "Applications",
            figure: labeledFigure({
              width: 460,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 80,
                  y: 70,
                  w: 300,
                  h: 26,
                  rx: 4,
                  fill: "#cbd5e1",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 82,
                  y: 74,
                  w: 296,
                  h: 18,
                  rx: 3,
                  fill: "#f59e0b",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "rect",
                  x: 82,
                  y: 60,
                  w: 296,
                  h: 14,
                  rx: 3,
                  fill: "#64748b",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "circle",
                  cx: 380,
                  cy: 140,
                  r: 22,
                  fill: "url(#g-cyan)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 360 130 q 8 -6 16 0 q 8 6 16 0",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                  fill: "none",
                },
              ],
              labels: [
                {
                  text: "metal A — expands more",
                  at: [230, 50],
                  target: [230, 60],
                  anchor: "middle",
                },
                {
                  text: "metal B — expands less",
                  at: [230, 115],
                  target: [230, 93],
                  anchor: "middle",
                },
                { text: "bends toward B", at: [415, 160], target: [395, 155] },
              ],
              caption:
                "A bimetallic strip bends toward the metal that expands less — used in thermostats and fire alarms.",
            }),
            body: "- Bimetallic strips: thermostats, fire alarms\n- Expansion joints in bridges/buildings\n- Thermometers (mercury/alcohol expand)",
          },
          {
            heading: "Problems",
            figure: labeledFigure({
              width: 460,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 60,
                  y: 80,
                  w: 140,
                  h: 45,
                  rx: 4,
                  fill: "#94a3b8",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 280,
                  y: 80,
                  w: 140,
                  h: 45,
                  rx: 4,
                  fill: "#94a3b8",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 215,
                  y: 92,
                  w: 30,
                  h: 21,
                  fill: "#fef3c7",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "line",
                  x1: 60,
                  y1: 140,
                  x2: 60,
                  y2: 160,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "line",
                  x1: 420,
                  y1: 140,
                  x2: 420,
                  y2: 160,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "line",
                  x1: 75,
                  y1: 160,
                  x2: 405,
                  y2: 160,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
              ],
              labels: [
                {
                  text: "bridge section",
                  at: [130, 60],
                  target: [130, 80],
                  anchor: "middle",
                },
                {
                  text: "expansion gap",
                  at: [230, 145],
                  target: [230, 113],
                  anchor: "middle",
                },
                {
                  text: "expansion in hot weather →",
                  at: [230, 185],
                  target: [130, 103],
                  anchor: "middle",
                },
              ],
              caption:
                "Expansion gaps let the structure grow in hot weather without buckling.",
            }),
            body: "Unchecked expansion → buckling, cracks, broken rails.\n\nSolutions: expansion gaps, flexible joints, correct material choice.",
          },
        ],
        keyFormulas: [
          { name: "Expansion", statement: "$\\Delta L = \\alpha L \\Delta T$" },
        ],
        workedExample: {
          problem: "Why do bridges have gaps?",
          figure: labeledFigure({
            width: 460,
            height: 200,
            shapes: [
              {
                t: "rect",
                x: 60,
                y: 80,
                w: 140,
                h: 45,
                rx: 4,
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 280,
                y: 80,
                w: 140,
                h: 45,
                rx: 4,
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 215,
                y: 92,
                w: 30,
                h: 21,
                fill: "#fef3c7",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
            ],
            labels: [
              {
                text: "expansion gap absorbs growth",
                at: [230, 140],
                target: [230, 113],
                anchor: "middle",
              },
              {
                text: "no gap → buckling",
                at: [350, 55],
                target: [350, 80],
                anchor: "middle",
              },
            ],
            caption:
              "Gaps between bridge sections let the metal expand safely in summer heat.",
          }),
          solution: "Allow for thermal expansion in summer — prevent buckling.",
        },
      },
      questions: [
        {
          id: "ciep-u8-expansion-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to most materials when heated?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No change" },
              { id: "b", text: "Contract" },
              { id: "c", text: "Expand" },
              { id: "d", text: "Melt" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion",
                statement: "Heat → expand.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{expand}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Expand",
            commonErrors: ["Water ice anomaly exception."],
          },
        },
        {
          id: "ciep-u8-expansion-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a bimetallic strip used for?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bimetal",
                statement: "Thermostats/alarms.",
              },
            ],
            steps: [
              { reasoning: "Bends when heated.", marks: 1, markCode: "M" },
              { reasoning: "Used in thermostats.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Two metals with different expansion rates — bends when heated, used in thermostats and fire alarms.",
            commonErrors: ["Not explaining mechanism."],
          },
        },
        {
          id: "ciep-u8-expansion-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why expansion gaps are needed in bridges.",
          figure: labeledFigure({
            width: 460,
            height: 200,
            shapes: [
              {
                t: "rect",
                x: 60,
                y: 80,
                w: 140,
                h: 45,
                rx: 4,
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 280,
                y: 80,
                w: 140,
                h: 45,
                rx: 4,
                fill: "#94a3b8",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 215,
                y: 92,
                w: 30,
                h: 21,
                fill: "#fef3c7",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
            ],
            labels: [
              {
                text: "expansion gap",
                at: [230, 140],
                target: [230, 113],
                anchor: "middle",
              },
              {
                text: "bridge expands in heat",
                at: [130, 55],
                target: [130, 80],
                anchor: "middle",
              },
            ],
            caption:
              "Gaps between bridge sections allow thermal expansion without buckling.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion",
                statement: "Allow expansion without stress.",
              },
            ],
            steps: [
              { reasoning: "Bridge expands in heat.", marks: 1, markCode: "M" },
              { reasoning: "Gap prevents buckling.", marks: 1, markCode: "M" },
              { reasoning: "Safety reason.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Bridges expand when heated — expansion gaps allow this without causing buckling or structural damage.",
            commonErrors: ["Not mentioning safety."],
          },
        },
        {
          id: "ciep-u8-expansion-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain thermal expansion and applications.",
          parts: [
            { label: "a", prompt: "Why materials expand.", marks: 3 },
            { label: "b", prompt: "Bimetallic strip.", marks: 3 },
            {
              label: "c",
              prompt: "Expansion problems and solutions.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion",
                statement:
                  "Particle spacing increases; bimetal bends; gaps needed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Particles vibrate more.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Average spacing increases.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Two metals different rates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Bends on heating.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Applications.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Buckling/cracks.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Gaps/flexible joints.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) particle spacing (b) bimetal bends (c) gaps prevent buckling",
            commonErrors: ["In (b) wrong bend direction."],
          },
        },
        {
          id: "ciep-u8-expansion-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Most solids expand when heated because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Average particle spacing increases" },
              { id: "b", text: "Particles move closer together" },
              { id: "c", text: "Mass increases" },
              { id: "d", text: "Bonds break completely" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion",
                statement: "Heating increases average particle spacing.",
              },
            ],
            steps: [
              {
                reasoning: "Recall expansion mechanism.",
                working: "\\text{spacing increases}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Average particle spacing increases",
            commonErrors: ["Thinking particles are created during heating."],
          },
        },
        {
          id: "ciep-u8-expansion-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 2.0 m metal bar has linear expansion coefficient $1.2 \\times 10^{-5}$ /K. Calculate its expansion when heated by 50 K.",
          response: {
            type: "numeric",
            parts: [{ label: "Expansion", answer: 1.2, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "$\\Delta L = \\alpha L\\Delta T$",
              },
            ],
            steps: [
              {
                reasoning: "Use $\\Delta L = \\alpha L\\Delta T$.",
                working:
                  "\\Delta L = 1.2 \\times 10^{-5} \\times 2.0 \\times 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate in metres.",
                working: "\\Delta L = 1.2 \\times 10^{-3}\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to millimetres.",
                working: "\\Delta L = 1.2\\ \\text{mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.2$ mm",
            commonErrors: ["Forgetting to convert metres to millimetres."],
          },
        },
        {
          id: "ciep-u8-expansion-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A bimetallic strip bends when heated because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The two metals expand by different amounts" },
              { id: "b", text: "Magnetism increases" },
              { id: "c", text: "Both metals expand equally" },
              { id: "d", text: "The strip melts" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bimetallic strip",
                statement: "Different expansion rates cause bending.",
              },
            ],
            steps: [
              {
                reasoning: "Recall bimetal mechanism.",
                working: "\\text{different expansion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The two metals expand by different amounts",
            commonErrors: ["Thinking both metals expand identically."],
          },
        },
        {
          id: "ciep-u8-expansion-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 5.0 m railway track has linear expansion coefficient $2.0 \\times 10^{-5}$ /K. Calculate its expansion for a temperature rise of 40 K.",
          response: {
            type: "numeric",
            parts: [{ label: "Expansion", answer: 4, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "$\\Delta L = \\alpha L\\Delta T$",
              },
            ],
            steps: [
              {
                reasoning: "Use $\\Delta L = \\alpha L\\Delta T$.",
                working:
                  "\\Delta L = 2.0 \\times 10^{-5} \\times 5.0 \\times 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate in metres.",
                working: "\\Delta L = 4.0 \\times 10^{-3}\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to millimetres.",
                working: "\\Delta L = 4\\ \\text{mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$ mm",
            commonErrors: ["Forgetting unit conversion to mm."],
          },
        },
        {
          id: "ciep-u8-expansion-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Expansion gaps in bridges are needed to prevent:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Traffic noise" },
              { id: "b", text: "Buckling and structural damage" },
              { id: "c", text: "Rain damage" },
              { id: "d", text: "Cooling" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Expansion gaps",
                statement: "Allow expansion without stress.",
              },
            ],
            steps: [
              {
                reasoning: "Recall purpose of gaps.",
                working: "\\text{prevent buckling}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Buckling and structural damage",
            commonErrors: ["Thinking gaps are for decoration."],
          },
        },
        {
          id: "ciep-u8-expansion-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which material generally expands the most for the same temperature rise?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Glass" },
              { id: "b", text: "Ceramic" },
              { id: "c", text: "Diamond" },
              { id: "d", text: "Metal" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Expansion",
                statement: "Metals generally expand most.",
              },
            ],
            steps: [
              {
                reasoning: "Recall relative expansion.",
                working: "\\text{metals expand most}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Metal",
            commonErrors: ["Thinking all materials expand equally."],
          },
        },
        {
          id: "ciep-u8-expansion-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 1.0 m rod with expansion coefficient $1.0 \\times 10^{-5}$ /K expands by 1.0 mm. Calculate the temperature rise.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature rise", answer: 100, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "$\\Delta T = \\Delta L/(\\alpha L)$",
              },
            ],
            steps: [
              {
                reasoning: "Convert 1.0 mm to 0.001 m.",
                working: "\\Delta L = 0.001\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $\\Delta T = \\Delta L/(\\alpha L)$.",
                working: "\\Delta T = 0.001/(1.0 \\times 10^{-5} \\times 1.0)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the temperature rise.",
                working: "\\Delta T = 100\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100$ K",
            commonErrors: ["Forgetting to convert mm to metres."],
          },
        },
        {
          id: "ciep-u8-expansion-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Mercury or alcohol in a thermometer rises when heated because the liquid:",
          figure: thermometerFigure({
            caption:
              "The liquid expands more than the glass tube, so its level rises as temperature increases.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Contracts" },
              { id: "b", text: "Freezes" },
              { id: "c", text: "Evaporates" },
              { id: "d", text: "Expands more than the glass" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Thermometer",
                statement: "Liquid expands more than glass.",
              },
            ],
            steps: [
              {
                reasoning: "Recall thermometer operation.",
                working: "\\text{liquid expands more}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Expands more than the glass",
            commonErrors: ["Thinking the glass expands more than the liquid."],
          },
        },
        {
          id: "ciep-u8-expansion-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Two metal strips expand by 2 mm and 4 mm for the same heating. By what factor does the second strip expand more than the first?",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Expansion",
                statement: "Expansion depends on material coefficient.",
              },
            ],
            steps: [
              {
                reasoning: "Divide second expansion by first.",
                working: "4/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: ["Subtracting expansions instead of finding ratio."],
          },
        },
        {
          id: "ciep-u8-expansion-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is an application of thermal expansion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A concave lens" },
              { id: "b", text: "Double glazing" },
              { id: "c", text: "A bimetallic thermostat" },
              { id: "d", text: "A vacuum flask" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Expansion applications",
                statement: "Thermostats, gaps, thermometers.",
              },
            ],
            steps: [
              {
                reasoning: "Recall an expansion application.",
                working: "\\text{thermostat}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** A bimetallic thermostat",
            commonErrors: ["Choosing an insulation device."],
          },
        },
        {
          id: "ciep-u8-expansion-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 3.0 m copper bar expands by 1.8 mm when heated. Calculate its new length.",
          response: {
            type: "numeric",
            parts: [{ label: "New length", answer: 3001.8, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "$L_{new} = L + \\Delta L$",
              },
            ],
            steps: [
              {
                reasoning: "Convert original length to mm.",
                working: "3.0\\ \\text{m} = 3000\\ \\text{mm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add expansion.",
                working: "3000 + 1.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State new length.",
                working: "3001.8\\ \\text{mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3001.8$ mm",
            commonErrors: ["Adding metres and millimetres directly."],
          },
        },
        {
          id: "ciep-u8-expansion-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Explain thermal expansion, bimetallic strips and expansion gaps.",
          parts: [
            {
              label: "a",
              prompt: "Explain why solids expand when heated.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe how a bimetallic strip works.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why expansion gaps are used in structures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion",
                statement:
                  "Particle spacing increases; bimetal bends; gaps prevent stress.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Heating makes particles vibrate more.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Average spacing increases so length increases.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Two metals expand by different amounts.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "The strip bends toward the metal expanding less.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Structures expand in hot weather.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Gaps prevent buckling and structural damage.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) particle spacing increases (b) different expansion bends strip (c) gaps prevent buckling",
            commonErrors: [
              "Forgetting expansion depends on temperature change.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u8-insulation",
      title: "Insulation and applications",
      skill: "Describe insulation methods and vacuum flask design.",
      lesson: {
        sections: [
          {
            heading: "Insulation types",
            figure: labeledFigure({
              width: 460,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 60,
                  y: 60,
                  w: 120,
                  h: 80,
                  rx: 6,
                  fill: "url(#g-slate)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "circle",
                  cx: 90,
                  cy: 85,
                  r: 12,
                  fill: "#e2e8f0",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "circle",
                  cx: 135,
                  cy: 85,
                  r: 12,
                  fill: "#e2e8f0",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "circle",
                  cx: 112,
                  cy: 112,
                  r: 12,
                  fill: "#e2e8f0",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "circle",
                  cx: 90,
                  cy: 115,
                  r: 8,
                  fill: "#e2e8f0",
                  stroke: "#334155",
                  strokeWidth: 1.2,
                },
                {
                  t: "circle",
                  cx: 135,
                  cy: 115,
                  r: 8,
                  fill: "#e2e8f0",
                  stroke: "#334155",
                  strokeWidth: 1.2,
                },
                {
                  t: "rect",
                  x: 220,
                  y: 60,
                  w: 100,
                  h: 80,
                  rx: 6,
                  fill: "#f8fafc",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 225 130 q 10 -20 20 0 q 10 20 20 0 q 10 -20 20 0 q 10 20 20 0 q 10 -20 15 0",
                  stroke: "#94a3b8",
                  strokeWidth: 3,
                  fill: "none",
                },
                {
                  t: "line",
                  x1: 350,
                  y1: 70,
                  x2: 430,
                  y2: 130,
                  stroke: "#dc2626",
                  strokeWidth: 2.5,
                },
                {
                  t: "path",
                  d: "M 348 62 l 6 12 M 356 56 l 4 14",
                  stroke: "#dc2626",
                  strokeWidth: 2,
                },
                {
                  t: "line",
                  x1: 350,
                  y1: 140,
                  x2: 430,
                  y2: 80,
                  stroke: "#dc2626",
                  strokeWidth: 2.5,
                },
              ],
              labels: [
                {
                  text: "fibreglass — traps air",
                  at: [120, 160],
                  target: [120, 142],
                  anchor: "middle",
                },
                {
                  text: "shiny surface — reflects radiation",
                  at: [270, 160],
                  target: [270, 142],
                  anchor: "middle",
                },
                {
                  text: "vacuum gap — no particles",
                  at: [390, 160],
                  target: [390, 142],
                  anchor: "middle",
                },
              ],
              caption:
                "Insulation works by trapping air, reflecting radiation, or removing particles entirely.",
            }),
            body: "- **Fibreglass/foam**: traps air → reduces conduction\n- **Reflective surfaces**: shiny surfaces reduce radiation\n- **Vacuum**: eliminates conduction and convection",
          },
          {
            heading: "Vacuum flask",
            figure: vacuumFlaskFigure({
              caption:
                "Double-walled glass with a vacuum gap stops conduction and convection; silvered surfaces reflect radiation.",
            }),
            body: "Double-walled glass with vacuum between:\n- Vacuum stops conduction/convection\n- Silvered surfaces reflect radiation\n- Cork/plastic stopper reduces conduction\n\nKeeps drinks hot or cold.",
          },
          {
            heading: "Building insulation",
            figure: labeledFigure({
              width: 460,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 80,
                  y: 60,
                  w: 26,
                  h: 80,
                  fill: "#93c5fd",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 150,
                  y: 60,
                  w: 160,
                  h: 80,
                  fill: "#e0f2fe",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "rect",
                  x: 334,
                  y: 60,
                  w: 26,
                  h: 80,
                  fill: "#93c5fd",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 196,
                  y: 60,
                  w: 12,
                  h: 80,
                  fill: "#cbd5e1",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
                {
                  t: "rect",
                  x: 322,
                  y: 60,
                  w: 12,
                  h: 80,
                  fill: "#cbd5e1",
                  stroke: "#334155",
                  strokeWidth: 1.5,
                },
              ],
              labels: [
                {
                  text: "glass pane",
                  at: [93, 160],
                  target: [93, 143],
                  anchor: "middle",
                },
                {
                  text: "air gap — poor conductor",
                  at: [230, 110],
                  target: [230, 100],
                  anchor: "middle",
                },
                {
                  text: "glass pane",
                  at: [347, 160],
                  target: [347, 143],
                  anchor: "middle",
                },
                {
                  text: "double glazing",
                  at: [230, 50],
                  target: [230, 60],
                  anchor: "middle",
                },
              ],
              caption:
                "Double glazing traps a layer of still air — a poor conductor — between two panes of glass.",
            }),
            body: "- Loft/wall insulation: fibreglass\n- Double glazing: air gap reduces conduction\n- Draught excluders: reduce convection",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does vacuum flask have silvered surfaces?",
          figure: vacuumFlaskFigure({
            caption:
              "Silvered surfaces face inward and reflect infrared radiation back into the drink.",
          }),
          solution:
            "Reflects infrared radiation — prevents heat loss by radiation.",
        },
      },
      questions: [
        {
          id: "ciep-u8-insulation-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does a vacuum flask use to prevent heat transfer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Water" },
              { id: "b", text: "Vacuum" },
              { id: "c", text: "Air" },
              { id: "d", text: "Conductor" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Flask",
                statement: "Vacuum prevents conduction/convection.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{vacuum}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Vacuum",
            commonErrors: ["Air conducts too much."],
          },
        },
        {
          id: "ciep-u8-insulation-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why are silvered surfaces used in vacuum flasks?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Flask",
                statement: "Reflects radiation.",
              },
            ],
            steps: [
              { reasoning: "Reflects IR.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Silvered surfaces reflect infrared radiation, preventing heat loss by radiation.",
            commonErrors: ["Not linking to radiation."],
          },
        },
        {
          id: "ciep-u8-insulation-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how double glazing reduces heat loss.",
          figure: labeledFigure({
            width: 460,
            height: 200,
            shapes: [
              {
                t: "rect",
                x: 80,
                y: 60,
                w: 26,
                h: 80,
                fill: "#93c5fd",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 150,
                y: 60,
                w: 160,
                h: 80,
                fill: "#e0f2fe",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 334,
                y: 60,
                w: 26,
                h: 80,
                fill: "#93c5fd",
                stroke: "#334155",
                strokeWidth: 2,
              },
            ],
            labels: [
              {
                text: "glass pane",
                at: [93, 160],
                target: [93, 143],
                anchor: "middle",
              },
              {
                text: "trapped air layer",
                at: [230, 105],
                target: [230, 100],
                anchor: "middle",
              },
              {
                text: "glass pane",
                at: [347, 160],
                target: [347, 143],
                anchor: "middle",
              },
            ],
            caption: "Two panes with a layer of still air between them.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Glazing",
                statement: "Air gap reduces conduction.",
              },
            ],
            steps: [
              { reasoning: "Two panes with air gap.", marks: 1, markCode: "M" },
              { reasoning: "Air is poor conductor.", marks: 1, markCode: "M" },
              { reasoning: "Less heat transfer.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Two glass panes with trapped air — air is a poor conductor so less heat conducts through, while still allowing light.",
            commonErrors: ["Not mentioning air gap."],
          },
        },
        {
          id: "ciep-u8-insulation-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe insulation methods and vacuum flask.",
          parts: [
            { label: "a", prompt: "Types of insulation.", marks: 3 },
            { label: "b", prompt: "Vacuum flask design.", marks: 3 },
            { label: "c", prompt: "Building insulation example.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement: "Trap air/reflect/vacuum; flask design.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fibreglass/air traps.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Reflective surfaces.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Double wall vacuum.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Silvered surfaces.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Double glazing.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Loft insulation.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) air traps/reflective (b) vacuum+silvered (c) glazing/loft",
            commonErrors: ["In (b) missing vacuum."],
          },
        },
        {
          id: "ciep-u8-insulation-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Fibreglass insulation reduces heat loss mainly by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Removing the vacuum" },
              { id: "b", text: "Increasing convection" },
              { id: "c", text: "Trapping air to reduce conduction" },
              { id: "d", text: "Reflecting all radiation" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Insulation",
                statement: "Trapped air is a poor conductor.",
              },
            ],
            steps: [
              {
                reasoning: "Recall how fibreglass works.",
                working: "\\text{trapped air}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Trapping air to reduce conduction",
            commonErrors: ["Thinking fibreglass mainly reflects radiation."],
          },
        },
        {
          id: "ciep-u8-insulation-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wall loses 400 J of heat per second. After insulation is added, the rate falls to one quarter of the original value. Calculate the new rate.",
          response: {
            type: "numeric",
            parts: [{ label: "New rate", answer: 100, unit: "J/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Insulation",
                statement: "Insulation reduces heat loss rate.",
              },
            ],
            steps: [
              {
                reasoning: "Divide by four.",
                working: "400/4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the new rate.",
                working: "100\\ \\text{J/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100$ J/s",
            commonErrors: ["Halving instead of quartering the rate."],
          },
        },
        {
          id: "ciep-u8-insulation-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The vacuum between the walls of a vacuum flask prevents:",
          figure: vacuumFlaskFigure({
            caption:
              "The vacuum gap removes particles — which heat transfer mechanisms can still occur?",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All heat transfer" },
              { id: "b", text: "Evaporation only" },
              { id: "c", text: "Radiation only" },
              { id: "d", text: "Conduction and convection" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vacuum flask",
                statement: "Vacuum blocks conduction and convection.",
              },
            ],
            steps: [
              {
                reasoning: "Recall vacuum function.",
                working: "\\text{conduction + convection}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Conduction and convection",
            commonErrors: ["Thinking vacuum stops radiation too."],
          },
        },
        {
          id: "ciep-u8-insulation-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "If insulation reduces the heat loss rate to one fifth of its original value, by what factor is the rate reduced?",
          response: {
            type: "numeric",
            parts: [{ label: "Reduction factor", answer: 5, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Insulation",
                statement: "Rate is reduced by a factor.",
              },
            ],
            steps: [
              {
                reasoning: "One fifth means reduction by factor 5.",
                working: "1/(1/5)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Answering 0.2 instead of the reduction factor."],
          },
        },
        {
          id: "ciep-u8-insulation-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Silvered surfaces inside a vacuum flask reduce heat loss by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Trapping air" },
              { id: "b", text: "Reflecting infrared radiation" },
              { id: "c", text: "Increasing conduction" },
              { id: "d", text: "Removing the vacuum" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vacuum flask",
                statement: "Silvered surfaces reflect radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall flask surface function.",
                working: "\\text{reflect IR}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Reflecting infrared radiation",
            commonErrors: ["Thinking silver conducts heat better."],
          },
        },
        {
          id: "ciep-u8-insulation-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Double glazing reduces heat loss mainly because the trapped layer of air is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A poor conductor" },
              { id: "b", text: "A vacuum" },
              { id: "c", text: "A good conductor" },
              { id: "d", text: "A metal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Double glazing",
                statement: "Air gap reduces conduction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall glazing mechanism.",
                working: "\\text{air poor conductor}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** A poor conductor",
            commonErrors: ["Thinking air conducts heat well."],
          },
        },
        {
          id: "ciep-u8-insulation-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An uninsulated wall loses heat at 200 J/s. After insulation is fitted, the rate is halved. Calculate the new rate.",
          response: {
            type: "numeric",
            parts: [{ label: "New rate", answer: 100, unit: "J/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Insulation",
                statement: "Insulation reduces heat loss.",
              },
            ],
            steps: [
              {
                reasoning: "Halve the original rate.",
                working: "200/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the new rate.",
                working: "100\\ \\text{J/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100$ J/s",
            commonErrors: ["Adding insulation instead of reducing the rate."],
          },
        },
        {
          id: "ciep-u8-insulation-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Draught excluders around doors reduce heat loss mainly by reducing:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radiation" },
              { id: "b", text: "Expansion" },
              { id: "c", text: "Convection" },
              { id: "d", text: "Evaporation" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Draught excluders",
                statement: "Reduce unwanted air movement.",
              },
            ],
            steps: [
              {
                reasoning: "Recall what draughts cause.",
                working: "\\text{convection}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Convection",
            commonErrors: ["Thinking draughts mainly increase radiation."],
          },
        },
        {
          id: "ciep-u8-insulation-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "If insulation reduces heat loss to one quarter of its original rate, by what factor is the original rate reduced?",
          response: {
            type: "numeric",
            parts: [{ label: "Reduction factor", answer: 4, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Insulation",
                statement: "Heat loss rate is reduced by insulation.",
              },
            ],
            steps: [
              {
                reasoning: "One quarter means reduction by factor 4.",
                working: "1/(1/4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Answering 0.25 instead of the reduction factor."],
          },
        },
        {
          id: "ciep-u8-insulation-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Loft insulation is usually made from materials that:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Conduct heat very well" },
              { id: "b", text: "Increase convection" },
              { id: "c", text: "Trap air and reduce conduction" },
              { id: "d", text: "Reflect all visible light" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Loft insulation",
                statement: "Traps air to reduce conduction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall loft insulation function.",
                working: "\\text{traps air}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Trap air and reduce conduction",
            commonErrors: ["Thinking insulation conducts heat."],
          },
        },
        {
          id: "ciep-u8-insulation-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A vacuum flask's vacuum prevents conduction and convection. How many of the three heat transfer mechanisms does the vacuum itself prevent?",
          figure: vacuumFlaskFigure({
            caption: "Count the mechanisms that need particles to carry heat.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Mechanisms", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vacuum flask",
                statement: "Vacuum prevents conduction and convection.",
              },
            ],
            steps: [
              {
                reasoning: "Identify conduction and convection.",
                working: "\\text{2 mechanisms}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the count.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$ mechanisms",
            commonErrors: ["Counting radiation, which needs no medium."],
          },
        },
        {
          id: "ciep-u8-insulation-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe insulation methods and the design of a vacuum flask.",
          parts: [
            {
              label: "a",
              prompt: "Explain how trapped air insulates.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe the vacuum flask's vacuum layer.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the role of silvered surfaces.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement:
                  "Trapped air/vacuum reduce conduction and convection; silvering reflects radiation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Air is a poor conductor so trapped air reduces conduction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Fibreglass and foam use this principle.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Vacuum between walls prevents conduction and convection.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "No particles means no collisions or currents.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Silvered surfaces reflect infrared radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "This reduces heat loss by radiation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) trapped air reduces conduction (b) vacuum blocks conduction/convection (c) silvering reflects radiation",
            commonErrors: ["Thinking vacuum also stops radiation."],
          },
        },
        {
          id: "ciep-u8-insulation-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The diagram shows the construction of a vacuum flask used to keep a drink hot. Explain the role of each feature marked on the diagram in reducing heat transfer.",
          figure: vacuumFlaskFigure({
            caption:
              "Identify how the vacuum gap, silvered surfaces and stopper each reduce heat loss.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vacuum flask",
                statement:
                  "Vacuum blocks conduction/convection; silvering reflects radiation; stopper insulates.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The vacuum gap between the double walls removes particles, so conduction and convection cannot occur.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The silvered (shiny) surfaces reflect infrared radiation, reducing heat loss by radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The cork/plastic stopper is a poor conductor, reducing conduction through the neck.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "All three features together keep the drink hot for longer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Vacuum gap stops conduction and convection; silvered surfaces reflect infrared radiation; the stopper reduces conduction through the neck.",
            commonErrors: [
              "Claiming the vacuum stops radiation too.",
              "Not linking the silvered surfaces to radiation.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u8-expansion-insulation-notes",
      title: "Thermal expansion and insulation — revision notes",
      summary: "Expansion, bimetal strips, vacuum flask, insulation.",
      sections: [
        {
          heading: "Key facts",
          body: "Heat→expansion. Bimetal bends. Expansion gaps in bridges. Vacuum flask: vacuum+silvered. Double glazing: air gap.",
        },
        {
          heading: "Exam technique",
          body: "- Air is poor conductor — traps work.\n- Silvered surfaces reflect radiation.\n- Vacuum stops conduction AND convection.",
        },
      ],
    },
  ],
};
