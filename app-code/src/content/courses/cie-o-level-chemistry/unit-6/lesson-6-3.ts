import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

const DYN_EQ_CYCLE = processFigure(
  [
    { title: "Reactants", subtitle: "forward rate →", icon: "arrow-right" },
    { title: "Products", subtitle: "← reverse rate", icon: "repeat" },
  ],
  {
    layout: "cycle",
    caption:
      "Dynamic equilibrium: forward and reverse reactions continue at equal rates — concentrations stay constant in a closed system.",
  },
);

const LE_CHATELIER_TABLE = acctTable(
  ["Change imposed", "Shift", "Reason"],
  [
    ["Concentration of reactant ↑", "toward products", "opposes the increase"],
    ["Pressure ↑ (gases)", "toward fewer gas moles", "opposes the pressure"],
    ["Temperature ↑", "toward endothermic direction", "absorbs added heat"],
    ["Catalyst added", "no shift", "speeds both directions equally"],
  ],
  {
    title: "Le Chatelier's principle",
    caption:
      "A system at equilibrium shifts to counteract any imposed change and restore equilibrium.",
  },
);

const HABER_MOLES = acctTable(
  ["Species", "Gas moles"],
  [
    ["N₂", "1"],
    ["H₂", "3"],
    ["Total reactants", "4"],
    ["NH₃", "2"],
  ],
  {
    title: "N₂ + 3H₂ ⇌ 2NH₃ — counting gas molecules",
    caption:
      "4 mol gas → 2 mol gas: higher pressure shifts equilibrium toward NH₃.",
  },
);

const CONTACT_MOLES = acctTable(
  ["Species", "Gas moles"],
  [
    ["SO₂", "2"],
    ["O₂", "1"],
    ["Total reactants", "3"],
    ["SO₃", "2"],
  ],
  {
    title: "2SO₂ + O₂ ⇌ 2SO₃ — counting gas molecules",
    caption:
      "3 mol gas → 2 mol gas: higher pressure shifts equilibrium toward SO₃.",
  },
);

const HABER_PROCESS = processFigure(
  [
    {
      title: "N₂ + 3H₂",
      subtitle: "nitrogen + hydrogen",
      icon: "atom",
    },
    {
      title: "Fe catalyst",
      subtitle: "~450 °C, ~200 atm",
      icon: "zap",
    },
    {
      title: "2NH₃",
      subtitle: "ammonia — fewer gas moles",
      icon: "check-circle",
    },
  ],
  {
    layout: "row",
    caption:
      "Haber process: N₂ + 3H₂ ⇌ 2NH₃ (exothermic). High pressure → fewer gas molecules → more NH₃; ~450 °C compromises yield vs rate; Fe catalyst speeds attainment of equilibrium.",
  },
);

const CONTACT_PROCESS = processFigure(
  [
    {
      title: "SO₂ + O₂",
      subtitle: "sulphur dioxide + oxygen",
      icon: "atom",
    },
    {
      title: "V₂O₅ catalyst",
      subtitle: "~450 °C, ~1–2 atm",
      icon: "zap",
    },
    {
      title: "SO₃",
      subtitle: "sulphur trioxide",
      icon: "flask-conical",
    },
    {
      title: "H₂SO₄",
      subtitle: "sulphuric acid (via oleum)",
      icon: "check-circle",
    },
  ],
  {
    layout: "row",
    caption:
      "Contact process: 2SO₂ + O₂ ⇌ 2SO₃ over V₂O₅ at ~450 °C and low pressure; SO₃ is then absorbed into concentrated H₂SO₄ to make more acid.",
  },
);

const COMPROMISE_TABLE = compareTables(
  {
    title: "Favours yield",
    columns: ["Condition", "Why"],
    rows: [
      ["Low temperature", "exothermic forward — shifts right"],
      ["High pressure", "fewer gas molecules on product side"],
    ],
  },
  {
    title: "Favours rate",
    columns: ["Condition", "Why"],
    rows: [
      ["High temperature", "faster particles, more collisions ≥ Ea"],
      ["Catalyst", "lower Ea — equilibrium reached faster"],
      ["High pressure", "more frequent collisions"],
    ],
  },
  {
    caption:
      "Compromise conditions: yield × rate vs energy cost decides the industrial temperature.",
  },
);

