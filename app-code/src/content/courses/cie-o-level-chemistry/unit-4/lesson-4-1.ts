import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  electrolysisCellFigure,
  processFigure,
  simpleCellFigure,
} from "../figures.ts";

const REACTIVITY_SERIES_TABLE = acctTable(
  ["Reactivity series (most → least reactive)"],
  [
    ["K"],
    ["Na"],
    ["Ca"],
    ["Mg"],
    ["Al"],
    ["Zn"],
    ["Fe"],
    ["Pb"],
    ["(H)"],
    ["Cu"],
    ["Ag"],
    ["Au"],
  ],
  {
    caption:
      "A metal higher in the series displaces a metal lower down from its compound; metals above (H) react with dilute acids.",
  },
);

export const lesson141: Lesson = {
  id: "olchem-u4-lesson-4-1",
  code: "4-1",
  title: "Electrolysis and Electrochemical Cells",
  goal: "I CAN describe electrolysis, predict products and explain simple cells and the reactivity series.",
  standards: ["5070 4.1", "5070 4.2", "5070 4.3"],
  vocabulary: [
    {
      term: "Electrolysis",
      definition:
        "Decomposition of a compound by electric current through molten/aqueous electrolyte.",
    },
    {
      term: "Electrolyte",
      definition:
        "Ionic compound in molten or aqueous state conducting electricity.",
    },
    { term: "Anode", definition: "Positive electrode; oxidation occurs." },
    { term: "Cathode", definition: "Negative electrode; reduction occurs." },
    { term: "Oxidation", definition: "Loss of electrons." },
    { term: "Reduction", definition: "Gain of electrons." },
    {
      term: "Galvanic cell",
      definition:
        "Cell producing electricity from a spontaneous redox reaction.",
    },
    {
      term: "Reactivity series",
      definition: "Metals ordered by tendency to lose electrons.",
    },
  ],
  concepts: [
    {
      id: "olchem-u4-electrolysis",
      title: "Electrolysis",
      skill:
        "Describe electrolysis and predict the products at each electrode.",
      lesson: {
        sections: [
          {
            heading: "How electrolysis works",
            body: "Ionic compound melted or dissolved → ions free to move → **cations (+) attracted to cathode (−)**, **anions (−) attracted to anode (+)**. Cations reduced, anions oxidised.",
            figure: electrolysisCellFigure({
              electrolyte: "molten NaCl",
              caption:
                "In the cell, Na⁺ ions migrate to the cathode (−) and Cl⁻ ions to the anode (+) under the d.c. supply.",
            }),
          },
          {
            heading: "Products",
            body: "- **Molten NaCl**: cathode → Na metal; anode → Cl₂ gas.\n- **Aqueous solutions**: less reactive metal/ H₂ at cathode; halide/ OH⁻/ SO₄²⁻ at anode (priority rules).\n- **Electroplating**: object as cathode, metal anode → coating.",
            figure: compareTables(
              {
                title: "Molten ionic compound",
                columns: ["Electrode", "Product"],
                rows: [
                  ["Cathode (−)", "metal, e.g. Na"],
                  ["Anode (+)", "non-metal, e.g. Cl₂"],
                ],
              },
              {
                title: "Aqueous solution",
                columns: ["Electrode", "Product"],
                rows: [
                  ["Cathode (−)", "less reactive metal or H₂"],
                  ["Anode (+)", "halogen or O₂"],
                ],
              },
              {
                caption:
                  "Aqueous electrolysis follows the selective-discharge priority rules.",
              },
            ),
          },
          {
            heading: "Uses",
            body: "Extraction of aluminium, electroplating (chromium, silver), purification of copper, production of chlorine/NaOH.",
            figure: processFigure(
              [
                {
                  title: "Aluminium extraction",
                  subtitle: "molten Al₂O₃ + cryolite",
                  icon: "zap",
                },
                {
                  title: "Electroplating",
                  subtitle: "object = cathode",
                  icon: "atom",
                },
                {
                  title: "Copper purification",
                  subtitle: "impure Cu anode",
                  icon: "repeat",
                },
                {
                  title: "Chlor-alkali",
                  subtitle: "Cl₂ + NaOH from brine",
                  icon: "flask-conical",
                },
              ],
              {
                layout: "row",
                caption:
                  "Industrial uses of electrolysis: extraction, coating, purification and chemical manufacture.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "What forms at each electrode during electrolysis of molten lead(II) bromide?",
          solution: "Cathode: Pb²⁺ + 2e⁻ → Pb metal. Anode: 2Br⁻ → Br₂ + 2e⁻.",
          figure: electrolysisCellFigure({
            electrolyte: "molten PbBr₂",
            caption:
              "Cathode: Pb²⁺ + 2e⁻ → Pb (metal). Anode: 2Br⁻ → Br₂ + 2e⁻ (bromine gas).",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u4-electrolysis-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What must an electrolyte be for electrolysis to occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solid ionic crystal" },
              { id: "b", text: "Pure water" },
              { id: "c", text: "Molten or aqueous ionic compound" },
              { id: "d", text: "Any metal" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Electrolyte",
                statement: "Ions must be free to move.",
              },
            ],
            steps: [
              {
                reasoning: "Recall requirement.",
                working: "\\text{molten/aqueous}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Molten or aqueous ionic compound",
            commonErrors: [
              "Solid ionic — ions fixed in lattice, can't conduct.",
            ],
          },
        },
        {
          id: "olchem-u4-electrolysis-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what happens at the cathode during electrolysis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cathode",
                statement:
                  "Negative electrode; cations gain electrons (reduction).",
              },
            ],
            steps: [
              { reasoning: "Cathode is negative.", marks: 1, markCode: "M" },
              { reasoning: "Cations reduced there.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The cathode is the negative electrode where cations gain electrons (are reduced) to form elements or compounds.",
            commonErrors: [
              "Saying oxidation occurs at cathode — that's the anode.",
            ],
          },
        },
        {
          id: "olchem-u4-electrolysis-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Predict the products of electrolysis of molten sodium chloride.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molten NaCl",
                statement: "Cathode: Na; anode: Cl₂.",
              },
            ],
            steps: [
              {
                reasoning: "Na⁺ → cathode → Na metal.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Cl⁻ → anode → Cl₂ gas.", marks: 1, markCode: "M" },
              { reasoning: "State both correctly.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Sodium metal at the cathode and chlorine gas at the anode.",
            commonErrors: [
              "Writing NaCl reforms — electrolysis decomposes it.",
            ],
          },
        },
        {
          id: "olchem-u4-electrolysis-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the process of electrolysis and the movement of ions.",
          parts: [
            {
              label: "a",
              prompt: "Explain why the electrolyte must be molten or aqueous.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe ion movement during electrolysis.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State one industrial use of electrolysis.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Electrolysis",
                statement: "Free ions conduct; cations→cathode, anions→anode.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Solid ions fixed in lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Molten/aqueous frees ions to move.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Conclude conduction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Cations move to cathode (−).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Anions move to anode (+).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete movement.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Aluminium extraction / electroplating / Cu purification.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid use.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) ions must be free to move (b) cations→cathode, anions→anode (c) Al extraction etc.",
            commonErrors: ["In (b) reversing electrode signs."],
          },
        },
        {
          id: "olchem-u4-electrolysis-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "During electrolysis, which electrode is positively charged?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither electrode" },
              { id: "b", text: "Anode" },
              { id: "c", text: "Both electrodes" },
              { id: "d", text: "Cathode" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electrodes",
                statement: "Anode is positive; cathode is negative.",
              },
            ],
            steps: [
              {
                reasoning: "Recall electrode charges.",
                working: "\\text{anode} = +",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Anode",
            commonErrors: ["Confusing signs — anode is +, cathode is −."],
          },
        },
        {
          id: "olchem-u4-electrolysis-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "During electrolysis of molten sodium chloride, what is produced at the cathode?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sodium metal" },
              { id: "b", text: "Hydrogen gas" },
              { id: "c", text: "Chlorine gas" },
              { id: "d", text: "Oxygen gas" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molten NaCl",
                statement: "Na⁺ reduced at cathode → Na metal.",
              },
            ],
            steps: [
              {
                reasoning: "Cations go to cathode and are reduced.",
                working: "\\text{Na}^+ \\rightarrow \\text{Na}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Sodium metal",
            commonErrors: ["Choosing chlorine — that forms at the anode."],
          },
        },
        {
          id: "olchem-u4-electrolysis-q7",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Aqueous copper(II) sulfate is electrolysed using inert electrodes. What forms at the cathode?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper metal" },
              { id: "b", text: "Oxygen gas" },
              { id: "c", text: "Hydrogen gas" },
              { id: "d", text: "Sulfur dioxide" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selective discharge",
                statement: "Cu²⁺ is discharged in preference to H⁺.",
              },
            ],
            steps: [
              {
                reasoning: "Cu²⁺ reduced before H⁺.",
                working: "\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Copper metal",
            commonErrors: ["Choosing H₂ — Cu²⁺ is easier to reduce than H⁺."],
          },
        },
        {
          id: "olchem-u4-electrolysis-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons does one Na⁺ ion gain at the cathode during electrolysis of molten sodium chloride?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reduction of Na⁺",
                statement: "$\\text{Na}^+ + e^- \\rightarrow \\text{Na}$",
              },
            ],
            steps: [
              {
                reasoning: "One electron balances the +1 charge.",
                working: "\\text{Na}^+ + e^- \\rightarrow \\text{Na}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Answering 2 — Na⁺ has only a +1 charge."],
          },
        },
        {
          id: "olchem-u4-electrolysis-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles of electrons are released when 1 mol of Cl₂ is formed at the anode from chloride ions?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Oxidation of chloride",
                statement: "$2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-$",
              },
            ],
            steps: [
              {
                reasoning: "Two Cl⁻ each lose one electron.",
                working: "2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 1 — two chloride ions are oxidised per Cl₂.",
            ],
          },
        },
        {
          id: "olchem-u4-electrolysis-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles of copper are deposited when 2 mol of electrons are used to reduce Cu²⁺ ions?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reduction of Cu²⁺",
                statement: "$\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$",
              },
            ],
            steps: [
              {
                reasoning: "Each Cu²⁺ needs 2 electrons.",
                working: "2 \\text{ mol } e^- \\rightarrow 1 \\text{ mol Cu}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Answering 2 — electrons are not copper atoms."],
          },
        },
        {
          id: "olchem-u4-electrolysis-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What mass of copper is deposited when 2 mol of electrons are used to reduce Cu²⁺ ions? (Ar of Cu = 63.5)",
          figure: electrolysisCellFigure({
            electrolyte: "aqueous CuSO₄",
            caption:
              "At the cathode, Cu²⁺ + 2e⁻ → Cu; every 2 mol of electrons deposits 1 mol of copper.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 63.5, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reduction of Cu²⁺",
                statement:
                  "$\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$; 1 mol Cu = 63.5 g",
              },
            ],
            steps: [
              {
                reasoning: "2 mol e⁻ → 1 mol Cu → 63.5 g.",
                working: "1 \\text{ mol Cu} = 63.5 \\text{ g}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "63.5 g",
            commonErrors: ["Multiplying by 2 — 2 mol e⁻ gives only 1 mol Cu."],
          },
        },
        {
          id: "olchem-u4-electrolysis-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why does solid sodium chloride not conduct electricity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is not an ionic compound" },
              { id: "b", text: "Its ions cannot move" },
              { id: "c", text: "It contains no ions" },
              { id: "d", text: "It is too cold" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Conduction",
                statement: "Ions must be free to move to carry charge.",
              },
            ],
            steps: [
              {
                reasoning: "In a solid the ions are fixed in the lattice.",
                working: "\\text{ions fixed}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Its ions cannot move",
            commonErrors: [
              "Saying NaCl has no ions — it does, but they are fixed.",
            ],
          },
        },
        {
          id: "olchem-u4-electrolysis-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is produced at the anode during electrolysis of molten lead(II) bromide?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Bromine gas" },
              { id: "b", text: "Oxygen gas" },
              { id: "c", text: "Lead metal" },
              { id: "d", text: "Hydrogen gas" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molten PbBr₂",
                statement: "Br⁻ oxidised at anode → Br₂.",
              },
            ],
            steps: [
              {
                reasoning: "Anions go to anode; Br⁻ → Br₂.",
                working: "2\\text{Br}^- \\rightarrow \\text{Br}_2 + 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Bromine gas",
            commonErrors: ["Choosing lead — Pb²⁺ goes to the cathode."],
          },
        },
        {
          id: "olchem-u4-electrolysis-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is NOT a use of electrolysis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Purification of copper" },
              { id: "b", text: "Making salt from seawater by evaporation" },
              { id: "c", text: "Extraction of aluminium" },
              { id: "d", text: "Electroplating metals" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Uses of electrolysis",
                statement:
                  "Al extraction, electroplating, Cu purification, Cl₂/NaOH.",
              },
            ],
            steps: [
              {
                reasoning: "Evaporation is physical, not electrolysis.",
                working: "\\text{evaporation} \\neq \\text{electrolysis}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Making salt from seawater by evaporation",
            commonErrors: [
              "Choosing a real use — evaporation needs no electricity.",
            ],
          },
        },
        {
          id: "olchem-u4-electrolysis-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "During electrolysis of water, how many moles of electrons are needed to produce (a) 1 mol of H₂, and (b) 1 mol of O₂?",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2 },
              { label: "b", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Water electrolysis",
                statement:
                  "$2\\text{H}_2\\text{O} \\rightarrow 2\\text{H}_2 + \\text{O}_2$",
              },
            ],
            steps: [
              {
                reasoning: "2H⁺ + 2e⁻ → H₂; 1 mol H₂ needs 2 mol e⁻.",
                working: "2\\text{H}^+ + 2e^- \\rightarrow \\text{H}_2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2H₂O → O₂ + 4H⁺ + 4e⁻; 1 mol O₂ needs 4 mol e⁻.",
                working:
                  "2\\text{H}_2\\text{O} \\rightarrow \\text{O}_2 + 4\\text{H}^+ + 4e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 2 mol (b) 4 mol",
            commonErrors: [
              "In (b) answering 2 — oxygen needs 4 electrons per O₂.",
            ],
          },
        },
        {
          id: "olchem-u4-electrolysis-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Aqueous sodium chloride is electrolysed using inert electrodes.",
          figure: electrolysisCellFigure({
            electrolyte: "aqueous NaCl",
            caption:
              "Selective discharge: H₂ at the cathode, Cl₂ at the anode — Na⁺ and OH⁻ stay in solution.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "State the product at the cathode and explain why it forms.",
              marks: 2,
            },
            { label: "b", prompt: "State the product at the anode.", marks: 2 },
            {
              label: "c",
              prompt:
                "Explain why chlorine is discharged at the anode rather than hydroxide ions.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selective discharge",
                statement: "More easily discharged ion is released first.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Cathode is negative; H⁺/water reduced.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "H₂ gas forms (Na⁺ not discharged in solution).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Anode is positive; anions attracted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cl⁻ discharged → Cl₂ gas.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Cl⁻ is discharged preferentially over OH⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Complete explanation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) H₂ at cathode — H⁺ reduced before Na⁺ (b) Cl₂ at anode (c) Cl⁻ discharged preferentially over OH⁻",
            commonErrors: ["In (a) saying Na forms — Na⁺ stays in solution."],
          },
        },
      ],
    },
    {
      id: "olchem-u4-cells-reactivity",
      title: "Cells and the reactivity series",
      skill:
        "Explain simple cells, electrode potentials and the reactivity series of metals.",
      lesson: {
        sections: [
          {
            heading: "Simple cell",
            body: "Two different metals in electrolyte → spontaneous electron flow → electrical current. More reactive metal = negative electrode (anode, loses e⁻); less reactive = positive (cathode).",
            figure: simpleCellFigure({
              caption:
                "Two different metals in the electrolyte produce a current: electrons flow through the wire from the more reactive metal (anode) to the less reactive metal (cathode).",
            }),
          },
          {
            heading: "Reactivity series",
            body: "K > Na > Ca > Mg > Al > Zn > Fe > Pb > Cu > Ag > Au (most → least reactive).\n\n- More reactive metal displaces less reactive from compounds.\n- Higher in series = stronger reducing agent.",
            figure: REACTIVITY_SERIES_TABLE,
          },
          {
            heading: "Uses",
            body: "Predict displacement reactions, choose metals for batteries/cells, explain corrosion (more reactive corrode faster).",
            figure: processFigure(
              [
                {
                  title: "Predict displacement",
                  subtitle: "higher metal replaces lower",
                  icon: "git-branch",
                },
                {
                  title: "Choose cell metals",
                  subtitle: "bigger gap = bigger e.m.f.",
                  icon: "battery",
                },
                {
                  title: "Corrosion",
                  subtitle: "more reactive corrodes faster",
                  icon: "repeat",
                },
                {
                  title: "Sacrificial protection",
                  subtitle: "Zn coating on Fe",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "The reactivity series predicts displacement, cell design and corrosion behaviour.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Will zinc displace copper from copper(II) sulfate?",
          solution:
            "Zn is above Cu in the reactivity series → yes, Zn + CuSO₄ → ZnSO₄ + Cu.",
          figure: simpleCellFigure({
            caption:
              "Zn is higher than Cu in the series, so Zn is oxidised at the anode while Cu²⁺ is reduced at the cathode: Zn + CuSO₄ → ZnSO₄ + Cu.",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u4-cells-reactivity-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a simple cell, which metal becomes the negative electrode?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The more reactive metal" },
              { id: "b", text: "Either one" },
              { id: "c", text: "The electrolyte" },
              { id: "d", text: "The less reactive metal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cell electrodes",
                statement: "More reactive = anode (−), loses e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Recall rule.",
                working: "\\text{more reactive}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The more reactive metal",
            commonErrors: ["Reversing — less reactive is positive."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what the reactivity series shows.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reactivity series",
                statement:
                  "Metals ordered by tendency to lose electrons/react.",
              },
            ],
            steps: [
              { reasoning: "Order of reactivity.", marks: 1, markCode: "M" },
              {
                reasoning: "Used to predict displacement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The reactivity series orders metals from most to least reactive, predicting which metals displace others from their compounds.",
            commonErrors: ["Thinking it's alphabetical or by density."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why magnesium ribbon fizzes in copper(II) sulfate but copper doesn't react with magnesium sulfate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "More reactive metal displaces less reactive.",
              },
            ],
            steps: [
              { reasoning: "Mg above Cu in series.", marks: 1, markCode: "M" },
              {
                reasoning: "Mg displaces Cu → reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cu below Mg → can't displace.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Mg is more reactive than Cu so it displaces Cu from CuSO₄; Cu is less reactive than Mg so it cannot displace Mg from MgSO₄.",
            commonErrors: ["Not referencing the reactivity series."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain how a simple cell produces electricity.",
          parts: [
            { label: "a", prompt: "Describe the cell setup.", marks: 3 },
            { label: "b", prompt: "Explain electron flow.", marks: 3 },
            {
              label: "c",
              prompt: "Relate electrode identity to reactivity.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Galvanic cell",
                statement:
                  "Two metals + electrolyte → electron flow → current.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Two different metals in electrolyte.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Connected by wire + voltmeter.",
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
                reasoning: "More reactive metal loses e⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Electrons flow through wire to other metal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Conventional current opposite.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "More reactive = negative/anode.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Less reactive = positive/cathode.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 2 metals+electrolyte+wires (b) e⁻ flow more→less reactive metal (c) reactive=anode, less=cathode",
            commonErrors: ["In (c) swapping electrode signs."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the most reactive metal: Mg, Zn, Cu or Ag?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ag" },
              { id: "b", text: "Zn" },
              { id: "c", text: "Cu" },
              { id: "d", text: "Mg" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Mg > Zn > Cu > Ag.",
              },
            ],
            steps: [
              {
                reasoning: "Recall series order.",
                working: "\\text{Mg} > \\text{Zn} > \\text{Cu} > \\text{Ag}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Mg",
            commonErrors: ["Choosing Zn — Mg is higher in the series."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many electrons does one Mg atom lose when it forms Mg²⁺?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ion formation",
                statement: "Mg → Mg²⁺ + 2e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Charge +2 needs 2 electrons lost.",
                working: "\\text{Mg} \\rightarrow \\text{Mg}^{2+} + 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 1 — Mg²⁺ has a 2+ charge."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A cell uses zinc and copper electrodes in copper(II) sulfate solution. Which electrode is positive?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper" },
              { id: "b", text: "Neither — depends on solution" },
              { id: "c", text: "Zinc" },
              { id: "d", text: "Both are positive" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cell electrodes",
                statement:
                  "Less reactive metal = positive electrode (cathode).",
              },
            ],
            steps: [
              {
                reasoning: "Cu less reactive than Zn → positive.",
                working: "\\text{Cu less reactive}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Copper",
            commonErrors: ["Choosing zinc — more reactive metal is negative."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which reaction will occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zn + CuSO₄ → ZnSO₄ + Cu" },
              { id: "b", text: "Ag + CuSO₄ → Ag₂SO₄ + Cu" },
              { id: "c", text: "Cu + ZnSO₄ → CuSO₄ + Zn" },
              { id: "d", text: "Cu + MgSO₄ → CuSO₄ + Mg" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Only more reactive metal displaces less reactive.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Zn above Cu → displaces; others are below their partners.",
                working: "\\text{Zn} > \\text{Cu}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Zn + CuSO₄ → ZnSO₄ + Cu",
            commonErrors: ["(c): Ag is below Cu — no displacement."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which metal will NOT react with dilute hydrochloric acid to produce hydrogen?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zinc" },
              { id: "b", text: "Copper" },
              { id: "c", text: "Iron" },
              { id: "d", text: "Magnesium" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Acids",
                statement:
                  "Only metals above H in the series react with dilute acids.",
              },
            ],
            steps: [
              {
                reasoning: "Cu is below H → no reaction.",
                working: "\\text{Cu} < \\text{H}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Copper",
            commonErrors: ["Choosing iron — Fe is above H and reacts."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles of electrons are transferred in Zn + Cu²⁺ → Zn²⁺ + Cu?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electron transfer",
                statement: "Zn loses 2e⁻; Cu²⁺ gains 2e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Zn → Zn²⁺ + 2e⁻.",
                working: "\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: ["Answering 1 — charge change is 2."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Predict whether iron reacts with copper(II) sulfate solution and write the equation if it does.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Fe above Cu → displaces.",
              },
            ],
            steps: [
              {
                reasoning: "Fe is above Cu in the series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fe displaces Cu from solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fe + CuSO₄ → FeSO₄ + Cu.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Yes — Fe + CuSO₄ → FeSO₄ + Cu",
            commonErrors: ["Writing Cu product wrong or using CuSO₄ → CuCl₂."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does a higher position in the reactivity series indicate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The metal is denser" },
              { id: "b", text: "The metal has a higher melting point" },
              {
                id: "c",
                text: "The metal loses electrons more easily / is a stronger reducing agent",
              },
              { id: "d", text: "The metal loses electrons less easily" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement:
                  "Higher = loses e⁻ easily = stronger reducing agent.",
              },
            ],
            steps: [
              {
                reasoning: "Recall meaning.",
                working: "\\text{higher} \\Rightarrow \\text{more reactive}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** The metal loses electrons more easily / is a stronger reducing agent",
            commonErrors: ["Confusing with physical properties like density."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many electrons does one Al atom lose when it forms Al³⁺?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ion formation",
                statement: "Al → Al³⁺ + 3e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Charge +3 needs 3 electrons lost.",
                working: "\\text{Al} \\rightarrow \\text{Al}^{3+} + 3e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Answering 2 — Al³⁺ has a 3+ charge."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A simple cell consists of zinc and copper electrodes dipped in copper(II) sulfate solution, connected by wires.",
          figure: simpleCellFigure({
            caption:
              "Zn and Cu electrodes in CuSO₄: electrons flow through the wire from Zn (anode, −) to Cu (cathode, +).",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Identify the positive and negative electrodes with reasons.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the electron flow through the wire.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State what happens to the zinc electrode.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Galvanic cell",
                statement:
                  "More reactive metal loses e⁻ (anode, −); less reactive gains (cathode, +).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Zn more reactive → negative/anode.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Cu less reactive → positive/cathode.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Reason: reactivity series.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "e⁻ flow Zn → Cu through wire.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Zn oxidised, Cu²⁺ reduced at Cu.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Zn dissolves / corrodes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Zn → Zn²⁺ + 2e⁻.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Zn negative, Cu positive (b) e⁻ Zn→Cu, Cu²⁺ reduced (c) Zn dissolves to Zn²⁺",
            commonErrors: ["In (a) swapping electrode signs."],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is zinc used to coat iron as sacrificial protection?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Zinc is more reactive, so it corrodes preferentially",
              },
              { id: "b", text: "Zinc is cheaper than paint" },
              { id: "c", text: "Zinc cannot react with oxygen" },
              { id: "d", text: "Zinc is less reactive than iron" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sacrificial protection",
                statement:
                  "More reactive metal corrodes first, protecting the less reactive one.",
              },
            ],
            steps: [
              {
                reasoning: "Zn above Fe → oxidised first.",
                working: "\\text{Zn} > \\text{Fe}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**(a)** Zinc is more reactive, so it corrodes preferentially",
            commonErrors: [
              "Choosing (a) — Zn is actually above Fe in the series.",
            ],
          },
        },
        {
          id: "olchem-u4-cells-reactivity-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a metal higher in the reactivity series is a stronger reducing agent.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reducing agent",
                statement: "Loses electrons easily → reduces others.",
              },
            ],
            steps: [
              {
                reasoning: "Higher in series loses electrons more easily.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Losing electrons = being oxidised = reducing agent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Can reduce a wider range of species.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A metal higher in the series loses electrons more readily; since losing electrons is reduction of another species, it is a stronger reducing agent.",
            commonErrors: [
              "Saying it gains electrons — reducing agents lose electrons.",
            ],
          },
        },
        {
          id: "cieolc-u4-cells-reactivity-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Using the reactivity series in the figure, $6.5$ g of zinc is added to excess copper(II) sulfate solution: $\\text{Zn} + \\text{CuSO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{Cu}$. Calculate the mass of copper deposited. (Ar: Zn = 65, Cu = 63.5)",
          figure: REACTIVITY_SERIES_TABLE,
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.1, unit: "mol" },
              { label: "b", answer: 6.35, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement:
                  "Zn is above Cu in the series, so it displaces Cu in a 1:1 mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "$n(\\text{Zn}) = \\frac{6.5}{65} = 0.10$ mol.",
                working: "n = \\frac{6.5}{65} = 0.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Zn : Cu = 1 : 1, so $n(\\text{Cu}) = 0.10$ mol.",
                working: "n(\\text{Cu}) = 0.1 \\text{ mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass of Cu = $0.10 \\times 63.5 = 6.35$ g.",
                working: "m = 0.1 \\times 63.5 = 6.35",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $0.10$ mol (b) $6.35$ g",
            commonErrors: [
              "Using a 1:2 mole ratio — Zn and Cu transfer electrons in a 1:1 ratio here.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u4-electrochem-notes",
      title: "Electrolysis and cells — revision notes",
      summary:
        "Electrolysis products, anode/cathode rules, reactivity series, simple cells.",
      sections: [
        {
          heading: "Key facts",
          body: "Electrolysis: molten/aqueous electrolyte; cations→cathode (−, reduction), anions→anode (+, oxidation). Reactivity series: K>Na>Ca>Mg>Al>Zn>Fe>Pb>Cu>Ag>Au. More reactive metal = negative electrode in cells.",
        },
        {
          heading: "Exam technique",
          body: "- Identify electrode by charge first, then what arrives there.\n- Displacement: higher in series displaces lower.",
        },
      ],
    },
  ],
};
