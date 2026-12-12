import type { Lesson } from "../../../types.ts";
import {
  buoyancyFigure,
  forceDiagram,
  hydraulicPressFigure,
  manometerFigure,
  motionGraph,
} from "../figures.ts";

export const lesson213: Lesson = {
  id: "cial-p-u2-lesson-2-3",
  code: "2-3",
  title: "Density, pressure and fluids",
  goal: "I CAN apply density, pressure and Archimedes' principle.",
  standards: ["9702 5: density, pressure, fluids"],
  vocabulary: [
    {
      term: "Density",
      definition: "Mass per unit volume — $\\rho = m/V$ (kg/m³).",
    },
    {
      term: "Pressure",
      definition: "Force per unit area — $P = F/A$ (Pa = N/m²).",
    },
    {
      term: "Hydrostatic pressure",
      definition: "$P = \\rho gh$ — pressure increases with depth.",
    },
    {
      term: "Upthrust",
      definition:
        "Upward force on object in fluid — equals weight of displaced fluid.",
    },
    { term: "Buoyancy", definition: "Ability to float — upthrust vs weight." },
    {
      term: "Atmospheric pressure",
      definition: "Pressure due to air column — ~101 kPa at sea level.",
    },
  ],
  concepts: [
    {
      id: "cial-p-u2-density-pressure",
      title: "Density and pressure",
      skill: "Calculate density, pressure and pressure variation with depth.",
      lesson: {
        sections: [
          {
            heading: "Density",
            figure: motionGraph({
              x: [0, 1.2],
              y: [0, 2600],
              xLabel: "$V / m^3$",
              yLabel: "$m / kg$",
              points: [
                [0, 0],
                [0.5, 1200],
                [1.0, 2400],
              ],
              marks: [{ at: [0.6, 1700], label: "gradient = $\\rho$" }],
              caption:
                "$m = \\rho V$ — for a fixed density, mass is proportional to volume.",
            }),
            body: "$\\rho = m/V$. Objects float if $\\rho_{object} < \\rho_{fluid}$; sink if greater. For floating object: fraction submerged = $\\rho_{object}/\\rho_{fluid}$.",
          },
          {
            heading: "Pressure",
            figure: manometerFigure({
              caption:
                "Hydrostatic pressure $P = \\rho gh$ grows linearly with depth; at a point it acts equally in all directions.",
            }),
            body: "$P = F/A$ — force per unit area. In fluids: $P = \\rho gh$ (gauge pressure) plus atmospheric. Pressure acts equally in all directions at a point. Units: Pa = N/m².",
          },
          {
            heading: "Manometers and applications",
            figure: hydraulicPressFigure({
              caption:
                "Manometers read $\\Delta P = \\rho gh$; hydraulic systems transmit pressure equally (Pascal's principle).",
            }),
            body: "Manometer measures pressure difference via liquid column height: $\\Delta P = \\rho gh$. Hydraulic systems: pressure transmitted equally (Pascal's principle) — small force on small area → large force on large area.",
          },
        ],
        keyFormulas: [
          { name: "Density", statement: "$\\rho = m/V$" },
          { name: "Pressure", statement: "$P = F/A = \\rho gh$" },
          {
            name: "Floating",
            statement: "Fraction submerged = $\\rho_o/\\rho_f$",
          },
        ],
        workedExample: {
          problem:
            "A block of volume 0.01 m³ and density 800 kg/m³ is placed in water (1000 kg/m³). What fraction is submerged?",
          figure: buoyancyFigure({
            fractionSubmerged: 0.8,
            caption:
              "Fraction submerged $= \\rho_o/\\rho_f = 800/1000 = 0.8$ — 80% below the surface.",
          }),
          solution: "Fraction = $800/1000 = 0.8$ — 80% submerged.",
        },
      },
      questions: [
        {
          id: "cial-p-u2-dp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the density of a 2 kg object with volume 0.5 m³?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1\\ kg\\ m^{-3}$" },
              { id: "b", text: "$4\\ kg\\ m^{-3}$" },
              { id: "c", text: "$2\\ kg\\ m^{-3}$" },
              { id: "d", text: "$0.25\\ kg\\ m^{-3}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Density", statement: "$\\rho = m/V$." },
            ],
            steps: [
              {
                reasoning: "$\\rho = 2/0.5 = 4\\ kg\\ m^{-3}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\rho = 4\\ kg\\ m^{-3}$",
          },
        },
        {
          id: "cial-p-u2-dp-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate pressure at 10 m depth in water ($\\rho = 1000\\ kg\\ m^{-3}$, $g = 9.81$).",
          figure: motionGraph({
            x: [0, 30],
            y: [0, 300],
            xLabel: "$h / m$",
            yLabel: "$P / kPa$",
            points: [
              [0, 0],
              [10, 98.1],
              [25, 245.3],
              [30, 294.3],
            ],
            marks: [{ at: [10, 130], label: "$P = \\rho gh$" }],
            caption:
              "Gauge pressure grows linearly with depth: $P = \\rho gh$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hydrostatic pressure",
                statement: "$P = \\rho gh$.",
              },
            ],
            steps: [
              {
                reasoning: "$P = 1000 \\times 9.81 \\times 10$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$P = 98,100\\ Pa = 98.1\\ kPa$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gauge pressure (excluding atmospheric).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P = 98.1\\ kPa$",
          },
        },
        {
          id: "cial-p-u2-dp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A wooden block (density 600 kg/m³) floats in water (1000 kg/m³). What fraction is submerged?",
          figure: buoyancyFigure({
            fractionSubmerged: 0.6,
            caption: "Fraction submerged $= 600/1000 = 0.6$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Buoyancy",
                statement: "Fraction submerged = $\\rho_o/\\rho_f$.",
              },
            ],
            steps: [
              {
                reasoning: "Fraction = $600/1000 = 0.6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "60% submerged, 40% above water.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Upthrust = weight of displaced water = weight of block.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Floats because density < water.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$0.6$ or 60%",
          },
        },
        {
          id: "cial-p-u2-dp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Density and pressure.",
          parts: [
            {
              label: "a",
              prompt: "Define density and give its unit.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Define pressure and give its unit.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "How does pressure vary with depth in a fluid?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Why does a ship float despite being made of steel?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Fluids",
                statement: "$\\rho=m/V$; $P=F/A=\\rho gh$; buoyancy.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\rho = m/V$; kg/m³.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$P = F/A$; Pa = N/m².",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$P = \\rho gh$ — increases linearly with depth.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Hollow shape → low average density.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Displaces water weighing more than ship.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Upthrust = weight → floats (Archimedes).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) ρ=m/V (b) P=F/A (c) P=ρgh (d) low density+hollow",
          },
        },
        {
          id: "cial-p-u2-dp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which formula defines density?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\rho = m/V$" },
              { id: "b", text: "$\\rho = mV$" },
              { id: "c", text: "$\\rho = V/m$" },
              { id: "d", text: "$\\rho = F/A$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Density",
                statement: "$\\rho = m/V$.",
              },
            ],
            steps: [
              {
                reasoning: "Density is mass per unit volume.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\rho = m/V$",
          },
        },
        {
          id: "cial-p-u2-dp-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A block has mass $1800\\ kg$ and volume $0.75\\ m^3$. Calculate its density.",
          response: {
            type: "numeric",
            parts: [{ label: "density", answer: 2400, unit: "kg m^-3" }],
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Density", statement: "$\\rho = m/V$." },
            ],
            steps: [
              {
                reasoning: "$\\rho = 1800/0.75 = 2400\\ kg\\ m^{-3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Density = $2400\\ kg\\ m^{-3}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\rho = 2400\\ kg\\ m^{-3}$",
          },
        },
        {
          id: "cial-p-u2-dp-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A force of $300\\ N$ acts uniformly over an area of $0.02\\ m^2$. Calculate the pressure.",
          figure: forceDiagram({
            body: { label: "$A = 0.02\\ m^2$", w: 3.0, h: 0.8 },
            forces: [{ label: "$F = 300$ N", deg: 270, len: 2.6 }],
            caption: "$P = F/A = 300/0.02 = 15\\ kPa$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "law", name: "Pressure", statement: "$P = F/A$." },
            ],
            steps: [
              { reasoning: "$P = 300/0.02$.", marks: 1, markCode: "M" },
              { reasoning: "$P = 15\\,000\\ Pa$.", marks: 1, markCode: "M" },
              { reasoning: "$P = 15\\ kPa$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$P = 15\\ kPa$",
          },
        },
        {
          id: "cial-p-u2-dp-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which expression gives the gauge pressure at depth $h$ in a fluid of density $\\rho$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P = \\rho h/g$" },
              { id: "b", text: "$P = \\rho gh$" },
              { id: "c", text: "$P = \\rho g/h$" },
              { id: "d", text: "$P = gh/\\rho$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hydrostatic pressure",
                statement: "$P = \\rho gh$ below the surface.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pressure increases linearly with depth in a uniform fluid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P = \\rho gh$",
          },
        },
        {
          id: "cial-p-u2-dp-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the gauge pressure at a depth of $25\\ m$ in water of density $1000\\ kg\\ m^{-3}$? Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: motionGraph({
            x: [0, 30],
            y: [0, 300],
            xLabel: "$h / m$",
            yLabel: "$P / kPa$",
            points: [
              [0, 0],
              [10, 98.1],
              [25, 245.3],
            ],
            marks: [
              { at: [25, 270], label: "$P = 1000 \\times 9.81 \\times 25$" },
            ],
            caption: "Read the linear $P = \\rho gh$ relation at $h = 25\\ m$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$245\\ kPa$" },
              { id: "b", text: "$24.5\\ kPa$" },
              { id: "c", text: "$98.1\\ kPa$" },
              { id: "d", text: "$2.45\\ MPa$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hydrostatic pressure",
                statement: "$P = \\rho gh$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$P = 1000 \\times 9.81 \\times 25 = 245\\,250\\ Pa \\approx 245\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$245\\ kPa$",
          },
        },
        {
          id: "cial-p-u2-dp-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why pressure in a fluid acts equally in all directions at a given point.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fluid pressure",
                statement:
                  "Fluid particles transmit force equally in all directions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fluid molecules move freely and collide with the surrounding surfaces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "These collisions exert forces normal to any surface they touch.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Because there is no preferred direction, the average force per unit area is the same in all directions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This is why pressure at a point in a fluid is a scalar quantity.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Fluid particles transmit force equally in all directions",
          },
        },
        {
          id: "cial-p-u2-dp-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "For a floating object, the fraction submerged is equal to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\rho_{object} \\times \\rho_{fluid}$" },
              { id: "b", text: "The volume of the object" },
              { id: "c", text: "$\\rho_{object}/\\rho_{fluid}$" },
              { id: "d", text: "$\\rho_{fluid}/\\rho_{object}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Floating",
                statement:
                  "Fraction submerged $= \\rho_o/\\rho_f$ for a floating object.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Upthrust equals weight, so displaced fluid weight equals object weight.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\rho_o/\\rho_f$",
          },
        },
        {
          id: "cial-p-u2-dp-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An object has mass $2.0\\ kg$ and volume $0.0040\\ m^3$. It floats in water of density $1000\\ kg\\ m^{-3}$. Calculate the object's density and the fraction of its volume submerged.",
          figure: buoyancyFigure({
            fractionSubmerged: 0.5,
            caption:
              "$\\rho_o = 500\\ kg\\ m^{-3}$ → half the volume is submerged.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "density", answer: 500, unit: "kg m^-3" },
              { label: "fraction submerged", answer: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Density and floating",
                statement:
                  "$\\rho=m/V$ and fraction submerged $=\\rho_o/\\rho_f$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\rho = 2.0/0.0040 = 500\\ kg\\ m^{-3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Density = $500\\ kg\\ m^{-3}$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Fraction submerged $= 500/1000 = 0.5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Half the object's volume is submerged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\rho=500\\ kg\\ m^{-3}$; fraction submerged $=0.5$",
          },
        },
        {
          id: "cial-p-u2-dp-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a hydraulic press, a small force on a small piston produces a large force on a large piston because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity acts only on the large piston" },
              { id: "b", text: "The large piston has greater mass" },
              { id: "c", text: "The fluid expands when compressed" },
              {
                id: "d",
                text: "Pressure is transmitted equally through the fluid",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pascal's principle",
                statement:
                  "Pressure applied to an enclosed fluid is transmitted equally.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Equal pressure on different areas gives force proportional to area.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Pressure is transmitted equally",
          },
        },
        {
          id: "cial-p-u2-dp-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "A manometer contains oil of density $800\\ kg\\ m^{-3}$. A pressure difference produces a column height of $0.50\\ m$. Calculate the pressure difference. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: manometerFigure({
            caption:
              "$\\Delta P = \\rho gh = 800 \\times 9.81 \\times 0.50 = 3924\\ Pa$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "pressure difference",
                answer: 3924,
                unit: "Pa",
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Manometer",
                statement: "$\\Delta P = \\rho gh$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta P = 800 \\times 9.81 \\times 0.50$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta P = 3924\\ Pa$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pressure difference = $3.92\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta P = 3924\\ Pa$",
          },
        },
        {
          id: "cial-p-u2-dp-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Density and pressure.",
          parts: [
            {
              label: "a",
              prompt: "Define density and give its SI unit.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A $3\\ kg$ object has volume $0.0015\\ m^3$. Calculate its density.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Define pressure and give its SI unit.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how a hydraulic lift uses pressure to lift a heavy load.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Density and pressure",
                statement: "$\\rho=m/V$; $P=F/A$; Pascal's principle.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\rho = m/V$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Unit is $kg\\ m^{-3}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$\\rho = 3/0.0015 = 2000\\ kg\\ m^{-3}$.",
                marks: 2,
                markCode: "M",
              },
              { part: "c", reasoning: "$P = F/A$.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Unit is the pascal ($Pa = N\\ m^{-2}$).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "A small input force creates pressure in the hydraulic fluid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Pascal's principle transmits this pressure equally to the large piston.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Force on the large piston is pressure times its larger area, so it can lift the load.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) ρ=m/V (b) 2000 kg/m³ (c) P=F/A (d) Pascal transmission",
          },
        },
        {
          id: "cial-p-u2-dp-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the gauge pressure at a depth of $8.0\\ m$ in water and the force exerted on a horizontal surface of area $0.050\\ m^2$ at that depth. Take $\\rho = 1000\\ kg\\ m^{-3}$ and $g = 9.81\\ m\\ s^{-2}$.",
          figure: motionGraph({
            x: [0, 10],
            y: [0, 100],
            xLabel: "$h / m$",
            yLabel: "$P / kPa$",
            points: [
              [0, 0],
              [8, 78.5],
            ],
            marks: [{ at: [8, 88], label: "$P = \\rho gh$ then $F = PA$" }],
            caption:
              "$P = 1000 \\times 9.81 \\times 8.0$; force $= P \\times 0.050$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "gauge pressure", answer: 78480, unit: "Pa" },
              { label: "force", answer: 3924, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hydrostatic pressure",
                statement: "$P=\\rho gh$ and $F=PA$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$P = 1000 \\times 9.81 \\times 8.0 = 78\\,480\\ Pa$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gauge pressure = $78.5\\ kPa$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$F = PA = 78\\,480 \\times 0.050 = 3924\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Force = $3920\\ N$ approximately.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P=78.5\\ kPa$; $F=3924\\ N$",
          },
        },
      ],
    },
    {
      id: "cial-p-u2-buoyancy",
      title: "Buoyancy and Archimedes' principle",
      skill: "Apply Archimedes' principle to floating and submerged objects.",
      lesson: {
        sections: [
          {
            heading: "Archimedes' principle",
            figure: buoyancyFigure({
              caption:
                "Upthrust $U = \\rho_f V_{sub} g$ equals the weight of displaced fluid; fully submerged objects displace their whole volume.",
            }),
            body: "Upthrust on object in fluid = weight of fluid displaced. Object floats when upthrust = weight. Sinks when weight > upthrust. For fully submerged: upthrust $= \\rho_f V g$.",
          },
          {
            heading: "Floating objects",
            figure: motionGraph({
              x: [0, 1],
              y: [0, 1],
              xLabel: "$\\rho_o/\\rho_f$",
              yLabel: "fraction submerged",
              points: [
                [0, 0],
                [1, 1],
              ],
              marks: [
                { at: [0.62, 0.7], label: "fraction $= \\rho_o/\\rho_f$" },
              ],
              caption:
                "A floating object submerges the fraction $\\rho_o/\\rho_f$ of its volume — denser fluids need less submersion.",
            }),
            body: "Fraction submerged = $\\rho_o/\\rho_f$. Weight of displaced fluid = weight of object. Apparent weight = true weight − upthrust. In salt water (higher density) objects float higher.",
          },
          {
            heading: "Applications",
            figure: buoyancyFigure({
              fractionSubmerged: 0.4,
              caption:
                "Hydrometers, ships and submarines exploit $U = \\rho_f V_{sub} g$; hot air balloons rise because displaced air outweighs the balloon.",
            }),
            body: "Hydrometers measure density. Submarines: ballast tanks control buoyancy. Ships: hull displaces water. Hot air balloons: air density difference creates upthrust.",
          },
        ],
        keyFormulas: [
          { name: "Upthrust", statement: "$U = \\rho_f V g$" },
          { name: "Floating", statement: "$\\rho_o V_{sub} = \\rho_f V$" },
          { name: "Apparent weight", statement: "$W_{app} = W - U$" },
        ],
        workedExample: {
          problem:
            "A 0.1 m³ block of density 500 kg/m³ floats in water. What is upthrust?",
          figure: buoyancyFigure({
            fractionSubmerged: 0.5,
            caption:
              "$U = \\rho_f V_{sub} g$ with $V_{sub} = \\rho_o/\\rho_f \\times V$.",
          }),
          solution:
            "Submerged volume = 0.06 m³ (60% of 0.1). $U = 1000 \\times 0.06 \\times 9.81 = 588\\ N$.",
        },
      },
      questions: [
        {
          id: "cial-p-u2-bu-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does Archimedes' principle state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force equals mass times acceleration" },
              { id: "b", text: "Density is mass per volume" },
              { id: "c", text: "Pressure increases with depth" },
              { id: "d", text: "Upthrust equals weight of displaced fluid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Archimedes",
                statement: "$U = $ weight of displaced fluid.",
              },
            ],
            steps: [
              {
                reasoning: "Upthrust = weight of displaced fluid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Upthrust = weight of displaced fluid",
          },
        },
        {
          id: "cial-p-u2-bu-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 0.02 m³ object is fully submerged in water. Find upthrust ($g = 9.81$).",
          figure: buoyancyFigure({
            fractionSubmerged: 1,
            caption:
              "Fully submerged: $U = \\rho_f V g = 1000 \\times 0.02 \\times 9.81$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Upthrust",
                statement: "$U = \\rho_f V g$.",
              },
            ],
            steps: [
              {
                reasoning: "$U = 1000 \\times 0.02 \\times 9.81$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$U = 196\\ N$.", marks: 1, markCode: "M" },
              {
                reasoning: "Independent of object density.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$U = 196\\ N$",
          },
        },
        {
          id: "cial-p-u2-bu-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why does an object float higher in salt water than fresh water?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Density",
                statement:
                  "Salt water denser → less volume needed for same upthrust.",
              },
            ],
            steps: [
              {
                reasoning: "Salt water has higher density than fresh.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Upthrust = weight of displaced fluid — denser fluid gives more upthrust per volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Less volume needs to be displaced to support same weight.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Object floats higher (less submerged).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Denser fluid → less submerged",
          },
        },
        {
          id: "cial-p-u2-bu-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Buoyancy.",
          parts: [
            { label: "a", prompt: "State Archimedes' principle.", marks: 2 },
            {
              label: "b",
              prompt:
                "A 0.05 m³ object floats with 60% submerged. Find upthrust.",
              marks: 3,
            },
            { label: "c", prompt: "What is apparent weight?", marks: 2 },
            {
              label: "d",
              prompt: "How do submarines control buoyancy?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Buoyancy",
                statement: "$U=\\rho_f Vg$; apparent weight = W−U.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Upthrust = weight of displaced fluid.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$V_{sub} = 0.6 \\times 0.05 = 0.03\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$U = 1000 \\times 0.03 \\times 9.81 = 294\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$U = 294\\ N$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$W_{app} = W - U$ — weight in fluid.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Ballast tanks filled/emptied.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Control displaced water volume → control buoyancy.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) Archimedes (b) 294 N (c) W−U (d) ballast tanks",
          },
        },
        {
          id: "cial-p-u2-bu-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Archimedes' principle states that the upthrust on a submerged object equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The volume of the object" },
              {
                id: "b",
                text: "The weight of the fluid displaced by the object",
              },
              { id: "c", text: "The density of the object" },
              { id: "d", text: "The weight of the object" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Archimedes' principle",
                statement: "$U = $ weight of displaced fluid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The upthrust is determined by the weight of fluid displaced, not directly by the object's density.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Weight of displaced fluid",
          },
        },
        {
          id: "cial-p-u2-bu-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A solid object of volume $0.030\\ m^3$ is fully submerged in water of density $1000\\ kg\\ m^{-3}$. Calculate the upthrust. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: buoyancyFigure({
            fractionSubmerged: 1,
            caption:
              "$U = \\rho_f V g$ — independent of the object's own density.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "upthrust", answer: 294.3, unit: "N", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Upthrust",
                statement: "$U = \\rho_f V g$.",
              },
            ],
            steps: [
              {
                reasoning: "$U = 1000 \\times 0.030 \\times 9.81$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$U = 294.3\\ N$.", marks: 1, markCode: "M" },
              { reasoning: "Upthrust = $294\\ N$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$U = 294.3\\ N$",
          },
        },
        {
          id: "cial-p-u2-bu-q7",
          difficulty: "core",
          totalMarks: 4,
          stem: "An object of mass $30\\ kg$ and volume $0.025\\ m^3$ is fully submerged in water. Calculate its weight, the upthrust on it, and its apparent weight. Take $g = 9.81\\ m\\ s^{-2}$ and $\\rho_{water}=1000\\ kg\\ m^{-3}$.",
          figure: buoyancyFigure({
            fractionSubmerged: 1,
            caption:
              "Fully submerged: $W = mg$ down, $U = \\rho_f Vg$ up; apparent weight $= W - U$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Buoyancy",
                statement: "$W=mg$; $U=\\rho_fVg$; $W_{app}=W-U$.",
              },
            ],
            steps: [
              {
                reasoning: "$W = 30 \\times 9.81 = 294.3\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$U = 1000 \\times 0.025 \\times 9.81 = 245.25\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$W_{app} = 294.3 - 245.25 = 49.05\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apparent weight $\\approx 49.1\\ N$ downwards.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$W=294.3\\ N$; $U=245.25\\ N$; $W_{app}=49.05\\ N$",
          },
        },
        {
          id: "cial-p-u2-bu-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For an object floating in a fluid, the fraction of its volume submerged is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Always $1$" },
              { id: "b", text: "$\\rho_{fluid}/\\rho_{object}$" },
              { id: "c", text: "$\\rho_{object}/\\rho_{fluid}$" },
              { id: "d", text: "$V_{object}/V_{fluid}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Floating",
                statement: "Fraction submerged = $\\rho_o/\\rho_f$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The displaced fluid's weight must equal the object's weight.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\rho_o/\\rho_f$",
          },
        },
        {
          id: "cial-p-u2-bu-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why does a ship float higher in salt water than in fresh water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fresh water has no upthrust" },
              { id: "b", text: "The ship becomes lighter in salt water" },
              {
                id: "c",
                text: "Salt water is denser, so less volume must be displaced",
              },
              {
                id: "d",
                text: "Salt water has lower density than fresh water",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Buoyancy",
                statement:
                  "Upthrust depends on the density and volume of displaced fluid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Denser fluid gives greater upthrust for the same displaced volume, so less volume needs to be submerged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Salt water is denser",
          },
        },
        {
          id: "cial-p-u2-bu-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain how a submarine changes its depth by altering its ballast tanks.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Buoyancy control",
                statement:
                  "Changing displaced water volume changes upthrust relative to weight.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Filling ballast tanks adds water, increasing the submarine's mass and average density while its displaced volume stays about the same.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Weight can then exceed upthrust, making the submarine sink; partial filling can make average density equal to water for level flight.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Emptying the tanks reduces mass and average density.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Upthrust can then exceed weight, so the submarine rises; continuous adjustment controls depth.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Ballast tanks change mass and displaced volume, altering buoyancy",
          },
        },
        {
          id: "cial-p-u2-bu-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "For a fully submerged object, the upthrust depends on:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The mass of the object" },
              { id: "b", text: "The colour of the object" },
              { id: "c", text: "The volume of fluid displaced" },
              { id: "d", text: "The density of the object" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Upthrust",
                statement: "$U = \\rho_f V g$ for a fully submerged object.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For a given fluid, upthrust depends on displaced volume, not the object's own density.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Volume of fluid displaced",
          },
        },
        {
          id: "cial-p-u2-bu-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An object of density $600\\ kg\\ m^{-3}$ and total volume $0.020\\ m^3$ floats in water of density $1000\\ kg\\ m^{-3}$. Calculate the fraction submerged and the upthrust on the object. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: buoyancyFigure({
            fractionSubmerged: 0.6,
            caption:
              "Fraction $= 600/1000 = 0.6$; $V_{sub} = 0.012\\ m^3$ → $U = \\rho_f V_{sub} g$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "fraction submerged", answer: 0.6 },
              { label: "upthrust", answer: 117.72, unit: "N", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Buoyancy",
                statement:
                  "Fraction submerged $=\\rho_o/\\rho_f$; $U=\\rho_fV_{sub}g$.",
              },
            ],
            steps: [
              {
                reasoning: "Fraction submerged $= 600/1000 = 0.6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Submerged volume $= 0.6 \\times 0.020 = 0.012\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$U = 1000 \\times 0.012 \\times 9.81 = 117.72\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Upthrust $= 117.72\\ N$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Fraction submerged $=0.6$; $U=117.72\\ N$",
          },
        },
        {
          id: "cial-p-u2-bu-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What provides the upthrust that allows a hot air balloon to rise?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The engine thrust of the burner" },
              { id: "b", text: "The mass of the balloon fabric" },
              {
                id: "c",
                text: "The weight of the surrounding air displaced by the balloon",
              },
              { id: "d", text: "The pressure inside the balloon only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Buoyancy in air",
                statement: "Upthrust equals the weight of displaced air.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hot air inside is less dense than surrounding air, so the displaced air weighs more than the balloon system.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Weight of displaced air",
          },
        },
        {
          id: "cial-p-u2-bu-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An object of mass $10\\ kg$ and volume $0.015\\ m^3$ is fully submerged in water. Calculate the upthrust and the object's weight. Take $g = 9.81\\ m\\ s^{-2}$ and $\\rho_{water}=1000\\ kg\\ m^{-3}$.",
          figure: buoyancyFigure({
            fractionSubmerged: 1,
            caption:
              "$U = 1000 \\times 0.015 \\times 9.81$ vs $W = 10 \\times 9.81$ — $U > W$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "upthrust", answer: 147.15, unit: "N", tolerance: 0.01 },
              { label: "weight", answer: 98.1, unit: "N", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Buoyancy",
                statement: "$U=\\rho_fVg$ and $W=mg$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$U = 1000 \\times 0.015 \\times 9.81 = 147.15\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Upthrust = $147.15\\ N$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$W = 10 \\times 9.81 = 98.1\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Weight = $98.1\\ N$; since $U>W$, the object would accelerate upwards if released.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$U=147.15\\ N$; $W=98.1\\ N$",
          },
        },
        {
          id: "cial-p-u2-bu-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Buoyancy and Archimedes' principle.",
          parts: [
            { label: "a", prompt: "State Archimedes' principle.", marks: 2 },
            {
              label: "b",
              prompt:
                "A $0.04\\ m^3$ object is fully submerged in water. Find the upthrust. Take $g=9.81$.",
              marks: 2,
            },
            { label: "c", prompt: "Define apparent weight.", marks: 2 },
            {
              label: "d",
              prompt:
                "Explain why a hydrometer floats higher in a denser liquid.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Buoyancy",
                statement: "$U=\\rho_fVg$; $W_{app}=W-U$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Upthrust equals the weight of the fluid displaced by the object.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$U = 1000 \\times 0.04 \\times 9.81$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$U = 392.4\\ N$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Apparent weight is the weight measured in a fluid: $W-U$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "It is reduced by the upthrust.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "A denser liquid provides greater upthrust for the same displaced volume.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Less of the hydrometer needs to be submerged to balance its weight.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Therefore it floats higher in the denser liquid.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) Archimedes (b) 392.4 N (c) W−U (d) denser→less submerged",
          },
        },
        {
          id: "cial-p-u2-bu-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An object of density $700\\ kg\\ m^{-3}$ and total volume $0.030\\ m^3$ floats in water of density $1000\\ kg\\ m^{-3}$. Calculate the fraction submerged and the upthrust. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: buoyancyFigure({
            fractionSubmerged: 0.7,
            caption: "Fraction $= 700/1000 = 0.7$; $V_{sub} = 0.021\\ m^3$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "fraction submerged", answer: 0.7 },
              { label: "upthrust", answer: 206.01, unit: "N", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Buoyancy",
                statement:
                  "Fraction submerged $=\\rho_o/\\rho_f$; $U=\\rho_fV_{sub}g$.",
              },
            ],
            steps: [
              {
                reasoning: "Fraction submerged $= 700/1000 = 0.7$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Submerged volume $= 0.7 \\times 0.030 = 0.021\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$U = 1000 \\times 0.021 \\times 9.81 = 206.01\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Upthrust $= 206.01\\ N$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Fraction submerged $=0.7$; $U=206.01\\ N$",
          },
        },
        {
          id: "ciealp-u2-buoyancy-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows how the upthrust $U$ on an object varies with the submerged volume $V_{sub}$ in water ($\\rho = 1000\\ kg\\ m^{-3}$, $g = 9.81\\ m\\ s^{-2}$). The object's total volume is $0.040\\ m^3$ and its weight is $350\\ N$. Use the graph to find (a) the upthrust when the object is just fully submerged and (b) the fraction of its volume submerged when it floats.",
          figure: motionGraph({
            x: [0, 0.05],
            y: [0, 500],
            xLabel: "$V_{sub} / m^3$",
            yLabel: "$U / N$",
            points: [
              [0, 0],
              [0.04, 392.4],
              [0.05, 490.5],
            ],
            marks: [
              { at: [0.04, 420], label: "fully submerged" },
              { at: [0.028, 300], label: "$U = W$ floats here" },
            ],
            caption:
              "$U = \\rho g V_{sub}$ is linear in $V_{sub}$ with gradient $\\rho g = 9810\\ N\\ m^{-3}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "upthrust when fully submerged",
                answer: 392.4,
                unit: "N",
                tolerance: 0.1,
              },
              { label: "fraction submerged", answer: 0.892, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Archimedes' principle",
                statement:
                  "$U = \\rho_f V_{sub} g$; floating requires $U = W$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fully submerged $V_{sub} = 0.040\\ m^3$ → $U = 1000 \\times 9.81 \\times 0.040$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$U = 392.4\\ N$.", marks: 1, markCode: "A" },
              {
                reasoning:
                  "Floating: $U = W = 350\\ N$ → $V_{sub} = 350/9810 = 0.0357\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fraction $= 0.0357/0.040 = 0.89$ (89% submerged).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$U = 392.4\\ N$; fraction submerged $= 0.89$",
            commonErrors: [
              "Comparing upthrust with weight instead of solving $U = W$ for the submerged volume.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-p-u2-density-buoyancy-notes",
      title: "Density, pressure and buoyancy — revision notes",
      summary: "Density, hydrostatic pressure, Archimedes' principle.",
      sections: [
        {
          heading: "Density & pressure",
          body: "$\\rho = m/V$; $P = F/A = \\rho gh$. Pressure increases with depth. Fraction submerged = $\\rho_o/\\rho_f$.",
        },
        {
          heading: "Buoyancy",
          body: "Upthrust = weight of displaced fluid ($U = \\rho_f Vg$). Floats when U = W. Salt water denser → floats higher. Submarines use ballast tanks.",
        },
        {
          heading: "Exam checklist",
          body: "For floating objects use $\\rho_o V_{sub} = \\rho_f V_{total}$. Upthrust independent of object density — depends on displaced volume.",
        },
      ],
    },
  ],
};
