import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  ballStickFigure,
  compareTables,
  diamondFigure,
  graphiteFigure,
  ionicLatticeFigure,
  labeledFigure,
  metallicFigure,
  sCircle,
  sLine,
} from "../figures.ts";

export const lesson12: Lesson = {
  id: "ediaschem-u1-lesson-1-2",
  code: "1-2",
  title: "Bonding and Structure",
  goal: "I CAN describe ionic, covalent and metallic bonding and relate structure to properties.",
  standards: ["IC1 Principles of chemistry", "Bonding"],
  vocabulary: [
    {
      term: "Ionic bond",
      definition: "Electrostatic attraction between oppositely charged ions.",
    },
    {
      term: "Covalent bond",
      definition: "Shared pair of electrons between atoms.",
    },
    {
      term: "Coordinate bond",
      definition: "Covalent bond where both electrons come from one atom.",
    },
    {
      term: "Metallic bond",
      definition: "Sea of delocalised electrons holding positive ions.",
    },
  ],
  concepts: [
    {
      id: "ediaschem-u1-ionic-covalent",
      title: "Ionic and covalent bonding",
      skill:
        "Explain formation of ionic and covalent bonds and predict properties.",
      lesson: {
        sections: [
          {
            heading: "Ionic bonding",
            figure: ionicLatticeFigure({
              caption:
                "NaCl lattice: each Na⁺ is surrounded by Cl⁻ and vice versa — strong electrostatic attractions in every direction.",
            }),
            body: "Metal loses electron(s) → cation; non-metal gains → anion; attraction forms lattice. Examples: NaCl, MgO, CaF₂. Properties: high mp/bp (strong ionic forces), conduct when molten/aqueous (ions mobile), brittle (like charges repel when layers shift), soluble in polar solvents.",
          },
          {
            heading: "Covalent bonding",
            figure: ballStickFigure({
              atoms: [
                { x: 160, y: 120, label: "O", fill: "url(#g-rose)", r: 20 },
                { x: 105, y: 75, label: "H", fill: "url(#g-cyan)", r: 11 },
                { x: 215, y: 75, label: "H", fill: "url(#g-cyan)", r: 11 },
              ],
              bonds: [
                [0, 1],
                [0, 2],
              ],
              caption:
                "Water: oxygen shares one pair of electrons with each hydrogen to complete both octets.",
            }),
            body: "Non-metals share electron pairs to complete octet. Simple molecules (H₂O, CO₂, CH₄): low mp/bp, poor conductors, soluble in non-polar solvents. Giant covalent structures (diamond, graphite, SiO₂): very high mp, diamond doesn't conduct, graphite conducts (delocalised electrons between layers) and is slippery.",
          },
          {
            heading: "Coordinate bonds",
            figure: ballStickFigure({
              atoms: [
                { x: 160, y: 120, label: "N", fill: "url(#g-violet)", r: 20 },
                { x: 160, y: 62, label: "H", fill: "url(#g-cyan)", r: 11 },
                { x: 105, y: 155, label: "H", fill: "url(#g-cyan)", r: 11 },
                { x: 215, y: 155, label: "H", fill: "url(#g-cyan)", r: 11 },
                { x: 215, y: 62, label: "H⁺", fill: "url(#g-amber)", r: 11 },
              ],
              bonds: [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
              ],
              caption:
                "NH₄⁺: nitrogen's lone pair is donated to H⁺ — a coordinate (dative) bond where both electrons come from N.",
            }),
            body: "Both electrons from one atom, e.g. NH₄⁺ (lone pair on N donated to H⁺), H₃O⁺. Common in complexes and hydrated ions.",
          },
        ],
        keyFormulas: [
          {
            name: "Octet rule",
            statement: "atoms gain/lose/share to achieve 8 valence electrons",
          },
        ],
        workedExample: {
          problem:
            "Explain why diamond has a very high melting point but does not conduct electricity.",
          figure: diamondFigure({
            caption:
              "Diamond: every carbon is tetrahedrally bonded to four neighbours — a giant covalent network with no free electrons.",
          }),
          solution:
            "Every carbon is covalently bonded to four others in a giant lattice — enormous energy needed to break bonds. No free electrons or ions → no conduction.",
        },
      },
      questions: [
        {
          id: "ediaschem-bond-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which substance contains ionic bonds?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH₄" },
              { id: "b", text: "CO₂" },
              { id: "c", text: "NaCl" },
              { id: "d", text: "H₂O" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ionic bond",
                statement: "Metal + non-metal → ions.",
              },
            ],
            steps: [
              {
                reasoning: "NaCl = Na⁺ and Cl⁻ ions.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** NaCl",
          },
        },
        {
          id: "ediaschem-bond-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State three properties of ionic compounds.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ionic properties",
                statement: "High mp, conduct when molten/aqueous, brittle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "High melting/boiling points (strong ionic attractions).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Conduct electricity when molten or in aqueous solution.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Brittle — like charges repel when layers shift.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "High mp, conducts molten/aqueous, brittle",
            commonErrors: ["Saying ionic solids conduct."],
          },
        },
        {
          id: "ediaschem-bond-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why graphite conducts electricity but diamond does not, though both are giant covalent structures.",
          figure: compareTables(
            {
              title: "Graphite",
              columns: ["Feature", "Detail"],
              rows: [
                ["Bonding per C", "3 bonds (layers)"],
                ["Free electrons", "1 delocalised e⁻ per C"],
                ["Conduction", "yes (in-plane)"],
              ],
            },
            {
              title: "Diamond",
              columns: ["Feature", "Detail"],
              rows: [
                ["Bonding per C", "4 bonds (tetrahedral)"],
                ["Free electrons", "none"],
                ["Conduction", "no"],
              ],
            },
            { caption: "Same element, different structures → different properties." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Giant covalent",
                statement: "Structure determines properties.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Graphite: layers of hexagonal carbon sheets; each C bonded to 3 others.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each carbon has a spare electron → delocalised electrons between layers → conducts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Diamond: each C bonded to 4 others tetrahedrally → no free electrons → insulator.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Graphite has delocalised electrons; diamond doesn't",
            commonErrors: ["Confusing the two allotropes' bonding."],
          },
        },
        {
          id: "ediaschem-bond-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare ionic and covalent bonding.",
          parts: [
            { label: "a", prompt: "Describe the formation of each.", marks: 4 },
            { label: "b", prompt: "Compare physical properties.", marks: 3 },
            {
              label: "c",
              prompt: "Give one example compound of each.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ionic vs covalent",
                statement: "Electron transfer vs sharing.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Ionic: metal transfers electron(s) to non-metal → ions attracted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Occurs between metals and non-metals.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Covalent: non-metals share electron pairs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Occurs between non-metals.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Ionic: high mp/bp, conducts when molten/aqueous, brittle.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Covalent (simple): low mp/bp, poor conductors.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Covalent (giant): high mp, variable conduction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ionic example: NaCl/MgO/CaF₂.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Covalent example: H₂O/CO₂/CH₄/diamond.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "Transfer vs share; ionic conducts molten, covalent usually doesn't",
            commonErrors: ["Ignoring giant covalent structures."],
          },
        },
      ],
    },
    {
      id: "ediaschem-u1-metallic",
      title: "Metallic bonding and intermolecular forces",
      skill:
        "Explain metallic bonding and the role of intermolecular forces in molecular substances.",
      lesson: {
        sections: [
          {
            heading: "Metallic bonding",
            figure: metallicFigure({
              caption:
                "Metallic lattice: positive metal ions in a 'sea' of delocalised electrons that move freely through the structure.",
            }),
            body: "Metal atoms release valence electrons into a 'sea' of delocalised electrons; positive metal ions held by attraction to this sea. Explains: conducts electricity/heat (free electrons), malleable/ductile (layers slide without breaking), high mp (strong metallic bonds).",
          },
          {
            heading: "Intermolecular forces",
            figure: acctTable(
              ["Force", "Between", "Relative strength", "Example"],
              [
                ["London dispersion", "all molecules", "weakest", "I₂, CH₄"],
                ["Dipole–dipole", "polar molecules", "medium", "HCl, CO"],
                ["Hydrogen bond", "H–N / H–O / H–F", "strongest", "H₂O, NH₃"],
              ],
              {
                title: "Intermolecular forces",
                caption:
                  "IMFs are much weaker than covalent or ionic bonds — they set the mp/bp of molecular substances.",
              },
            ),
            body: "Between molecules (weaker than bonds): London dispersion (all molecules, increases with size), dipole-dipole (polar molecules), hydrogen bonding (H bonded to N/O/F — strongest). Determine mp/bp of molecular substances.",
          },
          {
            heading: "Hydrogen bonding",
            figure: labeledFigure({
              width: 460,
              height: 240,
              shapes: [
                sCircle(150, 130, 22, { fill: "url(#g-rose)", stroke: "#be123c", strokeWidth: 2 }),
                sCircle(105, 95, 11, { fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 1.5 }),
                sCircle(195, 95, 11, { fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 1.5 }),
                sLine(150, 130, 105, 95, { stroke: "#64748b", strokeWidth: 3 }),
                sLine(150, 130, 195, 95, { stroke: "#64748b", strokeWidth: 3 }),
                sCircle(320, 185, 22, { fill: "url(#g-rose)", stroke: "#be123c", strokeWidth: 2 }),
                sCircle(275, 215, 11, { fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 1.5 }),
                sCircle(365, 215, 11, { fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 1.5 }),
                sLine(320, 185, 275, 215, { stroke: "#64748b", strokeWidth: 3 }),
                sLine(320, 185, 365, 215, { stroke: "#64748b", strokeWidth: 3 }),
                // hydrogen bond: δ+ H of one water to δ− O of the other
                { t: "line", x1: 200, y1: 100, x2: 296, y2: 170, stroke: "#7c3aed", strokeWidth: 3, dashed: true },
              ],
              labels: [
                { text: "O (δ−)", at: [150, 175], anchor: "middle" },
                { text: "H (δ+)", at: [200, 70], anchor: "middle" },
                { text: "H-bond", at: [255, 105], anchor: "middle" },
                { text: "O (δ−)", at: [320, 230], anchor: "middle" },
              ],
              caption:
                "Two water molecules joined by a hydrogen bond: δ+ H attracted to lone pair on δ− O.",
            }),
            body: "H attached to N, O or F forms H-bonds. Explains: water's high mp/bp vs H₂S/H₂Se, ice floating, DNA double helix, protein secondary structure. Boiling point trend: H₂O (100°C) >> H₂S (~-60°C).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does water have a much higher boiling point than hydrogen sulphide?",
          figure: acctTable(
            ["Property", "H₂O", "H₂S"],
            [
              ["Central atom", "O (very electronegative)", "S (less electronegative)"],
              ["H bonded to", "O → H-bonding", "S → no H-bonding"],
              ["Dominant IMF", "hydrogen bonds", "dipole–dipole"],
              ["Boiling point", "100 °C", "≈ −60 °C"],
            ],
            { title: "Water vs hydrogen sulphide" },
          ),
          solution:
            "Water molecules form hydrogen bonds (H bonded to O); H₂S has only dipole-dipole forces. H-bonds require much more energy to break → higher bp.",
        },
      },
      questions: [
        {
          id: "ediaschem-metal-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What allows metals to conduct electricity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrogen bonds" },
              { id: "b", text: "Covalent bonds" },
              { id: "c", text: "Delocalised electrons" },
              { id: "d", text: "Ionic bonds" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metallic bond",
                statement: "Sea of delocalised electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Free electrons carry charge.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Delocalised electrons",
          },
        },
        {
          id: "ediaschem-metal-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State two properties of metals explained by metallic bonding.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metallic properties",
                statement: "Delocalised electrons + ion lattice.",
              },
            ],
            steps: [
              {
                reasoning: "Conducts electricity/heat — free electrons move.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Malleable/ductile — layers slide without shattering (electron sea maintains bonding).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "High mp — strong attractions between ions and electron sea.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Any two valid properties",
            commonErrors: ["Saying metals have covalent bonds."],
          },
        },
        {
          id: "ediaschem-metal-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why ice floats on water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "H-bonding",
                statement: "Ice has open H-bonded lattice.",
              },
            ],
            steps: [
              {
                reasoning: "Water forms hydrogen bonds between molecules.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In ice, molecules arrange in open hexagonal lattice → larger volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lower density than liquid water → ice floats.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Significance: insulates water bodies.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Open lattice → lower density → floats",
            commonErrors: ["Saying ice is denser."],
          },
        },
        {
          id: "ediaschem-metal-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Explain the role of intermolecular forces in determining physical properties.",
          parts: [
            {
              label: "a",
              prompt: "Name the three types of intermolecular forces.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain how they affect boiling points.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Give one example each of hydrogen bonding's importance.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "IMF",
                statement: "Weaker than bonds; determine mp/bp.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "London dispersion (all molecules).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Dipole-dipole (polar molecules).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Hydrogen bonding (H with N/O/F).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Stronger IMF → more energy needed to separate molecules → higher bp.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "H-bonding > dipole-dipole > dispersion in strength.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Example: H₂O bp 100°C vs H₂S bp −60°C.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Conclude.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Water's high bp/specific heat (life-supporting).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "DNA double helix stability.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Protein secondary structure / cellulose strength.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "H-bond > dipole > dispersion; stronger IMF → higher bp",
            commonErrors: ["Confusing IMF with covalent bonds."],
          },
        },
        {
          id: "ediaschem-metal-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows the boiling points of the Group 16 hydrides. Study the figure, then explain (i) why the trend is broken at water and (ii) why boiling point rises down the group.",
          figure: acctTable(
            ["Hydride", "Molar mass / g mol⁻¹", "Boiling point / °C"],
            [
              ["H₂O", "18", "100"],
              ["H₂S", "34", "−60"],
              ["H₂Se", "81", "−42"],
              ["H₂Te", "130", "−2.3"],
            ],
            {
              title: "Group 16 hydride data",
              caption:
                "Boiling points do NOT follow molar mass order — hydrogen bonding breaks the trend at H₂O.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "IMF and boiling point",
                statement:
                  "Stronger intermolecular forces need more energy to overcome → higher bp.",
              },
            ],
            steps: [
              {
                reasoning:
                  "H₂O has hydrogen bonding (H bonded to very electronegative O) — far stronger than the dipole–dipole forces in H₂S, so its bp is anomalously high.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Down the group S, Se, Te are less electronegative — no hydrogen bonding, only dipole–dipole/dispersion forces that grow with molecular size.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Larger electron clouds → stronger London dispersion forces → more energy needed → bp rises from H₂S to H₂Te.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude the trend.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "H₂O anomalously high (hydrogen bonding); below water, bp rises down the group as dispersion forces strengthen with size.",
            commonErrors: [
              "Claiming bp must rise with molar mass — ignoring hydrogen bonding.",
            ],
          },
        },
      ],
    },
  ],
};
