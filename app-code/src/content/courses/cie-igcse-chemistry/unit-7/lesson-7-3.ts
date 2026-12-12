import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables } from "../figures.ts";

export const lesson173: Lesson = {
  id: "ciecy-u7-lesson-7-3",
  code: "7-3",
  title: "Ammonia and Amphoteric Substances",
  goal: "I CAN describe the properties of ammonia, ammonium compounds and amphoteric oxides/hydroxides.",
  standards: ["0654 7.3"],
  vocabulary: [
    {
      term: "Ammonia (NH₃)",
      definition: "Basic gas used in fertilisers; forms NH₄⁺ in water.",
    },
    {
      term: "Ammonium ion (NH₄⁺)",
      definition: "Acidic ion formed when NH₃ accepts H⁺.",
    },
    {
      term: "Amphoteric",
      definition: "Reacts as both acid and base depending on conditions.",
    },
    {
      term: "Amphoteric oxide",
      definition: "E.g. Al₂O₃ — reacts with acids and bases.",
    },
    {
      term: "Amphoteric hydroxide",
      definition: "E.g. Al(OH)₃, Zn(OH)₂ — dissolves in acid and excess base.",
    },
    {
      term: "Fertiliser",
      definition:
        "Substance added to soil to provide plant nutrients (N, P, K).",
    },
    {
      term: "Ammonium nitrate",
      definition: "NH₄NO₃ — common fertiliser; also explosive when heated.",
    },
    {
      term: "Basic oxide",
      definition: "Metal oxide reacting with acid to form salt + water.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u7-ammonia",
      title: "Ammonia and ammonium compounds",
      skill: "Describe ammonia's properties and reactions as base and acid.",
      lesson: {
        sections: [
          {
            heading: "Ammonia as a base",
            figure: acctTable(
              ["Property", "Detail"],
              [
                ["Formula", "$NH_3$ — accepts H⁺ from water"],
                ["Solution", "$NH_3(aq)$ is alkaline, pH ~11"],
                ["Equation", "$NH_3 + H_2O \\rightleftharpoons NH_4^+ + OH^-$"],
                ["With acids", "Forms ammonium salts, e.g. NH₄Cl"],
              ],
              {
                caption:
                  "Ammonia is a weak base — only partly ionised in water.",
              },
            ),
            body: "NH₃ is a weak base — accepts H⁺ from acids:\n- NH₃ + HCl → NH₄Cl\n- Turns damp red litmus blue\n- Forms NH₄⁺ in water (weak base, partial ionisation)",
          },
          {
            heading: "Ammonium ion as acid",
            figure: acctTable(
              ["Property", "Detail"],
              [
                ["Ion", "$NH_4^+$ — can donate H⁺"],
                [
                  "With bases",
                  "$NH_4Cl + NaOH \\rightarrow NH_3 + H_2O + NaCl$",
                ],
                ["Test", "Ammonia gas turns damp red litmus blue"],
              ],
              { caption: "Ammonium salts are acidic — NH₄⁺ is a weak acid." },
            ),
            body: "NH₄⁺ can donate H⁺ — acts as weak acid:\n- NH₄Cl + NaOH → NH₃ + NaCl + H₂O (on heating)\n- Ammonium salts are acidic in solution",
          },
          {
            heading: "Uses",
            figure: acctTable(
              ["Use", "Why ammonia helps"],
              [
                ["Fertiliser (Haber process)", "N source for plant growth"],
                [
                  "Cleaning products",
                  "Greasy dirt dissolves in alkaline solution",
                ],
                ["Refrigerant (anhydrous)", "Evaporates/condenses easily"],
              ],
              {
                caption:
                  "Ammonia's basicity and volatility make it useful industrially.",
              },
            ),
            body: "- NH₃ → fertilisers (NH₄NO₃, (NH₄)₂SO₄)\n- Nitric acid production (Ostwald)\n- Cleaning products, refrigerants",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is ammonium nitrate solution acidic?",
          figure: acctTable(
            ["Step", "Explanation"],
            [
              ["Salt", "NH₄NO₃ = NH₄⁺ + NO₃⁻"],
              ["NH₄⁺", "Weak acid — donates H⁺ to water"],
              ["NO₃⁻", "From strong acid HNO₃ — not basic"],
              ["Result", "Excess H⁺ → acidic solution"],
            ],
            {
              caption:
                "Salts of weak bases + strong acids give acidic solutions.",
            },
          ),
          solution:
            "NH₄⁺ is a weak acid — it donates H⁺ to water: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺.",
        },
      },
      questions: [
        {
          id: "ciecy-u7-ammonia-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What colour does damp red litmus turn in ammonia?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Green" },
              { id: "b", text: "Blue" },
              { id: "c", text: "Yellow" },
              { id: "d", text: "Stays red" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ammonia",
                statement: "Basic — turns litmus blue.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{blue}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Blue",
            commonErrors: ["Ammonia is basic, not acidic."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the equation for ammonia reacting with hydrochloric acid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NH₃+HCl",
                statement: "NH₃ + HCl → NH₄Cl.",
              },
            ],
            steps: [
              { reasoning: "Equation.", marks: 1, markCode: "M" },
              { reasoning: "Balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "NH₃ + HCl → NH₄Cl",
            commonErrors: ["Writing NH₃Cl or wrong formula."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why NH₄Cl solution is acidic.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "NH₄⁺ acidity",
                statement: "NH₄⁺ donates H⁺ → acidic.",
              },
            ],
            steps: [
              { reasoning: "NH₄Cl contains NH₄⁺.", marks: 1, markCode: "M" },
              { reasoning: "NH₄⁺ is weak acid.", marks: 1, markCode: "M" },
              { reasoning: "Donates H⁺ to water.", marks: 1, markCode: "M" },
              { reasoning: "Conclude acidic.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "NH₄Cl dissociates to NH₄⁺ and Cl⁻; NH₄⁺ is a weak acid that donates H⁺ to water, producing H₃O⁺ — so the solution is acidic.",
            commonErrors: ["Saying Cl⁻ makes it acidic — Cl⁻ is neutral."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the dual nature of ammonia and ammonium compounds.",
          parts: [
            { label: "a", prompt: "Explain NH₃ as a base.", marks: 3 },
            { label: "b", prompt: "Explain NH₄⁺ as an acid.", marks: 3 },
            { label: "c", prompt: "Give one use of each.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ammonia duality",
                statement: "NH₃ base; NH₄⁺ acid.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Accepts H⁺.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Forms NH₄⁺.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Basic properties.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Donates H⁺.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Forms NH₃.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Acidic properties.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "NH₃: fertiliser/refrigerant.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "NH₄⁺: fertiliser salts.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) NH₃ accepts H⁺ (b) NH₄⁺ donates H⁺ (c) fertilisers",
            commonErrors: ["In (a) saying NH₃ 'gives H⁺' — it accepts."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Ammonia gas turns damp red litmus paper:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Red" },
              { id: "b", text: "Colourless" },
              { id: "c", text: "No change" },
              { id: "d", text: "Blue" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ammonia",
                statement: "Basic — blue litmus.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Blue",
            commonErrors: ["NH₃ is basic."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "When ammonia reacts with hydrochloric acid, the product is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NH₃Cl₂" },
              { id: "b", text: "NCl₃" },
              { id: "c", text: "NH₂Cl" },
              { id: "d", text: "NH₄Cl" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NH₃+HCl",
                statement: "NH₃ + HCl → NH₄Cl.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** NH₄Cl",
            commonErrors: ["Wrong ammonium formula."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the mass of NH₃ (Mᵣ = 17) in 2.0 mol of ammonia.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 34, unit: "g" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Mass", statement: "m = n \\times Mᵣ." },
            ],
            steps: [
              {
                reasoning: "m = 2.0 \\times 17 = 34 g.",
                working: "2.0 \\times 17",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 34 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "34 g",
            commonErrors: ["Using Mᵣ = 14 (N only)."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Ammonium nitrate NH₄NO₃ (Mᵣ = 80) is used as a fertiliser. Calculate the mass of nitrogen (Mᵣ = 14, two N atoms per formula) in 16 g of NH₄NO₃.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5.6, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage composition",
                statement: "mass N = (28/80) \\times 16.",
              },
            ],
            steps: [
              {
                reasoning: "Fraction N = 28/80 = 0.35.",
                working: "28 / 80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "mass = 0.35 \\times 16 = 5.6 g.",
                working: "0.35 \\times 16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5.6 g",
            commonErrors: ["Counting only one N atom (14 instead of 28)."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "NH₃ reacts with H₂SO₄ to form (NH₄)₂SO₄. If 4.0 mol NH₃ reacts completely, (a) calculate moles of (NH₄)₂SO₄ formed (2NH₃ + H₂SO₄ → (NH₄)₂SO₄), (b) state the mass of (NH₄)₂SO₄ if Mᵣ = 132.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2, unit: "mol" },
              { label: "b", answer: 264, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "2 NH₃ : 1 (NH₄)₂SO₄; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning: "(a) n = 4.0/2 = 2.0 mol.",
                working: "4.0 / 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) m = 2.0 \\times 132 = 264 g.",
                working: "2.0 \\times 132",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 2.0 mol (b) 264 g",
            commonErrors: ["1:1 mole ratio assumed."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A solution contains NH₄Cl. The Ka of NH₄⁺ is 5.6 \\times 10⁻¹⁰. If [NH₄⁺] = 0.10 mol/dm³, calculate [H⁺] assuming [H⁺] = \\sqrt{K_a \\times c}.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 7.48e-6, unit: "mol/dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Weak acid",
                statement: "[H⁺] = \\sqrt{K_a c}.",
              },
            ],
            steps: [
              {
                reasoning: "[H⁺] = \\sqrt{5.6 \\times 10^{-10} \\times 0.10}.",
                working: "\\sqrt{5.6 \\times 10^{-11}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 7.48 \\times 10^{-6} mol/dm³.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7.48 \\times 10^{-6} mol/dm³",
            commonErrors: ["Forgetting the square root."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why an aqueous solution of ammonium chloride is acidic.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "NH₄⁺ acidity",
                statement: "NH₄⁺ donates H⁺.",
              },
            ],
            steps: [
              { reasoning: "NH₄Cl gives NH₄⁺ ions.", marks: 1, markCode: "M" },
              {
                reasoning: "NH₄⁺ is weak acid → H₃O⁺ formed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "NH₄⁺ donates a proton to water (NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺), so the solution contains excess H₃O⁺ and is acidic.",
            commonErrors: ["Blaming Cl⁻."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the test for ammonia gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NH₃ test",
                statement:
                  "Damp red litmus → blue; pungent smell; lighter than air.",
              },
            ],
            steps: [
              {
                reasoning: "Hold damp red litmus paper in gas.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Turns blue (basic).", marks: 1, markCode: "M" },
              { reasoning: "Pungent smell confirms.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Damp red litmus paper turns blue in ammonia; the gas also has a characteristic pungent smell.",
            commonErrors: ["Using limewater — that's CO₂."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is a use of ammonia?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fertiliser production" },
              { id: "b", text: "Fuel only" },
              { id: "c", text: "Glass making" },
              { id: "d", text: "Food colouring" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NH₃ uses",
                statement: "Fertilisers, nitric acid, cleaning.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Fertiliser production",
            commonErrors: ["Other uses also valid but fertiliser is primary."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain the dual acid–base nature of ammonia and ammonium ions.",
          parts: [
            {
              label: "a",
              prompt: "NH₃ as a base: equation and explanation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "NH₄⁺ as an acid: equation and explanation.",
              marks: 3,
            },
            { label: "c", prompt: "Effect on litmus of each.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ammonia duality",
                statement: "NH₃ accepts H⁺; NH₄⁺ donates H⁺.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "NH₃ + HCl → NH₄Cl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Accepts H⁺ → NH₄⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Basic behaviour.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Donates H⁺.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Acidic behaviour.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "NH₃ → blue; NH₄⁺ → red.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) NH₃+HCl→NH₄Cl (b) NH₄⁺⇌NH₃+H⁺ (c) blue vs red",
            commonErrors: ["Swapping acid/base roles."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Ammonium chloride solution is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neutral" },
              { id: "b", text: "Amphoteric" },
              { id: "c", text: "Acidic" },
              { id: "d", text: "Alkaline" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NH₄Cl",
                statement: "Acidic (NH₄⁺ weak acid).",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Acidic",
            commonErrors: ["Thinking ammonium = ammonia = basic."],
          },
        },
        {
          id: "ciecy-u7-ammonia-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Ammonia reacts with an acid to form an:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Amide" },
              { id: "b", text: "Nitrate" },
              { id: "c", text: "Ammonium salt" },
              { id: "d", text: "Nitrite" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NH₃ + acid",
                statement: "Ammonium salt.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Ammonium salt",
            commonErrors: ["NH₃ is a base, forms ammonium ions."],
          },
        },
      ],
    },
    {
      id: "ciecy-u7-amphoteric",
      title: "Amphoteric oxides and hydroxides",
      skill: "Describe amphoteric behaviour of Al₂O₃, Al(OH)₃, ZnO, Zn(OH)₂.",
      lesson: {
        sections: [
          {
            heading: "Definition",
            figure: compareTables(
              {
                title: "Amphoteric",
                columns: ["", ""],
                rows: [
                  ["Meaning", "Reacts as both acid and base"],
                  ["Examples", "Al(OH)₃, Al₂O₃, Zn(OH)₂, Pb(OH)₂"],
                  ["Test", "Dissolves in both acid and alkali"],
                ],
              },
              {
                title: "Basic oxide",
                columns: ["", ""],
                rows: [
                  ["Meaning", "Reacts with acids only"],
                  ["Examples", "CuO, MgO, CaO"],
                  ["Test", "Dissolves in acid, not alkali"],
                ],
              },
            ),
            body: "Amphoteric = reacts as **both acid and base**.\n\nAmphoteric oxides/hydroxides: Al₂O₃, Al(OH)₃, ZnO, Zn(OH)₂, PbO.",
          },
          {
            heading: "Reactions",
            figure: acctTable(
              ["Role", "With acid", "With alkali"],
              [
                [
                  "Al(OH)₃ as base",
                  "$Al(OH)_3 + 3HCl \\rightarrow AlCl_3 + 3H_2O$",
                  "—",
                ],
                [
                  "Al(OH)₃ as acid",
                  "—",
                  "$Al(OH)_3 + NaOH \\rightarrow NaAlO_2 + 2H_2O$",
                ],
              ],
              {
                caption:
                  "Same substance — different behaviour depending on the partner.",
              },
            ),
            body: "With acid (behaves as base):\nAl₂O₃ + 6HCl → 2AlCl₃ + 3H₂O\n\nWith base (behaves as acid):\nAl₂O₃ + 2NaOH → 2NaAlO₂ + H₂O (or Na[Al(OH)₄])\n\nAl(OH)₃ dissolves in excess NaOH forming aluminate.",
          },
          {
            heading: "vs basic oxides",
            figure: compareTables(
              {
                title: "Al₂O₃ (amphoteric)",
                columns: ["", ""],
                rows: [
                  ["With acid", "Forms salt + water"],
                  ["With alkali", "Forms aluminate"],
                  ["Verdict", "Both reactions occur"],
                ],
              },
              {
                title: "CuO (basic oxide)",
                columns: ["", ""],
                rows: [
                  ["With acid", "Forms salt + water"],
                  ["With alkali", "No reaction"],
                  ["Verdict", "Acid only"],
                ],
              },
            ),
            body: "Basic oxides (Na₂O, CaO): react only with acids → salt + water.\nAmphoteric: react with BOTH acids and bases.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Show Al(OH)₃ reacting as acid and as base.",
          figure: acctTable(
            ["Role", "Equation"],
            [
              [
                "As base (with HCl)",
                "$Al(OH)_3 + 3HCl \\rightarrow AlCl_3 + 3H_2O$",
              ],
              [
                "As acid (with NaOH)",
                "$Al(OH)_3 + NaOH \\rightarrow NaAlO_2 + 2H_2O$",
              ],
            ],
            {
              caption:
                "Al(OH)₃ neutralises acids AND reacts with alkalis → amphoteric.",
            },
          ),
          solution:
            "As base: Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O. As acid: Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O.",
        },
      },
      questions: [
        {
          id: "ciecy-u7-amphoteric-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does amphoteric mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only reacts with water" },
              { id: "b", text: "Does not react" },
              { id: "c", text: "Only reacts with acids" },
              { id: "d", text: "Reacts as both acid and base" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amphoteric",
                statement: "Both acid and base.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{acid + base}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Reacts as both acid and base",
            commonErrors: ["Confusing with basic oxide."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two amphoteric substances.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amphoteric",
                statement: "Al₂O₃, Al(OH)₃, ZnO, Zn(OH)₂.",
              },
            ],
            steps: [
              { reasoning: "Any two.", marks: 1, markCode: "M" },
              { reasoning: "Correct formulas.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Al₂O₃, Al(OH)₃, ZnO, Zn(OH)₂ (any two)",
            commonErrors: ["Naming NaOH — that's a base only."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write equations for Al(OH)₃ reacting with HCl and with NaOH.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Amphoteric",
                statement: "Al(OH)₃ + acid → salt + water; + base → aluminate.",
              },
            ],
            steps: [
              {
                reasoning: "Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both balanced.", marks: 1, markCode: "M" },
              { reasoning: "State both.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "With acid: Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O. With base: Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O",
            commonErrors: ["Not balancing NaAlO₂ equation."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain amphoteric behaviour with examples.",
          parts: [
            { label: "a", prompt: "Define amphoteric.", marks: 2 },
            { label: "b", prompt: "Show Al(OH)₃ as base.", marks: 3 },
            { label: "c", prompt: "Show Al(OH)₃ as acid.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Amphoteric",
                statement: "Reacts with both acids and bases.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Both acid and base.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Accepts H⁺ → salt.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Balanced.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Donates OH⁻ → aluminate.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Balanced.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) both acid+base (b) +HCl→AlCl₃ (c) +NaOH→NaAlO₂",
            commonErrors: ["In (c) wrong product — aluminate not Al metal."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which substance is amphoteric?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Na₂O" },
              { id: "b", text: "HCl" },
              { id: "c", text: "NaOH" },
              { id: "d", text: "Al(OH)₃" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amphoteric",
                statement: "Al(OH)₃ reacts with acid and base.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Al(OH)₃",
            commonErrors: ["NaOH is a base only; Na₂O is basic oxide."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "When Al(OH)₃ reacts with excess NaOH, the product is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NaAlO₂ (aluminate)" },
              { id: "b", text: "NaCl only" },
              { id: "c", text: "AlCl₃" },
              { id: "d", text: "Al metal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Amphoteric",
                statement: "Al(OH)₃ + NaOH → NaAlO₂ + H₂O.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** NaAlO₂ (aluminate)",
            commonErrors: ["Aluminium is not displaced."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Write the formula for aluminium hydroxide and state whether it is amphoteric.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Al(OH)₃",
                statement: "Amphoteric hydroxide.",
              },
            ],
            steps: [
              { reasoning: "Formula Al(OH)₃.", marks: 1, markCode: "M" },
              {
                reasoning: "Yes — reacts with acids and bases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Al(OH)₃ — yes, it is amphoteric.",
            commonErrors: ["Writing AlOH or Al(OH)₂."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Balance the equation: Al₂O₃ + HCl → AlCl₃ + H₂O.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Balancing",
                statement: "Atoms conserved.",
              },
            ],
            steps: [
              {
                reasoning: "Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Check atoms balance.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O",
            commonErrors: ["AlCl₃ coefficient wrong."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write balanced equations for ZnO reacting with (a) dilute HCl, (b) NaOH.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ZnO amphoteric",
                statement: "ZnO + acid → salt + water; + base → zincate.",
              },
            ],
            steps: [
              {
                reasoning: "(a) ZnO + 2HCl → ZnCl₂ + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) ZnO + 2NaOH → Na₂ZnO₂ + H₂O (or Na₂[Zn(OH)₄]).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) ZnO + 2HCl → ZnCl₂ + H₂O (b) ZnO + 2NaOH → Na₂ZnO₂ + H₂O",
            commonErrors: ["Wrong product with base — zincate not Zn metal."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the mass of AlCl₃ (Mᵣ = 133.5) produced when 2.0 g of Al₂O₃ (Mᵣ = 102) reacts completely with excess HCl: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5.24, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "n = m/Mᵣ; 1 Al₂O₃ : 2 AlCl₃.",
              },
            ],
            steps: [
              {
                reasoning: "n(Al₂O₃) = 2.0/102 = 0.0196 mol.",
                working: "2.0 / 102",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "n(AlCl₃) = 0.0392 mol; m = 0.0392 \\times 133.5 = 5.24 g.",
                working: "0.0392 \\times 133.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 5.24 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5.24 g",
            commonErrors: ["1:1 mole ratio assumed."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain what happens when Al(OH)₃ is added to excess NaOH.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Amphoteric",
                statement: "Acts as acid with base → aluminate.",
              },
            ],
            steps: [
              {
                reasoning: "Al(OH)₃ dissolves in excess NaOH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forms sodium aluminate NaAlO₂.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Al(OH)₃ reacts with excess NaOH to form soluble sodium aluminate (NaAlO₂ or Na[Al(OH)₄]) and water — it behaves as an acid.",
            commonErrors: ["Saying it stays insoluble."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Distinguish between a basic oxide and an amphoteric oxide, giving one example of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Oxide types",
                statement: "Basic: acid only; amphoteric: acid + base.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Basic oxide e.g. Na₂O/CaO — reacts only with acids.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amphoteric e.g. Al₂O₃/ZnO — reacts with both.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct examples.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Basic oxides (Na₂O, CaO) react only with acids to form salt + water; amphoteric oxides (Al₂O₃, ZnO) react with both acids and bases.",
            commonErrors: ["Al₂O₃ is amphoteric not basic."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which oxide is amphoteric?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Al₂O₃" },
              { id: "b", text: "MgO" },
              { id: "c", text: "Na₂O" },
              { id: "d", text: "CaO" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amphoteric oxides",
                statement: "Al₂O₃, ZnO, PbO.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Al₂O₃",
            commonErrors: ["MgO is basic only."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain amphoteric behaviour using Al(OH)₃.",
          parts: [
            { label: "a", prompt: "Define amphoteric.", marks: 2 },
            { label: "b", prompt: "Reaction with acid (as base).", marks: 3 },
            {
              label: "c",
              prompt: "Reaction with excess base (as acid).",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Amphoteric",
                statement: "Reacts with acids and bases.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Both acid and base behaviour.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Accepts H⁺ → salt.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Balanced.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Donates OH⁻ → aluminate.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) both acid+base (b) +HCl→AlCl₃ (c) +NaOH→NaAlO₂",
            commonErrors: ["In (c) excess NaOH needed."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Amphoteric substances react with:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither" },
              { id: "b", text: "Only acids" },
              { id: "c", text: "Both acids and bases" },
              { id: "d", text: "Only bases" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amphoteric",
                statement: "Acid + base.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Both acids and bases",
            commonErrors: ["Basic oxides react with acids only."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "When Al(OH)₃ reacts with NaOH, aluminium forms:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Al₂O₃ only" },
              { id: "b", text: "Aluminate ion" },
              { id: "c", text: "AlCl₃" },
              { id: "d", text: "Al metal" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Aluminate",
                statement: "AlO₂⁻ / [Al(OH)₄]⁻.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Aluminate ion",
            commonErrors: ["Not Al metal."],
          },
        },
        {
          id: "ciecy-u7-amphoteric-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table compares how three oxides react with acid and alkali. A white solid dissolves in both dilute hydrochloric acid and sodium hydroxide solution. Identify what type of oxide it must be and write the two equations for its reaction with HCl and NaOH.",
          figure: acctTable(
            ["Oxide", "With acid", "With alkali"],
            [
              ["CuO", "Reacts — forms salt + water", "No reaction"],
              ["CO₂", "No reaction", "Reacts — forms carbonate"],
              [
                "Al₂O₃",
                "Reacts — forms salt + water",
                "Reacts — forms aluminate",
              ],
            ],
            {
              caption:
                "Only amphoteric oxides react with BOTH acid and alkali.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amphoteric",
                statement:
                  "A substance that reacts as both an acid and a base — e.g. Al₂O₃, Al(OH)₃, Zn(OH)₂.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dissolving in both acid and alkali → amphoteric behaviour.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With acid: $Al_2O_3 + 6HCl \\rightarrow 2AlCl_3 + 3H_2O$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "With alkali: $Al_2O_3 + 2NaOH \\rightarrow 2NaAlO_2 + H_2O$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Identified oxide: aluminium oxide (or another amphoteric oxide).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Amphoteric oxide — e.g. Al₂O₃: $Al_2O_3 + 6HCl \\rightarrow 2AlCl_3 + 3H_2O$ and $Al_2O_3 + 2NaOH \\rightarrow 2NaAlO_2 + H_2O$.",
            commonErrors: [
              "Identifying a basic oxide — those only react with acids.",
              "Not balancing atoms/charge in the aluminate equation.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u7-ammonia-amphoteric-notes",
      title: "Ammonia and amphoteric substances — revision notes",
      summary: "NH₃/NH₄⁺ duality, amphoteric oxides and hydroxides.",
      sections: [
        {
          heading: "Key facts",
          body: "NH₃ = weak base (accepts H⁺); NH₄⁺ = weak acid (donates H⁺). Amphoteric: Al₂O₃, Al(OH)₃, ZnO, Zn(OH)₂ — react with acids AND bases.",
        },
        {
          heading: "Exam technique",
          body: "- NH₄Cl solution acidic (NH₄⁺ donates H⁺).\n- Amphoteric: write both reactions to show duality.\n- Aluminate = NaAlO₂ or Na[Al(OH)₄].",
        },
      ],
    },
  ],
};
