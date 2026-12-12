import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  metallicFigure,
  diamondFigure,
  graphiteFigure,
} from "../figures.ts";

export const lesson123: Lesson = {
  id: "ciecy-u2-lesson-2-3",
  code: "2-3",
  title: "Metallic Bonding and Structures of Substances",
  goal: "I CAN describe metallic bonding, giant structures and the relationship between structure and properties.",
  standards: ["0654 2.3"],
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
      id: "ciecy-u2-metallic-bonding",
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
              ["Property", "Explanation via metallic bonding"],
              [
                ["Conducts electricity", "Delocalised electrons carry charge"],
                ["Conducts heat", "Delocalised electrons transfer energy"],
                [
                  "Malleable / ductile",
                  "Ions slide past each other; electron sea maintains bonding",
                ],
                ["Lustrous", "Delocalised electrons reflect light"],
              ],
              {
                caption:
                  "One bonding model explains all the typical metal properties.",
              },
            ),
            body: "- **Conducts electricity**: delocalised electrons carry charge\n- **Conducts heat**: electrons transfer kinetic energy\n- **Malleable/ductile**: layers of ions slide without breaking bonds (electron sea maintains attraction)\n- **High melting points**: strong metallic bonds (except mercury, liquid)",
          },
          {
            heading: "Alloys",
            figure: acctTable(
              ["Alloy", "Main components", "Use"],
              [
                ["Brass", "Copper + zinc", "Electrical fittings, instruments"],
                ["Bronze", "Copper + tin", "Statues, bearings"],
                [
                  "Steel",
                  "Iron + carbon (+ other metals)",
                  "Construction, tools",
                ],
                ["Duralumin", "Aluminium + copper/magnesium", "Aircraft parts"],
              ],
              {
                caption:
                  "Different-sized atoms disrupt the layers → alloys are harder than pure metals.",
              },
            ),
            body: "Mixtures of metals (or metal+non-metal). Different-sized atoms disrupt the regular lattice → stronger metallic bonding → harder than pure metal. E.g. steel = iron + carbon.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why are metals malleable but ionic compounds brittle?",
          figure: metallicFigure({
            caption:
              "Layers of ions can slide while the electron sea keeps them bonded — unlike ionic lattices.",
          }),
          solution:
            "In metals, ions can slide past each other while delocalised electrons maintain bonding. In ionic compounds, shifting layers brings like charges together → repulsion → shattering.",
        },
      },
      questions: [
        {
          id: "ciecy-u2-metallic-bonding-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What holds a metal structure together?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Positive ions + delocalised electrons" },
              { id: "b", text: "Shared electron pairs only" },
              { id: "c", text: "Hydrogen bonds" },
              { id: "d", text: "Ionic bonds" },
            ],
            correctChoiceId: "a",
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
              "**(a)** Positive ions attracted to delocalised electrons",
            commonErrors: ["Describing metallic as covalent sharing."],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q2",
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
          id: "ciecy-u2-metallic-bonding-q3",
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
          id: "ciecy-u2-metallic-bonding-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe metallic bonding and explain three properties of metals using it.",
          figure: metallicFigure(),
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
          id: "ciecy-u2-metallic-bonding-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are delocalised electrons in a metal?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neutrons in the nucleus" },
              { id: "b", text: "Electrons fixed to one atom" },
              { id: "c", text: "Protons in the nucleus" },
              { id: "d", text: "Electrons free to move through the metal" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Delocalised electrons",
                statement:
                  "Outer electrons are not tied to one ion and move through the structure.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the electron-sea model.",
                working: "e^- \\text{ delocalised}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Electrons free to move through the metal",
            commonErrors: [
              "Describing them as shared pairs between two atoms.",
            ],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A metal atom loses two outer electrons to form an ion. What is the charge on the ion?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "+" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Metal ion charge",
                statement: "Each electron lost adds $+1$ charge.",
              },
            ],
            steps: [
              {
                reasoning: "Losing electrons gives a positive charge.",
                working: "2 \\times (+1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The ion charge is $+2$.",
                working: "q = +2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$+2$",
            commonErrors: [
              "Giving $-2$ for an ion formed by losing electrons.",
            ],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why metals are good conductors of heat.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metallic conduction",
                statement:
                  "Delocalised electrons transfer kinetic energy through the structure.",
              },
            ],
            steps: [
              {
                reasoning: "Metals contain delocalised electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "These electrons can move through the whole structure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They transfer kinetic energy from the hot region, so heat is conducted.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Delocalised electrons move through the metal and carry kinetic energy, so heat is transferred efficiently.",
            commonErrors: ["Saying only ions move to carry heat."],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which property of metals is explained directly by delocalised electrons?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Low density" },
              { id: "b", text: "Poor heat conduction" },
              { id: "c", text: "Electrical conductivity" },
              { id: "d", text: "Brittleness" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Metallic properties",
                statement: "Mobile electrons carry charge and energy.",
              },
            ],
            steps: [
              {
                reasoning: "Delocalised electrons can drift and carry current.",
                working: "e^- \\to \\text{current}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Electrical conductivity",
            commonErrors: [
              "Choosing a property not linked to mobile charge carriers.",
            ],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Four magnesium atoms each lose two electrons. How many delocalised electrons are contributed in total?",
          response: { type: "numeric", parts: [{ label: "a", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electron sea",
                statement:
                  "Total delocalised electrons equal electrons lost by all metal atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Each Mg atom contributes two electrons.",
                working: "4 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The total is eight delocalised electrons.",
                working: "4 \\times 2 = 8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8$ electrons",
            commonErrors: ["Counting only one electron per atom."],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why metals are malleable while ionic compounds are brittle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Malleability vs brittleness",
                statement:
                  "Metal layers slide with electron sea intact; ionic layers repel like charges.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In metals, layers of positive ions can slide past each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The delocalised electron sea maintains attraction during sliding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In ionic compounds, sliding brings like-charged ions together.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Strong repulsion makes the crystal shatter, so metals are malleable but ionic solids brittle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metal ions can slide while delocalised electrons keep bonding them; ionic layers repel when like charges align, so ionic crystals shatter.",
            commonErrors: [
              "Saying metallic bonds break completely when layers slide.",
            ],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which material is an alloy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pure copper" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Steel" },
              { id: "d", text: "Sodium chloride" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alloy",
                statement:
                  "A mixture of a metal with other elements, often metals.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Steel is iron mixed with carbon and other elements.",
                working: "\\text{steel} = \\text{Fe} + \\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Steel",
            commonErrors: ["Choosing a pure element rather than a mixture."],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Each of three aluminium atoms loses three electrons. How many delocalised electrons are formed?",
          response: { type: "numeric", parts: [{ label: "a", answer: 9 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electron sea",
                statement:
                  "Delocalised electrons come from outer electrons lost by metal atoms.",
              },
            ],
            steps: [
              {
                reasoning: "Three atoms each lose three electrons.",
                working: "3 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total delocalised electrons is nine.",
                working: "3 \\times 3 = 9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$ electrons",
            commonErrors: ["Using only one electron per aluminium atom."],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe metallic bonding and explain two properties of metals using it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metallic bonding",
                statement:
                  "Positive ions are attracted to a sea of delocalised electrons.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Metal atoms lose outer electrons into a delocalised sea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Positive metal ions are held by attraction to the electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mobile electrons carry charge, explaining conductivity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Layers can slide while electrons maintain attraction, explaining malleability.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Positive metal ions sit in a sea of delocalised electrons; mobile electrons explain conductivity and sliding layers explain malleability.",
            commonErrors: [
              "Describing metallic bonding as shared pairs between atoms.",
            ],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which particles are attracted to the delocalised electrons in a metal?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Positive metal ions" },
              { id: "b", text: "Negative chloride ions only" },
              { id: "c", text: "Water molecules" },
              { id: "d", text: "Neutral argon atoms" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metallic bond",
                statement:
                  "Attraction is between positive ions and delocalised electrons.",
              },
            ],
            steps: [
              {
                reasoning: "The metal lattice contains positive ions.",
                working: "M^{n+} \\text{ ions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Positive metal ions",
            commonErrors: ["Choosing negatively charged ions."],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "A metal atom loses three electrons. What is the charge on the resulting ion?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "+" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion charge",
                statement:
                  "Losing electrons gives positive charge equal to electrons lost.",
              },
            ],
            steps: [
              {
                reasoning: "Three electrons lost means charge $+3$.",
                working: "3 \\times (+1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the ion charge.",
                working: "q = +3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$+3$",
            commonErrors: ["Writing $-3$ instead of $+3$."],
          },
        },
        {
          id: "ciecy-u2-metallic-bonding-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alloys are used for cutting tools and aircraft parts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alloys",
                statement:
                  "Different-sized atoms distort the lattice and increase strength.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Alloys contain atoms of different sizes in a metal lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The different sizes distort the regular layers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Layers cannot slide as easily, so the alloy is harder and stronger.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This makes alloys suitable for tools and structural aircraft parts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Alloy atoms distort the metal lattice, making layers harder to slide; the result is stronger, harder material for tools and aircraft parts.",
            commonErrors: [
              "Saying alloys are softer because they are mixtures.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u2-giant-structures",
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
                columns: ["Feature", "Detail"],
                rows: [
                  ["Structure", "Giant covalent lattice, each C bonded to 4"],
                  ["Bonding", "All electrons in fixed covalent bonds"],
                  ["Hardness", "Very hard"],
                  ["Conductivity", "Does not conduct"],
                  ["Uses", "Cutting tools, jewellery"],
                ],
              },
              {
                title: "Graphite",
                columns: ["Feature", "Detail"],
                rows: [
                  [
                    "Structure",
                    "Layers of hexagonal rings, weak forces between",
                  ],
                  ["Bonding", "3 bonds per C + 1 delocalised electron"],
                  ["Hardness", "Soft, slippery"],
                  ["Conductivity", "Conducts along layers"],
                  ["Uses", "Electrodes, lubricant, pencils"],
                ],
              },
              {
                caption:
                  "Same element, different structure → different properties (allotropes).",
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
              title: "Diamond",
              columns: ["", ""],
              rows: [
                ["Electrons per C", "4 — all in covalent bonds"],
                ["Free charge carriers", "None"],
              ],
            },
            {
              title: "Graphite",
              columns: ["", ""],
              rows: [
                ["Electrons per C", "3 bonded + 1 delocalised"],
                [
                  "Free charge carriers",
                  "Delocalised electrons between layers",
                ],
              ],
            },
          ),
          solution:
            "Graphite has one delocalised electron per carbon between layers; diamond has all 4 electrons in fixed covalent bonds — no free charge carriers.",
        },
      },
      questions: [
        {
          id: "ciecy-u2-giant-structures-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which substance conducts electricity: diamond or graphite?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither" },
              { id: "b", text: "Diamond" },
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
          id: "ciecy-u2-giant-structures-q2",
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
          id: "ciecy-u2-giant-structures-q3",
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
          id: "ciecy-u2-giant-structures-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare diamond and graphite structures and properties.",
          figure: compareTables(
            {
              title: "Diamond",
              columns: ["", ""],
              rows: [
                ["Structure", "3D giant lattice"],
                ["Bonds per C", "4"],
                ["Conductor?", "No"],
              ],
            },
            {
              title: "Graphite",
              columns: ["", ""],
              rows: [
                ["Structure", "2D layers, weak between"],
                ["Bonds per C", "3 (+1 delocalised)"],
                ["Conductor?", "Yes, along layers"],
              ],
            },
          ),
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
          id: "ciecy-u2-giant-structures-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In diamond, how many other carbon atoms is each carbon atom bonded to?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2$" },
              { id: "b", text: "$4$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$6$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diamond structure",
                statement:
                  "Each carbon forms four covalent bonds in a 3D network.",
              },
            ],
            steps: [
              {
                reasoning: "Diamond is a tetrahedral 3D lattice.",
                working: "4 \\text{ bonds per C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $4$",
            commonErrors: ["Confusing diamond with graphite's three bonds."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many carbon atoms is each carbon bonded to in a graphite layer?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite structure",
                statement:
                  "Each carbon forms three covalent bonds within a hexagonal layer.",
              },
            ],
            steps: [
              {
                reasoning: "Graphite layers are hexagonal networks.",
                working: "\\text{hexagonal layer}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each carbon is bonded to three neighbours.",
                working: "3 \\text{ bonds}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$ carbon atoms",
            commonErrors: ["Answering four as in diamond."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why diamond does not conduct electricity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diamond bonding",
                statement: "All outer electrons are fixed in covalent bonds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each carbon uses all four outer electrons in covalent bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "There are no delocalised electrons or ions to move.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Without mobile charge carriers, diamond cannot conduct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diamond has no delocalised electrons or free ions; all electrons are locked in covalent bonds, so it cannot conduct electricity.",
            commonErrors: ["Saying diamond has no electrons at all."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What holds the layers of graphite together?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Metallic bonds" },
              { id: "b", text: "Strong covalent bonds" },
              { id: "c", text: "Weak intermolecular forces" },
              { id: "d", text: "Ionic bonds" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite layers",
                statement:
                  "Layers are held by weak forces, not covalent bonds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Covalent bonds are within layers; weak forces act between layers.",
                working: "\\text{weak forces between layers}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Weak intermolecular forces",
            commonErrors: ["Saying covalent bonds join the layers."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many delocalised electrons does each carbon atom contribute in graphite?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite conduction",
                statement:
                  "Each carbon has one electron not used in the three bonds.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Carbon has four outer electrons; three are used in bonds.",
                working: "4 - 3 = 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The remaining electron is delocalised.",
                working: "1 \\text{ delocalised } e^-",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1$ electron",
            commonErrors: ["Saying all four electrons are delocalised."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why graphite is used as a lubricant and diamond is used for cutting tools.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Uses of allotropes",
                statement: "Structure determines hardness and sliding.",
              },
            ],
            steps: [
              {
                reasoning: "Graphite layers are held by weak forces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Layers slide over each other, making graphite a lubricant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Diamond is a rigid 3D covalent network.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Its hardness makes it suitable for cutting and drilling.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Graphite's weakly held layers slide to lubricate; diamond's rigid 3D network is extremely hard for cutting tools.",
            commonErrors: ["Saying diamond is soft because graphite is soft."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is an allotrope?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An ion with a charge" },
              {
                id: "b",
                text: "Different structural forms of the same element",
              },
              { id: "c", text: "A compound of two elements" },
              { id: "d", text: "A mixture of metals" },
            ],
            correctChoiceId: "b",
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
              "**(b)** Different structural forms of the same element",
            commonErrors: ["Defining allotrope as a compound."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A small graphite layer contains $6$ carbon atoms. How many delocalised electrons are available for conduction?",
          response: { type: "numeric", parts: [{ label: "a", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite electrons",
                statement: "Each carbon contributes one delocalised electron.",
              },
            ],
            steps: [
              {
                reasoning: "Each carbon contributes one delocalised electron.",
                working: "1 \\text{ per C}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Six carbons give six delocalised electrons.",
                working: "6 \\times 1 = 6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$ electrons",
            commonErrors: ["Using four electrons per carbon."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why graphite feels slippery and can be used in pencil leads.",
          figure: graphiteFigure({
            caption:
              "Layers slide over each other because only weak forces hold them together.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite layers",
                statement: "Weak forces allow layers to slide and flake.",
              },
            ],
            steps: [
              {
                reasoning: "Graphite consists of flat hexagonal layers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Weak intermolecular forces hold the layers together.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The layers slide easily over each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This makes graphite slippery and able to leave a mark on paper.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weak forces between graphite layers let them slide and flake off, making graphite slippery and useful in pencils.",
            commonErrors: ["Saying the covalent bonds inside layers are weak."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about diamond is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is a very hard insulator" },
              { id: "b", text: "It has mobile ions" },
              { id: "c", text: "It is soft and slippery" },
              { id: "d", text: "It conducts electricity well" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diamond",
                statement: "Rigid 3D network, no mobile charge carriers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Diamond is hard and has no delocalised electrons or ions.",
                working: "\\text{hard, no carriers}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It is a very hard insulator",
            commonErrors: ["Confusing diamond with graphite's conductivity."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many nearest-neighbour carbon atoms surround each carbon in diamond?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diamond coordination",
                statement: "Each carbon is bonded to four others.",
              },
            ],
            steps: [
              {
                reasoning: "Diamond forms a tetrahedral network.",
                working: "\\text{tetrahedral}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Coordination number is four.",
                working: "4 \\text{ neighbours}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Answering three as in graphite."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare the electrical conductivity of diamond and graphite and explain the difference.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Allotrope conductivity",
                statement:
                  "Graphite has delocalised electrons; diamond does not.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Diamond uses all carbon electrons in fixed covalent bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Graphite has one delocalised electron per carbon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mobile electrons in graphite can carry current.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Diamond has no charge carriers, so only graphite conducts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Graphite conducts because it has delocalised electrons; diamond does not because all its electrons are locked in covalent bonds.",
            commonErrors: ["Saying both conduct because both are carbon."],
          },
        },
        {
          id: "ciecy-u2-giant-structures-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows the layered structure of graphite. Each carbon atom forms 3 covalent bonds within its layer and contributes 1 delocalised electron. A sample of graphite contains $1.2 \\times 10^{22}$ carbon atoms. Use the figure to answer the questions.",
          figure: graphiteFigure({
            caption:
              "Graphite: hexagonal layers; each C has 3 bonds + 1 delocalised electron.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphite structure",
                statement:
                  "Each C forms 3 covalent bonds; the 4th electron is delocalised and free to move along the layers.",
              },
            ],
            steps: [
              {
                reasoning: "One delocalised electron per carbon atom.",
                working: "n_{e^-} = n_C",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Delocalised electrons = 1.2 × 10²².",
                working: "1.2 \\times 10^{22} \\text{ electrons}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Electrons are free to move along the layers → conducts along layers.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Between layers only weak van der Waals forces → poor conduction across layers / layers slide (lubricant).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "1.2 × 10²² delocalised electrons; graphite conducts along the layers but not across them, and the weakly held layers slide — explaining its uses as electrode and lubricant.",
            commonErrors: [
              "Counting 4 electrons per carbon — only 1 is delocalised; 3 are in covalent bonds.",
              "Claiming graphite does not conduct at all — it conducts along the layers.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u2-structures-notes",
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
