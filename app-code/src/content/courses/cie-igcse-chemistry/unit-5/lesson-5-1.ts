import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, energyProfileFigure } from "../figures.ts";

export const lesson151: Lesson = {
  id: "ciecy-u5-lesson-5-1",
  code: "5-1",
  title: "Exothermic and Endothermic Reactions",
  goal: "I CAN distinguish exothermic and endothermic reactions and describe energy changes and calorimetry.",
  standards: ["0654 5.1", "0654 5.2"],
  vocabulary: [
    {
      term: "Exothermic",
      definition: "Releases energy to surroundings (ΔH negative).",
    },
    {
      term: "Endothermic",
      definition: "Absorbs energy from surroundings (ΔH positive).",
    },
    {
      term: "Enthalpy change (ΔH)",
      definition: "Heat energy change in a reaction at constant pressure.",
    },
    {
      term: "Activation energy",
      definition: "Minimum energy needed to start a reaction.",
    },
    {
      term: "Calorimetry",
      definition: "Measuring heat energy changes using temperature change.",
    },
    {
      term: "Bond energy",
      definition:
        "Energy needed to break one mole of bonds (endothermic) or released forming them (exothermic).",
    },
    {
      term: "Energy level diagram",
      definition: "Shows energy of reactants/products and activation energy.",
    },
    {
      term: "Catalyst",
      definition:
        "Speeds up reaction by lowering activation energy; not consumed.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u5-exo-endo",
      title: "Energy changes in reactions",
      skill:
        "Distinguish exothermic and endothermic reactions using energy level diagrams.",
      lesson: {
        sections: [
          {
            heading: "Exothermic vs endothermic",
            figure: compareTables(
              {
                title: "Exothermic",
                columns: ["", ""],
                rows: [
                  ["ΔH", "Negative"],
                  ["Energy flow", "Released to surroundings"],
                  ["Temperature", "Surroundings warm up"],
                  ["Example", "Combustion, respiration"],
                ],
              },
              {
                title: "Endothermic",
                columns: ["", ""],
                rows: [
                  ["ΔH", "Positive"],
                  ["Energy flow", "Absorbed from surroundings"],
                  ["Temperature", "Surroundings cool down"],
                  ["Example", "Thermal decomposition, photosynthesis"],
                ],
              },
            ),
            body: "| | Exothermic | Endothermic |\n|---|---|---|\n| Energy flow | released to surroundings | absorbed from surroundings |\n| ΔH | negative | positive |\n| Examples | combustion, respiration, neutralisation | thermal decomposition, photosynthesis |\n| Temperature | surroundings warm up | surroundings cool down |",
          },
          {
            heading: "Energy level diagram",
            figure: energyProfileFigure({
              exo: true,
              caption:
                "Exothermic: products sit lower — ΔH released. Endothermic reverses the levels.",
            }),
            body: "Exothermic: products **lower** energy than reactants (energy released = drop).\nEndothermic: products **higher** energy (energy absorbed = rise).\nActivation energy = peak − reactants, always positive.",
          },
        ],
        keyFormulas: [
          {
            name: "Calorimetry",
            statement:
              "$q = mc\\Delta T$ ($m$ = mass, $c$ = specific heat capacity 4.18 J/g°C for water)",
          },
        ],
        workedExample: {
          problem:
            "Classify: burning methane; thermal decomposition of calcium carbonate.",
          figure: compareTables(
            {
              title: "Burning methane",
              columns: ["", ""],
              rows: [
                ["Type", "Exothermic"],
                [
                  "Reason",
                  "C–H and O=O bonds break but stronger C=O and O–H form → net release",
                ],
              ],
            },
            {
              title: "CaCO₃ decomposition",
              columns: ["", ""],
              rows: [
                ["Type", "Endothermic"],
                [
                  "Reason",
                  "Strong CaCO₃ lattice must be broken — absorbs heat",
                ],
              ],
            },
          ),
          solution:
            "Burning methane: exothermic (combustion releases energy). Thermal decomposition of CaCO₃: endothermic (absorbs heat to break down).",
        },
      },
      questions: [
        {
          id: "ciecy-u5-exo-endo-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which type of reaction releases energy to the surroundings?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exothermic" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Endothermic" },
              { id: "d", text: "Both equally" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Exothermic",
                statement: "Energy released (exo = out).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{exo = out}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Exothermic",
            commonErrors: ["Confusing 'exo' prefix meaning."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the sign of ΔH for an exothermic reaction and give one example.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exothermic",
                statement: "ΔH negative; e.g. combustion/neutralisation.",
              },
            ],
            steps: [
              { reasoning: "Negative sign.", marks: 1, markCode: "M" },
              { reasoning: "Example.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "ΔH is negative; e.g. combustion of methane or neutralisation.",
            commonErrors: ["Positive sign — that's endothermic."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why photosynthesis is endothermic using an energy level diagram description.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Endothermic",
                statement: "Products higher energy; energy absorbed.",
              },
            ],
            steps: [
              {
                reasoning: "Photosynthesis stores energy in glucose.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy absorbed from light → ΔH positive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products higher than reactants on diagram.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Photosynthesis absorbs light energy to build glucose, so products have higher energy than reactants — ΔH positive (endothermic).",
            commonErrors: ["Saying plants 'create' energy — they absorb it."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe how to measure the energy released in a reaction using calorimetry.",
          parts: [
            {
              label: "a",
              prompt: "Describe the experimental setup.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State the formula for heat energy.",
              marks: 2,
            },
            { label: "c", prompt: "List two sources of error.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calorimetry",
                statement: "q = mcΔT; measure temp rise of water.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reactants in insulated container with thermometer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Measure temp before/after.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete setup.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "q = mcΔT.",
                working: "q = mc\\Delta T",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State with variables.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Heat loss to surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Incomplete reaction / impurities.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid error.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) insulated reaction, thermometer, ΔT (b) q=mcΔT (c) heat loss, incomplete reaction",
            commonErrors: ["In (c) only one error — need two."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which type of reaction absorbs energy from the surroundings?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Endothermic" },
              { id: "b", text: "Neutralisation only" },
              { id: "c", text: "Combustion only" },
              { id: "d", text: "Exothermic" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Endothermic",
                statement: "Energy is absorbed; $\\Delta H$ positive.",
              },
            ],
            steps: [
              {
                reasoning: "Endo means energy in.",
                working: "\\text{endo} = \\text{absorb}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Endothermic",
            commonErrors: ["Confusing endothermic with exothermic."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An exothermic reaction releases $2\\ \\text{kJ}$ of energy. State the sign and value of $\\Delta H$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -2, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Enthalpy sign",
                statement: "Exothermic $\\Delta H < 0$.",
              },
            ],
            steps: [
              {
                reasoning: "Released energy is negative for the system.",
                working: "\\Delta H = -2\\ \\text{kJ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State signed value.",
                working: "\\Delta H = -2\\ \\text{kJ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -2\\ \\text{kJ}$",
            commonErrors: ["Giving $+2\\ \\text{kJ}."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give one exothermic and one endothermic example and state the sign of $\\Delta H$ for each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Examples",
                statement:
                  "Exothermic releases heat; endothermic absorbs heat.",
              },
            ],
            steps: [
              {
                reasoning: "Name an exothermic process, e.g. combustion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Give its $\\Delta H < 0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Name an endothermic process, e.g. thermal decomposition, with $\\Delta H > 0$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exothermic e.g. combustion $\\Delta H<0$; endothermic e.g. thermal decomposition $\\Delta H>0$.",
            commonErrors: ["Giving two examples of the same type."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which process is endothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Thermal decomposition of calcium carbonate" },
              { id: "b", text: "Burning methane" },
              { id: "c", text: "Neutralisation of acid and alkali" },
              { id: "d", text: "Respiration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Endothermic",
                statement: "Thermal decomposition absorbs heat.",
              },
            ],
            steps: [
              {
                reasoning: "CaCO₃ decomposition needs heat input.",
                working: "\\text{decomposition} \\to \\text{endothermic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Thermal decomposition of calcium carbonate",
            commonErrors: ["Choosing combustion as endothermic."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Products have $30\\ \\text{kJ}$ higher energy than reactants. What is $\\Delta H$?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 30, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Enthalpy sign",
                statement: "Products higher than reactants means endothermic.",
              },
            ],
            steps: [
              {
                reasoning: "Energy must be absorbed to reach products.",
                working: "\\Delta H = +30\\ \\text{kJ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Positive sign for endothermic.",
                working: "\\Delta H > 0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = +30\\ \\text{kJ}$",
            commonErrors: ["Giving $-30\\ \\text{kJ}."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the energy level diagram for an exothermic reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy level diagram",
                statement: "Products lower than reactants; energy released.",
              },
            ],
            steps: [
              {
                reasoning: "Reactants start at a higher energy level.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy rises to an activation-energy peak.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products end at a lower energy level.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The downward difference is $\\Delta H < 0$ and is released.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Reactants are higher than products; a peak represents activation energy and the drop is exothermic $\\Delta H<0$.",
            commonErrors: ["Drawing products higher than reactants."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the sign of activation energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It depends on temperature" },
              { id: "b", text: "Positive" },
              { id: "c", text: "Zero" },
              { id: "d", text: "Negative" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Activation energy",
                statement:
                  "Ea is always positive energy required to start reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Activation energy is required input.",
                working: "E_a > 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Positive",
            commonErrors: ["Thinking Ea can be negative."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "An endothermic reaction absorbs $4\\ \\text{kJ}$. State $\\Delta H$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Enthalpy sign",
                statement: "Endothermic $\\Delta H > 0$.",
              },
            ],
            steps: [
              {
                reasoning: "Absorbed energy gives positive $\\Delta H$.",
                working: "\\Delta H = +4\\ \\text{kJ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State positive value.",
                working: "+4\\ \\text{kJ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = +4\\ \\text{kJ}$",
            commonErrors: ["Giving $-4\\ \\text{kJ}."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how temperature change of the surroundings indicates exothermic or endothermic reactions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature change",
                statement:
                  "Exothermic warms surroundings; endothermic cools them.",
              },
            ],
            steps: [
              {
                reasoning: "Exothermic releases heat to surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Temperature of surroundings rises.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Endothermic absorbs heat from surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Temperature of surroundings falls.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exothermic reactions warm the surroundings (temperature rises); endothermic reactions cool them (temperature falls).",
            commonErrors: ["Reversing the temperature effects."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process is exothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Dissolving ammonium nitrate" },
              { id: "b", text: "Respiration" },
              { id: "c", text: "Photosynthesis" },
              { id: "d", text: "Thermal decomposition" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Respiration",
                statement: "Respiration releases energy.",
              },
            ],
            steps: [
              {
                reasoning: "Respiration releases energy as heat.",
                working: "\\text{respiration} \\to \\text{exo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Respiration",
            commonErrors: ["Confusing respiration with photosynthesis."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Products are $25\\ \\text{kJ}$ lower in energy than reactants. What is $\\Delta H$?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -25, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Enthalpy sign",
                statement: "Products lower than reactants means exothermic.",
              },
            ],
            steps: [
              {
                reasoning: "Energy is released when products are lower.",
                working: "\\Delta H = -25\\ \\text{kJ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Negative sign for exothermic.",
                working: "\\Delta H < 0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -25\\ \\text{kJ}$",
            commonErrors: ["Giving $+25\\ \\text{kJ}."],
          },
        },
        {
          id: "ciecy-u5-exo-endo-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why combustion reactions are exothermic using energy levels.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Combustion",
                statement: "Products have lower energy than reactants.",
              },
            ],
            steps: [
              {
                reasoning: "Combustion releases heat and light.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy is released to surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Products are at lower energy than reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore $\\Delta H < 0$ and the reaction is exothermic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Combustion releases energy, so products are lower in energy than reactants and $\\Delta H<0$; it is exothermic.",
            commonErrors: ["Saying combustion absorbs heat."],
          },
        },
      ],
    },
    {
      id: "ciecy-u5-bond-energies",
      title: "Bond energies and activation energy",
      skill:
        "Explain how bond breaking/forming determines energy changes and how catalysts work.",
      lesson: {
        sections: [
          {
            heading: "Bond energies",
            figure: acctTable(
              ["Quantity", "Meaning"],
              [
                ["Bond energy", "Energy needed to break 1 mole of bonds"],
                ["Breaking bonds", "Endothermic — absorbs energy"],
                ["Forming bonds", "Exothermic — releases energy"],
                [
                  "Net ΔH",
                  "$\\sum E(\\text{broken}) - \\sum E(\\text{formed})$",
                ],
              ],
              {
                caption:
                  "ΔH is negative when more energy is released forming bonds than absorbed breaking them.",
              },
            ),
            body: "Breaking bonds = **endothermic** (absorbs energy).\nForming bonds = **exothermic** (releases energy).\n\nNet ΔH = (energy to break bonds) − (energy released forming bonds). Exothermic if more energy released than absorbed.",
          },
          {
            heading: "Activation energy and catalysts",
            figure: energyProfileFigure({
              exo: true,
              catalyst: true,
              caption:
                "A catalyst lowers Ea (dashed curve) but does not change ΔH.",
            }),
            body: "**Activation energy (Ea)** = energy needed to start reaction — the 'hump' on the energy diagram.\n**Catalyst** provides alternative pathway with **lower Ea** → more particles have enough energy → faster rate. Catalyst not consumed, doesn't change ΔH.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does a catalyst speed up a reaction without being used up?",
          figure: energyProfileFigure({ exo: true, catalyst: true }),
          solution:
            "It provides an alternative pathway with lower activation energy; more particles can react per second, but the catalyst itself is regenerated unchanged.",
        },
      },
      questions: [
        {
          id: "ciecy-u5-bond-energies-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Is breaking a chemical bond endothermic or exothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exothermic" },
              { id: "b", text: "Depends on bond" },
              { id: "c", text: "Endothermic" },
              { id: "d", text: "Neither" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bond breaking",
                statement: "Always endothermic.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{break = endo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Endothermic",
            commonErrors: ["Reversing — forming bonds is exothermic."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State how a catalyst affects activation energy and reaction rate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst",
                statement: "Lowers Ea → faster rate; not consumed.",
              },
            ],
            steps: [
              { reasoning: "Lowers Ea.", marks: 1, markCode: "M" },
              { reasoning: "Rate increases.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A catalyst lowers activation energy, so more particles have sufficient energy to react — increasing rate without being consumed.",
            commonErrors: ["Saying catalyst changes ΔH — it doesn't."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a reaction is exothermic in terms of bond energies.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bond energies",
                statement:
                  "Exothermic when bonds formed release more than breaking absorbs.",
              },
            ],
            steps: [
              {
                reasoning: "Breaking bonds absorbs energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forming bonds releases energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Released > absorbed → net exothermic.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "When the energy released forming new bonds exceeds the energy absorbed breaking old bonds, the net energy change is released — exothermic.",
            commonErrors: ["Only mentioning one side of the energy balance."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the energy profile of an exothermic reaction with and without a catalyst.",
          parts: [
            {
              label: "a",
              prompt: "Describe reactants, products and ΔH on the diagram.",
              marks: 3,
            },
            { label: "b", prompt: "Label activation energy.", marks: 2 },
            {
              label: "c",
              prompt: "Explain the effect of a catalyst on the diagram.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy profile",
                statement:
                  "Exothermic: products lower; catalyst lowers Ea peak.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Products lower energy than reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "ΔH negative (downward).",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Ea = reactants to peak.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Label correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Catalyst gives lower peak.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Same ΔH (start/end unchanged).",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Faster rate.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) products lower, ΔH negative (b) Ea=reactants→peak (c) catalyst lowers peak, same ΔH, faster",
            commonErrors: [
              "In (c) showing different ΔH — catalyst doesn't change it.",
            ],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Is forming a chemical bond endothermic or exothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exothermic" },
              { id: "b", text: "Depends on the bond" },
              { id: "c", text: "Endothermic" },
              { id: "d", text: "Neither" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bond forming",
                statement: "Forming bonds releases energy.",
              },
            ],
            steps: [
              {
                reasoning: "Energy is released when bonds form.",
                working: "\\text{form} \\to \\text{exo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Exothermic",
            commonErrors: ["Reversing break and form."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Energy needed to break bonds is $500\\ \\text{kJ}$ and energy released forming bonds is $700\\ \\text{kJ}$. Calculate $\\Delta H$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -200, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energy balance",
                statement:
                  "$\\Delta H = E_{\\text{broken}} - E_{\\text{formed}}$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract energy released from energy absorbed.",
                working: "\\Delta H = 500 - 700",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta H = -200\\ \\text{kJ}$.",
                working: "\\Delta H = -200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -200\\ \\text{kJ}$",
            commonErrors: ["Reversing the subtraction to get $+200$."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a reaction is exothermic in terms of bond breaking and bond forming.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bond energies",
                statement:
                  "Exothermic when more energy released forming bonds than absorbed breaking them.",
              },
            ],
            steps: [
              {
                reasoning: "Breaking old bonds absorbs energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forming new bonds releases energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If released > absorbed, net energy is released → exothermic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exothermic when energy released forming new bonds exceeds energy absorbed breaking old bonds.",
            commonErrors: ["Only considering bond breaking."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What does a catalyst do to activation energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Removes it completely" },
              { id: "b", text: "Changes $\\Delta H$" },
              { id: "c", text: "Lowers it" },
              { id: "d", text: "Increases it" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst",
                statement: "Provides pathway with lower Ea.",
              },
            ],
            steps: [
              {
                reasoning: "Catalyst lowers activation energy.",
                working: "E_a \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Lowers it",
            commonErrors: ["Saying catalyst removes Ea entirely."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Uncatalysed activation energy is $90\\ \\text{kJ}$ and catalysed is $60\\ \\text{kJ}$. Calculate the reduction in Ea.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 30, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Activation energy",
                statement: "Reduction = uncatalysed − catalysed Ea.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract catalysed from uncatalysed.",
                working: "90 - 60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reduction = $30\\ \\text{kJ}$.",
                working: "\\Delta E_a = 30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30\\ \\text{kJ}$",
            commonErrors: ["Adding the values."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a catalyst affects activation energy, rate and $\\Delta H$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement:
                  "Lowers Ea, increases rate, does not change ΔH or get consumed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Catalyst provides alternative pathway with lower Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More particles have enough energy, so rate increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\Delta H$ is unchanged because products/reactants energies are same.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Catalyst is regenerated and not consumed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Catalyst lowers Ea and increases rate but does not change ΔH and is not consumed.",
            commonErrors: ["Saying catalyst changes ΔH."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "On an energy profile diagram, activation energy is measured from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Peak to products" },
              { id: "b", text: "Reactants to products" },
              { id: "c", text: "Products to the peak" },
              { id: "d", text: "Reactants to the peak" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Activation energy",
                statement:
                  "Energy needed from reactants to reach transition state.",
              },
            ],
            steps: [
              {
                reasoning: "Ea is the vertical gap from reactants to peak.",
                working: "E_a = E_{peak} - E_{reactants}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Reactants to the peak",
            commonErrors: ["Measuring to products instead."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the energy needed to break $3\\ \\text{mol}$ of bonds if each mole requires $150\\ \\text{kJ}$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 450, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energy",
                statement: "Energy = moles × bond energy.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply moles by bond energy.",
                working: "3 \\times 150",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy = $450\\ \\text{kJ}$.",
                working: "E = 450\\ \\text{kJ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$450\\ \\text{kJ}$",
            commonErrors: ["Using 3 kJ instead of 150 kJ per mole."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A reaction breaks bonds absorbing $800\\ \\text{kJ}$ and forms bonds releasing $1000\\ \\text{kJ}$. Calculate $\\Delta H$ and classify the reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energy balance",
                statement: "$\\Delta H = E_{broken} - E_{formed}$.",
              },
            ],
            steps: [
              {
                reasoning: "Set up $\\Delta H = 800 - 1000$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta H = -200\\ \\text{kJ}$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Negative $\\Delta H$ means exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More energy released forming bonds than absorbed breaking them.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -200\\ \\text{kJ}$; exothermic.",
            commonErrors: ["Reversing the subtraction sign."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Is breaking a bond endothermic or exothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exothermic" },
              { id: "b", text: "Endothermic" },
              { id: "c", text: "Depends on temperature" },
              { id: "d", text: "Neutral" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bond breaking",
                statement: "Breaking bonds always requires energy.",
              },
            ],
            steps: [
              {
                reasoning: "Energy must be supplied to break bonds.",
                working: "\\text{break} \\to \\text{endo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Endothermic",
            commonErrors: ["Confusing with bond forming."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the energy released when $4\\ \\text{mol}$ of bonds are formed, if each mole releases $120\\ \\text{kJ}$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 480, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond energy",
                statement: "Energy released = moles × bond energy.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply moles by energy released per mole.",
                working: "4 \\times 120",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy released = $480\\ \\text{kJ}$.",
                working: "E = 480\\ \\text{kJ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$480\\ \\text{kJ}$",
            commonErrors: ["Subtracting instead of multiplying."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between exothermic and endothermic reactions in terms of bond energies.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bond energy balance",
                statement:
                  "Compare energy absorbed breaking bonds with energy released forming bonds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exothermic: energy released forming bonds is greater.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Endothermic: energy absorbed breaking bonds is greater.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Net $\\Delta H$ is negative for exothermic, positive for endothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The difference determines whether energy is released or absorbed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exothermic when bond-forming energy exceeds bond-breaking energy; endothermic when breaking energy exceeds forming energy.",
            commonErrors: ["Ignoring one side of the energy balance."],
          },
        },
        {
          id: "ciecy-u5-bond-energies-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The table shows bond energies. For the reaction $CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O$, the bonds broken are 4 C–H ($413\\ \\text{kJ/mol}$ each) and 2 O=O ($498\\ \\text{kJ/mol}$ each); the bonds formed are 2 C=O ($799\\ \\text{kJ/mol}$ each) and 4 O–H ($463\\ \\text{kJ/mol}$ each). Calculate $\\Delta H$ and state whether the reaction is exothermic or endothermic.",
          figure: acctTable(
            ["Bonds", "Energy (kJ/mol)"],
            [
              ["Broken: 4 × C–H", "$4 \\times 413 = 1652$"],
              ["Broken: 2 × O=O", "$2 \\times 498 = 996$"],
              ["Formed: 2 × C=O", "$2 \\times 799 = 1598$"],
              ["Formed: 4 × O–H", "$4 \\times 463 = 1852$"],
            ],
            { caption: "ΔH = energy to break − energy released forming." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Bond-energy enthalpy",
                statement:
                  "$\\Delta H = \\sum E_{\\text{broken}} - \\sum E_{\\text{formed}}$; negative = exothermic.",
              },
            ],
            steps: [
              {
                reasoning: "Total energy to break bonds.",
                working: "1652 + 996 = 2648\\ \\text{kJ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total energy released forming bonds.",
                working: "1598 + 1852 = 3450\\ \\text{kJ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Net enthalpy change.",
                working: "\\Delta H = 2648 - 3450 = -802\\ \\text{kJ/mol}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "ΔH < 0 → exothermic (energy released).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -802\\ \\text{kJ/mol}$ — exothermic.",
            commonErrors: [
              "Reversing the subtraction — breaking minus forming, not the other way.",
              "Counting bonds incorrectly — CH₄ has 4 C–H bonds; 2H₂O has 4 O–H bonds.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u5-energetics-notes",
      title: "Chemical energetics — revision notes",
      summary:
        "Exothermic (ΔH<0) vs endothermic (ΔH>0), bond energies, activation energy, calorimetry.",
      sections: [
        {
          heading: "Key facts",
          body: "Exothermic: releases energy, ΔH negative (combustion, neutralisation). Endothermic: absorbs, ΔH positive (photosynthesis, thermal decomposition). Break bonds = endo; form = exo. Catalyst lowers Ea, not ΔH. q = mcΔT.",
        },
        {
          heading: "Exam technique",
          body: "- Energy level diagram: exothermic = products lower than reactants.\n- Catalyst: lower peak, same overall energy change.",
        },
      ],
    },
  ],
};
