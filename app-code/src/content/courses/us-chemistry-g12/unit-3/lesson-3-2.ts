import type { Lesson } from "../../../types.ts";
import { acctTable, graphFigure } from "../figures.ts";

export const lesson32: Lesson = {
  id: "chem12-u3-lesson-3-2",
  code: "3-2",
  title: "Chemical Equilibrium",
  goal: "I CAN explain equilibrium and Le Chatelier's principle.",
  standards: ["HS-PS1-6"],
  vocabulary: [
    { term: "Equilibrium", definition: "Forward and reverse rates equal." },
    { term: "Dynamic", definition: "Reactions still occur." },
    { term: "Le Chatelier", definition: "System shifts to relieve stress." },
    { term: "Concentration", definition: "Amount of substance." },
    { term: "Shift", definition: "Move toward products or reactants." },
  ],
  concepts: [
    {
      id: "chem12-u3-equilibrium",
      title: "Chemical equilibrium",
      skill: "Explain equilibrium and stress responses.",
      lesson: {
        sections: [
          {
            heading: "Dynamic equilibrium",
            figure: graphFigure({
              x: [0, 12],
              y: [0, 0.6],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0.5],
                    [2, 0.4],
                    [4, 0.32],
                    [6, 0.28],
                    [10, 0.26],
                  ],
                  color: "#dc2626",
                  label: "reactant",
                },
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [2, 0.1],
                    [4, 0.18],
                    [6, 0.22],
                    [10, 0.24],
                  ],
                  color: "#2563eb",
                  label: "product",
                },
              ],
              points: [
                { at: [10, 0.26], label: "equilibrium" },
              ],
              caption:
                "Concentrations level off but never reach zero — forward and reverse reactions continue at equal rates.",
            }),
            body: "At equilibrium, forward and reverse reaction rates are equal — concentrations stay constant but reactions continue. It's dynamic, not static: molecules still react and reform constantly.",
          },
          {
            heading: "Le Chatelier's principle",
            figure: acctTable(
              ["Stress applied", "Shift", "Reason"],
              [
                ["Add reactant", "→ products", "relieves excess reactant"],
                ["Remove product", "→ products", "replace what was lost"],
                ["Increase temperature", "→ endothermic side", "absorbs added heat"],
                ["Increase pressure", "→ fewer gas moles", "reduces gas volume"],
              ],
              {
                caption:
                  "The system always shifts to oppose the applied stress.",
              },
            ),
            body: "If stress is applied, equilibrium shifts to relieve it: adding reactant shifts right (more product); removing product shifts right; increasing temperature shifts toward endothermic direction; increasing pressure shifts toward fewer gas moles.",
          },
        ],
        keyFormulas: [
          { name: "Equilibrium", statement: "Rates equal." },
          { name: "Le Chatelier", statement: "Shift to relieve stress." },
          { name: "Stress", statement: "Conc, temp, pressure." },
        ],
        workedExample: {
          problem:
            "For $N_2 + 3H_2 \\rightleftharpoons 2NH_3$ (exothermic), what happens if temperature increases?",
          figure: acctTable(
            ["Condition", "Shift", "NH₃ yield"],
            [
              ["Temperature increased", "← reactants", "decreases"],
              ["Temperature decreased", "→ products", "increases"],
              ["Pressure increased", "→ products", "increases"],
            ],
            {
              title: "Haber process shifts",
              caption:
                "Exothermic forward reaction: heat acts like a product.",
            },
          ),
          solution:
            "Equilibrium shifts left (toward reactants) — heat favors the endothermic reverse direction, producing less NH3.",
        },
      },
      questions: [
        {
          id: "chem12-u3-equilibrium-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At equilibrium, ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "reactions stop",
              },
              {
                id: "b",
                text: "forward and reverse rates are equal",
              },
              {
                id: "c",
                text: "only products exist",
              },
              {
                id: "d",
                text: "concentrations are zero",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equilibrium",
                statement: "Equal forward/reverse rates.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At equilibrium, forward and reverse rates are equal — it's dynamic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** forward and reverse rates are equal",
            commonErrors: ["Thinking reactions stop."],
          },
        },
        {
          id: "chem12-u3-equilibrium-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Adding more reactant to an equilibrium system shifts it ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "left",
              },
              {
                id: "b",
                text: "right toward products",
              },
              {
                id: "c",
                text: "nowhere",
              },
              {
                id: "d",
                text: "to zero",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Le Chatelier",
                statement: "System relieves stress.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Adding reactant shifts equilibrium right, producing more product.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** right toward products",
            commonErrors: ["Shifting the wrong way."],
          },
        },
        {
          id: "chem12-u3-equilibrium-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Le Chatelier's principle addresses 3 stresses: concentration, temperature, pressure. How many?",
          figure: acctTable(
            ["Stress", "What changes"],
            [
              ["Concentration", "amount of a species added/removed"],
              ["Temperature", "heat added or removed"],
              ["Pressure", "volume of gas mixture changed"],
            ],
            {
              caption: "The three stresses that shift an equilibrium.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Stresses",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Count",
                statement: "Count stresses.",
              },
            ],
            steps: [
              {
                reasoning: "3 stresses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Missing temperature."],
          },
        },
        {
          id: "chem12-u3-equilibrium-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For the exothermic reaction $2SO_2 + O_2 \\rightleftharpoons 2SO_3$, predict the effect of (a) adding O2 and (b) increasing temperature.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Le Chatelier",
                statement: "Shift to relieve stress.",
              },
              {
                kind: "skill",
                name: "Apply",
                statement: "Conc vs temp effects.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Adding O2 (reactant) shifts right → more SO3. (b) Increasing temperature favors the endothermic reverse direction → shifts left → less SO3.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both predictions correct with reasoning.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a) right/more SO3; (b) left/less SO3.**",
            commonErrors: ["Treating temperature like concentration."],
          },
        },
        {
          id: "chem12-u3-equilibrium-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table shows the concentration of product P formed in a reversible reaction $A \\rightleftharpoons P$. Use the figure to calculate the average rate of formation of P between t = 0 and t = 2 minutes.",
          figure: acctTable(
            ["Time (min)", "[P] (mol/dm³)"],
            [
              ["0", "0.00"],
              ["2", "0.20"],
              ["4", "0.35"],
              ["6", "0.45"],
              ["8", "0.48"],
              ["10", "0.50"],
            ],
            {
              title: "Product concentration vs time",
              caption: "[P] rises steeply at first, then levels off at equilibrium.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Average rate",
                answer: 0.1,
                unit: "mol dm⁻³ min⁻¹",
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "Rate = change in concentration ÷ time.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the values from the figure: [P] = 0.00 at t = 0 and [P] = 0.20 at t = 2 min.",
                working: "\\Delta[P] = 0.20 - 0.00 = 0.20\\ \\text{mol/dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide the concentration change by the time interval.",
                working: "\\text{rate} = \\frac{0.20}{2}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate and state units.",
                working: "\\text{rate} = 0.10\\ \\text{mol dm}^{-3}\\text{ min}^{-1}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.10\\ \\text{mol dm}^{-3}\\text{ min}^{-1}$",
            commonErrors: [
              "Using the equilibrium concentration 0.50 instead of the value at t = 2 min.",
              "Forgetting to divide by the time interval.",
            ],
            examinerNote: "M1 for correct values read from the table. Allow ecf.",
          },
        },
      ],
    },
  ],
};
