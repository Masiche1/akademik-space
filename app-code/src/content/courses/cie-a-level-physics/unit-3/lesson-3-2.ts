import type { Lesson } from "../../../types.ts";
import { heatEngineFigure, pvCycleFigure, pvDiagram } from "../figures.ts";

export const lesson312: Lesson = {
  id: "cial-p-u3-lesson-3-2",
  code: "3-2",
  title: "Thermodynamics",
  goal: "I CAN apply first law of thermodynamics and interpret p–V diagrams.",
  standards: ["9702 17: thermodynamics"],
  vocabulary: [
    {
      term: "Internal energy",
      definition: "Total KE + PE of particles — $U$ (J).",
    },
    {
      term: "First law",
      definition: "$\\Delta U = Q + W$ — energy conservation.",
    },
    {
      term: "Work done by gas",
      definition: "$W = P\\Delta V$ — expansion/compression.",
    },
    { term: "Isothermal", definition: "Constant temperature process." },
    { term: "Adiabatic", definition: "No heat exchange with surroundings." },
    { term: "Isobaric", definition: "Constant pressure process." },
  ],
  concepts: [
    {
      id: "cial-p-u3-first-law",
      title: "First law of thermodynamics",
      skill: "Apply $\\Delta U = Q + W$ to gas processes.",
      lesson: {
        sections: [
          {
            heading: "First law",
            figure: heatEngineFigure({
              caption:
                "Energy balance: heat in $Q_h$ becomes work $W$ plus rejected heat $Q_c$ — the first law $\\Delta U = Q + W$ is the same bookkeeping for a gas.",
            }),
            body: "$\\Delta U = Q + W$ where $Q$ = heat supplied to gas, $W$ = work done ON gas ($W = -P\\Delta V$ for expansion). Sign convention: $Q > 0$ = heat in; $W > 0$ = work done on gas (compression). Alternatively $\\Delta U = Q - W_{by}$ where $W_{by} = P\\Delta V$.",
          },
          {
            heading: "p–V diagrams",
            figure: pvDiagram(),
            body: "Area under curve = work done by gas. Isothermal: $PV = $ const (hyperbola). Adiabatic: steeper than isothermal. Isobaric: horizontal line. Isochoric: vertical line (no work done).",
          },
          {
            heading: "Processes",
            figure: pvDiagram({
              caption:
                "Four process types: isobaric (horizontal), isochoric (vertical, $W=0$), isothermal (hyperbola) and adiabatic (steeper).",
            }),
            body: "Isothermal: $\\Delta U = 0$, $Q = W$. Adiabatic: $Q = 0$, $\\Delta U = -W$. Isobaric: $W = P\\Delta V$. Free expansion: $W = 0$, $Q = 0$, $\\Delta U = 0$ (ideal gas).",
          },
        ],
        keyFormulas: [
          { name: "First law", statement: "$\\Delta U = Q + W$" },
          { name: "Work", statement: "$W = P\\Delta V$" },
        ],
        workedExample: {
          problem:
            "A gas expands at constant pressure 100 kPa from 2 m³ to 3 m³. Work done by gas?",
          figure: pvDiagram({
            caption:
              "Isobaric expansion: work = area of the rectangle $P\\Delta V = 100\\ kJ$.",
          }),
          solution:
            "$W = P\\Delta V = 100,000 \\times 1 = 100,000\\ J = 100\\ kJ$.",
        },
      },
      questions: [
        {
          id: "cial-p-u3-1l-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the first law of thermodynamics state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy is conserved — $\\Delta U = Q + W$" },
              { id: "b", text: "Absolute zero is unreachable" },
              { id: "c", text: "Entropy always increases" },
              { id: "d", text: "Heat flows from hot to cold" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "First law",
                statement: "$\\Delta U = Q + W$.",
              },
            ],
            steps: [
              {
                reasoning: "First law = energy conservation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta U = Q + W$",
          },
        },
        {
          id: "cial-p-u3-1l-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas expands from 1 m³ to 3 m³ at constant pressure 200 kPa. Calculate work done by gas.",
          figure: pvDiagram({
            caption:
              "Isobaric expansion: $W = P\\Delta V = 200\\,kPa \\times 2\\,m^3$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "law", name: "Work", statement: "$W = P\\Delta V$." },
            ],
            steps: [
              {
                reasoning: "$\\Delta V = 3 - 1 = 2\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$W = 200,000 \\times 2 = 400,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$W = 400\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W = 400\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-1l-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In an isothermal process, what is $\\Delta U$ and why?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Isothermal",
                statement:
                  "Constant T → constant average KE → $\\Delta U = 0$.",
              },
            ],
            steps: [
              {
                reasoning: "Isothermal = constant temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Temperature ∝ average KE → internal energy unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta U = 0$ for ideal gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "All heat in = work out ($Q = W$).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\Delta U = 0$ — constant temperature",
          },
        },
        {
          id: "cial-p-u3-1l-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "First law of thermodynamics.",
          parts: [
            { label: "a", prompt: "State the first law.", marks: 2 },
            { label: "b", prompt: "What is work done by a gas?", marks: 2 },
            {
              label: "c",
              prompt: "In an adiabatic process, what is Q?",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "A gas has 500 J heat supplied and does 300 J work. Find $\\Delta U$.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Thermodynamics",
                statement: "$\\Delta U = Q + W$; adiabatic Q=0.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\Delta U = Q + W$ — energy conservation.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$W = P\\Delta V$ — expansion work.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$Q = 0$ — no heat exchange.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$\\Delta U = Q - W_{by} = 500 - 300$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$\\Delta U = 200\\ J$.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) ΔU=Q+W (b) PΔV (c) Q=0 (d) 200 J",
          },
        },
        {
          id: "cial-p-u3-1l-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the sign convention $\\Delta U = Q + W$, what does $W$ represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total internal energy" },
              { id: "b", text: "Work done on the gas" },
              { id: "c", text: "Work done by the gas" },
              { id: "d", text: "Heat lost by the gas" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "First law",
                statement: "$\\Delta U=Q+W$ where $W$ is work done on the gas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Work done on the gas increases its internal energy; expansion work done by the gas has the opposite sign.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Work done on the gas",
          },
        },
        {
          id: "cial-p-u3-1l-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas expands at constant pressure $150\\ kPa$ from volume $1.5\\ m^3$ to $2.5\\ m^3$. Calculate the work done by the gas.",
          figure: pvDiagram({
            caption: "Constant pressure → work is the rectangle $P\\Delta V$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "work done by gas", answer: 150000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Work done",
                statement: "$W_{by}=P\\Delta V$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta V = 2.5-1.5 = 1.0\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$W = 150\\,000 \\times 1.0 = 150\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$W = 150\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W = 150\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-1l-q7",
          difficulty: "core",
          totalMarks: 4,
          stem: "In an adiabatic process the gas does $80\\ kJ$ of work. Explain what happens to the internal energy and temperature of the gas.",
          figure: pvDiagram({
            caption:
              "Adiabatic expansion: no heat exchange ($Q=0$), so $\\Delta U = -W_{by}$ and the gas cools.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Adiabatic process",
                statement:
                  "$Q=0$, so $\\Delta U=-W_{by}$ in the work-by convention.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An adiabatic process has no heat exchange with the surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The gas does $80\\ kJ$ of work, so it loses internal energy.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$\\Delta U = -80\\ kJ$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "For an ideal gas, internal energy depends on temperature, so the gas cools.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\Delta U=-80\\ kJ$; gas cools",
          },
        },
        {
          id: "cial-p-u3-1l-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which process is the work done by a gas zero?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Isothermal compression" },
              { id: "b", text: "Isobaric expansion" },
              { id: "c", text: "Isochoric process" },
              { id: "d", text: "Adiabatic expansion" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Isochoric process",
                statement:
                  "Constant volume gives $\\Delta V=0$ and $W=P\\Delta V=0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "No volume change means no expansion or compression work.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Isochoric process",
          },
        },
        {
          id: "cial-p-u3-1l-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gas receives $600\\ J$ of heat and does $200\\ J$ of work. What is its change in internal energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$800\\ J$" },
              { id: "b", text: "$-400\\ J$" },
              { id: "c", text: "$400\\ J$" },
              { id: "d", text: "$200\\ J$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "First law",
                statement: "$\\Delta U=Q-W_{by}=600-200$.",
              },
            ],
            steps: [
              { reasoning: "$\\Delta U = 400\\ J$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$400\\ J$",
          },
        },
        {
          id: "cial-p-u3-1l-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why the area under a p–V curve gives the work done by a gas.",
          figure: pvDiagram(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "p–V diagram",
                statement:
                  "$dW = P\\,dV$, so total work is the integral of pressure over volume change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Work done by a gas in a small volume change is $P\\Delta V$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each thin strip under the curve has area $P\\Delta V$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Adding all strips gives the total work done by the gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore the area under the p–V curve equals the work done.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Area under p–V = work because each strip is PΔV",
          },
        },
        {
          id: "cial-p-u3-1l-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For an ideal gas undergoing an isothermal process, what is $\\Delta U$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Positive" },
              { id: "b", text: "Equal to the heat supplied" },
              { id: "c", text: "Negative" },
              { id: "d", text: "Zero" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Isothermal process",
                statement:
                  "Constant temperature means constant average kinetic energy and $\\Delta U=0$ for an ideal gas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Internal energy depends on temperature for an ideal gas, so it does not change.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta U = 0$",
          },
        },
        {
          id: "cial-p-u3-1l-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas expands isobarically at $100\\ kPa$ from $1.0\\ m^3$ to $3.0\\ m^3$ and absorbs $250\\ kJ$ of heat. Calculate the work done by the gas and the change in internal energy.",
          figure: pvDiagram({
            caption:
              "$W_{by} = P\\Delta V$ is the shaded area; $\\Delta U = Q - W_{by}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "work done by gas", answer: 200000, unit: "J" },
              { label: "change in internal energy", answer: 50000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "First law",
                statement: "$W_{by}=P\\Delta V$; $\\Delta U=Q-W_{by}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$W_{by} = 100\\,000 \\times (3.0-1.0) = 200\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Work done by gas = $200\\ kJ$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$\\Delta U = 250\\,000 - 200\\,000 = 50\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$\\Delta U = 50\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W=200\\ kJ$; $\\Delta U=50\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-1l-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which thermodynamic process has $Q = 0$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Isochoric" },
              { id: "b", text: "Isobaric" },
              { id: "c", text: "Isothermal" },
              { id: "d", text: "Adiabatic" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Adiabatic process",
                statement: "No heat is exchanged with the surroundings.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In an adiabatic process $Q=0$, so energy changes only through work.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Adiabatic",
          },
        },
        {
          id: "cial-p-u3-1l-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas is compressed isobarically at $120\\ kPa$ from $2.0\\ m^3$ to $1.0\\ m^3$. During compression $30\\ kJ$ of heat is supplied to the gas. Calculate the work done on the gas and its change in internal energy.",
          figure: pvDiagram({
            caption:
              "Isobaric compression: work done ON gas $= P|\\Delta V|$; $\\Delta U = Q + W_{on}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "work done on gas", answer: 120000, unit: "J" },
              { label: "change in internal energy", answer: 150000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "First law",
                statement:
                  "$W_{on}=P|\\Delta V|$ for compression; $\\Delta U=Q+W_{on}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Volume decreases by $1.0\\ m^3$, so work done on gas $=120\\,000 \\times 1.0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Work done on gas = $120\\ kJ$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$\\Delta U = Q + W_{on} = 30\\,000 + 120\\,000$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$\\Delta U = 150\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W_{on}=120\\ kJ$; $\\Delta U=150\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-1l-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "First law of thermodynamics.",
          parts: [
            {
              label: "a",
              prompt: "State the first law of thermodynamics.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A gas expands isobarically at $80\\ kPa$ from $0.5\\ m^3$ to $2.5\\ m^3$. Find the work done by the gas.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "In an isothermal process, what is $\\Delta U$ for an ideal gas?",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "A gas absorbs $400\\ J$ and does $150\\ J$ of work. Find $\\Delta U$ and explain the sign.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "First law",
                statement:
                  "$\\Delta U=Q-W_{by}$; isothermal ideal gas has $\\Delta U=0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$\\Delta U = Q + W$ or equivalently $\\Delta U = Q-W_{by}$.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$W = 80\\,000 \\times (2.5-0.5) = 160\\,000\\ J$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$\\Delta U = 0$ because temperature is constant.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$\\Delta U = 400 - 150 = 250\\ J$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The positive sign means internal energy increases because heat supplied exceeds work done by the gas.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) ΔU=Q+W (b) 160 kJ (c) 0 (d) 250 J increase",
          },
        },
        {
          id: "cial-p-u3-1l-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An ideal gas expands isothermally and absorbs $250\\ kJ$ of heat. Calculate the work done by the gas and the work done on the gas.",
          figure: pvDiagram({
            caption:
              "Isothermal: $\\Delta U = 0$ so all heat absorbed becomes work done by the gas.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "work done by gas", answer: 250000, unit: "J" },
              { label: "work done on gas", answer: -250000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "First law",
                statement:
                  "Isothermal ideal gas: $\\Delta U=0$, so $Q=W_{by}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Because $\\Delta U=0$, heat absorbed equals work done by the gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$W_{by} = 250\\,000\\ J$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Work done on the gas is equal and opposite: $-250\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$W_{on} = -250\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W_{by}=250\\ kJ$; $W_{on}=-250\\ kJ$",
          },
        },
      ],
    },
    {
      id: "cial-p-u3-pv",
      title: "p–V diagrams",
      skill: "Interpret p–V diagrams for different thermodynamic processes.",
      lesson: {
        sections: [
          {
            heading: "Reading p–V diagrams",
            figure: pvDiagram(),
            body: "p (y-axis) vs V (x-axis). Area under curve = work done by gas. Isobaric: horizontal line. Isochoric: vertical line (W=0). Isothermal: hyperbola ($PV$ = const). Adiabatic: steeper curve.",
          },
          {
            heading: "Cycles",
            figure: pvCycleFigure(),
            body: "Closed cycle: net work = area enclosed. Clockwise cycle: net work done BY gas (heat engine). Anticlockwise: work done ON gas (refrigerator/heat pump). Efficiency = useful work/heat input.",
          },
          {
            heading: "Processes on p–V",
            figure: pvDiagram({
              caption:
                "Expansion moves right along the curve (work out); compression moves left (work in). Isothermal expansion keeps $T$ constant so $\\Delta U = 0$.",
            }),
            body: "Expansion: V increases, work done by gas positive. Compression: V decreases, work done on gas positive. Isothermal expansion: gas absorbs heat, does work, $\\Delta U = 0$. Adiabatic expansion: gas cools, does work, $\\Delta U < 0$.",
          },
        ],
        keyFormulas: [
          { name: "Work", statement: "Area under p–V curve = work done" },
          { name: "Cycle", statement: "Net W = area enclosed" },
        ],
        workedExample: {
          problem:
            "A gas expands isobarically from 1 m³ to 4 m³ at 150 kPa then compresses isochorically back. Sketch p–V and find work.",
          figure: pvCycleFigure({
            caption:
              "Rectangle on the p–V plane: work = area $= 150\\ kPa \\times 3\\ m^3 = 450\\ kJ$.",
          }),
          solution:
            "Rectangle: $W = P\\Delta V = 150,000 \\times 3 = 450,000\\ J$.",
        },
      },
      questions: [
        {
          id: "cial-p-u3-pv-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the area under a p–V diagram represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Heat transferred" },
              { id: "b", text: "Work done" },
              { id: "c", text: "Internal energy" },
              { id: "d", text: "Temperature" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "p–V diagram",
                statement: "Area = work done.",
              },
            ],
            steps: [
              { reasoning: "Area under p–V = work.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Work done",
          },
        },
        {
          id: "cial-p-u3-pv-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas expands isobarically at 100 kPa from 2 m³ to 5 m³. Find work done.",
          figure: pvDiagram({
            caption:
              "Isobaric: $W = P\\Delta V = 100\\,kPa \\times 3\\,m^3 = 300\\,kJ$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Isobaric work",
                statement: "$W = P\\Delta V$.",
              },
            ],
            steps: [
              {
                reasoning: "$W = 100,000 \\times (5-2)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$W = 300,000\\ J$.", marks: 1, markCode: "M" },
              { reasoning: "$W = 300\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W = 300\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-pv-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why is an isothermal curve steeper than an adiabatic curve on a p–V diagram?",
          figure: pvDiagram(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "p–V curves",
                statement: "Adiabatic steeper — no heat exchange.",
              },
            ],
            steps: [
              {
                reasoning: "Isothermal: heat enters to maintain T.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Adiabatic: no heat exchange — gas cools on expansion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cooling → pressure drops faster → steeper curve.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Adiabatic always steeper than isothermal from same point.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Adiabatic steeper — no heat input",
          },
        },
        {
          id: "cial-p-u3-pv-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "p–V diagrams.",
          parts: [
            {
              label: "a",
              prompt: "What does area under p–V represent?",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Sketch/describe an isobaric process on p–V.",
              marks: 2,
            },
            { label: "c", prompt: "What is a clockwise cycle?", marks: 2 },
            {
              label: "d",
              prompt:
                "A gas does 600 J work expanding isobarically at 200 kPa. Find volume change.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "p–V",
                statement: "Area=W; clockwise=heat engine.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Work done by gas.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Horizontal line at constant p.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "V changes, p constant.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Net work done by gas (heat engine).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Area enclosed = net work.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "$\\Delta V = W/P = 600,000/200,000$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$\\Delta V = 3\\ m^3$.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) work (b) horizontal (c) heat engine (d) 3 m³",
          },
        },
        {
          id: "cial-p-u3-pv-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a p–V diagram, what quantity is represented by the area under the curve?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Work done by the gas" },
              { id: "b", text: "Heat absorbed" },
              { id: "c", text: "Efficiency" },
              { id: "d", text: "Internal energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "p–V diagram",
                statement: "Area under the curve equals work done by the gas.",
              },
            ],
            steps: [
              {
                reasoning: "Each strip has area $P\\Delta V$, which is work.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Work done by the gas",
          },
        },
        {
          id: "cial-p-u3-pv-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas expands isobarically at $80\\ kPa$ from $1.0\\ m^3$ to $4.0\\ m^3$. Calculate the work done by the gas.",
          figure: pvDiagram({
            caption:
              "Isobaric expansion: $W = P\\Delta V$ is the area under the horizontal line.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "work done by gas", answer: 240000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Isobaric work",
                statement: "$W = P\\Delta V$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta V = 4.0-1.0 = 3.0\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$W = 80\\,000 \\times 3.0 = 240\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$W = 240\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W = 240\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-pv-q7",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe and explain an isochoric process on a p–V diagram.",
          figure: pvDiagram({
            caption:
              "Isochoric = vertical line at constant $V$; $\\Delta V = 0$ so no work is done.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Isochoric process",
                statement: "Constant volume is represented by a vertical line.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Volume remains constant, so the process is a vertical line on a p–V diagram.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pressure changes while volume does not.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Because $\\Delta V=0$, the work done is $W=P\\Delta V=0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Any heat exchanged changes only the internal energy.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Vertical line; constant V; W=0",
          },
        },
        {
          id: "cial-p-u3-pv-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A clockwise cycle on a p–V diagram represents:",
          figure: pvCycleFigure(),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An adiabatic process" },
              { id: "b", text: "A refrigerator" },
              { id: "c", text: "A heat engine doing net work" },
              { id: "d", text: "An isothermal process" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Thermodynamic cycle",
                statement: "Clockwise cycles have net work done by the gas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The enclosed area is positive work output, as in a heat engine.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Heat engine",
          },
        },
        {
          id: "cial-p-u3-pv-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gas does $500\\ kJ$ of work during expansion at constant pressure $250\\ kPa$. What is the volume change?",
          figure: pvDiagram({
            caption:
              "$W = P\\Delta V \\Rightarrow \\Delta V = W/P$ — the width of the isobaric rectangle.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$125\\ m^3$" },
              { id: "b", text: "$2.0\\ m^3$" },
              { id: "c", text: "$2000\\ m^3$" },
              { id: "d", text: "$0.5\\ m^3$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Isobaric work",
                statement: "$\\Delta V = W/P$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta V = 500\\,000/250\\,000 = 2.0\\ m^3$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.0\\ m^3$",
          },
        },
        {
          id: "cial-p-u3-pv-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why an isothermal process appears as a curve rather than a horizontal line on a p–V diagram.",
          figure: pvDiagram(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Isothermal process",
                statement: "$PV=constant$, so $p$ decreases as $V$ increases.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Temperature remains constant during an isothermal process.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "For a fixed amount of gas, $PV=nRT$ gives $PV=constant$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore pressure is inversely proportional to volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The p–V graph is a rectangular hyperbola, not a horizontal line.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$PV$ constant gives a hyperbola",
          },
        },
        {
          id: "cial-p-u3-pv-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "An anticlockwise cycle on a p–V diagram is characteristic of:",
          figure: pvCycleFigure({
            caption:
              "Anticlockwise traversal reverses the arrows — net work is done ON the gas (refrigerator/heat pump).",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An isochoric process" },
              { id: "b", text: "A heat engine" },
              { id: "c", text: "An isobaric process" },
              { id: "d", text: "A refrigerator or heat pump" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Thermodynamic cycle",
                statement: "Anticlockwise cycles have work done on the gas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Work input is required to move heat from cold to hot, as in a refrigerator.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Refrigerator or heat pump",
          },
        },
        {
          id: "cial-p-u3-pv-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas expands isobarically at $100\\ kPa$ from $1.0\\ m^3$ to $4.0\\ m^3$, then is compressed isobarically at $50\\ kPa$ back to $1.0\\ m^3$. The vertical legs of the cycle involve no volume change. Calculate the net work done by the gas in the cycle.",
          figure: pvCycleFigure({
            caption:
              "Net work = enclosed area $= (100-50)\\,kPa \\times 3\\,m^3 = 150\\,kJ$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "net work done by gas", answer: 150000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "p–V cycle",
                statement:
                  "Net work is the algebraic sum of $P\\Delta V$ for each process.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expansion work $=100\\,000 \\times (4.0-1.0)=300\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Compression work $=50\\,000 \\times (1.0-4.0)=-150\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Vertical legs have $\\Delta V=0$, so they do no work.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net work $=300\\,000-150\\,000=150\\,000\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$W_{net}=150\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-pv-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Compared with an isothermal curve through the same point, an adiabatic curve on a p–V diagram is:",
          figure: pvDiagram(),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Steeper" },
              { id: "b", text: "Identical" },
              { id: "c", text: "Less steep" },
              { id: "d", text: "Horizontal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "p–V curves",
                statement:
                  "Adiabatic expansion cools the gas, so pressure falls faster than in an isothermal expansion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "No heat enters during adiabatic expansion, causing a steeper pressure drop.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Steeper",
          },
        },
        {
          id: "cial-p-u3-pv-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas is compressed isobarically at $150\\ kPa$ from $3.0\\ m^3$ to $1.0\\ m^3$. Calculate the work done on the gas.",
          figure: pvDiagram({
            caption:
              "Compression at constant $p$: work done ON gas $= P|\\Delta V|$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "work done on gas", answer: 300000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Compression work",
                statement: "$W_{on}=P|\\Delta V|$ for compression.",
              },
            ],
            steps: [
              {
                reasoning: "$|\\Delta V| = 3.0-1.0 = 2.0\\ m^3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$W_{on}=150\\,000 \\times 2.0 = 300\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$W_{on}=300\\ kJ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W_{on}=300\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-pv-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "p–V diagrams and thermodynamic processes.",
          figure: pvCycleFigure(),
          parts: [
            {
              label: "a",
              prompt: "What does the area under a p–V curve represent?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A gas expands isobarically at $120\\ kPa$ from $0.5\\ m^3$ to $2.0\\ m^3$. Find the work done.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Why is an adiabatic curve steeper than an isothermal curve through the same point?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A clockwise rectangular cycle has expansion at $200\\ kPa$ from $1\\ m^3$ to $3\\ m^3$ and return at $100\\ kPa$ from $3\\ m^3$ to $1\\ m^3$. Find the net work done by the gas.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "p–V diagrams",
                statement:
                  "Area = work; isothermal $PV$ constant; adiabatic steeper.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Work done by the gas.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$W = 120\\,000 \\times (2.0-0.5) = 180\\,000\\ J$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "An adiabatic curve is steeper because no heat enters during expansion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The gas cools, so pressure falls faster than in an isothermal process.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Expansion work $=200\\,000 \\times (3-1)=400\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Return work $=100\\,000 \\times (1-3)=-200\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Vertical legs do no work.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Net work $=400\\,000-200\\,000=200\\,000\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) work (b) 180 kJ (c) adiabatic steeper (d) 200 kJ",
          },
        },
        {
          id: "cial-p-u3-pv-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A gas expands isobarically at $120\\ kPa$ from $2.0\\ m^3$ to $5.0\\ m^3$, then is compressed isobarically at $80\\ kPa$ back to $2.0\\ m^3$. Calculate the work done during expansion and the net work done by the gas in the cycle.",
          figure: pvCycleFigure({
            caption:
              "Expansion at $120\\,kPa$ and return at $80\\,kPa$ — net work is the enclosed rectangle area.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "work during expansion", answer: 360000, unit: "J" },
              { label: "net work done by gas", answer: 120000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "p–V work",
                statement: "$W_{by}=P\\Delta V$ for each isobaric process.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expansion work $=120\\,000 \\times (5.0-2.0)=360\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Work during expansion = $360\\ kJ$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Compression work $=80\\,000 \\times (2.0-5.0)=-240\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net work $=360\\,000-240\\,000=120\\,000\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Expansion work $=360\\ kJ$; net work $=120\\ kJ$",
          },
        },
        {
          id: "cial-p-u3-pv-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A fixed mass of gas undergoes a clockwise rectangular cycle on the $p$–$V$ diagram shown. It expands isobarically at $300\\ kPa$ from $V = 1.0\\ m^3$ to $4.0\\ m^3$, then is compressed isobarically at $150\\ kPa$ back to $V = 1.0\\ m^3$. The two vertical legs are isochoric.",
          figure: pvCycleFigure({
            caption:
              "Expansion at $300\\,kPa$, return at $150\\,kPa$: net work is the enclosed area.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "work done by gas during expansion",
                answer: 900000,
                unit: "J",
              },
              {
                label: "net work done by gas in cycle",
                answer: 450000,
                unit: "J",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "p–V work",
                statement:
                  "$W_{by}=P\\Delta V$ per process; net work = enclosed area.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expansion: $W = 300\\,000 \\times (4.0-1.0) = 900\\,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Work during expansion = $900\\ kJ$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Compression: $W = 150\\,000 \\times (1.0-4.0) = -450\\,000\\ J$; net $= 900\\,000-450\\,000$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net work = $450\\ kJ$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Expansion work $=900\\ kJ$; net work $=450\\ kJ$",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-p-u3-thermo-notes",
      title: "Thermodynamics — revision notes",
      summary: "First law, work done, p–V diagrams and processes.",
      sections: [
        {
          heading: "First law",
          body: "$\\Delta U = Q + W$ ($W$ = work done ON gas). $W = P\\Delta V$. Isothermal: $\\Delta U = 0$; adiabatic: $Q = 0$; isobaric: constant P.",
        },
        {
          heading: "p–V diagrams",
          body: "Area under curve = work. Isobaric = horizontal; isochoric = vertical; isothermal = hyperbola; adiabatic = steeper. Clockwise cycle = heat engine.",
        },
        {
          heading: "Exam checklist",
          body: "Watch sign conventions — work done BY gas vs ON gas. For cycles find enclosed area.",
        },
      ],
    },
  ],
};
