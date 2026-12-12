import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  ballStickFigure,
  compareTables,
  ionicLatticeFigure,
} from "../figures.ts";

export const lesson122: Lesson = {
  id: "olchem-u2-lesson-2-2",
  code: "2-2",
  title: "Chemical Bonding: Ionic and Covalent",
  goal: "I CAN describe ionic and covalent bonding and predict the formulae and properties of compounds.",
  standards: ["5070 2.2"],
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
      id: "olchem-u2-ionic-bonding",
      title: "Ionic bonding",
      skill:
        "Describe ionic bonding, ion formation and the properties of ionic compounds.",
      lesson: {
        sections: [
          {
            heading: "Forming ions",
            figure: acctTable(
              ["Atom", "Protons", "Electrons", "Ion formed"],
              [
                ["Na", "11", "11", "Na⁺ (loses 1 e⁻)"],
                ["Cl", "17", "17", "Cl⁻ (gains 1 e⁻)"],
              ],
              {
                caption:
                  "Electron transfer gives each ion a stable noble-gas electron arrangement.",
              },
            ),
            body: "Metals lose electrons → positive ions (cations): Na → Na⁺ + e⁻. Non-metals gain electrons → negative ions (anions): Cl + e⁻ → Cl⁻.\n\nIons form to achieve a stable electron arrangement (noble gas config).",
          },
          {
            heading: "The ionic bond",
            figure: ionicLatticeFigure({
              caption:
                "Na⁺ and Cl⁻ ions alternate in a giant lattice — strong attraction in all directions.",
            }),
            body: "The strong electrostatic attraction between oppositely charged ions holds the giant ionic lattice together.\n\nFormula examples: NaCl (1:1), MgCl₂ (Mg²⁺ needs 2 Cl⁻), CaO (Ca²⁺ + O²⁻).",
          },
          {
            heading: "Properties of ionic compounds",
            figure: compareTables(
              {
                title: "Solid NaCl",
                columns: ["Property", "Reason"],
                rows: [
                  ["High melting point", "strong lattice forces"],
                  ["Does not conduct", "ions fixed in lattice"],
                  ["Brittle", "like charges repel on sliding"],
                ],
              },
              {
                title: "Molten / dissolved NaCl",
                columns: ["Property", "Reason"],
                rows: [
                  ["Conducts electricity", "ions are free to move"],
                  ["Carries current", "ions carry the charge"],
                ],
              },
              { caption: "Ionic compounds conduct only when ions can move." },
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
              "Solid: ions locked in place. Molten: ions free to move and carry charge.",
          }),
          solution:
            "In the solid, ions are fixed in the lattice and cannot move. When molten, ions are free to move and carry charge.",
        },
      },
      questions: [
        {
          id: "olchem-u2-ionic-bonding-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is an ionic bond?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Electrostatic attraction between ions" },
              { id: "b", text: "Shared electrons" },
              { id: "c", text: "Metallic attraction" },
              { id: "d", text: "Hydrogen bonding" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Electrostatic attraction between ions",
            commonErrors: ["Confusing with covalent (shared electrons)."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q2",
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
          id: "olchem-u2-ionic-bonding-q3",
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
          id: "olchem-u2-ionic-bonding-q4",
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
          id: "olchem-u2-ionic-bonding-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the charge on a sodium ion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0" },
              { id: "b", text: "−1" },
              { id: "c", text: "+2" },
              { id: "d", text: "+1" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sodium ion",
                statement: "Na loses one electron to form Na⁺.",
              },
            ],
            steps: [
              {
                reasoning: "One electron lost gives +1 charge.",
                working: "\\text{Na} \\rightarrow \\text{Na}^+ + e^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** +1",
            commonErrors: ["Giving the charge of chloride instead."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which particle is an anion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cl⁻" },
              { id: "b", text: "Ca²⁺" },
              { id: "c", text: "Na⁺" },
              { id: "d", text: "Mg²⁺" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Anion",
                statement: "Negatively charged ion.",
              },
            ],
            steps: [
              {
                reasoning: "Anions have negative charges.",
                working: "\\text{anion} < 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Cl⁻",
            commonErrors: ["Choosing a positively charged metal ion."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which substance contains ionic bonding?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "H₂O" },
              { id: "b", text: "CO₂" },
              { id: "c", text: "CH₄" },
              { id: "d", text: "NaCl" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ionic compounds",
                statement: "Metal + non-metal usually forms ionic compounds.",
              },
            ],
            steps: [
              {
                reasoning: "NaCl is formed from a metal and non-metal.",
                working: "\\text{NaCl} = \\text{ionic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** NaCl",
            commonErrors: ["Choosing a molecular compound made of non-metals."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which property is typical of an ionic solid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Brittle and high melting point" },
              { id: "b", text: "Low melting point" },
              { id: "c", text: "Forms simple molecules" },
              { id: "d", text: "Does not conduct when molten" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ionic solids",
                statement:
                  "Strong lattice gives high mp; like charges make it brittle.",
              },
            ],
            steps: [
              {
                reasoning: "Recall ionic solid properties.",
                working: "\\text{high mp, brittle}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Brittle and high melting point",
            commonErrors: [
              "Applying covalent molecular properties to ionic solids.",
            ],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the ratio of Mg²⁺ ions to Cl⁻ ions in MgCl₂?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 : 3" },
              { id: "b", text: "1 : 2" },
              { id: "c", text: "2 : 1" },
              { id: "d", text: "1 : 1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ionic formula",
                statement: "Charges must balance in the formula.",
              },
            ],
            steps: [
              {
                reasoning: "Mg²⁺ needs two Cl⁻ to balance charge.",
                working: "\\text{Mg}^{2+} + 2\\text{Cl}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** 1 : 2",
            commonErrors: [
              "Writing MgCl because the charges are not balanced.",
            ],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons does a magnesium atom lose to form Mg²⁺?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion formation",
                statement: "Mg loses two outer electrons.",
              },
            ],
            steps: [
              {
                reasoning: "The +2 charge means two electrons lost.",
                working: "\\text{Mg} \\rightarrow \\text{Mg}^{2+} + 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 1 because only one shell is involved."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the charge on an oxide ion, O²⁻?",
          response: { type: "numeric", parts: [{ label: "a", answer: -2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Oxide ion",
                statement: "Oxygen gains two electrons to form O²⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Two electrons gained gives −2 charge.",
                working: "\\text{O} + 2e^- \\rightarrow \\text{O}^{2-}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "−2",
            commonErrors: ["Giving +2 instead of −2."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many chloride ions are in one formula unit of CaCl₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ionic formula",
                statement: "Ca²⁺ requires two Cl⁻ ions.",
              },
            ],
            steps: [
              {
                reasoning: "The subscript 2 gives two chloride ions.",
                working: "\\text{CaCl}_2 = \\text{Ca}^{2+} + 2\\text{Cl}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Ignoring the subscript in the formula."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "One formula unit of MgCl₂ contains Mg²⁺ and Cl⁻ ions.",
          figure: acctTable(
            ["Ion", "Charge", "Number per formula unit"],
            [
              ["Mg²⁺", "+2", "?"],
              ["Cl⁻", "−1", "?"],
            ],
            { caption: "Charges must balance in MgCl₂." },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1, unit: "Mg²⁺" },
              { label: "b", answer: 2, unit: "Cl⁻" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ionic formula",
                statement: "Formula subscripts show ion numbers.",
              },
            ],
            steps: [
              {
                reasoning: "One Mg²⁺ balances two Cl⁻.",
                working: "1\\text{ Mg}^{2+}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The formula contains two Cl⁻ ions.",
                working: "2\\text{ Cl}^-",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1 (b) 2",
            commonErrors: [
              "Writing two Mg²⁺ ions because the subscript is on Cl.",
            ],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why ionic compounds are brittle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brittleness",
                statement: "Like charges repel when ionic layers shift.",
              },
            ],
            steps: [
              {
                reasoning: "Ions are arranged in a regular lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "When a layer slides, like charges become adjacent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Strong repulsion makes the crystal shatter.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "When layers of ions slide, ions of the same charge are brought next to each other; their strong repulsion causes the crystal to shatter, so ionic compounds are brittle.",
            commonErrors: ["Saying ionic bonds are weak."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the formation of sodium chloride from sodium and chlorine atoms.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic bonding",
                statement: "Electron transfer forms Na⁺ and Cl⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Sodium loses one outer electron.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Chlorine gains that electron.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Na⁺ and Cl⁻ are formed.", marks: 1, markCode: "M" },
              {
                reasoning: "Electrostatic attraction forms the ionic lattice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sodium loses one electron to form Na⁺; chlorine gains it to form Cl⁻. The oppositely charged ions are held together by electrostatic attraction in a giant ionic lattice.",
            commonErrors: ["Describing electron sharing instead of transfer."],
          },
        },
        {
          id: "olchem-u2-ionic-bonding-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Calcium reacts with oxygen to form calcium oxide, CaO.",
          figure: acctTable(
            ["Atom", "Electrons lost/gained", "Ion formed"],
            [
              ["Ca (2,8,8,2)", "loses 2 e⁻", "Ca²⁺"],
              ["O (2,6)", "gains 2 e⁻", "O²⁻"],
            ],
            { caption: "Equal and opposite charges → 1:1 formula." },
          ),
          parts: [
            {
              label: "a",
              prompt:
                "Describe the electron transfer for one calcium atom and one oxygen atom.",
              marks: 2,
            },
            { label: "b", prompt: "State the ions formed.", marks: 2 },
            {
              label: "c",
              prompt:
                "Explain why the formula is CaO rather than Ca₂O or CaO₂.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic bonding",
                statement: "Ca²⁺ and O²⁻ have equal and opposite charges.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Calcium loses two outer electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Oxygen gains two electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Ca²⁺ and O²⁻ are formed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Charges must be stated clearly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "One Ca²⁺ balances one O²⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Charges cancel with a 1:1 ratio, giving CaO.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Ca loses 2e⁻, O gains 2e⁻ (b) Ca²⁺ + O²⁻ (c) equal/opposite charges → 1:1 formula CaO",
            commonErrors: [
              "In (c) writing Ca₂O by doubling both ions unnecessarily.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u2-covalent-bonding",
      title: "Covalent bonding",
      skill:
        "Describe covalent bonding, simple molecules and their properties.",
      lesson: {
        sections: [
          {
            heading: "Sharing electrons",
            figure: ballStickFigure({
              atoms: [
                { x: 160, y: 120, label: "C" },
                { x: 160, y: 50, label: "H" },
                { x: 90, y: 160, label: "H" },
                { x: 230, y: 160, label: "H" },
                { x: 160, y: 190, label: "H" },
              ],
              bonds: [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ],
              caption:
                "CH₄: carbon shares one pair with each of four hydrogens — tetrahedral shape.",
            }),
            body: "Non-metal atoms share electron pairs to complete their outer shell.\n\n- H₂: each H shares 1 pair (duplet)\n- Cl₂: each Cl shares 1 pair (octet)\n- H₂O: O shares 2 pairs with 2 H\n- CH₄: C shares 4 pairs with 4 H\n- CO₂: C shares 2 pairs with each O (double bonds)",
          },
          {
            heading: "Dative bonds",
            figure: ballStickFigure({
              atoms: [
                { x: 160, y: 120, label: "N" },
                { x: 160, y: 50, label: "H" },
                { x: 95, y: 165, label: "H" },
                { x: 225, y: 165, label: "H" },
                { x: 160, y: 190, label: "H⁺" },
              ],
              bonds: [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ],
              labels: [
                {
                  text: "dative bond: both electrons from N",
                  at: [160, 225],
                  anchor: "middle",
                  target: [160, 185],
                },
              ],
              caption:
                "NH₄⁺: NH₃ donates a lone pair to H⁺ to form a fourth N–H bond.",
            }),
            body: "Both electrons in the shared pair come from one atom. Common in NH₄⁺ (NH₃ donates lone pair to H⁺).",
          },
          {
            heading: "Properties of simple molecular substances",
            figure: compareTables(
              {
                title: "Ionic compound",
                columns: ["Property", "Cause"],
                rows: [
                  ["High mp", "strong ionic lattice"],
                  ["Conducts when molten", "free ions"],
                ],
              },
              {
                title: "Simple molecular substance",
                columns: ["Property", "Cause"],
                rows: [
                  ["Low mp", "weak intermolecular forces"],
                  ["No conduction", "no ions or free electrons"],
                ],
              },
              { caption: "Structure type decides the properties." },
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
              title: "CH₄ — simple molecular",
              columns: ["Feature", "Detail"],
              rows: [
                ["Structure", "small CH₄ molecules"],
                ["Between molecules", "weak forces"],
                ["Melting point", "very low"],
              ],
            },
            {
              title: "NaCl — ionic",
              columns: ["Feature", "Detail"],
              rows: [
                ["Structure", "giant ion lattice"],
                ["Between ions", "strong attraction"],
                ["Melting point", "high"],
              ],
            },
            { caption: "Same temperature, very different structures." },
          ),
          solution:
            "Methane has simple molecules with weak forces between them; NaCl has a giant ionic lattice with strong ionic bonds.",
        },
      },
      questions: [
        {
          id: "olchem-u2-covalent-bonding-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a covalent bond?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shared electron pair" },
              { id: "b", text: "Ion attraction" },
              { id: "c", text: "Metallic bonding" },
              { id: "d", text: "Electron transfer" },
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
          id: "olchem-u2-covalent-bonding-q2",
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
          id: "olchem-u2-covalent-bonding-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Draw a Lewis diagram for water and state how many bonding pairs and lone pairs oxygen has.",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 110, label: "O" },
              { x: 100, y: 165, label: "H" },
              { x: 220, y: 165, label: "H" },
            ],
            bonds: [
              [0, 1],
              [0, 2],
            ],
            caption:
              "H₂O: oxygen has two bonding pairs and two lone pairs — bent shape.",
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
          id: "olchem-u2-covalent-bonding-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare ionic and covalent bonding.",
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
          id: "olchem-u2-covalent-bonding-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Covalent bonding is most likely between:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A metal and a non-metal" },
              { id: "b", text: "Two non-metal atoms" },
              { id: "c", text: "Two noble gas atoms" },
              { id: "d", text: "Two metal atoms" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Covalent bonding",
                statement: "Non-metals share electron pairs.",
              },
            ],
            steps: [
              {
                reasoning: "Covalent bonds form between non-metals.",
                working: "\\text{non-metal} + \\text{non-metal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Two non-metal atoms",
            commonErrors: ["Choosing metal + non-metal, which is ionic."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many shared electron pairs are in an H–H bond?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "4" },
              { id: "c", text: "2" },
              { id: "d", text: "1" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "H₂",
                statement: "Each H shares one pair to complete a duplet.",
              },
            ],
            steps: [
              {
                reasoning: "A single bond is one shared pair.",
                working: "H-H = 1\\text{ pair}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 1",
            commonErrors: ["Counting electrons instead of pairs."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the shape of a water molecule?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Triangular" },
              { id: "b", text: "Tetrahedral" },
              { id: "c", text: "Bent" },
              { id: "d", text: "Linear" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "H₂O",
                statement: "Two lone pairs on oxygen bend the molecule.",
              },
            ],
            steps: [
              {
                reasoning: "Lone pairs repel bonding pairs.",
                working: "\\text{H}_2\\text{O bent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Bent",
            commonErrors: ["Drawing it linear and ignoring lone pairs."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why do simple molecular substances have low melting points?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They contain no electrons" },
              { id: "b", text: "Forces between molecules are weak" },
              { id: "c", text: "They are metals" },
              { id: "d", text: "Covalent bonds are always weak" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Intermolecular forces",
                statement:
                  "Weak forces between molecules require little energy to overcome.",
              },
            ],
            steps: [
              {
                reasoning: "Only intermolecular forces must be overcome.",
                working: "\\text{weak intermolecular forces}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Forces between molecules are weak",
            commonErrors: ["Saying covalent bonds themselves are weak."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many shared electron pairs are in one CO₂ molecule?",
          figure: ballStickFigure({
            atoms: [
              { x: 70, y: 120, label: "O" },
              { x: 160, y: 120, label: "C" },
              { x: 250, y: 120, label: "O" },
            ],
            bonds: [
              [0, 1],
              [1, 2],
            ],
            caption:
              "CO₂: O=C=O — each double bond contains two shared electron pairs.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "6" },
              { id: "c", text: "2" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₂",
                statement: "Each C=O double bond contains two shared pairs.",
              },
            ],
            steps: [
              {
                reasoning: "Two double bonds give four shared pairs.",
                working: "2 \\times 2 = 4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** 4",
            commonErrors: ["Counting only two pairs, one per oxygen."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many shared electron pairs are in a methane molecule, CH₄?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CH₄",
                statement:
                  "Carbon shares one pair with each of four hydrogens.",
              },
            ],
            steps: [
              {
                reasoning: "There are four C–H single bonds.",
                working: "4 \\text{ bonding pairs}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Counting eight electrons instead of four pairs."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many lone pairs does the oxygen atom have in a water molecule?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "H₂O",
                statement: "Oxygen has two bonding pairs and two lone pairs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Six outer electrons minus two bonding pairs leaves two lone pairs.",
                working: "6 - 4 = 2\\text{ lone pairs}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering four lone pairs."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many electrons are shared in the single bond of a Cl₂ molecule?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cl₂",
                statement: "A single covalent bond contains one shared pair.",
              },
            ],
            steps: [
              {
                reasoning: "One shared pair contains two electrons.",
                working: "1\\text{ pair} = 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering one electron instead of a pair."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In a water molecule, oxygen has bonding pairs and lone pairs.",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 110, label: "O" },
              { x: 100, y: 165, label: "H" },
              { x: 220, y: 165, label: "H" },
            ],
            bonds: [
              [0, 1],
              [0, 2],
            ],
            caption:
              "Each O–H bond is one bonding pair; the remaining electrons form lone pairs on O.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2, unit: "bonding pairs" },
              { label: "b", answer: 2, unit: "lone pairs" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "H₂O",
                statement: "Oxygen forms two bonds and retains two lone pairs.",
              },
            ],
            steps: [
              {
                reasoning: "Two O–H bonds give two bonding pairs.",
                working: "2\\text{ bonding pairs}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Remaining electrons form two lone pairs.",
                working: "2\\text{ lone pairs}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) 2",
            commonErrors: ["Giving four bonding pairs for water."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what is meant by a dative covalent bond.",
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
                reasoning: "It is still a shared electron pair.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both electrons are donated by one atom.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Example: NH₃ donates a lone pair to H⁺ in NH₄⁺.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A dative covalent bond is a shared electron pair in which both electrons come from the same atom, as in NH₄⁺.",
            commonErrors: [
              "Saying there is no sharing — the pair is still shared.",
            ],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why methane has a low melting point while sodium chloride has a high melting point.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Structure and properties",
                statement:
                  "Molecular substances have weak intermolecular forces; ionic lattices have strong ionic attractions.",
              },
            ],
            steps: [
              {
                reasoning: "Methane consists of simple molecules.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Weak forces between methane molecules are easily overcome.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "NaCl has a giant ionic lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Strong electrostatic forces require much energy to overcome.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Methane is a simple molecular substance with weak forces between molecules, so it melts at a low temperature; NaCl has a giant ionic lattice with strong electrostatic attractions, giving a high melting point.",
            commonErrors: [
              "Comparing bond strength without considering structure.",
            ],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "A molecule of carbon dioxide is represented as O=C=O.",
          figure: ballStickFigure({
            atoms: [
              { x: 70, y: 120, label: "O" },
              { x: 160, y: 120, label: "C" },
              { x: 250, y: 120, label: "O" },
            ],
            bonds: [
              [0, 1],
              [1, 2],
            ],
            caption:
              "Two C=O double bonds — linear molecule, all electrons in bonds.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "State how many bonding pairs each oxygen has with carbon.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "State the total number of shared electron pairs in the molecule.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why CO₂ does not conduct electricity.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₂",
                statement: "Two double bonds; no ions or free electrons.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Each C=O bond is a double bond with two shared pairs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Each double bond contains two shared pairs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Two double bonds give four shared pairs.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "CO₂ is a covalent molecule.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "It contains no ions to carry charge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "It has no delocalised electrons to carry current.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 2 shared pairs per C=O (b) 4 shared pairs (c) no ions or free electrons",
            commonErrors: ["In (b) counting only two shared pairs."],
          },
        },
        {
          id: "olchem-u2-covalent-bonding-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows the structure of an ammonia molecule, NH₃.",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 120, label: "N" },
              { x: 160, y: 50, label: "H" },
              { x: 95, y: 165, label: "H" },
              { x: 225, y: 165, label: "H" },
            ],
            bonds: [
              [0, 1],
              [0, 2],
              [0, 3],
            ],
            caption:
              "NH₃: nitrogen forms three N–H bonds and keeps one lone pair.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "State the number of bonding pairs and lone pairs on the nitrogen atom.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why the molecule has a pyramidal shape rather than a planar (trigonal) shape.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NH₃",
                statement: "3 bonding pairs + 1 lone pair → pyramidal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Three N–H bonds give three bonding pairs.",
                working: "3\\text{ bonding pairs}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Nitrogen keeps one lone pair.",
                working: "1\\text{ lone pair}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The lone pair repels the bonding pairs more strongly.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This pushes the H atoms down, giving a pyramidal (not planar) shape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 3 bonding pairs, 1 lone pair (b) lone pair repels bonding pairs → pyramidal shape",
            commonErrors: ["In (a) counting the lone pair as a bonding pair."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u2-bonding-notes",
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
