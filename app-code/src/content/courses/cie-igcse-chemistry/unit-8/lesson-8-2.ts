import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, rustingFigure } from "../figures.ts";

export const lesson182: Lesson = {
  id: "ciecy-u8-lesson-8-2",
  code: "8-2",
  title: "Reactions of Metals",
  goal: "I CAN describe how metals react with oxygen, water and acids, and relate reactivity to position in the series.",
  standards: ["0654 8.2"],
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
      id: "ciecy-u8-metal-reactions",
      title: "Metal reactions with oxygen, water and acid",
      skill: "Predict and describe reactions of metals with common reagents.",
      lesson: {
        sections: [
          {
            heading: "With oxygen",
            figure: acctTable(
              ["Metal", "Reaction with O₂", "Product"],
              [
                ["Alkali metals (Na, K)", "Burn vigorously", "Ionic oxide"],
                ["Mg, Zn, Fe", "Burn when heated", "Ionic oxide"],
                ["Cu", "Needs strong heating", "Black CuO"],
                ["Au, Pt", "No reaction", "—"],
              ],
              { caption: "More reactive metals oxidise more readily." },
            ),
            body: "All metals form oxides when heated in oxygen:\n- Mg burns brightly: 2Mg + O₂ → 2MgO\n- Fe → Fe₃O₄ (or Fe₂O₃)\n- Cu → black CuO (slow)\n- Au does not react\n\nReactivity ↓ down series.",
          },
          {
            heading: "With water",
            figure: acctTable(
              ["Metal group", "Reaction with water", "Products"],
              [
                ["K, Na, Ca", "Very vigorous", "Hydroxide + H₂"],
                [
                  "Mg",
                  "Slow with cold, fast with steam",
                  "Oxide/hydroxide + H₂",
                ],
                ["Zn, Fe", "Only with steam", "Oxide + H₂"],
                ["Cu, Ag, Au", "No reaction", "—"],
              ],
              {
                caption:
                  "Reactivity determines how readily a metal reacts with water.",
              },
            ),
            body: "- K, Na: react violently with cold water → hydroxide + H₂\n- Ca: reacts with cold water moderately\n- Mg: reacts with steam only\n- Zn, Fe: react with steam\n- Cu, Ag, Au: no reaction with water",
          },
          {
            heading: "With dilute acid",
            figure: acctTable(
              ["Metal", "With dilute HCl/H₂SO₄", "Products"],
              [
                ["Above H (Mg, Zn, Fe)", "React", "Salt + H₂"],
                ["H itself", "Reference point", "—"],
                ["Below H (Cu, Ag, Au)", "No reaction", "—"],
              ],
              {
                caption:
                  "Only metals above hydrogen in the series displace H₂ from acids.",
              },
            ),
            body: "Metals above H react: metal + acid → salt + H₂.\n- Mg + 2HCl → MgCl₂ + H₂↑ (fast, squeaky pop)\n- Zn + H₂SO₄ → ZnSO₄ + H₂↑\n- Cu + HCl → no reaction (Cu below H)",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Predict products when zinc reacts with dilute sulfuric acid.",
          figure: acctTable(
            ["Reactants", "Products"],
            [
              ["Zn(s) + H₂SO₄(aq)", "ZnSO₄(aq) + H₂(g)"],
              ["Reason", "Zn is above H → displaces hydrogen"],
            ],
            { caption: "Metal + acid → salt + hydrogen." },
          ),
          solution:
            "Zn + H₂SO₄ → ZnSO₄ + H₂ (Zn is above H, so reacts; H₂ evolved).",
        },
      },
      questions: [
        {
          id: "ciecy-u8-metal-reactions-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which gas is produced when a metal reacts with dilute acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrogen" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Carbon dioxide" },
              { id: "d", text: "Chlorine" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Metal+acid", statement: "Salt + H₂." },
            ],
            steps: [
              { reasoning: "Recall.", working: "H_2", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** Hydrogen",
            commonErrors: ["CO₂ is for carbonates."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q2",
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
          id: "ciecy-u8-metal-reactions-q3",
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
          id: "ciecy-u8-metal-reactions-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare how different metals react with water.",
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
          id: "ciecy-u8-metal-reactions-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which metal reacts most violently with cold water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Calcium" },
              { id: "b", text: "Iron" },
              { id: "c", text: "Magnesium" },
              { id: "d", text: "Sodium" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity",
                statement: "K/Na most reactive.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Sodium",
            commonErrors: ["Mg needs steam, Fe slower."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The gas produced when a metal reacts with dilute acid is confirmed by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A glowing splint relighting" },
              { id: "b", text: "A lighted splint giving a squeaky pop" },
              { id: "c", text: "Limewater turning milky" },
              { id: "d", text: "Blue litmus staying blue" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "H₂ test", statement: "Squeaky pop." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** A lighted splint giving a squeaky pop",
            commonErrors: ["Limewater is CO₂; relight is O₂."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the mass of H₂ (Mᵣ = 2) produced when 0.5 mol of Mg reacts with excess HCl: Mg + 2HCl → MgCl₂ + H₂.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "1 Mg → 1 H₂; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning: "n(H₂) = 0.5 mol; m = 0.5 \\times 2 = 1.0 g.",
                working: "0.5 \\times 2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 1 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1 g",
            commonErrors: ["Using Mᵣ = 1 (H atom) instead of 2."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "For Mg + 2HCl → MgCl₂ + H₂, calculate the mass of MgCl₂ (Mᵣ = 95.5) produced when 0.50 mol of Mg reacts with excess HCl.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 47.75, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 Mg : 1 MgCl₂; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning:
                  "n(MgCl₂) = 0.50 mol; m = 0.50 \\times 95.5 = 47.75 g.",
                working: "0.50 \\times 95.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 47.75 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "47.75 g",
            commonErrors: ["1:2 mole ratio assumed."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why sodium reacts with cold water but copper does not.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity",
                statement: "Na far above H; Cu below H.",
              },
            ],
            steps: [
              {
                reasoning: "Na very reactive — top of series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cu below H — cannot displace H⁺/H₂O.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Sodium is at the top of the reactivity series and reacts vigorously with water producing NaOH + H₂; copper is below hydrogen and cannot displace H⁺ so no reaction occurs.",
            commonErrors: ["All metals react with water."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A piece of magnesium ribbon (Mᵣ = 24) reacts with dilute acid producing H₂. Calculate the volume of H₂ at rtp (24 dm³/mol) from 0.24 g Mg.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2.4, unit: "dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gas volume",
                statement: "V = n \\times 24 dm³/mol at rtp.",
              },
            ],
            steps: [
              {
                reasoning: "n(Mg) = 0.24/24 = 0.010 mol → n(H₂) = 0.010 mol.",
                working: "0.24 / 24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "V = 0.010 \\times 24 = 0.24 dm³.",
                working: "0.010 \\times 24",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 0.24 dm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.24 dm³",
            commonErrors: ["Using 22.4 dm³ (not rtp)."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "For Mg + H₂O → MgO + H₂, calculate the mass of MgO (Mᵣ = 40) produced when 2.4 g of Mg (Mᵣ = 24) reacts completely with steam.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4.0, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "1 Mg : 1 MgO; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning: "n(Mg) = 2.4/24 = 0.10 mol → n(MgO) = 0.10 mol.",
                working: "2.4 / 24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m(MgO) = 0.10 \\times 40 = 4.0 g.",
                working: "0.10 \\times 40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4.0 g",
            commonErrors: ["Using Mᵣ of Mg for MgO."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the trend in reactivity of metals with dilute acids.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity series",
                statement: "Above H → reacts; below H → no.",
              },
            ],
            steps: [
              {
                reasoning: "Metals above H displace H⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher in series → faster reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Below H (Cu, Ag, Au) no reaction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Only metals above hydrogen in the reactivity series react with dilute acids to form salt + H₂; the higher the metal, the more vigorous the reaction.",
            commonErrors: ["All metals react."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which metal does NOT react with dilute hydrochloric acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Iron" },
              { id: "b", text: "Copper" },
              { id: "c", text: "Zinc" },
              { id: "d", text: "Magnesium" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity",
                statement: "Cu below H.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Copper",
            commonErrors: ["Cu is below H."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Compare reactions of metals with oxygen, water and acids.",
          parts: [
            { label: "a", prompt: "Metal + oxygen products.", marks: 2 },
            {
              label: "b",
              prompt: "Metal + water products for alkali vs less reactive.",
              marks: 3,
            },
            { label: "c", prompt: "Metal + dilute acid condition.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metal reactions",
                statement: "Oxide/hydroxide+H₂/salt+H₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Metal oxide formed.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "K/Na: hydroxide + H₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Mg/Zn/Fe: oxide/hydroxide + H₂ with steam.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cu/Ag/Au: no reaction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Only metals above H.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Salt + H₂.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Correct condition stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) oxide (b) hydroxide/oxide+H₂ (c) above H→salt+H₂",
            commonErrors: ["Cu reacting with acid."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Metals react with dilute acids to form a salt and:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrogen" },
              { id: "b", text: "Chlorine" },
              { id: "c", text: "Water" },
              { id: "d", text: "Oxygen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Metal+acid", statement: "Salt + H₂." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Hydrogen",
            commonErrors: ["CO₂ is for carbonates."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Copper reacts with oxygen when heated to form:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cu(OH)₂" },
              { id: "b", text: "Cu₂O only" },
              { id: "c", text: "Black CuO" },
              { id: "d", text: "CuSO₄" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Cu + O₂", statement: "Black CuO." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Black CuO",
            commonErrors: ["CuO is black."],
          },
        },
      ],
    },
    {
      id: "ciecy-u8-metal-uses",
      title: "Uses of metals and protection",
      skill: "Relate metal properties to uses and describe protection methods.",
      lesson: {
        sections: [
          {
            heading: "Uses by property",
            figure: acctTable(
              ["Property", "Metals used", "Example use"],
              [
                ["High strength", "Steel, titanium", "Construction, aircraft"],
                ["Good conductor", "Cu, Al", "Wiring, overhead cables"],
                [
                  "Corrosion resistant",
                  "Stainless steel, Al",
                  "Cutlery, cookware",
                ],
                ["Low density", "Al, Mg alloys", "Aerospace"],
              ],
              { caption: "Each use exploits a specific metallic property." },
            ),
            body: "| Property | Metal | Use |\n|---|---|---|\n| Good conductor | Cu | electrical wiring |\n| Light + strong | Al | aircraft, cans |\n| Hard + cheap | Fe/steel | construction |\n| Corrosion resistant | Au, Pt | jewellery, catalysts |\n| Low density | Mg | car parts |",
          },
          {
            heading: "Corrosion protection",
            figure: compareTables(
              {
                title: "Barrier methods",
                columns: ["", ""],
                rows: [
                  ["Painting/oiling", "Excludes O₂ + H₂O"],
                  ["Plastic coating", "Physical barrier"],
                  [
                    "Sacrificial anode",
                    "More reactive metal corrodes first (Zn, Mg)",
                  ],
                ],
              },
              {
                title: "Surface methods",
                columns: ["", ""],
                rows: [
                  ["Galvanising", "Zn coating — sacrificial + barrier"],
                  ["Tin plating", "Barrier only — Fe rusts if scratched"],
                  ["Alloying", "Stainless steel Cr₂O₃ layer"],
                ],
              },
            ),
            body: "- **Barrier**: paint, oil, plastic coating, tin plating\n- **Galvanising**: zinc coating on iron — zinc corrodes preferentially\n- **Sacrificial**: attach more reactive metal (Zn/Mg) to protect iron\n- **Electroplating**: coat with thin layer of another metal",
          },
          {
            heading: "Why protect",
            figure: rustingFigure({
              caption:
                "Rust weakens structures — bridges, cars, pipelines all need protection.",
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
              "Zinc corrodes preferentially — iron is protected even at scratches.",
          }),
          solution:
            "Zinc coating acts as barrier AND sacrificial metal — it corrodes preferentially, protecting the iron beneath.",
        },
      },
      questions: [
        {
          id: "ciecy-u8-metal-uses-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why is copper used for electrical wiring?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Good conductor, ductile" },
              { id: "b", text: "Very hard" },
              { id: "c", text: "Doesn't corrode" },
              { id: "d", text: "It's cheapest" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Good conductor, ductile",
            commonErrors: ["Cheap isn't the main reason — conductivity is."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q2",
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
          id: "ciecy-u8-metal-uses-q3",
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
          id: "ciecy-u8-metal-uses-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe methods of protecting iron from rusting.",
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
          id: "ciecy-u8-metal-uses-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why is aluminium used for aircraft bodies?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Very heavy" },
              { id: "b", text: "Cheap" },
              { id: "c", text: "Magnetic" },
              { id: "d", text: "Light and strong" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Al properties",
                statement: "Low density + strength.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Light and strong",
            commonErrors: ["Al is light — key property."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is gold used for jewellery?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Very reactive" },
              { id: "b", text: "Magnetic" },
              { id: "c", text: "Corrosion resistant and attractive" },
              { id: "d", text: "Cheap" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Au properties",
                statement: "Unreactive, lustrous.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Corrosion resistant and attractive",
            commonErrors: ["Not about reactivity — Au is unreactive."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An alloy contains 80 g Cu and 20 g Zn. Calculate the percentage of zinc in the alloy.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 20, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "% = part/total × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Total = 100 g; %Zn = 20/100 × 100 = 20%.",
                working: "20 / 100 \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 20%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20%",
            commonErrors: ["Using 20/80."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A steel sample has mass 250 g and contains 2.0% carbon. Calculate the mass of iron in the sample.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 245, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "mass Fe = 98% × total.",
              },
            ],
            steps: [
              {
                reasoning: "C = 0.02 × 250 = 5 g; Fe = 245 g.",
                working: "250 - 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 245 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "245 g",
            commonErrors: ["Answering carbon mass instead."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Copper wire is used for electrical cables. (a) State the property that makes Cu suitable. (b) If a cable has resistance proportional to length, calculate the relative resistance of a 4.0 m cable compared with a 1.0 m cable of same cross-section.",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cu",
                statement: "Good conductor + ductile.",
              },
            ],
            steps: [
              {
                reasoning: "(a) Property: good electrical conductor.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) R ∝ length → 4.0/1.0 = 4.",
                working: "4.0 / 1.0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) conductor (b) 4",
            commonErrors: ["Part (a) is qualitative — answered in markscheme."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Duralumin contains 4% copper by mass. Calculate the mass of copper in 250 g of duralumin alloy.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 10, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "mass = % × total.",
              },
            ],
            steps: [
              {
                reasoning: "mass Cu = 0.04 × 250 = 10 g.",
                working: "0.04 \\times 250",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 10 g.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10 g",
            commonErrors: ["Using 4 g instead of 4%."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why copper is preferred over iron for water pipes despite being more expensive.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cu vs Fe",
                statement: "Cu doesn't rust; Fe does.",
              },
            ],
            steps: [
              {
                reasoning: "Cu doesn't corrode in water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Longer lifespan outweighs cost.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Copper does not corrode/rust in water, so pipes last much longer — the higher initial cost is offset by durability and no contamination.",
            commonErrors: ["Only citing cost."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe electroplating as a corrosion protection method.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Electroplating",
                statement: "Thin metal coating via electrolysis.",
              },
            ],
            steps: [
              {
                reasoning: "Object coated with thin layer of another metal.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Using electrolysis.", marks: 1, markCode: "M" },
              {
                reasoning: "Barrier protection; e.g. chrome on steel.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Electroplating deposits a thin layer of a corrosion-resistant metal (e.g. chromium or nickel) onto the surface using electrolysis, forming a protective barrier.",
            commonErrors: [
              "Confusing with galvanising (which is hot-dip zinc).",
            ],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which metal is used in catalytic converters?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Iron" },
              { id: "b", text: "Sodium" },
              { id: "c", text: "Lead" },
              { id: "d", text: "Platinum" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalytic converter",
                statement: "Pt/Pd/Rh.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Platinum",
            commonErrors: ["Pt group metals used."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain how metal properties determine their uses.",
          parts: [
            { label: "a", prompt: "Give two property-use examples.", marks: 4 },
            {
              label: "b",
              prompt: "Explain why alloys are used over pure metals.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Uses",
                statement: "Property determines application.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Cu: conductor → wiring.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Al: light+strong → aircraft.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Fe/steel: cheap+hard → construction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct linking.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Alloy atoms disrupt lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Harder/stronger than pure.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "E.g. steel vs pure Fe.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) property→use links (b) lattice disruption→harder",
            commonErrors: ["In (a) property without use."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Steel is used in construction mainly because it is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Strong and cheap" },
              { id: "b", text: "Unreactive" },
              { id: "c", text: "Transparent" },
              { id: "d", text: "Very light" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Steel",
                statement: "Strong + inexpensive.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Strong and cheap",
            commonErrors: ["Steel does rust — needs protection."],
          },
        },
        {
          id: "ciecy-u8-metal-uses-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Tin plating protects iron only if:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is scratched" },
              { id: "b", text: "It is heated" },
              { id: "c", text: "It rains" },
              { id: "d", text: "The tin is intact" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tin plating",
                statement: "Barrier only — no sacrificial action.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** The tin is intact",
            commonErrors: ["Tin is less reactive than Fe."],
          },
        },
        {
          id: "ciecy-u8-metal-reactions-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The table summarises how four metals react with oxygen, water and dilute acid. Metal Q reacts vigorously with water and with dilute acid but does not react with oxygen at room temperature. Using the table, place Q in the correct position in the reactivity series relative to the other metals and explain your reasoning.",
          figure: acctTable(
            ["Metal", "Oxygen", "Water", "Dilute acid"],
            [
              ["Na", "Burns", "Vigorous", "Vigorous"],
              ["Mg", "Burns when heated", "Slow cold / fast steam", "Vigorous"],
              ["Cu", "Needs heat", "No reaction", "No reaction"],
              ["Q", "No reaction at RT", "Vigorous", "Vigorous"],
            ],
            {
              caption:
                "Reactivity order can be deduced from the pattern of reactions.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement:
                  "More reactive metals react more readily with O₂, water and acids.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Q reacts vigorously with water and acid → quite reactive, near top of series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Q does not react with O₂ at room temperature → less reactive than Na and Mg which burn.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Q is far more reactive than Cu → position between Mg and Cu, roughly K/Ca/Na region — most consistent just below Na/Ca but above Mg? Accept 'high in series, below Na'.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Consistent placement: Q sits above Mg but below the alkali metals — e.g. Ca region.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Q is high in the reactivity series — below Na but above Mg (consistent with Ca).",
            commonErrors: [
              "Placing Q below Mg — its vigorous water/acid reactions rule that out.",
              "Ignoring the oxygen result — it is the clue separating Q from Na/Mg.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u8-reactions-uses-notes",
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
