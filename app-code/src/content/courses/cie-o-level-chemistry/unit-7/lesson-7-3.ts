import type { Lesson } from "../../../types.ts";
import {
  ballStickFigure,
  compareTables,
  acctTable,
  processFigure,
} from "../figures.ts";

export const lesson173: Lesson = {
  id: "olchem-u7-lesson-7-3",
  code: "7-3",
  title: "Ammonia and Amphoteric Substances",
  goal: "I CAN describe the properties of ammonia, ammonium compounds and amphoteric oxides/hydroxides.",
  standards: ["5070 7.3"],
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
      id: "olchem-u7-ammonia",
      title: "Ammonia and ammonium compounds",
      skill: "Describe ammonia's properties and reactions as base and acid.",
      lesson: {
        sections: [
          {
            heading: "Ammonia as a base",
            figure: ballStickFigure({
              atoms: [
                { x: 160, y: 110, label: "N", fill: "#3b82f6", r: 22 },
                { x: 160, y: 45, label: "H", fill: "#e2e8f0", r: 13 },
                { x: 110, y: 150, label: "H", fill: "#e2e8f0", r: 13 },
                { x: 210, y: 150, label: "H", fill: "#e2e8f0", r: 13 },
              ],
              bonds: [
                [0, 1],
                [0, 2],
                [0, 3],
              ],
              width: 320,
              height: 220,
              labels: [
                {
                  text: "lone pair accepts H⁺ → NH₄⁺",
                  at: [160, 200],
                  anchor: "middle",
                },
              ],
              caption:
                "NH₃ is trigonal pyramidal with a lone pair on N — it accepts H⁺ from acids to form NH₄⁺.",
            }),
            body: "NH₃ is a weak base — accepts H⁺ from acids:\n- NH₃ + HCl → NH₄Cl\n- Turns damp red litmus blue\n- Forms NH₄⁺ in water (weak base, partial ionisation)",
          },
          {
            heading: "Ammonium ion as acid",
            figure: compareTables(
              {
                title: "NH₃ — base",
                columns: ["Behaviour", "Example"],
                rows: [
                  ["accepts H⁺", "NH₃ + HCl → NH₄Cl"],
                  ["turns litmus blue", "damp red litmus → blue"],
                ],
              },
              {
                title: "NH₄⁺ — acid",
                columns: ["Behaviour", "Example"],
                rows: [
                  ["donates H⁺", "NH₄Cl + NaOH → NH₃ + NaCl + H₂O"],
                  ["acidic solution", "NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺"],
                ],
              },
              {
                caption:
                  "NH₃ accepts protons (base) while NH₄⁺ donates them (weak acid) — the pair are conjugate acid–base partners.",
              },
            ),
            body: "NH₄⁺ can donate H⁺ — acts as weak acid:\n- NH₄Cl + NaOH → NH₃ + NaCl + H₂O (on heating)\n- Ammonium salts are acidic in solution",
          },
          {
            heading: "Uses",
            figure: processFigure(
              [
                {
                  title: "Fertilisers",
                  subtitle: "NH₄NO₃, (NH₄)₂SO₄",
                  icon: "leaf",
                },
                {
                  title: "Nitric acid",
                  subtitle: "Ostwald process",
                  icon: "flask-conical",
                },
                {
                  title: "Cleaning & refrigerants",
                  subtitle: "household uses",
                  icon: "droplets",
                },
              ],
              {
                layout: "row",
                caption:
                  "Main industrial uses of ammonia and ammonium compounds.",
              },
            ),
            body: "- NH₃ → fertilisers (NH₄NO₃, (NH₄)₂SO₄)\n- Nitric acid production (Ostwald)\n- Cleaning products, refrigerants",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is ammonium nitrate solution acidic?",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 110, label: "N", fill: "#3b82f6", r: 20 },
              { x: 160, y: 40, label: "H", fill: "#e2e8f0", r: 12 },
              { x: 105, y: 145, label: "H", fill: "#e2e8f0", r: 12 },
              { x: 215, y: 145, label: "H", fill: "#e2e8f0", r: 12 },
              { x: 160, y: 180, label: "H", fill: "#fbbf24", r: 12 },
            ],
            bonds: [
              [0, 1],
              [0, 2],
              [0, 3],
              [0, 4],
            ],
            width: 320,
            height: 230,
            labels: [
              {
                text: "NH₄⁺ donates H⁺ → H₃O⁺",
                at: [160, 210],
                anchor: "middle",
              },
            ],
            caption:
              "NH₄⁺ is tetrahedral — the extra proton makes it a weak acid that donates H⁺ to water.",
          }),
          solution:
            "NH₄⁺ is a weak acid — it donates H⁺ to water: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺.",
        },
      },
      questions: [
        {
          id: "olchem-u7-ammonia-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What colour does damp red litmus turn in ammonia?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Green" },
              { id: "b", text: "Yellow" },
              { id: "c", text: "Stays red" },
              { id: "d", text: "Blue" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Blue",
            commonErrors: ["Ammonia is basic, not acidic."],
          },
        },
        {
          id: "olchem-u7-ammonia-q2",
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
          id: "olchem-u7-ammonia-q3",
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
          id: "olchem-u7-ammonia-q4",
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
          id: "olchem-u7-ammonia-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An aqueous solution of ammonium chloride is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "amphoteric" },
              { id: "b", text: "alkaline" },
              { id: "c", text: "neutral" },
              { id: "d", text: "acidic" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ammonium salts",
                statement: "Acidic in solution.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{acidic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** acidic",
            commonErrors: ["Cl⁻ is neutral — it is NH₄⁺ that makes it acidic."],
          },
        },
        {
          id: "olchem-u7-ammonia-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The ammonium ion NH₄⁺ behaves as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a neutral ion" },
              { id: "b", text: "a weak acid" },
              { id: "c", text: "a base" },
              { id: "d", text: "an oxidising agent" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NH₄⁺",
                statement: "Donates H⁺ → weak acid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{weak acid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** a weak acid",
            commonErrors: ["Confusing NH₄⁺ (acid) with NH₃ (base)."],
          },
        },
        {
          id: "olchem-u7-ammonia-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $\\text{NH}_3 + \\text{HCl} \\rightarrow \\text{NH}_4\\text{Cl}$, calculate the moles of NH₄Cl produced from $1.50$ mol of NH₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol NH₃ → 1 mol NH₄Cl.",
              },
            ],
            steps: [
              {
                reasoning: "$1.50 \\times 1 = 1.5$ mol.",
                working: "n(NH_4Cl) = 1.50",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.5$ mol",
            commonErrors: ["Using a 2:1 ratio — it is 1:1."],
          },
        },
        {
          id: "olchem-u7-ammonia-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Ammonium sulfate has formula (NH₄)₂SO₄. Calculate the moles of NH₄⁺ ions in $0.75$ mol of (NH₄)₂SO₄.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Formula unit",
                statement: "1 mol (NH₄)₂SO₄ → 2 mol NH₄⁺.",
              },
            ],
            steps: [
              {
                reasoning: "$0.75 \\times 2 = 1.5$ mol.",
                working: "n = 0.75 \\times 2 = 1.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.5$ mol",
            commonErrors: ["Missing the subscript 2 on NH₄."],
          },
        },
        {
          id: "olchem-u7-ammonia-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a major use of ammonia?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fertiliser production" },
              { id: "b", text: "Glass making" },
              { id: "c", text: "Food flavouring" },
              { id: "d", text: "Metal extraction" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Ammonia uses",
                statement: "Fertilisers, nitric acid, cleaning.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fertiliser}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Fertiliser production",
            commonErrors: ["Ammonia is not used in metal extraction."],
          },
        },
        {
          id: "olchem-u7-ammonia-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On heating, $\\text{NH}_4\\text{NO}_3 \\rightarrow \\text{N}_2\\text{O} + 2\\text{H}_2\\text{O}$. Calculate the moles of H₂O produced from $0.30$ mol of NH₄NO₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.6 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol NH₄NO₃ → 2 mol H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "$0.30 \\times 2 = 0.60$ mol.",
                working: "n(H_2O) = 0.30 \\times 2 = 0.6",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.60$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u7-ammonia-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula of ammonium nitrate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NH₄NO₃" },
              { id: "b", text: "NH₄NO₂" },
              { id: "c", text: "NH₃NO₃" },
              { id: "d", text: "N₂H₄" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ammonium nitrate",
                statement: "NH₄⁺ + NO₃⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "NH_4NO_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** NH₄NO₃",
            commonErrors: ["Missing the charge balance — NH₄⁺ needs NO₃⁻."],
          },
        },
        {
          id: "olchem-u7-ammonia-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a solution of ammonium chloride is acidic.",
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
              {
                reasoning: "NH₄Cl dissociates into NH₄⁺ and Cl⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "NH₄⁺ is a weak acid that donates H⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Produces H₃O⁺ ions in water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cl⁻ is neutral, so solution is acidic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "NH₄Cl gives NH₄⁺ and Cl⁻ ions; NH₄⁺ is a weak acid that donates H⁺ to water producing H₃O⁺, while Cl⁻ has no effect — so the solution is acidic.",
            commonErrors: ["Attributing acidity to Cl⁻ — it is neutral."],
          },
        },
        {
          id: "olchem-u7-ammonia-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Ammonia dissolves in water to form...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NO₂" },
              { id: "b", text: "N₂ gas" },
              { id: "c", text: "HNO₃" },
              { id: "d", text: "NH₄⁺ and OH⁻ ions" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NH₃ + H₂O",
                statement: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "NH_4^+ + OH^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** NH₄⁺ and OH⁻ ions",
            commonErrors: ["Writing NH₄OH as a stable molecule — it ionises."],
          },
        },
        {
          id: "olchem-u7-ammonia-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Mr of NH₄NO₃ = 80. Calculate the moles of NH₄⁺ ions in $4.0$ g of NH₄NO₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.05 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "$n = m/M_r$" },
            ],
            steps: [
              {
                reasoning:
                  "$n = 4.0/80 = 0.05$ mol; 1 mol NH₄NO₃ → 1 mol NH₄⁺.",
                working: "n = \\frac{4.0}{80} = 0.05",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.05$ mol",
            commonErrors: ["Doubling for two ions — NH₄NO₃ has only one NH₄⁺."],
          },
        },
        {
          id: "olchem-u7-ammonia-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how ammonia reacts with acids, giving an example equation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NH₃ as base",
                statement: "NH₃ + acid → ammonium salt.",
              },
            ],
            steps: [
              {
                reasoning: "NH₃ accepts H⁺ from the acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forms an ammonium salt, e.g. NH₃ + HCl → NH₄Cl.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation correctly balanced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ammonia accepts H⁺ from acids to form ammonium salts, e.g. NH₃ + HCl → NH₄Cl.",
            commonErrors: ["Writing NH₃ as giving H⁺ — it accepts."],
          },
        },
        {
          id: "olchem-u7-ammonia-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain the dual acid–base nature of ammonia and ammonium compounds.",
          figure: compareTables(
            {
              title: "NH₃ — weak base",
              columns: ["Property", "Detail"],
              rows: [
                ["accepts H⁺", "NH₃ + HCl → NH₄Cl"],
                ["in water", "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻"],
              ],
            },
            {
              title: "NH₄⁺ — weak acid",
              columns: ["Property", "Detail"],
              rows: [
                ["donates H⁺", "NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺"],
                ["with NaOH", "NH₄Cl + NaOH → NH₃ + NaCl + H₂O"],
              ],
            },
            {
              caption:
                "Ammonia and the ammonium ion are a conjugate base–acid pair with opposite behaviours.",
            },
          ),
          parts: [
            { label: "a", prompt: "Explain NH₃ acting as a base.", marks: 3 },
            { label: "b", prompt: "Explain NH₄⁺ acting as an acid.", marks: 3 },
            { label: "c", prompt: "Give one use of each.", marks: 2 },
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
              {
                part: "a",
                reasoning: "NH₃ accepts H⁺ from acids.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Forms NH₄⁺ / ammonium salt.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Shows basic properties.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "NH₄⁺ donates H⁺ to water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Forms NH₃ / H₃O⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Shows acidic properties.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "NH₃: fertiliser/refrigerant/nitric acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "NH₄⁺: fertiliser salts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) NH₃ accepts H⁺ (b) NH₄⁺ donates H⁺ (c) fertilisers both",
            commonErrors: ["In (a) saying NH₃ donates H⁺."],
          },
        },
      ],
    },
    {
      id: "olchem-u7-amphoteric",
      title: "Amphoteric oxides and hydroxides",
      skill: "Describe amphoteric behaviour of Al₂O₃, Al(OH)₃, ZnO, Zn(OH)₂.",
      lesson: {
        sections: [
          {
            heading: "Definition",
            figure: compareTables(
              {
                title: "Basic oxide (e.g. CaO)",
                columns: ["Reacts with", "Product"],
                rows: [["acid only", "salt + water"]],
              },
              {
                title: "Amphoteric oxide (e.g. Al₂O₃)",
                columns: ["Reacts with", "Product"],
                rows: [
                  ["acid", "salt + water"],
                  ["base", "aluminate + water"],
                ],
              },
              {
                caption:
                  "Amphoteric = behaves as both an acid and a base depending on the other reactant.",
              },
            ),
            body: "Amphoteric = reacts as **both acid and base**.\n\nAmphoteric oxides/hydroxides: Al₂O₃, Al(OH)₃, ZnO, Zn(OH)₂, PbO.",
          },
          {
            heading: "Reactions",
            figure: acctTable(
              ["Substance", "With acid (as base)", "With base (as acid)"],
              [
                [
                  "Al₂O₃",
                  "Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O",
                  "Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O",
                ],
                [
                  "Al(OH)₃",
                  "Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O",
                  "Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O",
                ],
                [
                  "ZnO",
                  "ZnO + 2HCl → ZnCl₂ + H₂O",
                  "ZnO + 2NaOH → Na₂ZnO₂ + H₂O",
                ],
              ],
              {
                caption:
                  "Each amphoteric substance gives a salt with acid and an aluminate/zincate with excess base.",
              },
            ),
            body: "With acid (behaves as base):\nAl₂O₃ + 6HCl → 2AlCl₃ + 3H₂O\n\nWith base (behaves as acid):\nAl₂O₃ + 2NaOH → 2NaAlO₂ + H₂O (or Na[Al(OH)₄])\n\nAl(OH)₃ dissolves in excess NaOH forming aluminate.",
          },
          {
            heading: "vs basic oxides",
            figure: compareTables(
              {
                title: "Basic oxides",
                columns: ["Oxide", "Reaction"],
                rows: [
                  ["Na₂O", "Na₂O + 2HCl → 2NaCl + H₂O"],
                  ["CaO", "CaO + 2HCl → CaCl₂ + H₂O"],
                ],
              },
              {
                title: "Amphoteric oxides",
                columns: ["Oxide", "Reactions"],
                rows: [
                  ["Al₂O₃", "with acid → AlCl₃; with NaOH → NaAlO₂"],
                  ["ZnO", "with acid → ZnCl₂; with NaOH → Na₂ZnO₂"],
                ],
              },
              {
                caption:
                  "Basic oxides only neutralise acids; amphoteric oxides neutralise acids AND dissolve in alkalis.",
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
              ["As a base (with HCl)", "Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O"],
              ["As an acid (with NaOH)", "Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O"],
            ],
            {
              caption:
                "Al(OH)₃ accepts H⁺ from acid and donates OH⁻ to base — amphoteric.",
            },
          ),
          solution:
            "As base: Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O. As acid: Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O.",
        },
      },
      questions: [
        {
          id: "olchem-u7-amphoteric-q1",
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
          id: "olchem-u7-amphoteric-q2",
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
          id: "olchem-u7-amphoteric-q3",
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
          id: "olchem-u7-amphoteric-q4",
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
          id: "olchem-u7-amphoteric-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which substance is amphoteric?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CO₂" },
              { id: "b", text: "HCl" },
              { id: "c", text: "ZnO" },
              { id: "d", text: "Na₂O" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amphoteric",
                statement: "Reacts as acid and base.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ZnO amphoteric}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** ZnO",
            commonErrors: ["Na₂O is basic only; CO₂ is acidic only."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "When Al(OH)₃ reacts with excess NaOH, the product formed is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "AlCl₃" },
              { id: "b", text: "Aluminium metal" },
              { id: "c", text: "NaAlO₂" },
              { id: "d", text: "NaCl" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Aluminate",
                statement: "Al(OH)₃ + NaOH → NaAlO₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{NaAlO}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** NaAlO₂",
            commonErrors: ["Aluminium metal is not produced."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $\\text{Al}_2\\text{O}_3 + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\text{O}$, calculate the moles of AlCl₃ produced from $0.50$ mol of Al₂O₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol Al₂O₃ → 2 mol AlCl₃.",
              },
            ],
            steps: [
              {
                reasoning: "$0.50 \\times 2 = 1.0$ mol.",
                working: "n(AlCl_3) = 0.50 \\times 2 = 1.0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.0$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\text{Al(OH)}_3 + 3\\text{HCl} \\rightarrow \\text{AlCl}_3 + 3\\text{H}_2\\text{O}$, calculate the moles of HCl needed to react with $0.40$ mol of Al(OH)₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol Al(OH)₃ → 3 mol HCl.",
              },
            ],
            steps: [
              {
                reasoning: "$0.40 \\times 3 = 1.2$ mol.",
                working: "n(HCl) = 0.40 \\times 3 = 1.2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.2$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Zn(OH)₂ dissolves in...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "only acids" },
              { id: "b", text: "both acids and excess alkalis" },
              { id: "c", text: "only alkalis" },
              { id: "d", text: "only water" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amphoteric",
                statement: "Reacts with acids AND bases.",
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
            finalAnswer: "**(b)** both acids and excess alkalis",
            commonErrors: ["Saying only one — amphoteric means both."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For $\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} \\rightarrow 2\\text{NaAlO}_2 + \\text{H}_2\\text{O}$, calculate the moles of NaAlO₂ produced from $0.60$ mol of Al₂O₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol Al₂O₃ → 2 mol NaAlO₂.",
              },
            ],
            steps: [
              {
                reasoning: "$0.60 \\times 2 = 1.2$ mol.",
                working: "n(NaAlO_2) = 0.60 \\times 2 = 1.2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.2$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An amphoteric oxide reacts with...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "both acids and bases" },
              { id: "b", text: "only bases" },
              { id: "c", text: "neither acids nor bases" },
              { id: "d", text: "only acids" },
            ],
            correctChoiceId: "a",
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
                working: "\\text{both}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** both acids and bases",
            commonErrors: ["Confusing with basic oxide (acid only)."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write balanced equations for ZnO reacting with hydrochloric acid and with sodium hydroxide.",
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
                reasoning: "ZnO + 2HCl → ZnCl₂ + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ZnO + 2NaOH → Na₂ZnO₂ + H₂O (or Na[Zn(OH)₄]).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both equations balanced.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both reactions shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "With acid: ZnO + 2HCl → ZnCl₂ + H₂O. With base: ZnO + 2NaOH → Na₂ZnO₂ + H₂O",
            commonErrors: ["Wrong zincate formula — Na₂ZnO₂ not Zn metal."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a basic oxide (reacts only with acids)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CaO" },
              { id: "b", text: "Al₂O₃" },
              { id: "c", text: "ZnO" },
              { id: "d", text: "PbO" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Basic oxide",
                statement: "CaO reacts only with acid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CaO basic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** CaO",
            commonErrors: ["Al₂O₃, ZnO and PbO are amphoteric."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $\\text{Al(OH)}_3 + \\text{NaOH} \\rightarrow \\text{NaAlO}_2 + 2\\text{H}_2\\text{O}$ (Mr Al(OH)₃ = 78, Mr NaAlO₂ = 82), calculate the mass of NaAlO₂ produced from $7.8$ g of Al(OH)₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 8.2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol Al(OH)₃ → 1 mol NaAlO₂.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$n(Al(OH)_3) = 7.8/78 = 0.10$ mol → $n(NaAlO_2) = 0.10$ mol.",
                working: "n = \\frac{7.8}{78} = 0.10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass NaAlO₂ = $0.10 \\times 82 = 8.2$ g.",
                working: "m = 0.10 \\times 82 = 8.2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8.2$ g",
            commonErrors: ["Using Mr of Al(OH)₃ for the product."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Distinguish between a basic oxide and an amphoteric oxide, giving examples.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Oxide types",
                statement: "Basic: acid only. Amphoteric: acid + base.",
              },
            ],
            steps: [
              {
                reasoning: "Basic oxide reacts only with acids → salt + water.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Example: CaO, Na₂O.", marks: 1, markCode: "M" },
              {
                reasoning: "Amphoteric oxide reacts with BOTH acids and bases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A basic oxide (e.g. CaO) reacts only with acids to form salt + water; an amphoteric oxide (e.g. Al₂O₃) reacts with both acids and bases.",
            commonErrors: ["Giving no examples."],
          },
        },
        {
          id: "olchem-u7-amphoteric-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Demonstrate the amphoteric nature of aluminium oxide.",
          figure: acctTable(
            ["Reactant", "Product", "Role of Al₂O₃"],
            [
              ["HCl", "AlCl₃ + H₂O", "base — accepts H⁺"],
              ["NaOH", "NaAlO₂ + H₂O", "acid — donates OH⁻"],
            ],
            {
              caption:
                "Al₂O₃ gives a chloride salt with acid and an aluminate with excess base.",
            },
          ),
          parts: [
            { label: "a", prompt: "Define amphoteric.", marks: 2 },
            {
              label: "b",
              prompt: "Show Al₂O₃ reacting as a base (with an acid).",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Show Al₂O₃ reacting as an acid (with a base).",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Amphoteric",
                statement: "Reacts with acids AND bases.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reacts as both acid and base.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete definition.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Accepts H⁺ → salt + water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Balanced equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Donates OH⁻ → aluminate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Balanced equation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) both acid+base (b) +HCl→AlCl₃ (c) +NaOH→NaAlO₂",
            commonErrors: ["In (c) wrong product — aluminate not Al metal."],
          },
        },
        {
          id: "cieolc-u7-amphoteric-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Zinc(II) oxide is amphoteric. $8.1$ g of ZnO (Mr = 81) is reacted with excess sodium hydroxide: $\\text{ZnO} + 2\\text{NaOH} \\rightarrow \\text{Na}_2\\text{ZnO}_2 + \\text{H}_2\\text{O}$ (Mr Na₂ZnO₂ = 179). Calculate the mass of Na₂ZnO₂ produced.",
          figure: acctTable(
            ["Species", "Mole ratio", "Mr", "Amount"],
            [
              ["ZnO", "1", "81", "8.1 g"],
              ["Na₂ZnO₂", "1", "179", "?"],
            ],
            {
              caption:
                "1 mol ZnO produces 1 mol Na₂ZnO₂ — ZnO behaves as an acid toward NaOH.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 17.9, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol ZnO → 1 mol Na₂ZnO₂; n = m/Mr.",
              },
            ],
            steps: [
              {
                reasoning:
                  "n(ZnO) = 8.1 ÷ 81 = 0.10 mol; 1:1 ratio → n(Na₂ZnO₂) = 0.10 mol.",
                working: "n = \\frac{8.1}{81} = 0.10\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = n × Mr = 0.10 × 179.",
                working: "m = 0.10 \\times 179 = 17.9\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct final mass.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$17.9$ g",
            commonErrors: [
              "Using Mr of ZnO for the product.",
              "Forgetting ZnO + NaOH is the 'acid' reaction of an amphoteric oxide.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u7-ammonia-amphoteric-notes",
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