const HABER_CONDITIONS = acctTable(
  ["Condition", "Value", "Reason"],
  [
    ["Temperature", "~450 °C", "compromise — yield vs rate"],
    ["Pressure", "~200 atm", "4 mol gas → 2 mol gas, shifts right"],
    ["Catalyst", "Fe", "speeds attainment of equilibrium, no shift"],
  ],
  {
    title: "Haber process conditions",
    caption:
      "N₂ + 3H₂ ⇌ 2NH₃ — chosen to maximise yield at an economically viable rate.",
  },
);

const HABER_STOICH = acctTable(
  ["Species", "Mole ratio"],
  [
    ["N₂", "1"],
    ["H₂", "3"],
    ["NH₃", "2"],
  ],
  {
    title: "N₂ + 3H₂ → 2NH₃ — mole ratios",
    caption: "1 mol N₂ produces 2 mol NH₃; 3 mol H₂ produces 2 mol NH₃.",
  },
);

const CONTACT_STOICH = acctTable(
  ["Species", "Mole ratio"],
  [
    ["SO₂", "2"],
    ["O₂", "1"],
    ["SO₃", "2"],
  ],
  {
    title: "2SO₂ + O₂ → 2SO₃ — mole ratios",
    caption: "1 mol O₂ produces 2 mol SO₃.",
  },
);

