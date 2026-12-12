import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  electrolysisCellFigure,
  simpleCellFigure,
} from "../figures.ts";

export const lesson141: Lesson = {
  id: "ciecy-u4-lesson-4-1",
  code: "4-1",
  title: "Electrolysis and Electrochemical Cells",
  goal: "I CAN describe electrolysis, predict products and explain simple cells and the reactivity series.",
  standards: ["0654 4.1", "0654 4.2", "0654 4.3"],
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
      id: "ciecy-u4-electrolysis",
      title: "Electrolysis",
      skill:
        "Describe electrolysis and predict the products at each electrode.",
      lesson: {
        sections: [
          {
            heading: "How electrolysis works",
            figure: electrolysisCellFigure(),
            body: "Ionic compound melted or dissolved → ions free to move → **cations (+) attracted to cathode (−)**, **anions (−) attracted to anode (+)**. Cations reduced, anions oxidised.",
          },
          {
            heading: "Products",
            figure: acctTable(
              ["Electrolyte", "Cathode product", "Anode product"],
              [
                ["Molten ionic compound", "Metal", "Non-metal"],
                [
                  "Aqueous (concentrated)",
                  "Hydrogen or metal",
                  "Halogen or oxygen",
                ],
              ],
              {
                caption:
                  "Positive ions go to the cathode (reduction); negative ions to the anode (oxidation).",
              },
            ),
            body: "- **Molten NaCl**: cathode → Na metal; anode → Cl₂ gas.\n- **Aqueous solutions**: less reactive metal/ H₂ at cathode; halide/ OH⁻/ SO₄²⁻ at anode (priority rules).\n- **Electroplating**: object as cathode, metal anode → coating.",
          },
          {
            heading: "Uses",
            body: "Extraction of aluminium, electroplating (chromium, silver), purification of copper, production of chlorine/NaOH.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "What forms at each electrode during electrolysis of molten lead(II) bromide?",
          figure: electrolysisCellFigure({
            caption: "Pb²⁺ → Pb at the cathode; Br⁻ → Br₂ at the anode.",
          }),
          solution: "Cathode: Pb²⁺ + 2e⁻ → Pb metal. Anode: 2Br⁻ → Br₂ + 2e⁻.",
        },
      },
      questions: [
        {
          id: "ciecy-u4-electrolysis-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What must an electrolyte be for electrolysis to occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Any metal" },
              { id: "b", text: "Solid ionic crystal" },
              { id: "c", text: "Molten or aqueous ionic compound" },
              { id: "d", text: "Pure water" },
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
          id: "ciecy-u4-electrolysis-q2",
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
          id: "ciecy-u4-electrolysis-q3",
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
          id: "ciecy-u4-electrolysis-q4",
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
          id: "ciecy-u4-electrolysis-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "During electrolysis, which electrode is positively charged?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The anode" },
              { id: "b", text: "Neither electrode" },
              { id: "c", text: "The cathode" },
              { id: "d", text: "Both electrodes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electrodes",
                statement: "Anode = positive, cathode = negative.",
              },
            ],
            steps: [
              {
                reasoning: "Recall signs.",
                working: "\\text{anode } (+)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The anode",
            commonErrors: [
              "Confusing anode/cathode signs — anode is positive in electrolysis.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the product formed at the cathode when molten magnesium chloride is electrolysed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molten MgCl₂",
                statement: "Mg²⁺ reduced to Mg metal at cathode.",
              },
            ],
            steps: [
              {
                reasoning: "Mg²⁺ is attracted to cathode.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gains electrons → Mg metal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Magnesium metal",
            commonErrors: [
              "Writing MgCl₂ reforms — electrolysis decomposes it.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons are needed to reduce one Cu²⁺ ion to a Cu atom?",
          response: {
            type: "numeric",
            parts: [{ label: "electrons", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reduction",
                statement: "Cu²⁺ + 2e⁻ → Cu.",
              },
            ],
            steps: [
              {
                reasoning: "Charge balance.",
                working: "Cu^{2+} + 2e^- \\to Cu",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 1 — Cu²⁺ needs two electrons."],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "During electrolysis of molten NaCl, 2 mol of electrons flow through the circuit. Calculate the moles of Cl₂ gas formed at the anode. (Anode: 2Cl⁻ → Cl₂ + 2e⁻)",
          response: {
            type: "numeric",
            parts: [{ label: "moles Cl₂", answer: 1, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-equation",
                statement: "2 mol e⁻ produce 1 mol Cl₂.",
              },
            ],
            steps: [
              {
                reasoning: "Use half-equation ratio.",
                working: "2e^- : 1\\,Cl_2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2 mol e⁻ → 1 mol Cl₂.",
                working: "n(Cl_2) = \\frac{2}{2} = 1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 mol",
            commonErrors: [
              "Answering 2 — two electrons make one Cl₂ molecule, not two.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Predict the products at each electrode when aqueous sodium chloride (brine) is electrolysed using inert electrodes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Aqueous electrolysis",
                statement:
                  "H⁺/H₂O competes at cathode; Cl⁻ discharged at anode.",
              },
            ],
            steps: [
              {
                reasoning: "Cathode: H⁺ from water reduced → H₂ gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Anode: Cl⁻ oxidised → Cl₂ gas (preferred over OH⁻).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State both products.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Hydrogen gas at the cathode and chlorine gas at the anode (Na⁺ stays in solution).",
            commonErrors: [
              "Predicting Na metal — water is easier to reduce than Na⁺ in aqueous solution.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q10",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe how electroplating is carried out.",
          parts: [
            {
              label: "a",
              prompt: "Describe the experimental setup.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain which electrode the object to be plated is connected to and why.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Electroplating",
                statement: "Object = cathode; anode = plating metal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Electrolyte contains ions of plating metal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Anode = metal to be plated on.",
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
                reasoning: "Object = cathode.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Metal ions reduced onto its surface.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) object as cathode, plating metal as anode, electrolyte of that metal's ions (b) cathode — metal ions are reduced and deposit on it",
            commonErrors: [
              "In (b) connecting object to anode — it would dissolve instead.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why can solid sodium chloride not be electrolysed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is too cold" },
              { id: "b", text: "It is not ionic" },
              { id: "c", text: "It contains no electrons" },
              {
                id: "d",
                text: "The ions are fixed in the lattice and cannot move",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solid ionic",
                statement: "Ions held in lattice — cannot conduct.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ions fixed}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** The ions are fixed in the lattice and cannot move",
            commonErrors: [
              "Saying NaCl is covalent — it's ionic but locked in place.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the products at each electrode when molten calcium chloride is electrolysed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molten CaCl₂",
                statement: "Ca at cathode, Cl₂ at anode.",
              },
            ],
            steps: [
              {
                reasoning: "Ca²⁺ → cathode → Ca metal.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Cl⁻ → anode → Cl₂ gas.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Calcium metal at the cathode and chlorine gas at the anode.",
            commonErrors: ["Writing CaCl₂ at either electrode."],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the products at the cathode differ between molten NaCl and aqueous NaCl.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Selective discharge",
                statement: "In water, H⁺/H₂O is easier to reduce than Na⁺.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Molten NaCl: only Na⁺ and Cl⁻ present → Na at cathode.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Aqueous: water provides H⁺ which is easier to reduce.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "H₂ forms at cathode instead of Na.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "In molten NaCl only Na⁺ can be reduced, giving Na metal. In aqueous NaCl, hydrogen ions from water are more easily reduced, so H₂ forms at the cathode instead.",
            commonErrors: ["Ignoring that water contributes H⁺ ions."],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "During electrolysis of molten PbBr₂, the half-equation at the cathode is Pb²⁺ + 2e⁻ → Pb. Calculate the mass of lead produced when 1 mol of electrons passes through the circuit. (Ar Pb = 207)",
          response: {
            type: "numeric",
            parts: [{ label: "mass", answer: 103.5, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-equation",
                statement: "2 mol e⁻ → 1 mol Pb.",
              },
            ],
            steps: [
              {
                reasoning: "1 mol e⁻ → 0.5 mol Pb.",
                working: "n(Pb) = \\frac{1}{2} = 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass = n × Ar.",
                working: "m = 0.5 \\times 207",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 103.5 g.",
                working: "m = 103.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "103.5 g",
            commonErrors: [
              "Forgetting the 2:1 electron ratio — 1 mol e⁻ gives 0.5 mol Pb.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "In electroplating, the object to be plated is connected as which electrode?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Either" },
              { id: "b", text: "Anode" },
              { id: "c", text: "Cathode" },
              { id: "d", text: "Ground" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electroplating",
                statement: "Object = cathode so metal ions deposit on it.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{object = cathode}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Cathode",
            commonErrors: [
              "Connecting to anode — the object would be oxidised/dissolved.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe three industrial uses of electrolysis.",
          parts: [
            {
              label: "a",
              prompt: "Describe the extraction of aluminium.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the purification of copper.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Give one other use of electrolysis.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Industrial electrolysis",
                statement:
                  "Al extraction, Cu purification, electroplating/Cl₂+NaOH.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Al₂O₃ dissolved in molten cryolite.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Electrolysis → Al at cathode, O₂ at anode.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Impure Cu anode, pure Cu cathode.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cu²⁺ migrates and deposits on cathode.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Electroplating / Cl₂ + NaOH production.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Brief description.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Al₂O₃/cryolite electrolysis → Al (b) impure anode/pure cathode (c) electroplating or Cl₂+NaOH",
            commonErrors: [
              "In (b) swapping anode/cathode — impure Cu is the anode.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u4-cells-reactivity",
      title: "Cells and the reactivity series",
      skill:
        "Explain simple cells, electrode potentials and the reactivity series of metals.",
      lesson: {
        sections: [
          {
            heading: "Simple cell",
            figure: simpleCellFigure(),
            body: "Two different metals in electrolyte → spontaneous electron flow → electrical current. More reactive metal = negative electrode (anode, loses e⁻); less reactive = positive (cathode).",
          },
          {
            heading: "Reactivity series",
            figure: acctTable(
              ["Most reactive →", "", "Least reactive"],
              [["K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au", "—", "—"]],
              {
                caption:
                  "Higher in the series = more reactive; metals above H displace H from acids.",
              },
            ),
            body: "K > Na > Ca > Mg > Al > Zn > Fe > Pb > Cu > Ag > Au (most → least reactive).\n\n- More reactive metal displaces less reactive from compounds.\n- Higher in series = stronger reducing agent.",
          },
          {
            heading: "Uses",
            body: "Predict displacement reactions, choose metals for batteries/cells, explain corrosion (more reactive corrode faster).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Will zinc displace copper from copper(II) sulfate?",
          figure: simpleCellFigure({
            caption: "Zn is above Cu in the series → Zn reduces Cu²⁺ to Cu.",
          }),
          solution:
            "Zn is above Cu in the reactivity series → yes, Zn + CuSO₄ → ZnSO₄ + Cu.",
        },
      },
      questions: [
        {
          id: "ciecy-u4-cells-reactivity-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a simple cell, which metal becomes the negative electrode?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The less reactive metal" },
              { id: "b", text: "The electrolyte" },
              { id: "c", text: "The more reactive metal" },
              { id: "d", text: "Either one" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** The more reactive metal",
            commonErrors: ["Reversing — less reactive is positive."],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q2",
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
          id: "ciecy-u4-cells-reactivity-q3",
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
          id: "ciecy-u4-cells-reactivity-q4",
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
          id: "ciecy-u4-cells-reactivity-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A simple cell uses zinc and copper electrodes. Which metal is the negative electrode?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Zinc" },
              { id: "d", text: "Copper" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cell electrodes",
                statement: "More reactive metal = negative electrode.",
              },
            ],
            steps: [
              {
                reasoning: "Zn above Cu in series.",
                working: "Zn > Cu",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Zinc",
            commonErrors: [
              "Choosing copper — it's less reactive, so positive.",
            ],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of the reactivity series.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series uses",
                statement: "Predict displacement, metal extraction, corrosion.",
              },
            ],
            steps: [
              {
                reasoning: "Predict displacement reactions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Choose extraction method / predict corrosion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Predicting whether displacement reactions occur, and choosing how to extract metals or protect against corrosion.",
            commonErrors: ["Only one use given — need two."],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons does one Mg atom lose when it forms Mg²⁺?",
          response: {
            type: "numeric",
            parts: [{ label: "electrons", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mg ion",
                statement: "Mg → Mg²⁺ + 2e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Charge balance.",
                working: "Mg \\to Mg^{2+} + 2e^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 1 — Mg²⁺ needs two electrons lost."],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, how many moles of copper are displaced per mole of zinc?",
          response: {
            type: "numeric",
            parts: [{ label: "moles Cu", answer: 1, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Displacement",
                statement: "1:1 mole ratio Zn:Cu.",
              },
            ],
            steps: [
              {
                reasoning: "Equation is 1:1.",
                working: "Zn + CuSO_4 \\to ZnSO_4 + Cu",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 mol Zn displaces 1 mol Cu.",
                working: "n(Cu) = 1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 mol",
            commonErrors: [
              "Multiplying by 2 — the equation is already balanced 1:1.",
            ],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a cell made from magnesium and silver electrodes produces a larger voltage than one made from zinc and copper.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cell voltage",
                statement: "Larger reactivity gap → larger cell potential.",
              },
            ],
            steps: [
              {
                reasoning: "Mg is higher in series than Zn.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Ag is lower than Cu.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Bigger difference in reactivity/electrode potentials.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude larger voltage.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mg is more reactive than Zn and Ag is less reactive than Cu, so the difference in electrode potentials is greater — producing a larger cell voltage.",
            commonErrors: ["Not linking voltage to the gap in reactivity."],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q10",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe the construction of a simple voltaic cell.",
          parts: [
            { label: "a", prompt: "Describe the apparatus needed.", marks: 3 },
            {
              label: "b",
              prompt: "Explain how the cell produces a current.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Voltaic cell",
                statement: "Two different metals + electrolyte + wire.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Two different metals as electrodes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Electrolyte (salt solution).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Wire + voltmeter connecting metals.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "More reactive metal loses electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Electrons flow through wire to other electrode.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) 2 different metals, electrolyte, wire+voltmeter (b) e⁻ flow from more to less reactive metal → current",
            commonErrors: [
              "In (a) missing the electrolyte or using same metal twice.",
            ],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which pair of electrodes would produce a voltage in a simple cell?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Two zinc strips" },
              { id: "b", text: "Two copper rods" },
              { id: "c", text: "Zinc and copper" },
              { id: "d", text: "Two graphite rods" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cell requirement",
                statement: "Two DIFFERENT metals needed.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{different metals}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Zinc and copper",
            commonErrors: [
              "Two identical metals give no potential difference.",
            ],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write a balanced equation for the reaction of iron with copper(II) sulfate solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Fe above Cu → displaces Cu.",
              },
            ],
            steps: [
              {
                reasoning: "Fe is more reactive than Cu.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fe + CuSO₄ → FeSO₄ + Cu.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Fe + CuSO₄ → FeSO₄ + Cu",
            commonErrors: ["Writing Fe₂(SO₄)₃ — iron forms Fe²⁺ here."],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how zinc coating protects iron structures from rusting.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sacrificial protection",
                statement: "More reactive metal corrodes instead.",
              },
            ],
            steps: [
              {
                reasoning: "Zn is more reactive than Fe.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Zn oxidises preferentially (sacrificial).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Iron underneath protected from oxygen/water.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Zinc is more reactive than iron, so it oxidises preferentially — acting as a sacrificial anode — protecting the iron underneath from corrosion.",
            commonErrors: [
              "Saying zinc 'seals' the iron — it's chemical protection via reactivity.",
            ],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In a cell using magnesium and copper electrodes, 2 mol of electrons pass through the wire. Calculate the moles of Mg atoms oxidised. (Mg → Mg²⁺ + 2e⁻)",
          response: {
            type: "numeric",
            parts: [{ label: "moles Mg", answer: 1, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half-equation",
                statement: "2 mol e⁻ per 1 mol Mg.",
              },
            ],
            steps: [
              {
                reasoning: "Use ratio 2 e⁻ : 1 Mg.",
                working: "2e^- : 1\\,Mg",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2 mol e⁻ → 1 mol Mg.",
                working: "n(Mg) = \\frac{2}{2} = 1",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 1 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1 mol",
            commonErrors: [
              "Answering 2 — two electrons come from ONE Mg atom.",
            ],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which metal will react with dilute hydrochloric acid to produce hydrogen gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Silver" },
              { id: "b", text: "Copper" },
              { id: "c", text: "Zinc" },
              { id: "d", text: "Gold" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Acid reaction",
                statement: "Only metals above H react with dilute acids.",
              },
            ],
            steps: [
              {
                reasoning: "Zn above H.",
                working: "Zn > H",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Zinc",
            commonErrors: ["Choosing Cu/Ag/Au — all below hydrogen."],
          },
        },
        {
          id: "ciecy-u4-cells-reactivity-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain how the reactivity series is used to predict chemical behaviour.",
          parts: [
            { label: "a", prompt: "State the order of the series.", marks: 2 },
            {
              label: "b",
              prompt: "Explain how it predicts displacement.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain its use in corrosion protection.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity series",
                statement: "Orders metals by tendency to lose electrons.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "K>Na>Ca>Mg>Al>Zn>Fe>Pb>(H)>Cu>Ag>Au.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct order.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Higher metal displaces lower from solution.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Example: Zn+CuSO₄→ZnSO₄+Cu.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "More reactive metal corrodes preferentially.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Zn coating protects Fe (sacrificial).",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) K>Na>Ca>Mg>Al>Zn>Fe>Pb>(H)>Cu>Ag>Au (b) higher displaces lower (c) sacrificial protection",
            commonErrors: [
              "In (c) confusing with paint barrier — it's chemical sacrifice.",
            ],
          },
        },
        {
          id: "ciecy-u4-electrolysis-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows an electrolysis cell containing molten sodium chloride. Sodium ions (Na⁺) and chloride ions (Cl⁻) are free to move. Identify the product at each electrode and explain your answer.",
          figure: electrolysisCellFigure({
            caption: "Molten NaCl: Na⁺ and Cl⁻ ions between the electrodes.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Electrolysis",
                statement:
                  "Passing electricity through a molten or aqueous ionic compound decomposes it; cations move to the cathode, anions to the anode.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Na⁺ is positive → attracted to the negative cathode.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At the cathode, Na⁺ gains an electron (reduction) → sodium metal.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Cl⁻ is negative → attracted to the positive anode.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At the anode, Cl⁻ loses an electron (oxidation) → chlorine gas.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cathode: sodium metal; anode: chlorine gas.",
            commonErrors: [
              "Reversing cathode/anode products — cations always go to the cathode.",
              "Suggesting NaOH forms — that only happens with aqueous NaCl, not molten.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u4-electrochem-notes",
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
