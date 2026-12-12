import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  rustingFigure,
  energyProfileFigure,
} from "../figures.ts";

export const lesson182: Lesson = {
  id: "olchem-u8-lesson-8-2",
  code: "8-2",
  title: "Reactions of Metals",
  goal: "I CAN describe how metals react with oxygen, water and acids, and relate reactivity to position in the series.",
  standards: ["5070 8.2"],
  vocabulary: [
    {
      term: "Metal + oxygen",
      definition: "Forms metal oxide; reactivity determines vigour.",
    },
    {
      term: "Metal + water",
      definition: "Alkali metals react violently; others slowly or not at all.",
    },
    {
      term: "Metal + acid",
      definition: "Forms salt + hydrogen (only metals above H).",
    },
    {
      term: "Metal + steam",
      definition: "Less reactive metals react with steam → oxide + H₂.",
    },
    {
      term: "Metal hydroxide",
      definition:
        "Alkali metals form soluble hydroxides (NaOH); others insoluble.",
    },
    {
      term: "Displacement",
      definition: "More reactive metal takes electrons from less reactive ion.",
    },
    {
      term: "Hydrogen test",
      definition: "Squeaky pop with lighted splint confirms H₂.",
    },
    {
      term: "Patina",
      definition: "Green layer on copper — protective corrosion product.",
    },
  ],
  concepts: [
    {
      id: "olchem-u8-metal-reactions",
      title: "Metal reactions with oxygen, water and acid",
      skill: "Predict and describe reactions of metals with common reagents.",
      lesson: {
        sections: [
          {
            heading: "With oxygen",
            figure: acctTable(
              ["Metal", "Equation", "Observation"],
              [
                ["Mg", "2Mg + O₂ → 2MgO", "burns brightly"],
                ["Fe", "3Fe + 2O₂ → Fe₃O₄", "burns to black oxide"],
                ["Cu", "2Cu + O₂ → 2CuO", "slow blackening"],
                ["Au", "no reaction", "stays shiny"],
              ],
              {
                caption:
                  "Vigour of reaction decreases down the reactivity series.",
              },
            ),
            body: "All metals form oxides when heated in oxygen:\n- Mg burns brightly: 2Mg + O₂ → 2MgO\n- Fe → Fe₃O₄ (or Fe₂O₃)\n- Cu → black CuO (slow)\n- Au does not react\n\nReactivity ↓ down series.",
          },
          {
            heading: "With water",
            figure: compareTables(
              {
                title: "Very reactive — cold water",
                columns: ["Metals", "Products"],
                rows: [
                  ["K, Na", "hydroxide + H₂ (violent)"],
                  ["Ca", "hydroxide + H₂ (moderate)"],
                ],
              },
              {
                title: "Less reactive — steam or nothing",
                columns: ["Metals", "Products"],
                rows: [
                  ["Mg, Zn, Fe", "oxide + H₂ (steam only)"],
                  ["Cu, Ag, Au", "no reaction with water"],
                ],
              },
              {
                caption:
                  "The more reactive the metal, the more readily it reacts with water.",
              },
            ),
            body: "- K, Na: react violently with cold water → hydroxide + H₂\n- Ca: reacts with cold water moderately\n- Mg: reacts with steam only\n- Zn, Fe: react with steam\n- Cu, Ag, Au: no reaction with water",
          },
          {
            heading: "With dilute acid",
            figure: compareTables(
              {
                title: "Above hydrogen",
                columns: ["Metal", "Products"],
                rows: [
                  ["Mg", "MgCl₂ + H₂"],
                  ["Zn", "ZnSO₄ + H₂"],
                  ["Fe", "FeSO₄ + H₂"],
                ],
              },
              {
                title: "Below hydrogen",
                columns: ["Metal", "Products"],
                rows: [
                  ["Cu", "no reaction with dilute acid"],
                  ["Ag, Au", "no reaction with dilute acid"],
                ],
              },
              {
                caption:
                  "Only metals above H in the reactivity series displace H⁺ to give hydrogen.",
              },
            ),
            body: "Metals above H react: metal + acid → salt + H₂.\n- Mg + 2HCl → MgCl₂ + H₂↑ (fast, squeaky pop)\n- Zn + H₂SO₄ → ZnSO₄ + H₂↑\n- Cu + HCl → no reaction (Cu below H)",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Predict products when zinc reacts with dilute sulfuric acid.",
          figure: energyProfileFigure({
            exo: true,
            reactantsLabel: "Zn + H₂SO₄",
            productsLabel: "ZnSO₄ + H₂",
            caption:
              "Metal + dilute acid is exothermic — zinc displaces hydrogen from the acid.",
          }),
          solution:
            "Zn + H₂SO₄ → ZnSO₄ + H₂ (Zn is above H, so reacts; H₂ evolved).",
        },
      },
      questions: [
        {
          id: "olchem-u8-metal-reactions-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which gas is produced when a metal reacts with dilute acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon dioxide" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Hydrogen" },
              { id: "d", text: "Chlorine" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Metal+acid", statement: "Salt + H₂." },
            ],
            steps: [
              { reasoning: "Recall.", working: "H_2", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(c)** Hydrogen",
            commonErrors: ["CO₂ is for carbonates."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the equation for magnesium reacting with dilute hydrochloric acid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mg+HCl",
                statement: "Mg + 2HCl → MgCl₂ + H₂.",
              },
            ],
            steps: [
              { reasoning: "Equation.", marks: 1, markCode: "M" },
              { reasoning: "Balanced with H₂.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Mg + 2HCl → MgCl₂ + H₂",
            commonErrors: ["Wrong salt formula — MgCl₂ not MgCl."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why copper does not react with dilute hydrochloric acid but zinc does.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity series",
                statement: "Only metals above H displace H⁺.",
              },
            ],
            steps: [
              { reasoning: "Zn above H in series.", marks: 1, markCode: "M" },
              { reasoning: "Zn displaces H⁺ → H₂.", marks: 1, markCode: "M" },
              {
                reasoning: "Cu below H → cannot displace.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Zinc is above hydrogen in the reactivity series so it can displace H⁺ from acid to form H₂; copper is below hydrogen so cannot displace H⁺ — no reaction.",
            commonErrors: [
              "Saying 'copper doesn't react at all' — it reacts with other things.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare how different metals react with water.",
          figure: compareTables(
            {
              title: "K, Na, Ca — cold water",
              columns: ["Metal", "Observation", "Products"],
              rows: [
                ["K, Na", "violent", "hydroxide + H₂"],
                ["Ca", "moderate", "hydroxide + H₂"],
              ],
            },
            {
              title: "Mg, Zn, Fe / Cu, Ag, Au",
              columns: ["Metal", "Condition", "Products"],
              rows: [
                ["Mg, Zn, Fe", "steam only", "oxide + H₂"],
                ["Cu, Ag, Au", "no reaction", "—"],
              ],
            },
            {
              caption:
                "Reactivity determines whether water is split and how vigorously.",
            },
          ),
          parts: [
            { label: "a", prompt: "Describe alkali metal reaction.", marks: 3 },
            {
              label: "b",
              prompt: "Describe less reactive metal reaction.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain trend with reactivity series.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metal+water",
                statement: "Reactivity determines vigour.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "K/Na violent with cold water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Hydroxide + H₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Mg/Zn/Fe need steam.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Oxide/hydroxide + H₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "More reactive = faster/with water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Less reactive needs steam or none.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Cu/Ag/Au no reaction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) K/Na violent cold→hydroxide+H₂ (b) Mg+steam→oxide+H₂ (c) trend=reactivity",
            commonErrors: ["In (b) saying 'cold water' for all metals."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When a metal reacts with steam, the products are...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "metal oxide + hydrogen" },
              { id: "b", text: "metal chloride + hydrogen" },
              { id: "c", text: "metal carbonate + carbon dioxide" },
              { id: "d", text: "metal hydroxide + hydrogen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Metal + steam",
                statement: "Oxide + H₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{oxide} + H_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** metal oxide + hydrogen",
            commonErrors: ["Cold water gives hydroxides; steam gives oxides."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which metal reacts most violently with cold water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Calcium" },
              { id: "b", text: "Magnesium" },
              { id: "c", text: "Sodium" },
              { id: "d", text: "Copper" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "K/Na most reactive.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Na top}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Sodium",
            commonErrors: ["Mg needs steam, not cold water."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}$, calculate the moles of MgO produced from $0.60$ mol of O₂.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol O₂ → 2 mol MgO.",
              },
            ],
            steps: [
              {
                reasoning: "$0.60 \\times 2 = 1.2$ mol.",
                working: "n(MgO) = 0.60 \\times 2 = 1.2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.2$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $\\text{Zn} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{H}_2$, calculate the mass of H₂ (Mr = 2) produced from $2.0$ mol of Zn.",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol Zn → 1 mol H₂.",
              },
            ],
            steps: [
              {
                reasoning: "$n(H_2) = 2.0$ mol.",
                working: "n(H_2) = 2.0 \\text{ mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = $2.0 \\times 2 = 4.0$ g.",
                working: "m = 2.0 \\times 2 = 4.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4.0$ g",
            commonErrors: ["Using Mr of Zn for hydrogen."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The 'squeaky pop' test with a lighted splint confirms the presence of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "oxygen" },
              { id: "b", text: "carbon dioxide" },
              { id: "c", text: "hydrogen" },
              { id: "d", text: "chlorine" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Hydrogen test",
                statement: "Squeaky pop = H₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{squeaky pop}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** hydrogen",
            commonErrors: ["CO₂ extinguishes flame; it does not pop."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For $4\\text{Al} + 3\\text{O}_2 \\rightarrow 2\\text{Al}_2\\text{O}_3$, calculate the moles of Al₂O₃ produced from $0.90$ mol of Al.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.45 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "4 mol Al → 2 mol Al₂O₃.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$n(Al_2O_3) = 0.90 \\times \\frac{2}{4} = 0.45$ mol.",
                working: "n = 0.90 \\times \\frac{1}{2} = 0.45",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.45$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Copper does not react with dilute hydrochloric acid because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "copper is below hydrogen in the reactivity series",
              },
              { id: "b", text: "it is too dense" },
              { id: "c", text: "the acid is too dilute" },
              { id: "d", text: "it is too expensive" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity series",
                statement: "Below H → no H₂ displaced.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Cu below H}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** copper is below hydrogen in the reactivity series",
            commonErrors: [
              "Copper reacts with other reagents — just not dilute acid.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the trend in reactivity of metals for reactions with dilute acid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity series",
                statement: "Above H displaces H⁺.",
              },
            ],
            steps: [
              {
                reasoning: "Metals above hydrogen react with dilute acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More reactive metals react faster/more vigorously.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Metals below hydrogen do not react.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Position in series determines whether H₂ is displaced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metals above hydrogen in the reactivity series displace H⁺ from dilute acid to form a salt and hydrogen; the higher the metal, the more vigorous the reaction; metals below hydrogen cannot displace H⁺ so do not react.",
            commonErrors: [
              "Saying copper 'doesn't react at all' — only with dilute acid.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A metal carbonate reacting with dilute acid produces...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "metal hydroxide + CO₂" },
              { id: "b", text: "metal + water" },
              { id: "c", text: "salt + hydrogen" },
              { id: "d", text: "salt + water + carbon dioxide" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Acid + carbonate",
                statement: "Salt + H₂O + CO₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{salt} + H_2O + CO_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** salt + water + carbon dioxide",
            commonErrors: ["Hydrogen is for metals, not carbonates."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $2\\text{Na} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{H}_2$, calculate the moles of H₂ produced from $0.60$ mol of Na.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "2 mol Na → 1 mol H₂.",
              },
            ],
            steps: [
              {
                reasoning: "$0.60 \\times \\frac{1}{2} = 0.30$ mol.",
                working: "n(H_2) = 0.60 \\times \\frac{1}{2} = 0.3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.30$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the reaction of sodium with water, including a safety precaution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Alkali metals",
                statement: "Violent reaction; stored under oil.",
              },
            ],
            steps: [
              {
                reasoning: "Sodium reacts very violently with cold water.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Products: NaOH + H₂.", marks: 1, markCode: "M" },
              {
                reasoning: "Safety: stored under oil / handled with care.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sodium reacts violently with cold water to form sodium hydroxide and hydrogen; it is stored under oil because it is so reactive.",
            commonErrors: ["Not mentioning the violent nature or safety."],
          },
        },
        {
          id: "olchem-u8-metal-reactions-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the reactions of metals with oxygen, water and dilute acid.",
          figure: acctTable(
            ["Reagent", "Products", "Condition"],
            [
              ["oxygen", "metal oxide", "heated in O₂"],
              ["cold water", "hydroxide + H₂", "K, Na, Ca only"],
              ["steam", "oxide + H₂", "Mg, Zn, Fe"],
              ["dilute acid", "salt + H₂", "metals above H only"],
            ],
            {
              caption:
                "Summary of metal reactions — reactivity decides which apply.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Describe metal reactions with oxygen.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe metal reactions with water.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe metal reactions with dilute acid.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Metal reactions",
                statement: "O₂→oxide; H₂O→hydroxide/oxide+H₂; acid→salt+H₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Metals form oxides when heated in oxygen.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Vigour depends on reactivity (Mg burns, Cu slow).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct example equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "K/Na violent with cold water → hydroxide + H₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Mg/Zn/Fe need steam → oxide + H₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cu/Ag/Au no reaction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Metals above H → salt + H₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Below H → no reaction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) metal+O₂→oxide (b) K/Na cold→hydroxide+H₂, Mg steam→oxide+H₂ (c) above H→salt+H₂",
            commonErrors: ["In (b) saying all metals react with cold water."],
          },
        },
      ],
    },
    {
      id: "olchem-u8-metal-uses",
      title: "Uses of metals and protection",
      skill: "Relate metal properties to uses and describe protection methods.",
      lesson: {
        sections: [
          {
            heading: "Uses by property",
            figure: acctTable(
              ["Property", "Metal", "Use"],
              [
                ["Good conductor + ductile", "Cu", "electrical wiring"],
                ["Light + strong", "Al", "aircraft, cans"],
                ["Hard + cheap", "Fe/steel", "construction"],
                ["Corrosion resistant", "Au, Pt", "jewellery, catalysts"],
                ["Low density", "Mg", "car parts"],
              ],
              {
                caption:
                  "A metal is chosen for a use because it has the needed property.",
              },
            ),
            body: "| Property | Metal | Use |\n|---|---|---|\n| Good conductor | Cu | electrical wiring |\n| Light + strong | Al | aircraft, cans |\n| Hard + cheap | Fe/steel | construction |\n| Corrosion resistant | Au, Pt | jewellery, catalysts |\n| Low density | Mg | car parts |",
          },
          {
            heading: "Corrosion protection",
            figure: compareTables(
              {
                title: "Barrier protection",
                columns: ["Method", "Mechanism"],
                rows: [
                  ["Paint, oil, plastic", "blocks O₂ and H₂O"],
                  ["Tin plating", "physical coating"],
                  ["Electroplating", "thin metal coat via electrolysis"],
                ],
              },
              {
                title: "Sacrificial protection",
                columns: ["Method", "Mechanism"],
                rows: [
                  ["Galvanising", "Zn coat — Zn oxidises first"],
                  ["Sacrificial anode", "Mg/Zn corrodes preferentially"],
                ],
              },
              {
                caption:
                  "Barrier fails when scratched; sacrificial protection works even at scratches.",
              },
            ),
            body: "- **Barrier**: paint, oil, plastic coating, tin plating\n- **Galvanising**: zinc coating on iron — zinc corrodes preferentially\n- **Sacrificial**: attach more reactive metal (Zn/Mg) to protect iron\n- **Electroplating**: coat with thin layer of another metal",
          },
          {
            heading: "Why protect",
            figure: rustingFigure({
              caption:
                "Rusting = iron + oxygen + water → hydrated iron(III) oxide; it costs billions in damage worldwide.",
            }),
            body: "Rusting = iron + oxygen + water → hydrated iron(III) oxide. Costs billions in damage; protection extends life.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does galvanised iron last longer than unprotected iron?",
          figure: rustingFigure({
            caption:
              "Galvanised iron: zinc is more reactive than iron so it oxidises preferentially, protecting the iron beneath.",
          }),
          solution:
            "Zinc coating acts as barrier AND sacrificial metal — it corrodes preferentially, protecting the iron beneath.",
        },
      },
      questions: [
        {
          id: "olchem-u8-metal-uses-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why is copper used for electrical wiring?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Very hard" },
              { id: "b", text: "It's cheapest" },
              { id: "c", text: "Doesn't corrode" },
              { id: "d", text: "Good conductor, ductile" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cu properties",
                statement: "Conductor + ductile.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{conduct + ductile}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Good conductor, ductile",
            commonErrors: ["Cheap isn't the main reason — conductivity is."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is galvanising?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Galvanising",
                statement: "Zinc coating on iron.",
              },
            ],
            steps: [
              { reasoning: "Definition.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Coating iron/steel with a layer of zinc to prevent rusting — zinc acts as barrier and sacrificial metal.",
            commonErrors: ["Saying 'any coating' — specifically zinc."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how sacrificial protection works with magnesium on iron.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sacrificial",
                statement: "More reactive metal corrodes preferentially.",
              },
            ],
            steps: [
              {
                reasoning: "Mg more reactive than Fe.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Mg oxidises first.", marks: 1, markCode: "M" },
              {
                reasoning: "Fe protected underneath.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Magnesium is more reactive than iron, so it oxidises/corrodes preferentially when attached — electrons flow to protect the iron, which doesn't rust.",
            commonErrors: [
              "Saying 'Mg is stronger' — it's reactivity not strength.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-uses-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe methods of protecting iron from rusting.",
          figure: compareTables(
            {
              title: "Barrier",
              columns: ["Method", "How it protects"],
              rows: [
                ["Paint / oil / plastic", "stops O₂ and H₂O reaching iron"],
                ["Tin plating", "physical coat — only while intact"],
                ["Electroplating", "thin Cr/Ni coat by electrolysis"],
              ],
            },
            {
              title: "Sacrificial",
              columns: ["Method", "How it protects"],
              rows: [
                ["Galvanising", "Zn coat — Zn oxidises first"],
                ["Sacrificial anode", "Mg/Zn attached corrodes preferentially"],
              ],
            },
            {
              caption:
                "Barrier methods block the reactants; sacrificial methods let a more reactive metal corrode instead.",
            },
          ),
          parts: [
            { label: "a", prompt: "Describe barrier methods.", marks: 3 },
            { label: "b", prompt: "Describe galvanising.", marks: 3 },
            {
              label: "c",
              prompt: "Describe sacrificial protection.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Corrosion protection",
                statement: "Barrier/galvanise/sacrificial.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Paint/oil/plastic blocks O₂+H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Tin plating barrier.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Zinc coating.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Barrier + sacrificial.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Zn corrodes preferentially.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Attach Zn/Mg to iron.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "More reactive corrodes first.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Fe protected.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) paint/oil barrier (b) Zn coat barrier+sacrificial (c) Zn/Mg preferential corrosion",
            commonErrors: [
              "In (c) attaching less reactive metal — must be MORE reactive.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-uses-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Aluminium is used for aircraft bodies mainly because it is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "very cheap" },
              { id: "b", text: "completely unreactive" },
              { id: "c", text: "light and strong" },
              { id: "d", text: "a good insulator" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Aluminium",
                statement: "Low density + strength.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{light + strong}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** light and strong",
            commonErrors: [
              "Aluminium is reactive — it forms a protective oxide.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-uses-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Steel is preferred over pure iron for construction mainly because it is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "more conductive" },
              { id: "b", text: "softer" },
              { id: "c", text: "cheaper to extract" },
              { id: "d", text: "harder and stronger" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Steel",
                statement: "Fe + C → harder.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{harder}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** harder and stronger",
            commonErrors: ["Steel is an alloy — carbon makes it harder."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Brass is an alloy of copper and zinc. A sample contains $36$ g Cu and $14$ g Zn. Calculate the percentage of copper.",
          figure: acctTable(
            ["Component", "Mass / g", "% of alloy"],
            [
              ["Cu", "36", "?"],
              ["Zn", "14", "?"],
              ["Total", "50", "100"],
            ],
            { caption: "Percentage = mass of part ÷ total mass × 100." },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 72 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "$\\frac{\\text{part}}{\\text{total}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{36}{36+14} \\times 100 = 72\\%$.",
                working: "\\frac{36}{50} \\times 100 = 72",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$72$%",
            commonErrors: ["Forgetting to add masses for total."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "An alloy contains $8.0$ g Cu and $2.0$ g Zn. Calculate the percentage of zinc.",
          response: { type: "numeric", parts: [{ label: "a", answer: 20 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "$\\frac{\\text{part}}{\\text{total}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{2.0}{8.0+2.0} \\times 100 = 20\\%$.",
                working: "\\frac{2.0}{10.0} \\times 100 = 20",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$20$%",
            commonErrors: ["Calculating copper % instead."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Tin-plated steel offers less protection than galvanised steel when scratched because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "tin is too expensive" },
              { id: "b", text: "tin conducts electricity" },
              {
                id: "c",
                text: "tin is less reactive than iron so cannot protect sacrificially",
              },
              { id: "d", text: "tin is more reactive than iron" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sacrificial",
                statement: "Must be MORE reactive.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Sn below Fe}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** tin is less reactive than iron so cannot protect sacrificially",
            commonErrors: [
              "Tin only works as barrier while coating is intact.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-uses-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "During electroplating $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$. Calculate the moles of electrons needed to deposit $0.50$ mol of Cu.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half equation",
                statement: "1 mol Cu²⁺ → 2 mol e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "$0.50 \\times 2 = 1.0$ mol e⁻.",
                working: "n(e^-) = 0.50 \\times 2 = 1.0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.0$ mol",
            commonErrors: ["Using 1 electron per Cu²⁺ — it needs 2."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which property makes gold suitable for jewellery?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is very hard" },
              { id: "b", text: "It conducts electricity well" },
              { id: "c", text: "It is very cheap" },
              { id: "d", text: "It does not corrode or tarnish" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gold",
                statement: "Unreactive → no tarnish.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{no corrosion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** It does not corrode or tarnish",
            commonErrors: ["Gold is actually soft — its unreactivity matters."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how the properties of a metal or alloy determine its use, using two examples.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Property–use link",
                statement: "Choose metal for needed property.",
              },
            ],
            steps: [
              {
                reasoning: "A metal is chosen for the property needed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Example: Cu good conductor + ductile → electrical wiring.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Example: Al light + strong → aircraft bodies.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Property determines suitability.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metals are chosen for uses matching their properties — e.g. copper's conductivity and ductility suit electrical wiring, while aluminium's low density and strength suit aircraft bodies.",
            commonErrors: ["Giving uses without linking to properties."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which metal is used in catalytic converters in car exhausts?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tin" },
              { id: "b", text: "Platinum" },
              { id: "c", text: "Aluminium" },
              { id: "d", text: "Iron" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Catalytic converter",
                statement: "Pt/Pd/Rh catalysts.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Pt}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Platinum",
            commonErrors: [
              "Platinum, palladium or rhodium — all unreactive catalysts.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-uses-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "During corrosion $\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-$. Calculate the moles of electrons released by $0.30$ mol of Zn.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.6 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half equation",
                statement: "1 mol Zn → 2 mol e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "$0.30 \\times 2 = 0.60$ mol e⁻.",
                working: "n(e^-) = 0.30 \\times 2 = 0.6",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.60$ mol",
            commonErrors: ["Using 1 electron per Zn."],
          },
        },
        {
          id: "olchem-u8-metal-uses-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe electroplating as a method of protecting metals.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Electroplating",
                statement: "Thin metal coat via electrolysis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Object coated with thin layer of another metal using electrolysis.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Acts as a barrier against corrosion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "E.g. chromium or nickel plating.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Electroplating deposits a thin layer of another metal (e.g. chromium, nickel) onto the surface by electrolysis, acting as a barrier that protects against corrosion.",
            commonErrors: [
              "Confusing with galvanising — electroplating is general, galvanising is zinc specifically.",
            ],
          },
        },
        {
          id: "olchem-u8-metal-uses-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain the uses of metals and how they are protected.",
          parts: [
            { label: "a", prompt: "Match metal properties to uses.", marks: 3 },
            {
              label: "b",
              prompt: "Describe two barrier protection methods.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe sacrificial protection.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Uses & protection",
                statement: "Property→use; barrier/sacrificial protect.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Cu conductor→wiring; Al light+strong→aircraft; Fe cheap+strong→construction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct property-use links.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete examples.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Paint/oil/tin plating block O₂+H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Two valid barrier methods.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Attach more reactive metal (Zn/Mg).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "It corrodes preferentially.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Protects iron even at scratches.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) property→use e.g. Cu→wiring, Al→aircraft (b) paint/oil barrier (c) Zn/Mg sacrificial",
            commonErrors: ["In (c) using a less reactive metal."],
          },
        },
        {
          id: "cieolc-u8-metal-uses-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Mild steel contains $0.80\\%$ carbon by mass; the rest is iron. For a $5.0$ kg steel beam, calculate (a) the mass of carbon and (b) the mass of iron.",
          figure: acctTable(
            ["Component", "% by mass", "Mass in 5.0 kg beam / kg"],
            [
              ["C", "0.80", "?"],
              ["Fe", "99.2", "?"],
            ],
            {
              title: "Composition of mild steel",
              caption:
                "Percentages must be converted to a fraction before multiplying by total mass.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "carbon mass", answer: 0.04, unit: "kg" },
              { label: "iron mass", answer: 4.96, unit: "kg" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage composition",
                statement: "mass of part = (% ÷ 100) × total mass.",
              },
            ],
            steps: [
              {
                reasoning: "Mass of carbon = 0.80% of 5.0 kg = 0.0080 × 5.0.",
                working:
                  "m(C) = \\frac{0.80}{100} \\times 5.0 = 0.040\\ \\text{kg}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass of iron = 99.2% of 5.0 kg (or 5.0 − 0.04).",
                working:
                  "m(Fe) = \\frac{99.2}{100} \\times 5.0 = 4.96\\ \\text{kg}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both answers correct and consistent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Carbon = 0.040 kg; iron = 4.96 kg",
            commonErrors: [
              "Using 0.80 instead of 0.0080 as the fraction — forgetting to divide by 100.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u8-reactions-uses-notes",
      title: "Metal reactions and uses — revision notes",
      summary:
        "Metal reactions with O₂/H₂O/acid, uses by property, corrosion protection.",
      sections: [
        {
          heading: "Key facts",
          body: "Metal+acid→salt+H₂ (above H only). K/Na violent with water; Mg+ steam. Cu uses: conductor. Galvanise=Zn coat; sacrificial=more reactive metal attached.",
        },
        {
          heading: "Exam technique",
          body: "- Check position vs H for acid reactions.\n- Reactivity determines water vigour.\n- Protection: barrier vs sacrificial vs galvanising.",
        },
      ],
    },
  ],
};