export const lesson163: Lesson = {
  id: "olchem-u6-lesson-6-3",
  code: "6-3",
  title: "Dynamic Equilibrium and Industrial Processes",
  goal: "I CAN explain dynamic equilibrium and apply Le Chatelier's principle to industrial processes.",
  standards: ["5070 6.3"],
  vocabulary: [
    {
      term: "Dynamic equilibrium",
      definition:
        "Forward and reverse reactions continue at equal rates — concentrations constant.",
    },
    {
      term: "Le Chatelier's principle",
      definition: "System counteracts imposed change to restore equilibrium.",
    },
    {
      term: "Haber process",
      definition: "N₂ + 3H₂ ⇌ 2NH₃ — industrial ammonia production.",
    },
    {
      term: "Contact process",
      definition: "2SO₂ + O₂ ⇌ 2SO₃ — industrial sulphuric acid production.",
    },
    {
      term: "Compromise conditions",
      definition: "Temperature/pressure chosen for yield vs rate vs cost.",
    },
    {
      term: "Equilibrium constant",
      definition:
        "Kc = [products]/[reactants] at equilibrium — depends only on T.",
    },
    {
      term: "Catalyst in equilibrium",
      definition:
        "Speeds attainment of equilibrium but does not shift position.",
    },
    {
      term: "Yield",
      definition: "Amount of product at equilibrium — maximised by conditions.",
    },
  ],
  concepts: [
    {
      id: "olchem-u6-dyn-eq",
      title: "Dynamic equilibrium",
      skill: "Explain dynamic equilibrium and Le Chatelier's principle.",
      lesson: {
        sections: [
          {
            heading: "Dynamic equilibrium",
            body: "In a reversible reaction at equilibrium:\n- Forward and reverse reactions continue at **equal rates**\n- Concentrations of reactants and products stay **constant**\n- 'Dynamic' = reactions still happening, not stopped",
            figure: DYN_EQ_CYCLE,
          },
          {
            heading: "Le Chatelier's principle",
            body: "If a system at equilibrium is disturbed, it shifts to counteract the change:\n\n- **Concentration ↑** of reactant → shifts right (more product)\n- **Pressure ↑** (gas) → shifts to fewer moles of gas\n- **Temperature ↑** → shifts in endothermic direction\n- **Catalyst** → no shift, just faster equilibrium",
            figure: LE_CHATELIER_TABLE,
          },
          {
            heading: "Examples",
            body: "N₂ + 3H₂ ⇌ 2NH₃ (exothermic forward):\n- Pressure ↑ → right (4 mol gas → 2 mol)\n- Temperature ↓ → right (exothermic favoured)\n- But lower T slows rate → compromise ~450°C",
            figure: HABER_MOLES,
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "For N₂ + 3H₂ ⇌ 2NH₃, what happens to equilibrium if pressure increases?",
          solution:
            "Shifts right — 4 moles gas reactants → 2 moles gas product; higher pressure favours fewer gas molecules.",
          figure: HABER_MOLES,
        },
      },
      questions: [
        {
          id: "olchem-u6-dyn-eq-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 'dynamic' mean in dynamic equilibrium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only forward occurs" },
              { id: "b", text: "Concentrations are zero" },
              { id: "c", text: "Reactions have stopped" },
              { id: "d", text: "Forward and reverse continue at equal rates" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dynamic equilibrium",
                statement: "Equal rates, constant concentrations.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{equal rates}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Forward and reverse continue at equal rates",
            commonErrors: ["Thinking reactions stop at equilibrium."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Le Chatelier's principle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Le Chatelier",
                statement: "System counteracts imposed change.",
              },
            ],
            steps: [
              { reasoning: "State principle.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "If a system at equilibrium is subjected to a change, it will shift to counteract that change and restore equilibrium.",
            commonErrors: ["Saying 'system stops change' — it counteracts."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For N₂ + 3H₂ ⇌ 2NH₃ (exothermic), predict the effect of increasing pressure and decreasing temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "P↑ → fewer moles; T↓ → exothermic favoured.",
              },
            ],
            steps: [
              {
                reasoning: "Pressure ↑: 4 mol gas → 2 mol gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shifts right (fewer moles).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "T ↓: exothermic direction favoured.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Shifts right.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Both shifts favour more NH₃ — pressure increase favours fewer gas moles (right); temperature decrease favours exothermic direction (right).",
            commonErrors: [
              "Temperature effect reversed — lower T favours exothermic.",
            ],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain dynamic equilibrium and Le Chatelier's principle.",
          parts: [
            { label: "a", prompt: "Define dynamic equilibrium.", marks: 3 },
            { label: "b", prompt: "State Le Chatelier's principle.", marks: 3 },
            { label: "c", prompt: "Apply to N₂ + 3H₂ ⇌ 2NH₃.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equilibrium",
                statement: "Equal rates; system counteracts changes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reversible reaction at constant concentrations.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Forward/reverse rates equal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Reactions continue.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Counteracts imposed change.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Restores equilibrium.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "P↑ → right (fewer moles).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "T↓ → right (exothermic).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Catalyst → no shift.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) equal rates const conc (b) counteract change (c) P↑T↓ right, catalyst no shift",
            commonErrors: ["In (c) saying catalyst shifts equilibrium."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At equilibrium, the concentrations of reactants and products are...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "zero" },
              { id: "b", text: "constant" },
              { id: "c", text: "continually changing" },
              { id: "d", text: "equal to each other" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Dynamic equilibrium",
                statement: "Constant concentrations.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** constant",
            commonErrors: ["Thinking concentrations keep changing."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What effect does adding a catalyst have on a mixture at equilibrium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shifts equilibrium to the right" },
              { id: "b", text: "Stops both forward and reverse reactions" },
              { id: "c", text: "Shifts equilibrium to the left" },
              { id: "d", text: "No shift — equilibrium is reached faster" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Speeds both directions equally.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{faster, no shift}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** No shift — equilibrium is reached faster",
            commonErrors: ["Thinking catalysts shift equilibrium position."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $\\text{A} \\rightleftharpoons \\text{B}$ at equilibrium, $[\\text{A}] = 0.20$ mol dm⁻³ and $[\\text{B}] = 0.50$ mol dm⁻³. Calculate $K_c$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["[A]", "0.20 mol/dm³"],
              ["[B]", "0.50 mol/dm³"],
            ],
            {
              title: "Equilibrium data — A ⇌ B",
              caption: "Kc = [B] ÷ [A] for A ⇌ B.",
            },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 2.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kc",
                statement: "$K_c = [\\text{B}]/[\\text{A}]$",
              },
            ],
            steps: [
              {
                reasoning: "$K_c = 0.50/0.20 = 2.5$.",
                working: "K_c = \\frac{0.50}{0.20} = 2.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$2.5$",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\text{A} \\rightleftharpoons \\text{B}$, $K_c = 3.0$ and at equilibrium $[\\text{A}] = 0.40$ mol dm⁻³. Calculate $[\\text{B}]$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Kc", "3.0"],
              ["[A]", "0.40 mol/dm³"],
            ],
            {
              title: "Equilibrium data — A ⇌ B",
              caption: "Kc = [B] ÷ [A], so [B] = Kc × [A].",
            },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 1.2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kc",
                statement: "$K_c = [\\text{B}]/[\\text{A}]$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$[\\text{B}] = K_c \\times [\\text{A}] = 3.0 \\times 0.40 = 1.2$.",
                working: "[B] = 3.0 \\times 0.40 = 1.2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.2$ mol dm⁻³",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "For an exothermic reaction, increasing the temperature shifts the equilibrium...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the reaction stops" },
              { id: "b", text: "nowhere — no effect" },
              { id: "c", text: "toward the products" },
              { id: "d", text: "toward the reactants" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "T↑ favours endothermic direction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T \\uparrow \\Rightarrow \\text{endothermic dir.}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** toward the reactants",
            commonErrors: [
              "Reversing — higher T favours the endothermic (reverse) direction.",
            ],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For $\\text{P} + \\text{Q} \\rightleftharpoons \\text{R}$, $K_c = \\frac{[\\text{R}]}{[\\text{P}][\\text{Q}]} = 4.0$. At equilibrium $[\\text{P}] = 0.50$ and $[\\text{Q}] = 0.20$ mol dm⁻³. Calculate $[\\text{R}]$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Kc", "4.0 dm³ mol⁻¹"],
              ["[P]", "0.50 mol/dm³"],
              ["[Q]", "0.20 mol/dm³"],
            ],
            {
              title: "Equilibrium data — P + Q ⇌ R",
              caption: "[R] = Kc × [P] × [Q].",
            },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 0.4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kc",
                statement: "$K_c = [\\text{R}]/([\\text{P}][\\text{Q}])$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$[\\text{R}] = 4.0 \\times 0.50 \\times 0.20 = 0.40$.",
                working: "[R] = 4.0 \\times 0.50 \\times 0.20 = 0.4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.40$ mol dm⁻³",
            commonErrors: [
              "Forgetting to multiply by both reactant concentrations.",
            ],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Le Chatelier's principle states that a system at equilibrium...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "stops reacting" },
              { id: "b", text: "always shifts to the right" },
              { id: "c", text: "shifts to counteract an imposed change" },
              { id: "d", text: "increases its temperature" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Le Chatelier",
                statement: "System counteracts change.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{counteract}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** shifts to counteract an imposed change",
            commonErrors: ["Thinking the system stops reacting."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the effect of increasing pressure on the equilibrium $\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$.",
          figure: HABER_MOLES,
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "P↑ favours fewer moles of gas.",
              },
            ],
            steps: [
              {
                reasoning: "Count gas moles: 4 mol reactants → 2 mol product.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher pressure favours fewer gas molecules.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equilibrium shifts right.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Yield of NH₃ increases.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Increasing pressure shifts the equilibrium to the right — towards 2 mol of gas rather than 4 mol — increasing the yield of ammonia.",
            commonErrors: ["Ignoring the mole ratio of gases."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which change affects the rate of attainment of equilibrium but NOT its position?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing concentration" },
              { id: "b", text: "Increasing temperature" },
              { id: "c", text: "Increasing pressure" },
              { id: "d", text: "Adding a catalyst" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst",
                statement: "Rate only, no shift.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{catalyst} \\to \\text{rate only}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Adding a catalyst",
            commonErrors: [
              "Choosing temperature or pressure — both shift equilibrium.",
            ],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "At equilibrium $[\\text{X}] = 0.15$ mol dm⁻³ and $[\\text{Y}] = 0.45$ mol dm⁻³ for $\\text{X} \\rightleftharpoons \\text{Y}$. Calculate $K_c$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["[X]", "0.15 mol/dm³"],
              ["[Y]", "0.45 mol/dm³"],
            ],
            {
              title: "Equilibrium data — X ⇌ Y",
              caption: "Kc = [Y] ÷ [X] for X ⇌ Y.",
            },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kc",
                statement: "$K_c = [\\text{Y}]/[\\text{X}]$",
              },
            ],
            steps: [
              {
                reasoning: "$K_c = 0.45/0.15 = 3$.",
                working: "K_c = \\frac{0.45}{0.15} = 3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a catalyst does not change the position of equilibrium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst and equilibrium",
                statement: "Equally speeds both directions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Catalyst speeds forward and reverse reactions equally.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equilibrium is reached faster but at the same position.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Kc and concentrations unchanged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A catalyst lowers the activation energy of both the forward and reverse reactions equally, so equilibrium is attained faster but the position — and hence Kc — is unchanged.",
            commonErrors: [
              "Saying the catalyst 'speeds only the forward reaction'.",
            ],
          },
        },
        {
          id: "olchem-u6-dyn-eq-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain dynamic equilibrium in the context of the Contact process $2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$ (exothermic forward reaction).",
          figure: CONTACT_MOLES,
          parts: [
            { label: "a", prompt: "Define dynamic equilibrium.", marks: 3 },
            { label: "b", prompt: "State Le Chatelier's principle.", marks: 3 },
            {
              label: "c",
              prompt:
                "Predict the effect of increased pressure and decreased temperature.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equilibrium",
                statement: "Equal rates; system counteracts changes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reversible reaction at constant concentrations.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Forward and reverse rates equal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Reactions continue (dynamic).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "System counteracts imposed change.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Restores equilibrium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete statement.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "P↑ → fewer moles → right; T↓ → exothermic → right.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Both increase SO₃ yield.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) equal rates, const conc (b) counteract change (c) P↑T↓ both shift right → more SO₃",
            commonErrors: [
              "In (c) saying increased T favours SO₃ — it favours reactants.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u6-industrial-proc",
      title: "Industrial equilibrium processes",
      skill:
        "Describe the Haber and Contact processes and compromise conditions.",
      lesson: {
        sections: [
          {
            heading: "Haber process",
            body: "N₂ + 3H₂ ⇌ 2NH₃ (exothermic, fewer moles gas)\nConditions: ~450°C, ~200 atm, Fe catalyst\n- High P → more NH₃ (fewer moles)\n- Moderate T → compromise rate vs yield\n- Fe catalyst → faster equilibrium",
            figure: HABER_PROCESS,
          },
          {
            heading: "Contact process",
            body: "2SO₂ + O₂ ⇌ 2SO₃ (exothermic, fewer moles)\nConditions: ~450°C, ~1-2 atm, V₂O₅ catalyst\nSO₃ + H₂O → H₂SO₄ (via oleum intermediate)",
            figure: CONTACT_PROCESS,
          },
          {
            heading: "Compromise conditions",
            body: "High yield needs low T (exothermic) but low T = slow rate. Solution: moderate T + catalyst for rate, high P for yield. Economic balance: yield × rate vs energy cost.",
            figure: COMPROMISE_TABLE,
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does the Haber process use 450°C not lower?",
          solution:
            "Lower T would give more NH₃ (exothermic) but too slow without impractical energy input; 450°C balances yield and rate.",
          figure: HABER_CONDITIONS,
        },
      },
      questions: [
        {
          id: "olchem-u6-industrial-proc-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the Haber process used to make?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nitric acid" },
              { id: "b", text: "Ammonia" },
              { id: "c", text: "Sulphuric acid" },
              { id: "d", text: "Hydrogen" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Haber process",
                statement: "Makes NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{NH}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Ammonia",
            commonErrors: ["Confusing with Contact process (H₂SO₄)."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What catalyst is used in the Haber process?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Haber catalyst",
                statement: "Iron (Fe).",
              },
            ],
            steps: [
              { reasoning: "State catalyst.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Iron (Fe) — often with promoters like Al₂O₃/K₂O.",
            commonErrors: ["Saying V₂O₅ — that's Contact process."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the Haber process uses high pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "P↑ favours fewer moles gas.",
              },
            ],
            steps: [
              { reasoning: "4 mol gas → 2 mol gas.", marks: 1, markCode: "M" },
              { reasoning: "High P shifts right.", marks: 1, markCode: "M" },
              { reasoning: "More NH₃ yield.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "High pressure shifts equilibrium toward fewer gas molecules — N₂+3H₂ (4 mol) → 2NH₃ (2 mol) — increasing ammonia yield.",
            commonErrors: [
              "Saying 'pressure speeds it up' — it's yield not rate.",
            ],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the conditions and reasoning for the Haber process.",
          parts: [
            {
              label: "a",
              prompt: "State the reaction and conditions.",
              marks: 3,
            },
            { label: "b", prompt: "Explain temperature choice.", marks: 3 },
            {
              label: "c",
              prompt: "Explain pressure and catalyst choice.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Haber",
                statement: "N₂+3H₂⇌2NH₃, 450°C, 200atm, Fe.",
              },
            ],
            steps: [
              { part: "a", reasoning: "N₂+3H₂⇌2NH₃.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "~450°C, ~200 atm.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Fe catalyst.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Exothermic → low T favours yield.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "But too low = slow rate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "450°C compromise.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "High P → fewer moles → more NH₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Fe catalyst speeds rate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "No shift in equilibrium.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) eqn+450°C+200atm+Fe (b) compromise T (c) high P yield, Fe rate",
            commonErrors: ["In (b) saying 'highest possible T'."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the Contact process used to make?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrogen" },
              { id: "b", text: "Sulphuric acid" },
              { id: "c", text: "Ammonia" },
              { id: "d", text: "Nitric acid" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Contact process",
                statement: "Makes H₂SO₄.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{H}_2\\text{SO}_4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Sulphuric acid",
            commonErrors: ["Confusing with the Haber process (NH₃)."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which catalyst is used in the Contact process?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nickel" },
              { id: "b", text: "Platinum" },
              { id: "c", text: "Iron" },
              { id: "d", text: "V₂O₅" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Contact catalyst",
                statement: "Vanadium(V) oxide.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "V_2O_5",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** V₂O₅",
            commonErrors: ["Iron is the Haber catalyst."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$, calculate the moles of NH₃ produced from $1.50$ mol of N₂.",
          figure: HABER_STOICH,
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol N₂ → 2 mol NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "$1.50 \\times 2 = 3.0$ mol.",
                working: "n(NH_3) = 1.50 \\times 2 = 3.0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$3.0$ mol",
            commonErrors: ["Using a 1:1 ratio instead of 1:2."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $2\\text{SO}_2 + \\text{O}_2 \\rightarrow 2\\text{SO}_3$, calculate the moles of SO₃ produced from $1.20$ mol of O₂.",
          figure: CONTACT_STOICH,
          response: { type: "numeric", parts: [{ label: "a", answer: 2.4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol O₂ → 2 mol SO₃.",
              },
            ],
            steps: [
              {
                reasoning: "$1.20 \\times 2 = 2.4$ mol.",
                working: "n(SO_3) = 1.20 \\times 2 = 2.4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$2.4$ mol",
            commonErrors: ["Using a 1:1 ratio instead of 1:2."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does the Haber process use a moderate temperature (~450°C) rather than a lower one?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The catalyst only works above 450°C" },
              { id: "b", text: "It is a compromise between yield and rate" },
              { id: "c", text: "To maximise yield at any cost" },
              { id: "d", text: "To prevent the reaction becoming explosive" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Compromise conditions",
                statement: "Yield vs rate balance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{compromise}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It is a compromise between yield and rate",
            commonErrors: ["Lower T gives more NH₃ but too slow a rate."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For $\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$, if $0.60$ mol of H₂ reacts completely, calculate the moles of NH₃ formed.",
          figure: HABER_STOICH,
          response: { type: "numeric", parts: [{ label: "a", answer: 0.4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "3 mol H₂ → 2 mol NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "$n(NH_3) = 0.60 \\times \\frac{2}{3} = 0.40$ mol.",
                working: "n(NH_3) = 0.60 \\times \\frac{2}{3} = 0.4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.40$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Approximately what temperature is used in the Haber process?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "250°C" },
              { id: "b", text: "450°C" },
              { id: "c", text: "800°C" },
              { id: "d", text: "100°C" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Haber conditions",
                statement: "~450°C, ~200 atm, Fe.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\approx 450^\\circ\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 450°C",
            commonErrors: [
              "Confusing with the much higher temperatures of some other processes.",
            ],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the Contact process uses a moderate temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Compromise conditions",
                statement: "Yield vs rate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Forward reaction is exothermic — lower T favours SO₃ yield.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "But too low a temperature gives a very slow rate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V₂O₅ catalyst speeds attainment of equilibrium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "~450°C chosen as compromise.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The oxidation of SO₂ is exothermic so a lower temperature would give a higher yield, but the rate would be too slow; the V₂O₅ catalyst allows a moderate temperature (~450°C) to be used as a compromise.",
            commonErrors: [
              "Saying highest possible temperature maximises yield — it minimises it for exothermic.",
            ],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Approximately what pressure is used in the Haber process?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "200 atm" },
              { id: "b", text: "10 atm" },
              { id: "c", text: "1 atm" },
              { id: "d", text: "1000 atm" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Haber conditions",
                statement: "~200 atm.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\approx 200\\ \\text{atm}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 200 atm",
            commonErrors: [
              "Thinking it uses low pressure — high P favours fewer gas moles.",
            ],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the Haber process $\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$. Calculate the mass of NH₃ (Mr = 17) produced from $28$ g of N₂ (Mr = 28).",
          figure: HABER_STOICH,
          response: { type: "numeric", parts: [{ label: "a", answer: 34 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol N₂ → 2 mol NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "$28$ g N₂ = $1$ mol → $2$ mol NH₃ = $34$ g.",
                working:
                  "n = \\frac{28}{28} = 1 \\text{ mol} \\Rightarrow 2 \\times 17 = 34\\text{ g}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$34$ g",
            commonErrors: ["Using a 1:1 mole ratio."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the conditions used in the Contact process.",
          figure: CONTACT_PROCESS,
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Contact conditions",
                statement: "~450°C, low P, V₂O₅.",
              },
            ],
            steps: [
              { reasoning: "Temperature ~450°C.", marks: 1, markCode: "M" },
              {
                reasoning: "Pressure ~1–2 atm (low).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "V₂O₅ catalyst.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "~450°C, low pressure (~1–2 atm) and V₂O₅ catalyst.",
            commonErrors: ["Giving Haber conditions (200 atm, Fe)."],
          },
        },
        {
          id: "olchem-u6-industrial-proc-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Compare the Haber and Contact processes.",
          parts: [
            {
              label: "a",
              prompt: "Give the equation and conditions for the Haber process.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain why a compromise temperature is used in the Haber process.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Give the equation and catalyst for the Contact process.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Industrial processes",
                statement: "Haber: N₂+3H₂⇌2NH₃/Fe; Contact: 2SO₂+O₂⇌2SO₃/V₂O₅.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "N₂ + 3H₂ ⇌ 2NH₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "~450°C, ~200 atm, Fe catalyst.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Exothermic → low T favours yield.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Too low = slow rate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "450°C compromise.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "2SO₂ + O₂ ⇌ 2SO₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "V₂O₅ catalyst.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) N₂+3H₂⇌2NH₃, 450°C/200atm/Fe (b) compromise T (c) 2SO₂+O₂⇌2SO₃, V₂O₅",
            commonErrors: ["Swapping the catalysts between the two processes."],
          },
        },
        {
          id: "cieolc-u6-industrial-proc-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In the Haber process, 4.20 mol of N₂ reacts completely according to N₂ + 3H₂ → 2NH₃. (a) Calculate the moles of NH₃ produced. (b) Calculate the mass of NH₃ produced (Mr = 17).",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["N₂ reacted", "4.20 mol"],
              ["Mole ratio N₂ : NH₃", "1 : 2"],
              ["Mr NH₃", "17 g/mol"],
            ],
            {
              title: "Haber process data",
              caption:
                "N₂ + 3H₂ → 2NH₃ — 1 mol N₂ gives 2 mol NH₃; mass = moles × Mr.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 8.4, unit: "mol" },
              { label: "b", answer: 142.8, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol N₂ → 2 mol NH₃; mass = n × Mr.",
              },
            ],
            steps: [
              {
                reasoning: "n(NH₃) = 4.20 × 2.",
                working: "n(NH_3) = 4.20 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n(NH₃) = 8.4 mol.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "mass = 8.4 × 17.",
                working: "m = 8.4 \\times 17",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "mass = 142.8 g NH₃.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 8.4 mol (b) 142.8 g",
            commonErrors: [
              "Using a 1:1 mole ratio instead of 1:2.",
              "Forgetting to multiply moles by Mr to get mass.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u6-dyn-eq-notes",
      title: "Dynamic equilibrium and industrial processes — revision notes",
      summary:
        "Dynamic equilibrium, Le Chatelier, Haber and Contact processes.",
      sections: [
        {
          heading: "Key facts",
          body: "Dynamic eq: equal rates, constant concs. Le Chatelier: system counteracts change. Haber: N₂+3H₂⇌2NH₃, 450°C/200atm/Fe. Contact: 2SO₂+O₂⇌2SO₃, V₂O₅. Catalyst no shift.",
        },
        {
          heading: "Exam technique",
          body: "- P↑ → fewer moles gas; T↓ → exothermic direction.\n- Compromise T: yield vs rate.\n- Catalyst affects rate not position.",
        },
      ],
    },
  ],
};
