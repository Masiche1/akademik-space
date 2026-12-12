import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  expansionFigure,
  graphFigure,
  labeledFigure,
  radiationFigure,
  thermometerFigure,
  vacuumFlaskFigure,
} from "../figures.ts";

export const lessonp83: Lesson = {
  id: "olphys-u8-lesson-8-3",
  code: "8-3",
  title: "Thermal Expansion and Insulation",
  goal: "I CAN explain thermal expansion and describe insulation methods.",
  standards: ["5054 8.3"],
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
      id: "olphys-u8-expansion",
      title: "Thermal expansion",
      skill: "Explain expansion and its applications/problems.",
      lesson: {
        sections: [
          {
            heading: "Expansion",
            figure: expansionFigure({
              caption:
                "Heating increases particle spacing, so solids expand — metals expand most.",
            }),
            body: "Heating → particles vibrate more → average spacing increases → expansion.\n\n- Solids: linear expansion\n- Liquids/gases: volume expansion\n- Metals expand most",
          },
          {
            heading: "Applications",
            figure: acctTable(
              ["Application", "How expansion is used"],
              [
                [
                  "Bimetallic strip",
                  "Two metals expand differently → bends → thermostat / fire alarm",
                ],
                [
                  "Expansion joints",
                  "Gaps in bridges and buildings absorb expansion",
                ],
                [
                  "Mercury / alcohol thermometer",
                  "Liquid expands more than glass → column rises",
                ],
              ],
              {
                title: "Uses of thermal expansion",
                caption:
                  "$\\Delta L = \\alpha L \\Delta T$ — expansion grows with length and temperature change.",
              },
            ),
            body: "- Bimetallic strips: thermostats, fire alarms\n- Expansion joints in bridges/buildings\n- Thermometers (mercury/alcohol expand)",
          },
          {
            heading: "Problems",
            figure: labeledFigure({
              width: 460,
              height: 220,
              shapes: [
                {
                  t: "rect",
                  x: 60,
                  y: 90,
                  w: 150,
                  h: 34,
                  rx: 6,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "rect",
                  x: 250,
                  y: 90,
                  w: 150,
                  h: 34,
                  rx: 6,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "path",
                  d: "M 215 107 L 235 107",
                  stroke: "#dc2626",
                  strokeWidth: 3,
                },
                {
                  t: "path",
                  d: "M 210 100 L 215 95 L 215 112 Z",
                  fill: "#dc2626",
                },
                {
                  t: "path",
                  d: "M 240 100 L 235 95 L 235 112 Z",
                  fill: "#dc2626",
                },
                {
                  t: "path",
                  d: "M 120 60 Q 180 40 240 60",
                  stroke: "#f97316",
                  strokeWidth: 3,
                  fill: "none",
                },
              ],
              labels: [
                { text: "expansion gap", at: [225, 140], anchor: "middle" },
                { text: "bridge section", at: [135, 160], anchor: "middle" },
                { text: "expansion in heat", at: [180, 30], anchor: "middle" },
              ],
              caption:
                "Unchecked expansion causes buckling and cracks — gaps let the structure expand safely.",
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
            height: 220,
            shapes: [
              {
                t: "rect",
                x: 50,
                y: 110,
                w: 160,
                h: 40,
                rx: 6,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "rect",
                x: 250,
                y: 110,
                w: 160,
                h: 40,
                rx: 6,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "line",
                x1: 60,
                y1: 80,
                x2: 400,
                y2: 80,
                stroke: "#334155",
                strokeWidth: 3,
              },
              {
                t: "line",
                x1: 130,
                y1: 80,
                x2: 130,
                y2: 110,
                stroke: "#334155",
                strokeWidth: 3,
              },
              {
                t: "line",
                x1: 330,
                y1: 80,
                x2: 330,
                y2: 110,
                stroke: "#334155",
                strokeWidth: 3,
              },
              {
                t: "path",
                d: "M 210 130 L 250 130",
                stroke: "#dc2626",
                strokeWidth: 3,
              },
              {
                t: "path",
                d: "M 205 123 L 210 118 L 210 135 Z",
                fill: "#dc2626",
              },
              {
                t: "path",
                d: "M 255 123 L 250 118 L 250 135 Z",
                fill: "#dc2626",
              },
            ],
            labels: [
              { text: "deck section", at: [130, 170], anchor: "middle" },
              { text: "expansion joint gap", at: [230, 160], anchor: "middle" },
              {
                text: "bridge expands in summer",
                at: [230, 55],
                anchor: "middle",
              },
            ],
            caption:
              "Expansion joints let the deck grow without buckling or cracking.",
          }),
          solution: "Allow for thermal expansion in summer — prevent buckling.",
        },
      },
      questions: [
        {
          id: "olphys-u8-expansion-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to most materials when heated?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Expand" },
              { id: "b", text: "Melt" },
              { id: "c", text: "No change" },
              { id: "d", text: "Contract" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Expand",
            commonErrors: ["Water ice anomaly exception."],
          },
        },
        {
          id: "olphys-u8-expansion-q2",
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
          id: "olphys-u8-expansion-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why expansion gaps are needed in bridges.",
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
          id: "olphys-u8-expansion-q4",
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
          id: "olphys-u8-expansion-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When a metal rod is heated, it...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "expands" },
              { id: "b", text: "stays the same length" },
              { id: "c", text: "contracts" },
              { id: "d", text: "melts immediately" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion",
                statement: "Heating → particles vibrate more → expand.",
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
            finalAnswer: "**(a)** Expands",
            commonErrors: ["Thinking heating contracts materials."],
          },
        },
        {
          id: "olphys-u8-expansion-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A bimetallic strip bends when heated because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the two metals expand by different amounts" },
              { id: "b", text: "both metals expand by the same amount" },
              { id: "c", text: "the strip melts" },
              { id: "d", text: "magnetism is produced" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bimetal",
                statement: "Different expansion rates → bending.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\alpha_1 \\neq \\alpha_2 \\Rightarrow \\text{bend}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The two metals expand by different amounts",
            commonErrors: ["Thinking the strip expands uniformly."],
          },
        },
        {
          id: "olphys-u8-expansion-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 2.0 m steel rail (linear expansion coefficient $\\alpha = 1.2 \\times 10^{-5}$ /°C) is heated from 20°C to 40°C. Calculate its increase in length. ($\\Delta L = \\alpha L \\Delta T$)",
          figure: graphFigure({
            x: [0, 50],
            y: [0, 1.4],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [20, 0.48],
                  [40, 0.96],
                ],
                color: "#dc2626",
                label: "ΔL = 0.024 ΔT mm",
              },
            ],
            points: [{ at: [40, 0.96], label: "at 40 °C rise" }],
            caption:
              "$\\Delta L = \\alpha L\\,\\Delta T$ — expansion is proportional to $\\Delta T$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "increase in length",
                answer: 0.48,
                tolerance: 0.01,
                unit: "mm",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "ΔL = αLΔT.",
              },
            ],
            steps: [
              {
                reasoning: "ΔL = 1.2 × 10⁻⁵ × 2.0 × 20.",
                working:
                  "\\Delta L = 1.2 \\times 10^{-5} \\times 2.0 \\times 20 = 4.8 \\times 10^{-4} \\text{ m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 0.48 mm.",
                working: "\\Delta L = 0.48 \\text{ mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.48 mm",
            commonErrors: ["Forgetting to convert metres to millimetres."],
          },
        },
        {
          id: "olphys-u8-expansion-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State why railway tracks have small gaps between the sections.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion gap",
                statement: "Allows expansion without buckling.",
              },
            ],
            steps: [
              {
                reasoning: "Tracks expand when heated by the Sun/friction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gaps absorb the expansion, preventing buckling and derailment.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The gaps allow the rails to expand in hot weather without buckling, which could cause derailment.",
            commonErrors: ["Not linking gaps to safety."],
          },
        },
        {
          id: "olphys-u8-expansion-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A 3.0 m aluminium bar ($\\alpha = 2.4 \\times 10^{-5}$ /°C) is heated from 15°C to 45°C. Calculate its increase in length. ($\\Delta L = \\alpha L \\Delta T$)",
          figure: graphFigure({
            x: [0, 40],
            y: [0, 3.2],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [15, 1.08],
                  [30, 2.16],
                ],
                color: "#dc2626",
                label: "ΔL = 0.072 ΔT mm",
              },
            ],
            points: [{ at: [30, 2.16], label: "2.16 mm" }],
            caption:
              "$\\alpha L = 2.4 \\times 10^{-5} \\times 3.0$ m/°C — aluminium expands twice as fast as steel.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "increase in length",
                answer: 2.16,
                tolerance: 0.01,
                unit: "mm",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "ΔL = αLΔT.",
              },
            ],
            steps: [
              {
                reasoning: "ΔL = 2.4 × 10⁻⁵ × 3.0 × 30.",
                working:
                  "\\Delta L = 2.4 \\times 10^{-5} \\times 3.0 \\times 30 = 2.16 \\times 10^{-3} \\text{ m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2.16 mm.",
                working: "\\Delta L = 2.16 \\text{ mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.16 mm",
            commonErrors: ["Using 45°C instead of ΔT = 30°C."],
          },
        },
        {
          id: "olphys-u8-expansion-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why overhead power lines sag more on hot days.",
          parts: [
            {
              label: "a",
              prompt: "Describe what happens to the wires when heated.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the visible effect on the lines.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Expansion",
                statement: "Wires expand when hot → catenary sags.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Heating makes wire particles vibrate more → wire expands.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "The conductor lengthens between fixed supports.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Extra length cannot stay straight — the line sags downward.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Greater sag on hotter days; tension is checked for safety.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) wires expand when heated (b) extra length makes the lines sag",
            commonErrors: [
              "Saying wires 'stretch' elastically — it is thermal expansion.",
            ],
          },
        },
        {
          id: "olphys-u8-expansion-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 10 m length of rail expands by 12 mm when the temperature rises by 40°C. Calculate the linear expansion coefficient $\\alpha$ of the rail. ($\\Delta L = \\alpha L \\Delta T$)",
          figure: graphFigure({
            x: [0, 40],
            y: [0, 15],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [20, 6],
                  [40, 12],
                ],
                color: "#dc2626",
                label: "ΔL = 0.3 ΔT mm",
              },
            ],
            points: [{ at: [40, 12], label: "12 mm" }],
            caption:
              "$\\Delta L = 0.3\\,\\Delta T$ mm — slope gives $\\alpha L$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "alpha", answer: 3e-5, unit: "/°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "α = ΔL/(LΔT).",
              },
            ],
            steps: [
              {
                reasoning: "α = 0.012 / (10 × 40).",
                working: "\\alpha = \\frac{0.012}{10 \\times 40}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 3.0 × 10⁻⁵ /°C.",
                working: "\\alpha = 3.0 \\times 10^{-5} \\text{ /°C}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Check units consistent (mm→m).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$3.0 \\times 10^{-5}$ /°C",
            commonErrors: ["Forgetting to convert 12 mm to 0.012 m."],
          },
        },
        {
          id: "olphys-u8-expansion-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Of solids, liquids and gases, which expands the most when heated through the same temperature range?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solids" },
              { id: "b", text: "Gases" },
              { id: "c", text: "Liquids" },
              { id: "d", text: "All expand equally" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Expansion",
                statement: "Gases expand most, then liquids, then solids.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gas} > \\text{liquid} > \\text{solid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Gases",
            commonErrors: [
              "Thinking solids expand most because metals do relatively.",
            ],
          },
        },
        {
          id: "olphys-u8-expansion-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two applications of thermal expansion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Expansion uses",
                statement: "Bimetal strips, expansion joints, thermometers.",
              },
            ],
            steps: [
              {
                reasoning: "Any two valid applications.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete with second.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Bimetallic strips (thermostats/alarms), expansion joints in bridges, mercury/alcohol thermometers.",
            commonErrors: ["Listing only one application."],
          },
        },
        {
          id: "olphys-u8-expansion-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When a bimetallic strip is heated, it bends toward the side made of the metal with...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the higher melting point" },
              { id: "b", text: "the larger expansion coefficient" },
              { id: "c", text: "the greater density" },
              { id: "d", text: "the smaller expansion coefficient" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bimetal",
                statement: "Bends toward metal expanding less.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{bends toward less expansion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The smaller expansion coefficient",
            commonErrors: ["Reversing the bend direction."],
          },
        },
        {
          id: "olphys-u8-expansion-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A 1.0 m metal rod expands by 0.6 mm when its temperature rises by 50°C. Calculate the linear expansion coefficient $\\alpha$. ($\\Delta L = \\alpha L \\Delta T$)",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Original length $L$", "1.0 m"],
              ["Expansion $\\Delta L$", "0.6 mm = $6 \\times 10^{-4}$ m"],
              ["Temperature rise $\\Delta T$", "50°C"],
            ],
            {
              title: "Data for the metal rod",
              caption:
                "Rearrange $\\Delta L = \\alpha L \\Delta T$ to find $\\alpha$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "alpha", answer: 1.2e-5, unit: "/°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "α = ΔL/(LΔT).",
              },
            ],
            steps: [
              {
                reasoning: "α = 0.0006 / (1.0 × 50).",
                working: "\\alpha = \\frac{0.0006}{1.0 \\times 50}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 1.2 × 10⁻⁵ /°C.",
                working: "\\alpha = 1.2 \\times 10^{-5} \\text{ /°C}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.2 \\times 10^{-5}$ /°C",
            commonErrors: ["Forgetting to convert 0.6 mm to metres."],
          },
        },
        {
          id: "olphys-u8-expansion-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how a mercury thermometer works.",
          figure: thermometerFigure({
            celsius: 60,
            caption:
              "Mercury expands more than the glass, so the column rises with temperature.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Thermometer",
                statement: "Mercury expands more than glass → column rises.",
              },
            ],
            steps: [
              {
                reasoning: "Mercury expands when heated.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It expands more than the glass tube containing it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The mercury column rises and its height indicates temperature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mercury expands more than the glass bulb/tube when heated, so the column rises — height shows temperature.",
            commonErrors: ["Saying mercury 'absorbs' heat — it expands."],
          },
        },
      ],
    },
    {
      id: "olphys-u8-insulation",
      title: "Insulation and applications",
      skill: "Describe insulation methods and vacuum flask design.",
      lesson: {
        sections: [
          {
            heading: "Insulation types",
            figure: acctTable(
              ["Insulation", "Mechanism", "Stops"],
              [
                [
                  "Fibreglass / foam",
                  "Traps pockets of air",
                  "Conduction + convection",
                ],
                [
                  "Reflective (shiny) surfaces",
                  "Reflects infrared",
                  "Radiation",
                ],
                [
                  "Vacuum",
                  "No particles between walls",
                  "Conduction + convection",
                ],
              ],
              {
                title: "How common insulators work",
                caption:
                  "Each method targets different heat transfer mechanisms.",
              },
            ),
            body: "- **Fibreglass/foam**: traps air → reduces conduction\n- **Reflective surfaces**: shiny surfaces reduce radiation\n- **Vacuum**: eliminates conduction and convection",
          },
          {
            heading: "Vacuum flask",
            figure: vacuumFlaskFigure({
              caption:
                "Double-walled glass with a vacuum — no conduction or convection across the gap.",
            }),
            body: "Double-walled glass with vacuum between:\n- Vacuum stops conduction/convection\n- Silvered surfaces reflect radiation\n- Cork/plastic stopper reduces conduction\n\nKeeps drinks hot or cold.",
          },
          {
            heading: "Building insulation",
            figure: labeledFigure({
              width: 460,
              height: 240,
              shapes: [
                {
                  t: "rect",
                  x: 140,
                  y: 40,
                  w: 180,
                  h: 160,
                  rx: 6,
                  fill: "#dbeafe",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "rect",
                  x: 160,
                  y: 70,
                  w: 20,
                  h: 100,
                  rx: 4,
                  fill: "#bfdbfe",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 280,
                  y: 70,
                  w: 20,
                  h: 100,
                  rx: 4,
                  fill: "#bfdbfe",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 200,
                  y: 95,
                  w: 60,
                  h: 50,
                  rx: 4,
                  fill: "#fef3c7",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 150 60 L 150 180 M 170 60 L 170 180",
                  stroke: "#94a3b8",
                  strokeWidth: 1.5,
                  opacity: 0.7,
                },
                {
                  t: "path",
                  d: "M 270 60 L 270 180 M 290 60 L 290 180",
                  stroke: "#94a3b8",
                  strokeWidth: 1.5,
                  opacity: 0.7,
                },
              ],
              labels: [
                { text: "outer pane", at: [150, 30], target: [170, 45] },
                { text: "inner pane", at: [300, 30], target: [290, 45] },
                {
                  text: "trapped air gap — poor conductor",
                  at: [230, 200],
                  anchor: "middle",
                },
              ],
              caption:
                "Double glazing: a layer of still air between two panes cuts conduction.",
            }),
            body: "- Loft/wall insulation: fibreglass\n- Double glazing: air gap reduces conduction\n- Draught excluders: reduce convection",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does vacuum flask have silvered surfaces?",
          figure: radiationFigure({
            caption:
              "Silvered surfaces are poor emitters and good reflectors — infrared radiation is sent back into the flask.",
          }),
          solution:
            "Reflects infrared radiation — prevents heat loss by radiation.",
        },
      },
      questions: [
        {
          id: "olphys-u8-insulation-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does a vacuum flask use to prevent heat transfer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Water" },
              { id: "b", text: "Air" },
              { id: "c", text: "Vacuum" },
              { id: "d", text: "Conductor" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Vacuum",
            commonErrors: ["Air conducts too much."],
          },
        },
        {
          id: "olphys-u8-insulation-q2",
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
          id: "olphys-u8-insulation-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how double glazing reduces heat loss.",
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
          id: "olphys-u8-insulation-q4",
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
          id: "olphys-u8-insulation-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Loft insulation in houses typically consists of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "copper sheets" },
              { id: "b", text: "fibreglass or foam that traps air" },
              { id: "c", text: "water" },
              { id: "d", text: "a thick metal layer" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Insulation",
                statement: "Fibres trap air — air is a poor conductor.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fibreglass/foam}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Fibreglass or foam that traps air",
            commonErrors: ["Metals conduct — they are not insulators."],
          },
        },
        {
          id: "olphys-u8-insulation-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Double-glazed windows reduce heat loss mainly because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "an air gap between the panes is a poor conductor",
              },
              { id: "b", text: "the glass is thicker" },
              { id: "c", text: "they reflect all light" },
              { id: "d", text: "they are airtight" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement: "Trapped air reduces conduction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{air gap}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** An air gap between the panes is a poor conductor",
            commonErrors: [
              "Saying it's the glass itself — it's the trapped air.",
            ],
          },
        },
        {
          id: "olphys-u8-insulation-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain how trapped pockets of air insulate a building.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement:
                  "Air is a poor conductor and prevents convection currents.",
              },
            ],
            steps: [
              {
                reasoning: "Air is a poor conductor of heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Trapped pockets also stop convection currents forming.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Trapped air is a poor conductor and the pockets prevent convection, so heat transfer through insulation is greatly reduced.",
            commonErrors: [
              "Saying air 'creates' insulation — it resists flow.",
            ],
          },
        },
        {
          id: "olphys-u8-insulation-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the purpose of the cork or plastic stopper in a vacuum flask.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Flask",
                statement: "Stopper reduces conduction through the neck.",
              },
            ],
            steps: [
              {
                reasoning: "Stopper is a poor conductor.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Prevents heat escaping through the open top.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The stopper is an insulator that reduces heat conduction through the flask's neck where the walls cannot help.",
            commonErrors: [
              "Ignoring the neck — it's the main remaining heat path.",
            ],
          },
        },
        {
          id: "olphys-u8-insulation-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A vacuum flask uses three features: a vacuum between double walls, silvered inner surfaces, and an insulating stopper. For each feature, state how many of the three heat transfer mechanisms (conduction, convection, radiation) it is designed to reduce.",
          figure: vacuumFlaskFigure({
            caption:
              "Vacuum gap, silvered walls and stopper each target different heat transfer mechanisms.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "vacuum", answer: 2, unit: "mechanisms" },
              { label: "silvered surfaces", answer: 1, unit: "mechanism" },
              { label: "stopper", answer: 1, unit: "mechanism" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement:
                  "Vacuum blocks conduction+convection; silvering blocks radiation; stopper blocks conduction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vacuum removes particles → blocks conduction and convection = 2.",
                working: "\\text{vacuum: conduction + convection}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Silvered surfaces reflect IR → radiation = 1.",
                working: "\\text{silvered: radiation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Stopper insulates neck → conduction = 1.",
                working: "\\text{stopper: conduction}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "vacuum = 2, silvered = 1, stopper = 1",
            commonErrors: [
              "Counting radiation for the vacuum — vacuum does not stop radiation.",
            ],
          },
        },
        {
          id: "olphys-u8-insulation-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a vacuum flask can keep a cold drink cold on a hot day.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement:
                  "Same principles work in reverse — heat cannot enter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vacuum prevents outside heat conducting or convecting into the flask.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Silvered surfaces reflect the Sun's infrared radiation away.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Little heat enters → drink stays cold.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The vacuum and silvered walls block all three heat transfer paths, so external heat cannot reach the drink.",
            commonErrors: [
              "Thinking the flask 'creates cold' — it prevents heat entering.",
            ],
          },
        },
        {
          id: "olphys-u8-insulation-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which feature of a vacuum flask specifically reduces heat loss by radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The double walls" },
              { id: "b", text: "The vacuum" },
              { id: "c", text: "The glass thickness" },
              { id: "d", text: "The silvered surfaces" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radiation",
                statement: "Shiny surfaces reflect infrared.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{silvered = reflect IR}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The silvered surfaces",
            commonErrors: [
              "Choosing vacuum — that stops conduction/convection only.",
            ],
          },
        },
        {
          id: "olphys-u8-insulation-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how loft and wall insulation reduces a home's heating bills.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement:
                  "Trapped air reduces conduction; less heat escapes → less heating needed.",
              },
            ],
            steps: [
              {
                reasoning: "Fibreglass/foam insulation traps air pockets.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Air is a poor conductor → less heat conducted out through walls/roof.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "House stays warmer longer → less energy used for heating.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Insulation traps air which conducts heat poorly, so less heat escapes and less energy is needed to keep the house warm.",
            commonErrors: [
              "Saying insulation 'produces' heat — it prevents loss.",
            ],
          },
        },
        {
          id: "olphys-u8-insulation-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Draught excluders around doors mainly reduce heat loss by preventing...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "conduction through the door" },
              { id: "b", text: "radiation through the glass" },
              { id: "c", text: "evaporation" },
              { id: "d", text: "convection currents of warm air escaping" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Convection",
                statement: "Stopping air movement reduces convective loss.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{air movement} = \\text{convection}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Convection currents of warm air escaping",
            commonErrors: ["Confusing with conduction through materials."],
          },
        },
        {
          id: "olphys-u8-insulation-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Three insulation materials are compared: material A reduces conduction only, material B reduces conduction and convection, and material C reduces all three mechanisms. For each material, state how many heat transfer mechanisms it reduces.",
          figure: acctTable(
            ["Material", "Conduction", "Convection", "Radiation", "Total"],
            [
              ["A", "yes", "no", "no", "1"],
              ["B", "yes", "yes", "no", "2"],
              ["C", "yes", "yes", "yes", "3"],
            ],
            {
              title: "Insulation comparison",
              caption:
                "Count the mechanisms each material is designed to reduce.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "material A", answer: 1, unit: "mechanisms" },
              { label: "material B", answer: 2, unit: "mechanisms" },
              { label: "material C", answer: 3, unit: "mechanisms" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Insulation",
                statement: "Count mechanisms addressed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A = 1 (conduction); B = 2 (conduction + convection); C = 3 (all).",
                working: "A:1,\\ B:2,\\ C:3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State all three answers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "A = 1, B = 2, C = 3",
            commonErrors: ["Forgetting radiation is a separate mechanism."],
          },
        },
        {
          id: "olphys-u8-insulation-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the difference between conduction and convection, and explain which applies to heat loss through a solid wall.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heat transfer",
                statement:
                  "Conduction = particle collisions in solids; convection = fluid circulation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conduction is through solids by particle collisions; convection needs moving fluid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Heat loss through a solid wall is by conduction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Conduction is heat transfer through a solid by particle collisions; convection is circulation in fluids. Heat through a wall is conduction.",
            commonErrors: ["Saying convection happens in solids."],
          },
        },
        {
          id: "olphys-u8-insulation-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Reflective foil placed on the wall behind a radiator helps warm a room by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "absorbing the radiator's heat" },
              { id: "b", text: "blocking convection" },
              {
                id: "c",
                text: "reflecting infrared radiation back into the room",
              },
              { id: "d", text: "conducting heat into the wall" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Radiation",
                statement: "Shiny surface reflects IR back into room.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{reflect IR}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Reflecting infrared radiation back into the room",
            commonErrors: ["Saying foil absorbs heat — it reflects it."],
          },
        },
        {
          id: "cieolp-u8-insulation-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 5.0 m copper pipe ($\\alpha = 1.7 \\times 10^{-5}$ /°C) is heated by hot water. (a) Calculate the increase in length when the temperature rises by 60°C. (b) Calculate the increase in length when the temperature rises by only 30°C.",
          figure: graphFigure({
            x: [0, 70],
            y: [0, 6.5],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [30, 2.55],
                  [60, 5.1],
                ],
                color: "#dc2626",
                label: "ΔL = 0.085 ΔT mm",
              },
            ],
            points: [
              { at: [30, 2.55], label: "(b)" },
              { at: [60, 5.1], label: "(a)" },
            ],
            caption:
              "$\\Delta L = \\alpha L\\,\\Delta T = 0.085\\,\\Delta T$ mm — expansion proportional to $\\Delta T$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "expansion at 60°C rise",
                answer: 5.1,
                tolerance: 0.01,
                unit: "mm",
              },
              {
                label: "expansion at 30°C rise",
                answer: 2.55,
                tolerance: 0.01,
                unit: "mm",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Linear expansion",
                statement: "ΔL = αLΔT.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "ΔL = 1.7 × 10⁻⁵ × 5.0 × 60 = 5.1 × 10⁻³ m.",
                working:
                  "\\Delta L = 1.7 \\times 10^{-5} \\times 5.0 \\times 60 = 5.1 \\times 10^{-3} \\text{ m}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "ΔL = 1.7 × 10⁻⁵ × 5.0 × 30 = 2.55 × 10⁻³ m = 2.55 mm.",
                working:
                  "\\Delta L = 1.7 \\times 10^{-5} \\times 5.0 \\times 30 = 2.55 \\times 10^{-3} \\text{ m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert both answers to mm and state units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5.1 mm at 60°C; 2.55 mm at 30°C",
            commonErrors: [
              "Leaving the answer in metres instead of mm.",
              "Doubling incorrectly — 30°C gives half the 60°C expansion.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u8-expansion-insulation-notes",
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
