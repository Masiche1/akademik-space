import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  bohrFigure,
  ionicLatticeFigure,
  ballStickFigure,
} from "../figures.ts";

export const lesson122: Lesson = {
  id: "ciecy-u2-lesson-2-2",
  code: "2-2",
  title: "Chemical Bonding: Ionic and Covalent",
  goal: "I CAN describe ionic and covalent bonding and predict the formulae and properties of compounds.",
  standards: ["0654 2.2"],
  vocabulary: [
    {
      term: "Ionic bond",
      definition: "Electrostatic attraction between oppositely charged ions.",
    },
    {
      term: "Ion",
      definition: "Charged particle formed by losing or gaining electrons.",
    },
    {
      term: "Cation",
      definition: "Positively charged ion (metal loses electrons).",
    },
    {
      term: "Anion",
      definition: "Negatively charged ion (non-metal gains electrons).",
    },
    {
      term: "Covalent bond",
      definition: "Shared pair of electrons between atoms.",
    },
    {
      term: "Dative bond",
      definition: "Covalent bond where both electrons come from one atom.",
    },
    {
      term: "Octet rule",
      definition: "Atoms bond to achieve 8 outer electrons (like noble gases).",
    },
    {
      term: "Lewis diagram",
      definition:
        "Diagram showing outer electrons and bonding pairs as dots/crosses.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u2-ionic-bonding",
      title: "Ionic bonding",
      skill:
        "Describe ionic bonding, ion formation and the properties of ionic compounds.",
      lesson: {
        sections: [
          {
            heading: "Forming ions",
            figure: bohrFigure({
              symbol: "Na",
              shells: [2, 8, 1],
              caption:
                "Sodium loses its single outer electron → Na⁺ with the stable 2.8 arrangement.",
            }),
            body: "Metals lose electrons → positive ions (cations): Na → Na⁺ + e⁻. Non-metals gain electrons → negative ions (anions): Cl + e⁻ → Cl⁻.\n\nIons form to achieve a stable electron arrangement (noble gas config).",
          },
          {
            heading: "The ionic bond",
            figure: ionicLatticeFigure(),
            body: "The strong electrostatic attraction between oppositely charged ions holds the giant ionic lattice together.\n\nFormula examples: NaCl (1:1), MgCl₂ (Mg²⁺ needs 2 Cl⁻), CaO (Ca²⁺ + O²⁻).",
          },
          {
            heading: "Properties of ionic compounds",
            figure: compareTables(
              {
                title: "Ionic compounds",
                columns: ["Property", "Reason"],
                rows: [
                  [
                    "High melting point",
                    "Strong ionic bonds throughout the lattice",
                  ],
                  ["Conduct when molten/aqueous", "Ions are free to move"],
                  [
                    "Brittle",
                    "Like charges align when layers slide → repulsion",
                  ],
                  [
                    "Soluble in water",
                    "Water molecules surround and separate ions",
                  ],
                ],
              },
              {
                title: "Simple molecular substances",
                columns: ["Property", "Reason"],
                rows: [
                  ["Low melting point", "Weak forces between molecules"],
                  ["Do not conduct", "No charged particles"],
                  ["Soft / volatile", "Molecules easily separated"],
                ],
              },
              { caption: "Structure determines properties." },
            ),
            body: "- High melting/boiling points (strong lattice forces)\n- Conduct electricity **only when molten or dissolved** (ions must be free)\n- Brittle — like charges repel when layers shift\n- Usually soluble in water",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does sodium chloride conduct electricity when molten but not as a solid?",
          figure: ionicLatticeFigure({
            caption:
              "Solid: ions locked in the lattice. Molten: ions free to carry charge.",
          }),
          solution:
            "In the solid, ions are fixed in the lattice and cannot move. When molten, ions are free to move and carry charge.",
        },
      },
      questions: [
        {
          id: "ciecy-u2-ionic-bonding-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is an ionic bond?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shared electrons" },
              { id: "b", text: "Hydrogen bonding" },
              { id: "c", text: "Metallic attraction" },
              { id: "d", text: "Electrostatic attraction between ions" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ionic bond",
                statement: "Attraction between oppositely charged ions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ion-ion attraction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Electrostatic attraction between ions",
            commonErrors: ["Confusing with covalent (shared electrons)."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why ionic compounds have high melting points.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic lattice",
                statement: "Strong electrostatic forces between all ions.",
              },
            ],
            steps: [
              {
                reasoning: "Strong attractions throughout lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Much energy needed to overcome.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ionic compounds have giant lattices with strong electrostatic attractions between every ion — large amounts of energy are needed to separate them, so melting points are high.",
            commonErrors: [
              "Saying 'ions are heavy' — it's the lattice forces.",
            ],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why solid sodium chloride does not conduct electricity but dissolved NaCl does.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic conduction",
                statement: "Only mobile ions conduct.",
              },
            ],
            steps: [
              {
                reasoning: "Solid: ions fixed in lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cannot move to carry charge.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Dissolved: ions free to move.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude conduction.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "In solid NaCl the ions are locked in the lattice and cannot move. When dissolved, ions are free to move through the solution and carry electric current.",
            commonErrors: ["Saying electrons carry the charge — ions do."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the formation of magnesium chloride from magnesium and chlorine.",
          parts: [
            { label: "a", prompt: "Describe electron transfer.", marks: 3 },
            { label: "b", prompt: "Write the ions formed.", marks: 2 },
            {
              label: "c",
              prompt: "Explain the bonding and formula.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic bonding",
                statement: "Mg loses 2e⁻ → Mg²⁺; Cl gains 1e⁻ each → 2Cl⁻.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Mg (2,8,2) loses 2 outer electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Each Cl (2,8,7) gains 1 electron.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both achieve noble gas arrangement.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Mg²⁺ and Cl⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State charges.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ions attract electrostatically.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Giant ionic lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Formula MgCl₂ balances charges.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Mg loses 2e⁻, 2Cl gain 1e⁻ each (b) Mg²⁺+2Cl⁻ (c) ionic lattice, MgCl₂",
            commonErrors: ["In (c) formula MgCl — charge not balanced."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula of the ion formed when a magnesium atom loses two electrons?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\text{Mg}^{-}$" },
              { id: "b", text: "$\\text{Mg}^{2-}$" },
              { id: "c", text: "$\\text{Mg}^+$" },
              { id: "d", text: "$\\text{Mg}^{2+}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ion charge",
                statement: "Losing two electrons gives charge $+2$.",
              },
            ],
            steps: [
              {
                reasoning: "Each electron lost adds $+1$ to the charge.",
                working: "0 - 2(-1) = +2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $\\text{Mg}^{2+}$",
            commonErrors: [
              "Writing $\\text{Mg}^+$ after losing two electrons.",
            ],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A particle has $12$ protons and $10$ electrons. Calculate its charge.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "+" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ion charge",
                statement: "Charge equals protons minus electrons.",
              },
            ],
            steps: [
              {
                reasoning: "More protons than electrons gives a positive ion.",
                working: "q = 12 - 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The charge is $+2$.",
                working: "q = +2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$+2$",
            commonErrors: ["Giving $-2$ by subtracting in the wrong order."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why ionic compounds are brittle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic brittleness",
                statement: "Shifting layers brings like charges together.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ionic compounds have a regular lattice of alternating ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "When layers slide, ions of the same charge become adjacent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Strong repulsion between like charges makes the crystal shatter.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ionic crystals are brittle because sliding layers brings like-charged ions together; their repulsion causes the structure to break apart.",
            commonErrors: [
              "Saying ionic bonds are weak — the lattice forces are strong.",
            ],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which substance contains ionic bonding?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\text{CO}_2$" },
              { id: "b", text: "Sodium chloride" },
              { id: "c", text: "$\\text{CH}_4$" },
              { id: "d", text: "$\\text{H}_2\\text{O}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Bonding type",
                statement: "Metal plus non-metal gives ionic bonding.",
              },
            ],
            steps: [
              {
                reasoning: "NaCl is formed from a metal and a non-metal.",
                working: "\\text{Na} + \\text{Cl} \\to \\text{ionic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Sodium chloride",
            commonErrors: [
              "Choosing a molecular compound containing only non-metals.",
            ],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many chloride ions are needed to balance one $\\text{Ca}^{2+}$ ion in calcium chloride?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Charge balance",
                statement:
                  "Total positive charge must equal total negative charge.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\text{Ca}^{2+}$ needs two $-1$ charges to balance.",
                working: "+2 + 2(-1) = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore two $\\text{Cl}^-$ ions are required.",
                working: "n(\\text{Cl}^-) = 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$ chloride ions",
            commonErrors: ["Writing CaCl because only one anion is pictured."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the formation of sodium chloride from sodium and chlorine atoms.",
          figure: ionicLatticeFigure({
            cation: "Na⁺",
            anion: "Cl⁻",
            caption:
              "Na donates its outer electron to Cl → Na⁺ and Cl⁻ attract into a lattice.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic formation",
                statement:
                  "Metal loses electrons; non-metal gains them to form ions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sodium has one outer electron and chlorine has seven.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sodium loses its outer electron to form $\\text{Na}^+$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Chlorine gains that electron to form $\\text{Cl}^-$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The ions attract to form an ionic lattice with formula NaCl.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sodium loses one electron to become $\\text{Na}^+$ and chlorine gains it to become $\\text{Cl}^-$; electrostatic attraction forms the ionic lattice NaCl.",
            commonErrors: ["Describing electron sharing rather than transfer."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "When does an ionic compound conduct electricity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only when frozen" },
              { id: "b", text: "Only as a solid" },
              { id: "c", text: "Only when molten or dissolved" },
              { id: "d", text: "Never" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ionic conduction",
                statement: "Ions must be free to move to carry charge.",
              },
            ],
            steps: [
              {
                reasoning: "Molten or aqueous ions are mobile.",
                working: "\\text{mobile ions} \\to \\text{conduction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Only when molten or dissolved",
            commonErrors: [
              "Thinking solid ionic crystals conduct because they contain ions.",
            ],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many electrons does a sodium ion, $\\text{Na}^+$, contain?",
          response: { type: "numeric", parts: [{ label: "a", answer: 10 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion electrons",
                statement:
                  "Sodium has $11$ protons; $\\text{Na}^+$ has lost one electron.",
              },
            ],
            steps: [
              {
                reasoning: "Neutral sodium has $11$ electrons.",
                working: "e = 11",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Losing one electron leaves $10$ electrons.",
                working: "11 - 1 = 10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10$ electrons",
            commonErrors: ["Answering $11$ by ignoring the lost electron."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why ionic compounds often dissolve in water and conduct electricity in solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic solutions",
                statement:
                  "Water separates ions so they can move and carry charge.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Polar water molecules interact with the charged ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This overcomes the lattice attraction and separates the ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The ions become free to move through the solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mobile ions can carry electric current, so the solution conducts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Water separates the ions from the lattice; the freed ions move through the solution and carry charge, so the solution conducts electricity.",
            commonErrors: ["Saying electrons conduct in ionic solutions."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is an anion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A shared electron pair" },
              { id: "b", text: "A positive ion" },
              { id: "c", text: "A negative ion" },
              { id: "d", text: "A neutral atom" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Anion",
                statement: "An ion with a negative charge.",
              },
            ],
            steps: [
              {
                reasoning: "Anions are formed when atoms gain electrons.",
                working: "\\text{gain } e^- \\to \\text{anion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** A negative ion",
            commonErrors: ["Confusing anion with cation."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many ions are present in one formula unit of $\\text{MgCl}_2$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ionic formula",
                statement:
                  "MgCl₂ contains one $\\text{Mg}^{2+}$ and two $\\text{Cl}^-$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the formula as one magnesium ion and two chloride ions.",
                working: "1 \\text{ Mg}^{2+} + 2 \\text{ Cl}^-",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total ions per formula unit is three.",
                working: "1 + 2 = 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$ ions",
            commonErrors: ["Counting only the two chloride ions."],
          },
        },
        {
          id: "ciecy-u2-ionic-bonding-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why $\\text{MgCl}_2$ has a higher melting point than $\\text{NaCl}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Lattice strength",
                statement: "Higher ionic charges give stronger attractions.",
              },
            ],
            steps: [
              {
                reasoning: "Both are giant ionic lattices.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\text{Mg}^{2+}$ has charge $+2$ while $\\text{Na}^+$ has charge $+1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Greater charge gives stronger electrostatic attraction between ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More energy is needed to overcome the stronger lattice, so melting point is higher.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$\\text{MgCl}_2$ contains $\\text{Mg}^{2+}$ ions with charge $+2$, producing stronger ionic attractions than $\\text{Na}^+$; more energy is needed to melt it.",
            commonErrors: [
              "Comparing molecular sizes rather than ionic charges.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u2-covalent-bonding",
      title: "Covalent bonding",
      skill:
        "Describe covalent bonding, simple molecules and their properties.",
      lesson: {
        sections: [
          {
            heading: "Sharing electrons",
            figure: ballStickFigure({
              atoms: [
                { x: 160, y: 105, label: "O", fill: "#fca5a5", r: 19 },
                { x: 100, y: 165, label: "H", fill: "#93c5fd", r: 14 },
                { x: 220, y: 165, label: "H", fill: "#93c5fd", r: 14 },
              ],
              bonds: [
                [0, 1],
                [0, 2],
              ],
              width: 320,
              height: 240,
              caption:
                "Water: oxygen shares one electron with each hydrogen — two bonding pairs, two lone pairs → bent shape.",
            }),
            body: "Non-metal atoms share electron pairs to complete their outer shell.\n\n- H₂: each H shares 1 pair (duplet)\n- Cl₂: each Cl shares 1 pair (octet)\n- H₂O: O shares 2 pairs with 2 H\n- CH₄: C shares 4 pairs with 4 H\n- CO₂: C shares 2 pairs with each O (double bonds)",
          },
          {
            heading: "Dative bonds",
            figure: ballStickFigure({
              atoms: [
                { x: 160, y: 115, label: "N", fill: "#93c5fd", r: 18 },
                { x: 160, y: 52, label: "H", fill: "#fca5a5", r: 13 },
                { x: 92, y: 158, label: "H", fill: "#fca5a5", r: 13 },
                { x: 228, y: 158, label: "H", fill: "#fca5a5", r: 13 },
                { x: 160, y: 178, label: "H", fill: "#fde68a", r: 13 },
              ],
              bonds: [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ],
              width: 320,
              height: 240,
              labels: [
                {
                  text: "yellow H = dative bond (N donates both electrons)",
                  at: [200, 215],
                  anchor: "middle",
                },
              ],
              caption:
                "Ammonium ion NH₄⁺: the fourth N–H bond is dative — both electrons come from nitrogen's lone pair.",
            }),
            body: "Both electrons in the shared pair come from one atom. Common in NH₄⁺ (NH₃ donates lone pair to H⁺).",
          },
          {
            heading: "Properties of simple molecular substances",
            figure: acctTable(
              ["Property", "Explanation"],
              [
                [
                  "Low melting/boiling points",
                  "Only weak intermolecular forces to overcome",
                ],
                [
                  "Do not conduct electricity",
                  "No ions or delocalised electrons",
                ],
                [
                  "Often gases or volatile liquids",
                  "Weak forces → easily separated",
                ],
                [
                  "Poor solubility in water",
                  "Non-polar molecules not attracted to water",
                ],
              ],
              {
                caption:
                  "Covalent molecules are held by strong bonds within, weak forces between.",
              },
            ),
            body: "- Low melting/boiling points (weak intermolecular forces between molecules)\n- Do not conduct electricity (no ions/free electrons)\n- Often gases or volatile liquids at room temperature",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why is methane a gas at room temperature while sodium chloride is a solid?",
          figure: compareTables(
            {
              title: "Methane CH₄ (covalent)",
              columns: ["Feature", "Detail"],
              rows: [
                ["Structure", "Simple molecules"],
                ["Between molecules", "Weak forces"],
                ["Result", "Gas at room temperature"],
              ],
            },
            {
              title: "Sodium chloride (ionic)",
              columns: ["Feature", "Detail"],
              rows: [
                ["Structure", "Giant ionic lattice"],
                ["Between ions", "Strong ionic bonds"],
                ["Result", "Solid, high mp"],
              ],
            },
            { caption: "Bond type and structure decide the physical state." },
          ),
          solution:
            "Methane has simple molecules with weak forces between them; NaCl has a giant ionic lattice with strong ionic bonds.",
        },
      },
      questions: [
        {
          id: "ciecy-u2-covalent-bonding-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a covalent bond?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shared electron pair" },
              { id: "b", text: "Metallic bonding" },
              { id: "c", text: "Electron transfer" },
              { id: "d", text: "Ion attraction" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Covalent bond",
                statement: "Shared pair of electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{shared pair}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Shared electron pair",
            commonErrors: ["Confusing with ionic (electron transfer)."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why simple molecular substances have low melting points.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intermolecular forces",
                statement: "Weak forces between molecules.",
              },
            ],
            steps: [
              {
                reasoning: "Strong covalent bonds within molecules.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only weak forces between molecules to overcome.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The covalent bonds within each molecule are strong, but the forces between separate molecules are weak — little energy is needed to separate them, so melting points are low.",
            commonErrors: [
              "Saying covalent bonds are weak — the intermolecular forces are.",
            ],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Draw a Lewis diagram for water and state how many bonding pairs and lone pairs oxygen has.",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 105, label: "O", fill: "#fca5a5", r: 19 },
              { x: 100, y: 165, label: "H", fill: "#93c5fd", r: 14 },
              { x: 220, y: 165, label: "H", fill: "#93c5fd", r: 14 },
            ],
            bonds: [
              [0, 1],
              [0, 2],
            ],
            width: 320,
            height: 240,
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "H₂O",
                statement: "O with 2 bonding pairs + 2 lone pairs; bent shape.",
              },
            ],
            steps: [
              {
                reasoning: "O (6 outer e⁻) + 2H → 2 shared pairs.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "O retains 2 lone pairs.", marks: 1, markCode: "M" },
              {
                reasoning: "State 2 bonding + 2 lone pairs.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Bent/angular shape.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "O has 2 bonding pairs and 2 lone pairs — bent (V-shaped) molecule.",
            commonErrors: [
              "Drawing linear H-O-H — lone pairs bend the molecule.",
            ],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare ionic and covalent bonding.",
          figure: compareTables(
            {
              title: "Ionic",
              columns: ["", ""],
              rows: [
                ["Formed by", "Electron transfer (metal + non-metal)"],
                ["Particles", "Ions in a lattice"],
                ["Bond", "Electrostatic attraction"],
              ],
            },
            {
              title: "Covalent",
              columns: ["", ""],
              rows: [
                ["Formed by", "Electron sharing (non-metals)"],
                ["Particles", "Molecules"],
                ["Bond", "Shared electron pairs"],
              ],
            },
          ),
          parts: [
            { label: "a", prompt: "Compare electron arrangement.", marks: 3 },
            { label: "b", prompt: "Compare structure types formed.", marks: 3 },
            {
              label: "c",
              prompt: "Compare two properties of the compounds.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bonding comparison",
                statement:
                  "Ionic: transfer, lattice; covalent: sharing, molecules.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Ionic: electron transfer metal→non-metal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Covalent: shared pairs between non-metals.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both achieve noble gas config.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Ionic → giant lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Covalent → simple molecules (or giant structures).",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Ionic: high mp, conducts when molten.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Covalent: low mp, does not conduct.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correctly matched.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) transfer vs sharing (b) lattice vs molecules (c) ionic high mp/cond molten; covalent low mp/no conduct",
            commonErrors: ["In (c) not comparing like-with-like."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which molecule contains a double covalent bond?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\text{H}_2\\text{O}$" },
              { id: "b", text: "$\\text{H}_2$" },
              { id: "c", text: "$\\text{Cl}_2$" },
              { id: "d", text: "$\\text{CO}_2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Double bond",
                statement: "Two shared electron pairs between the same atoms.",
              },
            ],
            steps: [
              {
                reasoning: "In $\\text{CO}_2$, each C=O bond is double.",
                working: "C=O \\text{ double bond}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $\\text{CO}_2$",
            commonErrors: ["Choosing water; its O-H bonds are single."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many bonding electron pairs are there in one water molecule?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Water bonding",
                statement: "Oxygen shares one pair with each hydrogen.",
              },
            ],
            steps: [
              {
                reasoning: "Water has two O-H bonds.",
                working: "H-O-H",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each single bond is one shared pair, so there are two bonding pairs.",
                working: "2 \\times 1 = 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$ bonding pairs",
            commonErrors: ["Counting lone pairs as bonding pairs."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why simple molecular substances have low melting points.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intermolecular forces",
                statement: "Only weak forces act between separate molecules.",
              },
            ],
            steps: [
              {
                reasoning: "Covalent bonds inside each molecule are strong.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The forces between molecules are weak intermolecular forces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Little energy is needed to separate molecules, so melting points are low.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Simple molecules have strong covalent bonds within them but only weak intermolecular forces between them; little energy separates the molecules, giving low melting points.",
            commonErrors: ["Saying covalent bonds themselves are weak."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which substance has a simple molecular structure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Diamond" },
              { id: "b", text: "Copper" },
              { id: "c", text: "Sodium chloride" },
              { id: "d", text: "$\\text{CO}_2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Structure type",
                statement:
                  "Simple molecular substances contain small covalent molecules.",
              },
            ],
            steps: [
              {
                reasoning: "$\\text{CO}_2$ consists of separate molecules.",
                working: "\\text{CO}_2 \\text{ molecules}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $\\text{CO}_2$",
            commonErrors: [
              "Choosing diamond, which is a giant covalent structure.",
            ],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many electrons occupy the outer shell of the oxygen atom in a water molecule after bonding?",
          response: { type: "numeric", parts: [{ label: "a", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Octet in water",
                statement:
                  "Bonding pairs and lone pairs both count as outer-shell electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen has two bonding pairs and two lone pairs.",
                working: "2 \\times 2 + 2 \\times 2 = 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The outer shell therefore contains eight electrons.",
                working: "8 \\text{ outer } e^-",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8$ electrons",
            commonErrors: ["Counting only the four bonding electrons."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how the ammonium ion, $\\text{NH}_4^+$, is formed using a dative bond.",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 115, label: "N", fill: "#93c5fd", r: 18 },
              { x: 160, y: 52, label: "H", fill: "#fca5a5", r: 13 },
              { x: 92, y: 158, label: "H", fill: "#fca5a5", r: 13 },
              { x: 228, y: 158, label: "H", fill: "#fca5a5", r: 13 },
              { x: 160, y: 178, label: "H", fill: "#fde68a", r: 13 },
            ],
            bonds: [
              [0, 1],
              [0, 2],
              [0, 3],
              [0, 4],
            ],
            width: 320,
            height: 240,
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dative bond",
                statement: "Both shared electrons come from one atom.",
              },
            ],
            steps: [
              {
                reasoning: "Ammonia has a lone pair on nitrogen.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\text{H}^+$ has no electrons to share.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Nitrogen donates both electrons of the lone pair to form the N-H dative bond.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The resulting $\\text{NH}_4^+$ ion has four N-H bonds and a positive charge.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The nitrogen lone pair in $\\text{NH}_3$ donates both electrons to $\\text{H}^+$, forming a dative bond and giving $\\text{NH}_4^+$.",
            commonErrors: ["Saying hydrogen provides both electrons."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which property is typical of simple covalent molecular substances?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They conduct electricity as solids" },
              { id: "b", text: "They contain free electrons" },
              { id: "c", text: "They have low melting points" },
              { id: "d", text: "They always form giant lattices" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molecular substances",
                statement:
                  "Weak intermolecular forces give low melting points.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only weak forces between molecules must be overcome.",
                working: "\\text{weak IMF} \\to \\text{low mp}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** They have low melting points",
            commonErrors: [
              "Attributing metallic conduction to covalent molecules.",
            ],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many lone pairs does the nitrogen atom have in an ammonia molecule?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ammonia structure",
                statement:
                  "Nitrogen forms three bonds and keeps one lone pair.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nitrogen has five outer electrons and forms three N-H bonds.",
                working: "5 - 3 = 2 \\text{ electrons left}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two leftover electrons make one lone pair.",
                working: "1 \\text{ lone pair}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1$ lone pair",
            commonErrors: ["Counting three lone pairs instead of one."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why covalent molecules are usually gases or volatile liquids at room temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Volatility",
                statement:
                  "Weak intermolecular forces are easily overcome by thermal energy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Molecules are held to each other only by weak intermolecular forces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At room temperature, particles have enough energy to overcome these forces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The molecules can therefore separate easily and escape as gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This gives gases or low-boiling volatile liquids.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weak intermolecular forces between covalent molecules are easily overcome, so the molecules separate readily and substances are gases or volatile liquids.",
            commonErrors: [
              "Saying covalent bonds break easily at room temperature.",
            ],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many bonding pairs surround the carbon atom in $\\text{CO}_2$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2$" },
              { id: "b", text: "$4$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carbon dioxide bonding",
                statement: "Carbon forms two double bonds, one to each oxygen.",
              },
            ],
            steps: [
              {
                reasoning: "Structure is O=C=O with two bonding regions.",
                working: "O=C=O",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $2$ bonding pairs",
            commonErrors: [
              "Counting four bonding pairs by treating each line of the double bond separately.",
            ],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many electrons are shared between the two chlorine atoms in a $\\text{Cl}_2$ molecule?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Single bond",
                statement: "A single covalent bond is one shared pair.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each chlorine needs one electron to complete its outer shell.",
                working: "7 + 1 = 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "One shared pair contains two electrons.",
                working: "2 \\text{ shared } e^-",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$ electrons",
            commonErrors: [
              "Answering eight by counting each atom's whole outer shell.",
            ],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the water molecule is bent rather than linear.",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 105, label: "O", fill: "#fca5a5", r: 19 },
              { x: 100, y: 165, label: "H", fill: "#93c5fd", r: 14 },
              { x: 220, y: 165, label: "H", fill: "#93c5fd", r: 14 },
            ],
            bonds: [
              [0, 1],
              [0, 2],
            ],
            width: 320,
            height: 240,
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Water shape",
                statement:
                  "Lone pairs repel bonding pairs and distort the shape.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen has two bonding pairs and two lone pairs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Electron pairs repel each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lone pairs repel more strongly than bonding pairs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The H-O-H angle is reduced, giving a bent shape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Two lone pairs on oxygen repel the bonding pairs strongly, pushing the O-H bonds closer together so water is bent.",
            commonErrors: ["Drawing water as linear H-O-H."],
          },
        },
        {
          id: "ciecy-u2-covalent-bonding-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows a water molecule. Oxygen has 6 outer electrons; each hydrogen has 1. Use the figure to answer the questions.",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 105, label: "O", fill: "#fca5a5", r: 19 },
              { x: 100, y: 165, label: "H", fill: "#93c5fd", r: 14 },
              { x: 220, y: 165, label: "H", fill: "#93c5fd", r: 14 },
            ],
            bonds: [
              [0, 1],
              [0, 2],
            ],
            width: 320,
            height: 240,
            caption: "Water molecule H₂O — two O–H bonds.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Covalent bonding",
                statement:
                  "Atoms share electron pairs so each achieves a full outer shell.",
              },
              {
                kind: "property",
                name: "Electron-pair repulsion",
                statement:
                  "Bonding and lone pairs repel; lone pairs repel more → bent shape.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Oxygen forms 2 bonding pairs (one shared with each H) and keeps 2 lone pairs.",
                working: "\\text{2 bonding pairs, 2 lone pairs}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Four electron domains around O repel; lone pairs repel more strongly → bonds pushed together.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Result: bent (V-shaped) molecule with angle ~104.5°.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "2 bonding pairs and 2 lone pairs on oxygen; lone-pair repulsion makes the molecule bent rather than linear.",
            commonErrors: [
              "Counting lone pairs as bonding pairs.",
              "Saying the molecule is linear because there are only two bonds — lone pairs also count for shape.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u2-bonding-notes",
      title: "Chemical bonding — revision notes",
      summary:
        "Ionic and covalent bonding, ion formation, properties comparison.",
      sections: [
        {
          heading: "Key facts",
          body: "Metal + non-metal → ionic (electron transfer, ions, lattice). Non-metal + non-metal → covalent (shared pairs, molecules). Ionic: high mp, conducts molten/aqueous. Covalent molecules: low mp, no conduction. Dative = both electrons from one atom.",
        },
        {
          heading: "Exam technique",
          body: "- Ionic formula balances charges: Mg²⁺ needs 2Cl⁻ → MgCl₂.\n- Covalent: count electrons to check octet/duplet.\n- Lone pairs bend molecules (H₂O bent).",
        },
      ],
    },
  ],
};
