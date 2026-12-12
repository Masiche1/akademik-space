import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables } from "../figures.ts";

export const lesson163: Lesson = {
  id: "ciecy-u6-lesson-6-3",
  code: "6-3",
  title: "Dynamic Equilibrium and Industrial Processes",
  goal: "I CAN explain dynamic equilibrium and apply Le Chatelier's principle to industrial processes.",
  standards: ["0654 6.3"],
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
      id: "ciecy-u6-dyn-eq",
      title: "Dynamic equilibrium",
      skill: "Explain dynamic equilibrium and Le Chatelier's principle.",
      lesson: {
        sections: [
          {
            heading: "Dynamic equilibrium",
            figure: acctTable(
              ["Feature", "Detail"],
              [
                ["Closed system", "Required — no reactants/products escape"],
                ["Forward rate = reverse rate", "Concentrations stay constant"],
                ["Concentrations", "Constant but not necessarily equal"],
                ["Both reactions", "Continue at equal rates"],
              ],
              {
                caption:
                  "Equilibrium is dynamic — particles keep reacting both ways.",
              },
            ),
            body: "In a reversible reaction at equilibrium:\n- Forward and reverse reactions continue at **equal rates**\n- Concentrations of reactants and products stay **constant**\n- 'Dynamic' = reactions still happening, not stopped",
          },
          {
            heading: "Le Chatelier's principle",
            figure: compareTables(
              {
                title: "Concentration change",
                columns: ["", ""],
                rows: [
                  ["Add reactant", "Shifts forward → more product"],
                  ["Add product", "Shifts reverse → more reactant"],
                  ["Remove product", "Shifts forward to replace it"],
                ],
              },
              {
                title: "Pressure / temperature",
                columns: ["", ""],
                rows: [
                  ["Pressure ↑", "Shifts to fewer gas moles"],
                  ["Temp ↑", "Shifts endothermic way"],
                  ["Catalyst", "No shift — speeds both equally"],
                ],
              },
            ),
            body: "If a system at equilibrium is disturbed, it shifts to counteract the change:\n\n- **Concentration ↑** of reactant → shifts right (more product)\n- **Pressure ↑** (gas) → shifts to fewer moles of gas\n- **Temperature ↑** → shifts in endothermic direction\n- **Catalyst** → no shift, just faster equilibrium",
          },
          {
            heading: "Examples",
            figure: acctTable(
              ["System", "Equilibrium", "Shift factors"],
              [
                [
                  "Haber: N₂+3H₂⇌2NH₃",
                  "NH₃ production",
                  "Pressure, temperature, catalyst",
                ],
                [
                  "Contact: 2SO₂+O₂⇌2SO₃",
                  "SO₃ for H₂SO₄",
                  "Pressure, temperature, V₂O₅",
                ],
                [
                  "Esters: acid+alcohol⇌ester+water",
                  "Reversible esterification",
                  "Concentrations",
                ],
              ],
              {
                caption:
                  "Industrial equilibria are managed with Le Chatelier's principle.",
              },
            ),
            body: "N₂ + 3H₂ ⇌ 2NH₃ (exothermic forward):\n- Pressure ↑ → right (4 mol gas → 2 mol)\n- Temperature ↓ → right (exothermic favoured)\n- But lower T slows rate → compromise ~450°C",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "For N₂ + 3H₂ ⇌ 2NH₃, what happens to equilibrium if pressure increases?",
          figure: acctTable(
            ["Side", "Gas molecules"],
            [
              ["Left: N₂ + 3H₂", "4"],
              ["Right: 2NH₃", "2"],
              ["P increased", "Shift right → more NH₃"],
            ],
            {
              caption:
                "Higher pressure favours the side with fewer gas molecules.",
            },
          ),
          solution:
            "Shifts right — 4 moles gas reactants → 2 moles gas product; higher pressure favours fewer gas molecules.",
        },
      },
      questions: [
        {
          id: "ciecy-u6-dyn-eq-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 'dynamic' mean in dynamic equilibrium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Concentrations are zero" },
              { id: "b", text: "Only forward occurs" },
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
          id: "ciecy-u6-dyn-eq-q2",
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
          id: "ciecy-u6-dyn-eq-q3",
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
          id: "ciecy-u6-dyn-eq-q4",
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
          id: "ciecy-u6-dyn-eq-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At dynamic equilibrium, the forward and reverse reaction rates are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero" },
              { id: "b", text: "Equal" },
              { id: "c", text: "Forward faster" },
              { id: "d", text: "Reverse faster" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dynamic equilibrium",
                statement: "Equal rates.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Equal",
            commonErrors: ["Rates equal, not zero."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "For N₂ + 3H₂ ⇌ 2NH₃, adding a catalyst will:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Not shift equilibrium, only speed attainment" },
              { id: "b", text: "Shift equilibrium right" },
              { id: "c", text: "Increase temperature" },
              { id: "d", text: "Shift equilibrium left" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "No shift in position.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Not shift equilibrium, only speed attainment",
            commonErrors: ["Catalyst affects rate not position."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "In the equilibrium N₂ + 3H₂ ⇌ 2NH₃, there are 4 moles of gas on the left and 2 moles on the right. State which side has fewer gas molecules and hence is favoured by high pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "Fewer gas moles favoured by high P.",
              },
            ],
            steps: [
              {
                reasoning: "Right side has 2 mol vs 4 mol left.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Right (NH₃ side) favoured.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Right side — 2 mol gas vs 4 mol gas; high pressure favours NH₃.",
            commonErrors: ["Counting molecules not moles."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "For 2SO₂ + O₂ ⇌ 2SO₃ (exothermic), state the effect on equilibrium of (a) increasing temperature, (b) decreasing temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature",
                statement: "T↑ → endothermic direction.",
              },
            ],
            steps: [
              {
                reasoning: "(a) T↑ → reverse (endothermic) → less SO₃.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) T↓ → forward (exothermic) → more SO₃.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shifts left (b) shifts right",
            commonErrors: ["Reversing exothermic direction."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what happens when the concentration of a reactant is increased in a system at equilibrium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Concentration",
                statement:
                  "System opposes change by shifting to consume added reactant.",
              },
            ],
            steps: [
              {
                reasoning: "Adding reactant increases its concentration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "System shifts right to use it up.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More product formed until new equilibrium.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Equilibrium shifts toward products to consume the added reactant, increasing product concentration until a new equilibrium is reached.",
            commonErrors: [
              "Saying equilibrium 'returns to original position'.",
            ],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For CaCO₃(s) ⇌ CaO(s) + CO₂(g), predict the effect of (a) increasing pressure, (b) decreasing temperature (decomposition is endothermic).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "P↑ → fewer gas moles; T↓ → exothermic direction.",
              },
            ],
            steps: [
              {
                reasoning: "Only CO₂ is gas: 0 → 1 mol gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(a) P↑ shifts left (fewer gas moles); (b) T↓ shifts left (exothermic = reverse).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both favour CaCO₃.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) shifts left (b) shifts left — both favour CaCO₃",
            commonErrors: [
              "Ignoring that solids are not counted as gas moles.",
            ],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a catalyst not affect the equilibrium position?",
          response: { type: "open" },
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
                reasoning: "Lowers Ea for forward and reverse equally.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equilibrium position unchanged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It speeds up forward and reverse reactions equally, so equilibrium is reached faster but concentrations at equilibrium are unchanged.",
            commonErrors: ["Claiming it shifts toward products."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "State Le Chatelier's principle and give one example of its application.",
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
              {
                reasoning:
                  "Example: pressure/concentration/temperature change.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct shift described.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A system at equilibrium shifts position to oppose any imposed change — e.g. increasing pressure on N₂+3H₂⇌2NH₃ shifts right (fewer gas moles).",
            commonErrors: ["No example given."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a reversible reaction at equilibrium, the concentrations of reactants and products are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing" },
              { id: "b", text: "Equal" },
              { id: "c", text: "Zero" },
              { id: "d", text: "Constant" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equilibrium",
                statement: "Constant concentrations.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Constant",
            commonErrors: ["Not necessarily equal."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain dynamic equilibrium and Le Chatelier's principle with an example.",
          parts: [
            { label: "a", prompt: "Define dynamic equilibrium.", marks: 2 },
            { label: "b", prompt: "State Le Chatelier's principle.", marks: 2 },
            {
              label: "c",
              prompt: "Apply to 2SO₂ + O₂ ⇌ 2SO₃ for pressure and temperature.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equilibrium",
                statement: "Equal rates, constant conc; system opposes change.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Equal forward/reverse rates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Constant concentrations, reactions continue.",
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
                reasoning: "Shifts to restore equilibrium.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "P↑: 3 mol → 2 mol gas → right.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "More SO₃.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "T↑: exothermic → reverse → left.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Less SO₃.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) equal rates const (b) counteract (c) P↑ right, T↑ left",
            commonErrors: ["In (c) wrong temperature direction."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A reversible reaction is written with the symbol:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "→" },
              { id: "b", text: "≠" },
              { id: "c", text: "⇌" },
              { id: "d", text: "←" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Reversible arrow",
                statement: "⇌ both directions.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** ⇌",
            commonErrors: ["→ is irreversible."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Increasing the pressure on N₂ + 3H₂ ⇌ 2NH₃ shifts equilibrium toward:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both equally" },
              { id: "b", text: "No change" },
              { id: "c", text: "Reactants" },
              { id: "d", text: "NH₃" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "Fewer gas moles favoured.",
              },
            ],
            steps: [
              {
                reasoning: "4 → 2 mol gas.",
                working: "4 \\to 2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** NH₃",
            commonErrors: ["Reversing the shift."],
          },
        },
      ],
    },
    {
      id: "ciecy-u6-industrial-proc",
      title: "Industrial equilibrium processes",
      skill:
        "Describe the Haber and Contact processes and compromise conditions.",
      lesson: {
        sections: [
          {
            heading: "Haber process",
            figure: acctTable(
              ["Condition", "Value", "Reason"],
              [
                ["Temperature", "450°C", "Compromise rate vs yield"],
                ["Pressure", "200 atm", "Favours NH₃ (fewer gas moles)"],
                ["Catalyst", "Iron", "Speeds reaction"],
                ["Feed ratio", "1 N₂ : 3 H₂", "Stoichiometric ratio"],
              ],
              {
                caption:
                  "Unreacted gases are recycled to improve overall yield.",
              },
            ),
            body: "N₂ + 3H₂ ⇌ 2NH₃ (exothermic, fewer moles gas)\nConditions: ~450°C, ~200 atm, Fe catalyst\n- High P → more NH₃ (fewer moles)\n- Moderate T → compromise rate vs yield\n- Fe catalyst → faster equilibrium",
          },
          {
            heading: "Contact process",
            figure: acctTable(
              ["Condition", "Value", "Reason"],
              [
                ["Temperature", "450°C", "Compromise rate vs yield"],
                [
                  "Pressure",
                  "1–2 atm",
                  "Moderate — equilibrium already favours SO₃",
                ],
                ["Catalyst", "V₂O₅", "Speeds oxidation of SO₂"],
              ],
              {
                caption:
                  "SO₃ is absorbed into concentrated H₂SO₄ to make oleum → H₂SO₄.",
              },
            ),
            body: "2SO₂ + O₂ ⇌ 2SO₃ (exothermic, fewer moles)\nConditions: ~450°C, ~1-2 atm, V₂O₅ catalyst\nSO₃ + H₂O → H₂SO₄ (via oleum intermediate)",
          },
          {
            heading: "Compromise conditions",
            figure: compareTables(
              {
                title: "Low temperature",
                columns: ["", ""],
                rows: [
                  ["Yield", "High — equilibrium favoured"],
                  ["Rate", "Too slow — impractical"],
                ],
              },
              {
                title: "High temperature",
                columns: ["", ""],
                rows: [
                  ["Yield", "Low — equilibrium shifts away"],
                  ["Rate", "Fast"],
                ],
              },
              {
                caption:
                  "450°C is the compromise: acceptable yield at a workable rate.",
              },
            ),
            body: "High yield needs low T (exothermic) but low T = slow rate. Solution: moderate T + catalyst for rate, high P for yield. Economic balance: yield × rate vs energy cost.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does the Haber process use 450°C not lower?",
          figure: compareTables(
            {
              title: "Lower T",
              columns: ["", ""],
              rows: [
                ["Equilibrium", "More NH₃ (exothermic)"],
                ["Rate", "Too slow — unworkable"],
              ],
            },
            {
              title: "450°C chosen",
              columns: ["", ""],
              rows: [
                ["Equilibrium", "Lower yield but acceptable"],
                ["Rate", "Fast enough economically"],
              ],
            },
          ),
          solution:
            "Lower T would give more NH₃ (exothermic) but too slow without impractical energy input; 450°C balances yield and rate.",
        },
      },
      questions: [
        {
          id: "ciecy-u6-industrial-proc-q1",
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
          id: "ciecy-u6-industrial-proc-q2",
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
          id: "ciecy-u6-industrial-proc-q3",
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
          id: "ciecy-u6-industrial-proc-q4",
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
          id: "ciecy-u6-industrial-proc-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The Contact process produces:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrochloric acid" },
              { id: "b", text: "Nitric acid" },
              { id: "c", text: "Sulphuric acid" },
              { id: "d", text: "Ammonia" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Contact process",
                statement: "Makes H₂SO₄.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Sulphuric acid",
            commonErrors: ["Haber makes ammonia."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which catalyst is used in the Contact process?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fe" },
              { id: "b", text: "Ni" },
              { id: "c", text: "Pt" },
              { id: "d", text: "V₂O₅" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Contact catalyst",
                statement: "V₂O₅.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** V₂O₅",
            commonErrors: ["Fe is Haber."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The Haber process uses a temperature of about 450 °C. State the pressure used and the reason high pressure is chosen.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Haber conditions",
                statement: "~200 atm; P↑ → fewer gas moles → more NH₃.",
              },
            ],
            steps: [
              { reasoning: "~200 atm.", marks: 1, markCode: "M" },
              {
                reasoning: "Shifts equilibrium right (4→2 mol gas).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "~200 atm — high pressure favours fewer gas molecules, increasing NH₃ yield.",
            commonErrors: ["Low pressure would give less NH₃."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the number of moles of gas on each side of N₂ + 3H₂ ⇌ 2NH₃ and state which side is favoured by high pressure.",
          response: {
            type: "numeric",
            parts: [
              { label: "left", answer: 4, unit: "mol" },
              { label: "right", answer: 2, unit: "mol" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gas moles",
                statement: "Count moles of gaseous species.",
              },
            ],
            steps: [
              {
                reasoning: "Left: 1 + 3 = 4 mol; right: 2 mol.",
                working: "1 + 3 = 4;\\ 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Right favoured by high P.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Left 4, right 2 — right favoured",
            commonErrors: ["Counting atoms not molecules."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A factory produces NH₃ at 25% yield per pass. If 8.0 mol of N₂ and 24 mol of H₂ are fed in, and N₂ is the limiting reactant, calculate the theoretical maximum moles of NH₃ possible and the actual moles produced at 25% yield.",
          response: {
            type: "numeric",
            parts: [
              { label: "theoretical", answer: 16, unit: "mol" },
              { label: "actual", answer: 4, unit: "mol" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Yield",
                statement: "NH₃ = 2 × moles N₂; actual = yield% × theoretical.",
              },
            ],
            steps: [
              {
                reasoning: "Theoretical NH₃ = 2 \\times 8 = 16 mol.",
                working: "2 \\times 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Actual = 0.25 \\times 16 = 4 mol.",
                working: "0.25 \\times 16",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Theoretical 16 mol; actual 4 mol",
            commonErrors: ["Using H₂ moles (excess) for the calculation."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In the Contact process, SO₂ is oxidised to SO₃. If 6.4 g of SO₂ (Mᵣ = 64) is fully converted, calculate the moles of SO₃ produced (Mᵣ SO₃ = 80).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.1, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "n = m/Mᵣ; 1:1 mole ratio SO₂:SO₃.",
              },
            ],
            steps: [
              {
                reasoning: "n(SO₂) = 6.4/64 = 0.10 mol.",
                working: "6.4 / 64",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1:1 ratio → n(SO₃) = 0.10 mol.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 0.10 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.10 mol",
            commonErrors: ["Using Mᵣ of SO₃ for SO₂."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is a compromise temperature used in the Haber process rather than the lowest possible temperature?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Compromise",
                statement: "Yield vs rate trade-off.",
              },
            ],
            steps: [
              {
                reasoning: "Exothermic → low T gives more NH₃.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "But too low T = too slow; 450 °C balances.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Lower temperature would give higher yield (exothermic) but the rate would be too slow to be economical; 450 °C is a compromise between yield and rate.",
            commonErrors: ["Ignoring the rate aspect."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the role of the iron catalyst in the Haber process.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Haber catalyst",
                statement: "Fe speeds rate, no shift.",
              },
            ],
            steps: [
              {
                reasoning: "Provides alternative pathway lower Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equilibrium reached faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Does not change equilibrium position.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Iron catalyses the reaction, lowering Ea so equilibrium is reached faster; it does not change the position of equilibrium or the yield at equilibrium.",
            commonErrors: ["Claiming catalyst increases yield."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The overall reaction in the Haber process is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CaCO₃ → CaO + CO₂" },
              { id: "b", text: "N₂ + 3H₂ ⇌ 2NH₃" },
              { id: "c", text: "2SO₂ + O₂ ⇌ 2SO₃" },
              { id: "d", text: "N₂ + O₂ → 2NO" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Haber equation",
                statement: "N₂ + 3H₂ ⇌ 2NH₃.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** N₂ + 3H₂ ⇌ 2NH₃",
            commonErrors: ["Confusing with Contact process."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Compare the Haber and Contact processes.",
          parts: [
            { label: "a", prompt: "Give the reaction in each.", marks: 2 },
            { label: "b", prompt: "State the catalyst in each.", marks: 2 },
            { label: "c", prompt: "State one condition difference.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Industrial processes",
                statement: "Haber: NH₃/Fe; Contact: H₂SO₄/V₂O₅.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Haber: N₂+3H₂⇌2NH₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Contact: 2SO₂+O₂⇌2SO₃.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Haber: Fe.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Contact: V₂O₅.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Haber uses ~200 atm.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Contact uses ~1-2 atm.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Temperature ~450 °C both.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct difference stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) NH₃ vs H₂SO₄ eqns (b) Fe vs V₂O₅ (c) pressure differs",
            commonErrors: ["Swapping catalysts."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why is a catalyst used in the Haber process?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To lower temperature" },
              { id: "b", text: "To increase yield" },
              { id: "c", text: "To reach equilibrium faster" },
              { id: "d", text: "To remove impurities" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Rate not position.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** To reach equilibrium faster",
            commonErrors: ["Catalyst does not increase yield."],
          },
        },
        {
          id: "ciecy-u6-industrial-proc-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the Contact process, the catalyst V₂O₅ is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Unchanged at the end" },
              { id: "b", text: "A product" },
              { id: "c", text: "Consumed" },
              { id: "d", text: "A reactant" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Catalyst",
                statement: "Regenerated unchanged.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Unchanged at the end",
            commonErrors: ["Catalysts are not consumed."],
          },
        },
        {
          id: "ciecy-u6-dyn-eq-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table describes an equilibrium system $A + B \\rightleftharpoons C + D$ (all gases) at constant temperature. At equilibrium the rates of the forward and reverse reactions are equal. The system is compressed suddenly. Predict the effect on the equilibrium position and explain using Le Chatelier's principle.",
          figure: acctTable(
            ["State", "Moles of gas"],
            [
              ["Reactants A + B", "2 mol gas"],
              ["Products C + D", "2 mol gas"],
            ],
            {
              caption:
                "Equal moles of gas on both sides — check before predicting pressure effects.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Le Chatelier's principle",
                statement:
                  "A system at equilibrium opposes any imposed change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compression raises pressure on both sides equally — 2 mol gas each side.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No side has fewer gas molecules → pressure change does not shift equilibrium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equilibrium position unchanged; both rates increase equally.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "No shift — both sides have equal moles of gas, so the pressure change cannot favour either direction.",
            commonErrors: [
              "Assuming higher pressure always shifts forward — only when one side has fewer gas molecules.",
              "Saying equilibrium is destroyed — it is re-established with the same composition.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u6-dyn-eq-notes",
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
