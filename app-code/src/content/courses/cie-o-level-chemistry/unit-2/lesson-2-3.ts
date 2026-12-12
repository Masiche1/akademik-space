import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  diamondFigure,
  graphiteFigure,
  metallicFigure,
} from "../figures.ts";

export const lesson123: Lesson = {
  id: "olchem-u2-lesson-2-3",
  code: "2-3",
  title: "Metallic Bonding and Structures of Substances",
  goal: "I CAN describe metallic bonding, giant structures and the relationship between structure and properties.",
  standards: ["5070 2.3"],
  vocabulary: [
    {
      term: "Metallic bond",
      definition:
        "Attraction between positive metal ions and delocalised electrons.",
    },
    {
      term: "Delocalised electrons",
      definition: "Electrons free to move throughout a metal structure.",
    },
    { term: "Giant ionic", definition: "Lattice of ions, e.g. NaCl." },
    {
      term: "Giant covalent",
      definition: "Network of covalently bonded atoms, e.g. diamond, graphite.",
    },
    {
      term: "Simple molecular",
      definition:
        "Small molecules with weak intermolecular forces, e.g. H₂O, CO₂.",
    },
    {
      term: "Allotrope",
      definition:
        "Different structural forms of the same element, e.g. diamond/graphite.",
    },
    {
      term: "Intermolecular forces",
      definition: "Weak attractions between molecules.",
    },
    {
      term: "Ductile/malleable",
      definition: "Metal can be drawn into wires / hammered into sheets.",
    },
  ],
  concepts: [
    {
      id: "olchem-u2-metallic-bonding",
      title: "Metallic bonding",
      skill: "Describe metallic bonding and explain metallic properties.",
      lesson: {
        sections: [
          {
            heading: "The metallic bond",
            figure: metallicFigure(),
            body: "Metal atoms release outer electrons into a 'sea' of delocalised electrons. Positive metal ions sit in this electron sea; the attraction between ions and electrons is the metallic bond.",
          },
          {
            heading: "Properties explained",
            figure: acctTable(
              ["Property", "Explanation"],
              [
                ["Conducts electricity", "delocalised e⁻ carry charge"],
                ["Conducts heat", "electrons transfer kinetic energy"],
                ["Malleable/ductile", "layers slide; sea keeps bonding"],
                ["High melting point", "strong metallic bonds"],
              ],
              {
                caption:
                  "Every metallic property follows from the electron sea.",
              },
            ),
            body: "- **Conducts electricity**: delocalised electrons carry charge\n- **Conducts heat**: electrons transfer kinetic energy\n- **Malleable/ductile**: layers of ions slide without breaking bonds (electron sea maintains attraction)\n- **High melting points**: strong metallic bonds (except mercury, liquid)",
          },
          {
            heading: "Alloys",
            figure: compareTables(
              {
                title: "Pure metal",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Atoms", "all the same size"],
                  ["Layers", "slide easily"],
                  ["Hardness", "softer"],
                ],
              },
              {
                title: "Alloy (e.g. steel = Fe + C)",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Atoms", "different sizes distort lattice"],
                  ["Layers", "cannot slide easily"],
                  ["Hardness", "harder, stronger"],
                ],
              },
              { caption: "Different-sized atoms disrupt the regular lattice." },
            ),
            body: "Mixtures of metals (or metal+non-metal). Different-sized atoms disrupt the regular lattice → stronger metallic bonding → harder than pure metal. E.g. steel = iron + carbon.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why are metals malleable but ionic compounds brittle?",
          figure: metallicFigure({
            caption:
              "Layers of ions slide while the electron sea maintains attraction — unlike ionic lattices, which shatter.",
          }),
          solution:
            "In metals, ions can slide past each other while delocalised electrons maintain bonding. In ionic compounds, shifting layers brings like charges together → repulsion → shattering.",
        },
      },
      questions: [
        {
          id: "olchem-u2-metallic-bonding-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What holds a metal structure together?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrogen bonds" },
              { id: "b", text: "Shared electron pairs only" },
              { id: "c", text: "Positive ions + delocalised electrons" },
              { id: "d", text: "Ionic bonds" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metallic bond",
                statement: "Ions attracted to delocalised electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ions + e}^- \\text{ sea}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Positive ions attracted to delocalised electrons",
            commonErrors: ["Describing metallic as covalent sharing."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why metals conduct electricity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metallic conduction",
                statement: "Delocalised electrons carry charge.",
              },
            ],
            steps: [
              {
                reasoning: "Delocalised electrons exist.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They move through structure carrying charge.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metals contain delocalised electrons that are free to move through the structure; when a voltage is applied they drift and carry electric current.",
            commonErrors: ["Saying 'ions move' — electrons do."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alloys are harder than pure metals.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alloys",
                statement: "Different-sized atoms distort the lattice.",
              },
            ],
            steps: [
              {
                reasoning: "Alloy contains atoms of different sizes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distorts regular layers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Layers cannot slide easily.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Harder/stronger.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Alloy atoms of different sizes distort the regular metal lattice, making it harder for layers of ions to slide past each other — so alloys are harder and stronger than pure metals.",
            commonErrors: ["Saying 'more bonds' — it's lattice distortion."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe metallic bonding and explain three properties of metals using it.",
          parts: [
            { label: "a", prompt: "Describe the structure.", marks: 3 },
            {
              label: "b",
              prompt: "Explain electrical conductivity.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain malleability and ductility.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metallic structure",
                statement: "Positive ions in sea of delocalised electrons.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Metal ions in lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Outer electrons delocalised.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Attraction = metallic bond.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Electrons carry charge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Free to move → conduction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Layers can slide.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Electron sea maintains attraction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "No snapping → malleable.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Can be drawn into wire → ductile.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ions+electron sea (b) e⁻ carry charge (c) layers slide, sea holds → malleable/ductile",
            commonErrors: ["In (c) saying 'bonds break' — they don't."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In metallic bonding, what are the 'sea of electrons'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Electrons bound to one atom" },
              {
                id: "b",
                text: "Delocalised electrons free to move through the metal",
              },
              { id: "c", text: "Neutrons between atoms" },
              { id: "d", text: "Protons in the nucleus" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Delocalised electrons",
                statement:
                  "Outer electrons move throughout the metal structure.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the electron sea.",
                working: "\\text{delocalised e}^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Delocalised electrons free to move through the metal",
            commonErrors: ["Describing electrons as localised to atoms."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why do metals conduct heat well?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Covalent bonds break easily" },
              { id: "b", text: "Ions vibrate only" },
              {
                id: "c",
                text: "Delocalised electrons transfer kinetic energy",
              },
              { id: "d", text: "Metals have no electrons" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Thermal conduction",
                statement: "Delocalised electrons carry thermal energy.",
              },
            ],
            steps: [
              {
                reasoning: "Mobile electrons transfer heat through the metal.",
                working: "\\text{e}^- \\text{ transfer energy}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**(c)** Delocalised electrons transfer kinetic energy",
            commonErrors: ["Saying heat is carried only by ions."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why can layers of metal ions slide without the metal breaking?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Delocalised electrons maintain attraction as layers move",
              },
              { id: "b", text: "Metallic bonds are ionic" },
              { id: "c", text: "There are no forces between layers" },
              { id: "d", text: "The ions become neutral" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Malleability",
                statement: "Electron sea maintains bonding during sliding.",
              },
            ],
            steps: [
              {
                reasoning: "Delocalised electrons keep ions attracted.",
                working: "\\text{electron sea remains}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**(a)** Delocalised electrons maintain attraction as layers move",
            commonErrors: ["Saying metallic bonds break when layers slide."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is an example of an alloy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Diamond" },
              { id: "b", text: "Steel" },
              { id: "c", text: "Pure copper" },
              { id: "d", text: "Sodium chloride" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alloys",
                statement: "Steel is iron mixed with carbon.",
              },
            ],
            steps: [
              {
                reasoning: "Alloys are mixtures containing metals.",
                working: "\\text{steel} = \\text{Fe} + \\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Steel",
            commonErrors: ["Choosing a pure element or ionic compound."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Mercury is liquid at room temperature. Which explanation is most appropriate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is an ionic liquid" },
              { id: "b", text: "Its metallic bonds are relatively weak" },
              { id: "c", text: "It has no metallic bonds" },
              { id: "d", text: "It contains no delocalised electrons" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mercury",
                statement: "Weak metallic bonding gives a low melting point.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mercury is an exception to high metal melting points.",
                working: "\\text{weak metallic bonds}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Its metallic bonds are relatively weak",
            commonErrors: ["Saying mercury is not metallic."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons does each magnesium atom typically contribute to the delocalised electron sea?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Metallic bonding",
                statement: "Outer electrons become delocalised.",
              },
            ],
            steps: [
              {
                reasoning: "Magnesium has two outer electrons.",
                working: "\\text{Mg}: 2\\text{ outer e}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Counting all 12 electrons in the atom."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "When 1 mol of Mg atoms forms Mg²⁺ ions, how many moles of electrons are released?",
          figure: acctTable(
            ["Species", "Change", "Amount"],
            [
              ["Mg atoms", "each loses 2 e⁻", "1 mol"],
              ["Mg²⁺ ions", "formed", "1 mol"],
              ["e⁻ released", "to the electron sea", "?"],
            ],
            { caption: "Two electrons per atom." },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ion formation",
                statement: "Each Mg atom loses two electrons.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Two electrons per atom gives two moles per mole of atoms.",
                working: "1\\text{ mol Mg} \\rightarrow 2\\text{ mol e}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: ["Answering 1 mol because one ion forms."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many electrons does each aluminium atom typically contribute to the delocalised electron sea?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Metallic bonding",
                statement: "Outer electrons become delocalised.",
              },
            ],
            steps: [
              {
                reasoning: "Aluminium has three outer electrons.",
                working: "\\text{Al}: 3\\text{ outer e}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Counting all 13 electrons in the atom."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Consider the formation of Mg²⁺ ions from magnesium atoms.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Electrons lost per Mg atom", "?"],
              ["Charge on Mg²⁺", "?"],
            ],
            {
              caption:
                "The positive charge equals the number of electrons lost.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2, unit: "electrons per atom" },
              { label: "b", answer: 2, unit: "charge" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion formation",
                statement: "Lost electrons equal the positive charge.",
              },
            ],
            steps: [
              {
                reasoning: "Each Mg atom loses two electrons.",
                working: "2e^-",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Losing two electrons gives charge +2.",
                working: "+2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 (b) +2",
            commonErrors: ["In (b) giving −2 instead of +2."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why metals are good conductors of electricity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metallic conduction",
                statement: "Delocalised electrons carry charge.",
              },
            ],
            steps: [
              {
                reasoning: "Metal atoms release outer electrons into a sea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "These electrons are free to move through the structure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They drift under a potential difference and carry current.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metals contain delocalised electrons that move freely through the structure; when a voltage is applied they carry electric current.",
            commonErrors: ["Saying positive ions move to carry the current."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why metals are malleable while ionic compounds are brittle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mechanical properties",
                statement:
                  "Mobile electrons allow ionic layers to slide; fixed ions shatter when like charges meet.",
              },
            ],
            steps: [
              {
                reasoning: "In metals, layers of positive ions can slide.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Delocalised electrons maintain attraction during sliding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In ionic solids, sliding brings like charges together.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Repulsion makes the ionic crystal brittle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metal ions can slide because the electron sea keeps them attracted; ionic layers cannot slide without bringing like charges together, causing repulsion and fracture.",
            commonErrors: ["Saying metals have no bonds between layers."],
          },
        },
        {
          id: "olchem-u2-metallic-bonding-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe metallic bonding and explain why an alloy is harder than the pure metal.",
          parts: [
            {
              label: "a",
              prompt: "Describe the particles and bonding in a pure metal.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain electrical conductivity using this structure.",
              marks: 2,
            },
            { label: "c", prompt: "Explain why alloys are harder.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metallic bonding",
                statement: "Positive ions in a sea of delocalised electrons.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Positive metal ions sit in a lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Outer electrons are delocalised and attract the ions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Delocalised electrons are free to move.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "They carry charge, so the metal conducts electricity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Alloy atoms have different sizes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "They distort the lattice so layers cannot slide easily, making the alloy harder.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) positive ions + delocalised electron sea (b) electrons carry current (c) different-sized atoms distort lattice",
            commonErrors: [
              "In (c) claiming there are more metallic bonds rather than distortion.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u2-giant-structures",
      title: "Giant structures: diamond and graphite",
      skill:
        "Compare giant covalent structures and relate structure to properties.",
      lesson: {
        sections: [
          {
            heading: "Diamond",
            figure: diamondFigure(),
            body: "Each carbon covalently bonded to 4 others in a rigid 3D lattice.\nProperties: extremely hard, very high mp, does NOT conduct electricity (no free electrons/ions), transparent.",
          },
          {
            heading: "Graphite",
            figure: graphiteFigure(),
            body: "Each carbon bonded to 3 others in flat hexagonal layers. Layers held by weak forces → slide easily. One electron per carbon is delocalised.\nProperties: soft/lubricant, conducts electricity, high mp, used in electrodes/pencils.",
          },
          {
            heading: "Comparison",
            figure: compareTables(
              {
                title: "Diamond",
                columns: ["Property", "Detail"],
                rows: [
                  ["Bonding", "4 bonds, 3D lattice"],
                  ["Hardness", "very hard"],
                  ["Conducts?", "no"],
                  ["Use", "cutting, jewellery"],
                ],
              },
              {
                title: "Graphite",
                columns: ["Property", "Detail"],
                rows: [
                  ["Bonding", "3 bonds, layers"],
                  ["Hardness", "soft"],
                  ["Conducts?", "yes"],
                  ["Use", "electrodes, lubricant"],
                ],
              },
              {
                caption:
                  "Same element, different structures → different properties.",
              },
            ),
            body: "| Property | Diamond | Graphite |\n|---|---|---|\n| Bonding | 4 bonds, 3D | 3 bonds, layers |\n| Hardness | very hard | soft |\n| Conducts? | no | yes |\n| Use | cutting, jewellery | electrodes, lubricant |",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does graphite conduct electricity but diamond does not, though both are carbon?",
          figure: compareTables(
            {
              title: "Graphite",
              columns: ["Feature", "Detail"],
              rows: [
                ["Bonds per C", "3 (within layers)"],
                ["Delocalised e⁻", "1 per carbon"],
                ["Conducts?", "yes"],
              ],
            },
            {
              title: "Diamond",
              columns: ["Feature", "Detail"],
              rows: [
                ["Bonds per C", "4 (3D network)"],
                ["Delocalised e⁻", "none"],
                ["Conducts?", "no"],
              ],
            },
            { caption: "Free electrons decide conductivity." },
          ),
          solution:
            "Graphite has one delocalised electron per carbon between layers; diamond has all 4 electrons in fixed covalent bonds — no free charge carriers.",
        },
      },
      questions: [
        {
          id: "olchem-u2-giant-structures-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which substance conducts electricity: diamond or graphite?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Diamond" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Both" },
              { id: "d", text: "Graphite" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite",
                statement: "Delocalised electrons between layers.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{graphite}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Graphite",
            commonErrors: ["Assuming both conduct as 'carbon'."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why diamond is hard but graphite is soft.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Structure-property",
                statement:
                  "Diamond 3D rigid; graphite layered with weak forces.",
              },
            ],
            steps: [
              {
                reasoning: "Diamond: rigid 3D covalent network.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Graphite: weak forces between layers → slide.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diamond's carbon atoms form a rigid 3D covalent network resisting deformation; graphite's layers are held by weak intermolecular forces that allow sliding.",
            commonErrors: [
              "Saying 'graphite has weaker bonds' — covalent bonds are same strength.",
            ],
          },
        },
        {
          id: "olchem-u2-giant-structures-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why graphite is used as an electrode but diamond is not.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Graphite conduction",
                statement: "Delocalised electrons carry current.",
              },
            ],
            steps: [
              {
                reasoning: "Graphite has delocalised electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Can carry electric current.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Diamond: all electrons in bonds — no carriers.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Graphite has delocalised electrons that conduct electricity, making it suitable as an electrode; diamond has all electrons locked in covalent bonds so cannot conduct.",
            commonErrors: [
              "Saying diamond 'isn't carbon' — allotropes differ structurally.",
            ],
          },
        },
        {
          id: "olchem-u2-giant-structures-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare diamond and graphite structures and properties.",
          parts: [
            { label: "a", prompt: "Compare atomic arrangement.", marks: 3 },
            {
              label: "b",
              prompt: "Compare hardness and melting point.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain electrical conductivity difference.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Allotropes",
                statement:
                  "Same element, different structures → different properties.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Diamond: each C bonded to 4, 3D network.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Graphite: each C bonded to 3, flat layers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Layers held by weak forces.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Diamond very hard; graphite soft.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both very high mp (giant covalent).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct comparison.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Graphite: delocalised electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Diamond: no free electrons.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) 3D 4-bond vs layered 3-bond (b) diamond hard/graphite soft, both high mp (c) graphite delocalised e⁻, diamond none",
            commonErrors: [
              "In (b) saying graphite has low mp — it's still giant covalent.",
            ],
          },
        },
        {
          id: "olchem-u2-giant-structures-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which use is most associated with diamond?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pencil lead" },
              { id: "b", text: "Lubricant" },
              { id: "c", text: "Cutting and jewellery" },
              { id: "d", text: "Electrode material" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Diamond uses",
                statement:
                  "Extreme hardness suits cutting tools and jewellery.",
              },
            ],
            steps: [
              {
                reasoning: "Recall diamond's hardness and uses.",
                working: "\\text{diamond} = \\text{hard}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Cutting and jewellery",
            commonErrors: [
              "Choosing electrode or lubricant, which are graphite uses.",
            ],
          },
        },
        {
          id: "olchem-u2-giant-structures-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What holds the layers of graphite together?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Weak intermolecular forces" },
              { id: "b", text: "Ionic bonds" },
              { id: "c", text: "Strong covalent bonds" },
              { id: "d", text: "Metallic bonds" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite",
                statement: "Layers are held by weak forces.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Graphite layers slide because forces between them are weak.",
                working: "\\text{weak intermolecular forces}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Weak intermolecular forces",
            commonErrors: ["Saying covalent bonds hold the layers together."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does diamond not conduct electricity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All electrons are involved in covalent bonds" },
              { id: "b", text: "It is too hard" },
              { id: "c", text: "It has no carbon atoms" },
              { id: "d", text: "It contains ions that cannot move" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diamond",
                statement:
                  "No free electrons or ions are available to carry charge.",
              },
            ],
            steps: [
              {
                reasoning: "Every carbon electron is in a fixed bond.",
                working: "\\text{no free e}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** All electrons are involved in covalent bonds",
            commonErrors: ["Saying diamond contains ions."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An allotrope is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A mixture of two elements" },
              { id: "b", text: "An ion with a charge" },
              { id: "c", text: "A compound with two elements" },
              {
                id: "d",
                text: "A different structural form of the same element",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Allotrope",
                statement: "Same element, different structure.",
              },
            ],
            steps: [
              {
                reasoning: "Diamond and graphite are carbon allotropes.",
                working: "\\text{same element, different structure}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** A different structural form of the same element",
            commonErrors: ["Confusing allotropes with isotopes or compounds."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is graphite useful as a lubricant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Its layers slide over each other easily" },
              { id: "b", text: "It conducts heat poorly" },
              { id: "c", text: "Its layers cannot slide" },
              { id: "d", text: "It melts easily" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite",
                statement: "Weak forces between layers allow sliding.",
              },
            ],
            steps: [
              {
                reasoning: "Sliding layers reduce friction.",
                working: "\\text{layers slide}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Its layers slide over each other easily",
            commonErrors: ["Saying graphite is hard like diamond."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many carbon atoms is each carbon atom bonded to in diamond?",
          figure: diamondFigure({
            caption:
              "Each carbon in diamond forms four covalent bonds in a 3D network.",
          }),
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diamond",
                statement: "Each carbon forms four covalent bonds.",
              },
            ],
            steps: [
              {
                reasoning: "Diamond has a tetrahedral 3D network.",
                working: "4 \\text{ bonds per C}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Answering 3, which is graphite."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many carbon atoms is each carbon atom bonded to within a graphite layer?",
          figure: graphiteFigure({
            caption:
              "Within each graphite layer each carbon bonds to three neighbours.",
          }),
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite",
                statement: "Each carbon forms three bonds in flat layers.",
              },
            ],
            steps: [
              {
                reasoning: "Graphite layers are hexagonal networks.",
                working: "3 \\text{ bonds per C}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Answering 4, which is diamond."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many delocalised electrons does each carbon atom contribute in graphite?",
          figure: graphiteFigure({
            caption:
              "Three electrons form bonds; the fourth is delocalised between layers.",
          }),
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite",
                statement:
                  "One electron per carbon is delocalised between layers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Three electrons form bonds; one remains delocalised.",
                working: "1\\text{ delocalised e}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Answering 3 or 4 electrons."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare the number of covalent bonds formed by each carbon atom in diamond and graphite.",
          figure: compareTables(
            {
              title: "Diamond",
              columns: ["Feature", "Detail"],
              rows: [
                ["Bonds per carbon", "?"],
                ["Structure", "3D network"],
              ],
            },
            {
              title: "Graphite",
              columns: ["Feature", "Detail"],
              rows: [
                ["Bonds per carbon", "?"],
                ["Structure", "layers"],
              ],
            },
            { caption: "Count the bonds in each allotrope." },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4, unit: "diamond" },
              { label: "b", answer: 3, unit: "graphite" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Allotropes",
                statement: "Different bonding gives different structures.",
              },
            ],
            steps: [
              {
                reasoning: "Diamond carbon has four bonds.",
                working: "\\text{diamond} = 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Graphite carbon has three bonds within layers.",
                working: "\\text{graphite} = 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 3",
            commonErrors: ["Reversing the values."],
          },
        },
        {
          id: "olchem-u2-giant-structures-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why both diamond and graphite have very high melting points.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Giant covalent",
                statement:
                  "Extensive covalent networks require much energy to break.",
              },
            ],
            steps: [
              {
                reasoning: "Both are giant covalent structures.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Strong covalent bonds join atoms throughout.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Large amounts of energy are needed to separate the atoms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Both consist of giant covalent networks with strong bonds throughout, so very large amounts of energy are needed to break them apart, giving high melting points.",
            commonErrors: [
              "Saying graphite melts easily because layers slide.",
            ],
          },
        },
        {
          id: "olchem-u2-giant-structures-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why graphite is used in electrodes and pencil leads while diamond is used for cutting.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Structure and uses",
                statement: "Properties follow from atomic arrangement.",
              },
            ],
            steps: [
              {
                reasoning: "Graphite has delocalised electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "These allow it to conduct electricity for electrodes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Diamond is extremely hard.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Its rigid 3D network makes it suitable for cutting tools.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Graphite conducts electricity because of delocalised electrons and is soft enough for pencil leads; diamond's rigid covalent network makes it extremely hard for cutting.",
            commonErrors: [
              "Attributing diamond's hardness to metallic bonding.",
            ],
          },
        },
        {
          id: "olchem-u2-giant-structures-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Diamond and graphite are both made only of carbon atoms.",
          parts: [
            {
              label: "a",
              prompt:
                "Compare the arrangement of carbon atoms in each substance.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the difference in hardness.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the difference in electrical conductivity.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Allotropes",
                statement: "Structure determines properties.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Diamond has a rigid 3D network with four bonds per carbon.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Graphite has flat layers with three bonds per carbon and weak forces between layers.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Diamond's network resists deformation, making it very hard.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Graphite layers slide easily, making it soft.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Graphite has one delocalised electron per carbon.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Diamond has no free electrons, so it does not conduct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) diamond 3D/4 bonds; graphite layers/3 bonds (b) rigid vs sliding layers (c) graphite has delocalised e⁻, diamond none",
            commonErrors: [
              "In (c) saying diamond conducts because it is carbon.",
            ],
          },
        },
        {
          id: "olchem-u2-giant-structures-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table compares two allotropes of carbon, X and Y.",
          figure: compareTables(
            {
              title: "Allotrope X",
              columns: ["Feature", "Detail"],
              rows: [
                ["Bonds per C", "4"],
                ["Arrangement", "rigid 3D network"],
                ["Conducts electricity?", "no"],
              ],
            },
            {
              title: "Allotrope Y",
              columns: ["Feature", "Detail"],
              rows: [
                ["Bonds per C", "3"],
                ["Arrangement", "sliding layers"],
                ["Conducts electricity?", "yes"],
              ],
            },
            { caption: "Which allotrope is diamond and which is graphite?" },
          ),
          parts: [
            {
              label: "a",
              prompt: "Name allotrope X and allotrope Y.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why allotrope Y conducts electricity but X does not.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Allotropes",
                statement:
                  "Same element, different structure → different properties.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "4 bonds in a 3D network = diamond.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "3 bonds in sliding layers = graphite.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Graphite has one delocalised electron per carbon.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Diamond has all electrons locked in covalent bonds — no charge carriers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) X = diamond, Y = graphite (b) graphite has delocalised electrons; diamond has none",
            commonErrors: [
              "In (a) swapping the allotropes — check bonds per carbon.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u2-structures-notes",
      title: "Metallic bonding and structures — revision notes",
      summary: "Metallic bond, electron sea, diamond vs graphite, alloys.",
      sections: [
        {
          heading: "Key facts",
          body: "Metal = positive ions + delocalised electrons → conducts, malleable, ductile. Alloys harder (lattice distortion). Diamond: 3D, hard, no conduct. Graphite: layers, soft, conducts. Giant structures = high mp.",
        },
        {
          heading: "Exam technique",
          body: "- Link every property to structure: electrons free → conduct; layers slide → soft.\n- Allotropes: same element different structure.",
        },
      ],
    },
  ],
};
