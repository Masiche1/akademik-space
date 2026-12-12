import type { Lesson } from "../../../types.ts";
import { acctTable, limitingReactantFigure, processFigure } from "../figures.ts";

export const lesson21: Lesson = {
  id: "apch-u2-lesson-2-1",
  code: "2-1",
  title: "Reaction Types and Stoichiometry",
  goal: "I CAN classify reactions and solve stoichiometric problems.",
  standards: ["RXN-1"],
  vocabulary: [
    {
      term: "Synthesis",
      definition: "$A + B \\to AB$ — combine into one product.",
    },
    {
      term: "Decomposition",
      definition: "$AB \\to A + B$ — one reactant splits.",
    },
    {
      term: "Combustion",
      definition: "Hydrocarbon + $O_2 \\to CO_2 + H_2O$ — releases energy.",
    },
    { term: "Single replacement", definition: "$A + BC \\to AC + B$." },
    {
      term: "Double replacement",
      definition: "$AB + CD \\to AD + CB$ — often forms precipitate/gas/water.",
    },
    {
      term: "Mole ratio",
      definition: "Coefficients in a balanced equation give mole proportions.",
    },
  ],
  concepts: [
    {
      id: "apch-u2-reaction-types-stoichiometry",
      title: "Reactions and stoichiometry",
      skill: "Balance equations and use mole ratios to compute quantities.",
      lesson: {
        sections: [
          {
            heading: "Reaction types",
            figure: acctTable(
              ["Type", "Pattern", "Example"],
              [
                ["Synthesis", "$A + B \\to AB$", "$2Mg + O_2 \\to 2MgO$"],
                ["Decomposition", "$AB \\to A + B$", "$2H_2O_2 \\to 2H_2O + O_2$"],
                ["Combustion", "fuel + $O_2 \\to CO_2 + H_2O$", "$CH_4 + 2O_2$"],
                ["Single replacement", "$A + BC \\to AC + B$", "$Zn + 2HCl$"],
                ["Double replacement", "$AB + CD \\to AD + CB$", "$AgNO_3 + NaCl$"],
              ],
              {
                title: "Classifying reactions",
                caption:
                  "Double replacements usually proceed only if a precipitate, gas, or water forms.",
              },
            ),
            body: "Classify by pattern: **synthesis** (many-to-one), **decomposition** (one-to-many), **combustion** (fuel + $O_2$), **single/double replacement** (swap partners). Double replacements often produce a precipitate, gas, or water — the driving force.",
          },
          {
            heading: "Stoichiometry",
            figure: processFigure(
              [
                {
                  title: "grams → moles",
                  subtitle: "divide by molar mass",
                  icon: "calculator",
                },
                {
                  title: "mole ratio",
                  subtitle: "use equation coefficients",
                  icon: "git-branch",
                },
                {
                  title: "moles → grams",
                  subtitle: "multiply by molar mass",
                  icon: "flask",
                },
              ],
              {
                caption:
                  "Stoichiometry path: convert to moles, scale by the mole ratio, convert back.",
              },
            ),
            body: "Balanced equations give **mole ratios** from coefficients. Convert grams $\\leftrightarrow$ moles via molar mass, use ratios to find unknown quantities, then convert back. The **limiting reagent** runs out first and determines actual yield; percent yield = actual/theoretical $\\times 100\\%$.",
          },
        ],
        keyFormulas: [
          { name: "Mole ratio", statement: "Coefficients = mole proportions" },
          {
            name: "Percent yield",
            statement:
              "$\\frac{\\text{actual}}{\\text{theoretical}} \\times 100\\%$",
          },
        ],
        workedExample: {
          problem:
            "$2H_2 + O_2 \\to 2H_2O$. How many moles of $O_2$ react with $6$ mol $H_2$?",
          figure: acctTable(
            ["Species", "Coefficient", "Moles for 6 mol $H_2$"],
            [
              ["$H_2$", "2", "6 (given)"],
              ["$O_2$", "1", "$6 \\times \\frac{1}{2} = 3$"],
              ["$H_2O$", "2", "$6 \\times \\frac{2}{2} = 6$"],
            ],
            {
              title: "Mole-ratio table",
              caption: "Coefficients scale every species by the same factor",
            },
          ),
          solution:
            "Ratio $H_2 : O_2 = 2:1$, so $6$ mol $H_2$ needs $6 \\times \\frac{1}{2} = 3$ mol $O_2$.",
        },
      },
      questions: [
        {
          id: "apch-u2-reaction-types-stoichiometry-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$CH_4 + 2O_2 \\to CO_2 + 2H_2O$ is a ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "decomposition",
              },
              {
                id: "b",
                text: "combustion",
              },
              {
                id: "c",
                text: "single replacement",
              },
              {
                id: "d",
                text: "synthesis",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Combustion",
                statement: "Hydrocarbon burning in oxygen.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Methane reacting with $O_2$ to give $CO_2 + H_2O$ is combustion.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Combustion",
            commonErrors: [
              "Classifying by number of reactants instead of the reaction pattern.",
            ],
          },
        },
        {
          id: "apch-u2-reaction-types-stoichiometry-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "In $2H_2 + O_2 \\to 2H_2O$, how many moles of water form from $4$ mol $H_2$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$2$",
              },
              {
                id: "b",
                text: "$4$",
              },
              {
                id: "c",
                text: "$8$",
              },
              {
                id: "d",
                text: "$1$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Mole ratio",
                statement: "$H_2 : H_2O = 2:2 = 1:1$.",
              },
            ],
            steps: [
              {
                reasoning: "$4$ mol $H_2$ produces $4$ mol $H_2O$ (1:1 ratio).",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$4$ mol",
            commonErrors: [
              "Using the $O_2$ coefficient or misreading the ratio.",
            ],
          },
        },
        {
          id: "apch-u2-reaction-types-stoichiometry-q3",
          figure: acctTable(
            ["Species", "Molar mass / g mol⁻¹"],
            [
              ["$H_2O$", "18"],
              ["$H_2$", "2"],
              ["$O_2$", "32"],
            ],
            {
              title: "Molar masses used",
              caption: "Convert moles to grams at the last step",
            },
          ),
          difficulty: "core",
          totalMarks: 2,
          stem: "Molar mass of $H_2O = 18$ g/mol. How many grams of water form from $2$ mol $H_2$ (complete reaction)? Enter grams.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Grams",
                answer: 36,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Stoichiometry",
                statement: "2 mol $H_2 \\to 2$ mol $H_2O$; $2 \\times 18$.",
              },
            ],
            steps: [
              {
                reasoning: "$2$ mol $H_2O \\times 18$ g/mol $= 36$ g.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$36$ g.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$36$ g",
            commonErrors: ["Using $O_2$'s molar mass or halving the moles."],
          },
        },
        {
          id: "apch-u2-reaction-types-stoichiometry-q4",
          figure: limitingReactantFigure({
            a: "Al",
            b: "Fe₂O₃",
            product: "Fe",
            aCount: 8,
            bCount: 3,
            caption:
              "Limiting reagent: $Fe_2O_3$ particles run out first — leftover Al stays unreacted.",
          }),
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain what a limiting reagent is and how it affects percent yield.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Limiting reagent",
                statement: "Runs out first, caps product amount.",
              },
              {
                kind: "concept",
                name: "Percent yield",
                statement: "Actual/theoretical $\\times 100$.",
              },
              {
                kind: "concept",
                name: "Excess reagent",
                statement: "Left over after reaction completes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The limiting reagent is consumed first — it determines the maximum (theoretical) product via mole ratios.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other reagent is in excess and remains partially unreacted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Actual yield is usually below theoretical due to side reactions, losses, or incomplete reaction — percent yield quantifies this.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Limiting reagent caps theoretical yield; percent yield measures efficiency",
            commonErrors: ["Confusing limiting and excess reagents."],
          },
        },
        {
          id: "apch-u2-reaction-types-stoichiometry-q5",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Equation", "$2Al + Fe_2O_3 \\to Al_2O_3 + 2Fe$"],
              ["Mass of Al used", "$10.8$ g"],
              ["Mass of $Fe_2O_3$ used", "$24$ g"],
              ["M(Al) / M($Fe_2O_3$) / M(Fe)", "$27$ / $160$ / $56$ g mol⁻¹"],
              ["Actual Fe collected", "$14.3$ g"],
            ],
            {
              title: "Thermite reaction data",
              caption: "All masses and molar masses needed for the calculation",
            },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The thermite reaction $2Al + Fe_2O_3 \\to Al_2O_3 + 2Fe$ is run with the quantities in the table. (a) Determine the limiting reagent. (b) Calculate the theoretical mass of Fe produced. (c) The actual yield is $14.3$ g — calculate the percent yield.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Limiting reagent",
                statement: "Compare mole ratios against the equation.",
              },
              {
                kind: "method",
                name: "Percent yield",
                statement: "$\\frac{\\text{actual}}{\\text{theoretical}} \\times 100\\%$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Moles: Al $= \\frac{10.8}{27} = 0.40$ mol; $Fe_2O_3 = \\frac{24}{160} = 0.15$ mol. The 2:1 ratio needs $0.20$ mol $Fe_2O_3$ for $0.40$ mol Al — only $0.15$ mol available, so $Fe_2O_3$ is limiting.",
                working:
                  "n(Al) = \\frac{10.8}{27} = 0.40\\ \\text{mol};\\ n(Fe_2O_3) = \\frac{24}{160} = 0.15\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(b) $0.15$ mol $Fe_2O_3$ makes $0.30$ mol Fe $\\to 0.30 \\times 56 = 16.8$ g theoretical.",
                working: "m(Fe) = 2 \\times 0.15 \\times 56 = 16.8\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Theoretical Fe $= 16.8$ g.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "(c) Percent yield $= \\frac{14.3}{16.8} \\times 100\\% \\approx 85\\%$ — losses to side reactions and incomplete mixing.",
                working: "\\%\\ \\text{yield} = \\frac{14.3}{16.8} \\times 100 \\approx 85",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) $Fe_2O_3$ limiting (b) $16.8$ g (c) $85\\%$",
            commonErrors: [
              "Using Al as limiting; forgetting the 2:1 coefficient ratio.",
            ],
          },
        },
      ],
    },
  ],
};
