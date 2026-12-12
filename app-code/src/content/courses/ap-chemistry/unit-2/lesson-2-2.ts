import type { Lesson } from "../../../types.ts";
import { acctTable, collisionFigure, energyProfileFigure } from "../figures.ts";

export const lesson22: Lesson = {
  id: "apch-u2-lesson-2-2",
  code: "2-2",
  title: "Reaction Kinetics",
  goal: "I CAN write rate laws, determine orders, and analyze activation energy.",
  standards: ["KIN-1"],
  vocabulary: [
    {
      term: "Rate",
      definition:
        "Change in concentration per time: $\\text{rate} = -\\frac{d[A]}{dt}$ for reactants.",
    },
    {
      term: "Rate law",
      definition:
        "Rate $= k[A]^m[B]^n$ — determined experimentally, not from the equation.",
    },
    {
      term: "Order",
      definition: "Exponent in the rate law; sum of orders = overall order.",
    },
    {
      term: "Rate constant",
      definition: "$k$ — depends on temperature, not concentrations.",
    },
    {
      term: "Activation energy",
      definition: "$E_a$ — minimum energy for reaction; higher $E_a$ = slower.",
    },
    {
      term: "Catalyst",
      definition: "Lowers $E_a$ without being consumed — speeds reaction.",
    },
    {
      term: "Collision theory",
      definition: "Reactions need sufficient energy and proper orientation.",
    },
  ],
  concepts: [
    {
      id: "apch-u2-kinetics",
      title: "Kinetics",
      skill: "Determine rate laws experimentally and explain rate factors.",
      lesson: {
        sections: [
          {
            heading: "Rate laws",
            figure: acctTable(
              ["Trial", "[A] / mol dm⁻³", "[B] / mol dm⁻³", "Initial rate / mol dm⁻³ s⁻¹"],
              [
                ["1", "0.10", "0.10", "0.0020"],
                ["2", "0.20", "0.10", "0.0080"],
                ["3", "0.10", "0.20", "0.0020"],
              ],
              {
                title: "Initial-rates data",
                caption:
                  "Doubling [A] quadruples the rate; doubling [B] has no effect — rate $= k[A]^2$.",
              },
            ),
            body: "Rate $= k[A]^m[B]^n$ is found by **initial rates** experiments — vary one concentration at a time and see how rate responds. The exponents (orders) are NOT the stoichiometric coefficients. Overall order = sum of exponents; units of $k$ depend on overall order.",
          },
          {
            heading: "Factors affecting rate",
            figure: energyProfileFigure({
              catalyst: true,
              caption:
                "Activation energy: a catalyst opens a lower-energy pathway — more molecules clear the barrier at the same temperature.",
            }),
            body: "**Temperature**: raises $k$ exponentially (Arrhenius). **Concentration**: more collisions per time. **Surface area**: more contact for heterogeneous reactions. **Catalysts**: provide alternative pathway with lower $E_a$ — enzymes are biological catalysts. The **activation energy** barrier explains why reactions need energy input even when exothermic.",
          },
        ],
        keyFormulas: [
          { name: "Rate law", statement: "$\\text{rate} = k[A]^m[B]^n$" },
          { name: "Arrhenius", statement: "$k = Ae^{-E_a/RT}$" },
          {
            name: "Activation energy",
            statement: "Energy barrier reactants must overcome",
          },
        ],
        workedExample: {
          problem:
            "Rate doubles when $[A]$ doubles and is unchanged when $[B]$ doubles. What is the rate law?",
          figure: acctTable(
            ["Change", "Rate response", "Conclusion"],
            [
              ["$[A] \\times 2$", "rate $\\times 2$", "$m = 1$ (first order)"],
              ["$[B] \\times 2$", "rate unchanged", "$n = 0$ (zero order)"],
            ],
            {
              title: "Initial-rates test",
              caption: "Change one concentration at a time; exponents come from the rate response",
            },
          ),
          solution:
            "Rate $\\propto [A]^1[B]^0 = k[A]$ — first order in $A$, zero order in $B$. Doubling $A$ doubles rate; $B$ has no effect.",
        },
      },
      questions: [
        {
          id: "apch-u2-kinetics-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The rate law is determined by ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the balanced equation",
              },
              {
                id: "b",
                text: "experiment",
              },
              {
                id: "c",
                text: "the catalyst",
              },
              {
                id: "d",
                text: "temperature only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rate law",
                statement:
                  "Exponents found experimentally, not from stoichiometry.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only initial-rates experiments reveal the true rate law — coefficients can mislead.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Experiment",
            commonErrors: [
              "Assuming rate law exponents match equation coefficients.",
            ],
          },
        },
        {
          id: "apch-u2-kinetics-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A catalyst speeds a reaction by ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "raising temperature",
              },
              {
                id: "b",
                text: "lowering activation energy",
              },
              {
                id: "c",
                text: "increasing concentration",
              },
              {
                id: "d",
                text: "shifting equilibrium",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Catalyst",
                statement: "Provides alternative pathway with lower $E_a$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Catalysts don't change $\\Delta H$ or equilibrium — they lower the energy barrier.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Lowering activation energy",
            commonErrors: [
              "Thinking catalysts are consumed or change thermodynamics.",
            ],
          },
        },
        {
          id: "apch-u2-kinetics-q3",
          figure: acctTable(
            ["[A] / mol dm⁻³", "Rate / mol dm⁻³ s⁻¹"],
            [
              ["0.10", "0.010"],
              ["0.20", "0.040"],
              ["0.30", "0.090"],
            ],
            {
              title: "Rate vs [A] data",
              caption: "Rate is proportional to $[A]^2$ — doubling $[A]$ quadruples rate",
            },
          ),
          difficulty: "core",
          totalMarks: 2,
          stem: "Rate $= k[A]^2$. If $[A]$ triples, by what factor does the rate change? Enter the factor.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Factor",
                answer: 9,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Rate law",
                statement: "Rate $\\propto [A]^2$; $3^2 = 9$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tripling $[A]$ multiplies rate by $3^2 = 9$ — second-order dependence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Factor $= 9$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: [
              "Multiplying by $3$ (first-order thinking) instead of $3^2$.",
            ],
          },
        },
        {
          id: "apch-u2-kinetics-q4",
          figure: collisionFigure({
            caption:
              "Collision theory: only collisions with enough energy AND correct orientation lead to reaction.",
          }),
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why increasing temperature speeds up reactions, referencing both collision frequency and energy.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Collision theory",
                statement: "More collisions per second at higher T.",
              },
              {
                kind: "concept",
                name: "Maxwell-Boltzmann",
                statement: "More molecules exceed $E_a$ at higher T.",
              },
              {
                kind: "theorem",
                name: "Arrhenius",
                statement: "$k$ grows exponentially with T.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Higher temperature increases molecular speed — more collisions per unit time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More importantly, the fraction of molecules with energy $\\ge E_a$ grows exponentially (Arrhenius), so far more successful collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both effects multiply — small T changes cause large rate changes.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "More collisions + exponentially more molecules exceed $E_a$",
            commonErrors: [
              "Only mentioning 'faster molecules' without the energy distribution argument.",
            ],
          },
        },
        {
          id: "apch-u2-kinetics-q5",
          figure: acctTable(
            ["Trial", "[A] / mol dm⁻³", "[B] / mol dm⁻³", "Rate / mol dm⁻³ s⁻¹"],
            [
              ["1", "0.10", "0.10", "0.0040"],
              ["2", "0.20", "0.10", "0.0160"],
              ["3", "0.10", "0.20", "0.0080"],
              ["4", "0.20", "0.20", "0.0320"],
            ],
            {
              title: "Initial-rates experiment",
              caption: "Rate = ? — determine the full rate law and k",
            },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For the reaction $A + B \\to$ products, the initial-rates data is shown. (a) Determine the order in A and in B. (b) Write the rate law. (c) Calculate k including its units. (d) Predict the rate when $[A] = 0.30$ mol dm⁻³ and $[B] = 0.10$ mol dm⁻³.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Initial rates",
                statement:
                  "Compare trials changing one concentration at a time.",
              },
              {
                kind: "method",
                name: "Rate constant",
                statement: "$k = \\text{rate} / ([A]^m[B]^n)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Trials 1→2: [A] doubles, rate $\\times 4$ → second order in A. Trials 1→3: [B] doubles, rate $\\times 2$ → first order in B.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(b) Rate law: $\\text{rate} = k[A]^2[B]$ — overall order 3.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) From trial 1: $k = \\frac{0.0040}{(0.10)^2(0.10)} = \\frac{0.0040}{0.0010} = 4.0$ dm⁶ mol⁻² s⁻¹.",
                working:
                  "k = \\frac{0.0040}{0.10^2 \\times 0.10} = 4.0\\ \\text{dm}^6\\text{mol}^{-2}\\text{s}^{-1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(d) Rate $= 4.0 \\times (0.30)^2 \\times 0.10 = 4.0 \\times 0.09 \\times 0.10 = 0.036$ mol dm⁻³ s⁻¹.",
                working: "\\text{rate} = 4.0 \\times 0.30^2 \\times 0.10 = 0.036",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 2nd in A, 1st in B (b) rate $= k[A]^2[B]$ (c) $k = 4.0$ dm⁶ mol⁻² s⁻¹ (d) $0.036$ mol dm⁻³ s⁻¹",
            commonErrors: [
              "Reading orders from coefficients; forgetting to cube the concentration units for k.",
            ],
          },
        },
      ],
    },
  ],
};
