import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  enzymeFigure,
  labeledFigure,
  processFigure,
} from "../figures.ts";

export const lesson12: Lesson = {
  id: "edialbio-u1-lesson-1-2",
  code: "1-2",
  title: "Biological Molecules and Water",
  goal: "I CAN describe the structure and properties of carbohydrates, lipids, proteins and water, and explain their biological roles.",
  standards: ["IB1 Cell biology", "Biochemistry"],
  vocabulary: [
    {
      term: "Monosaccharide",
      definition:
        "Simplest carbohydrate, e.g. glucose — cannot be hydrolysed further.",
    },
    {
      term: "Disaccharide / polysaccharide",
      definition: "Two / many monosaccharides joined by glycosidic bonds.",
    },
    {
      term: "Condensation / hydrolysis",
      definition:
        "Joining molecules with water released / breaking bonds using water.",
    },
    {
      term: "Denaturation",
      definition:
        "Loss of a protein's 3D shape (and activity) due to heat or pH change.",
    },
  ],
  concepts: [
    {
      id: "edialbio-u1-carbs-lipids",
      title: "Carbohydrates and lipids",
      skill:
        "Distinguish mono-, di- and polysaccharides and describe the structure and roles of lipids.",
      lesson: {
        sections: [
          {
            heading: "Carbohydrates",
            figure: acctTable(
              ["Type", "Example", "Role"],
              [
                ["Monosaccharide", "Glucose", "Immediate energy source"],
                ["Disaccharide", "Sucrose, maltose, lactose", "Transport / quick energy"],
                ["Polysaccharide", "Starch, glycogen, cellulose", "Storage / structural support"],
              ],
              { title: "Carbohydrate classification", caption: "Mono-, di- and polysaccharides" },
            ),
            body: "Monosaccharides (glucose, fructose) join by condensation to form disaccharides (sucrose, maltose, lactose) and polysaccharides (starch in plants, glycogen in animals, cellulose in cell walls). Glycogen and starch are storage forms; cellulose gives structural support; all are insoluble or compact energy stores.",
          },
          {
            heading: "Lipids",
            figure: labeledFigure(
              { width: 480, height: 300 },
              [
                { t: "circle", cx: 80, cy: 150, r: 34, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 3 },
                { t: "line", x1: 105, y1: 140, x2: 180, y2: 90, stroke: "#b45309", strokeWidth: 5 },
                { t: "line", x1: 110, y1: 155, x2: 185, y2: 155, stroke: "#b45309", strokeWidth: 5 },
                { t: "line", x1: 105, y1: 170, x2: 180, y2: 220, stroke: "#b45309", strokeWidth: 5 },
                { t: "path", d: "M 190 70 L 230 55 M 195 155 L 235 155 M 190 240 L 230 265", stroke: "#f59e0b", strokeWidth: 3, fill: "none", dashed: true },
                { t: "circle", cx: 420, cy: 80, r: 22, fill: "url(#g-lime)", stroke: "#4d7c0f", strokeWidth: 2 },
                { t: "circle", cx: 420, cy: 220, r: 22, fill: "url(#g-lime)", stroke: "#4d7c0f", strokeWidth: 2 },
              ],
              [
                { text: "Glycerol", at: [20, 60], target: [80, 130] },
                { text: "3 fatty acid chains (ester bonds)", at: [300, 60], target: [210, 130] },
                { text: "Saturated → solid; unsaturated C=C → liquid", at: [430, 300], target: [300, 220] },
              ],
              { caption: "A triglyceride — glycerol + three fatty acids" },
            ),
            body: "Triglycerides = glycerol + three fatty acids joined by ester bonds. Saturated fatty acids (no C=C) are solid at room temperature; unsaturated have C=C 'kinks' making them liquid oils. Lipids are insoluble in water, store energy densely (twice carbohydrates per gram), insulate and form membranes as phospholipids.",
          },
          {
            heading: "Tests",
            figure: acctTable(
              ["Test", "Reagent", "Positive result"],
              [
                ["Reducing sugar", "Benedict's (heat)", "Brick-red precipitate"],
                ["Starch", "Iodine", "Blue-black"],
                ["Lipid", "Ethanol emulsion", "Cloudy white"],
                ["Protein", "Biuret", "Violet"],
              ],
              { title: "Food tests", caption: "Standard biochemical tests" },
            ),
            body: "Benedict's test for reducing sugars (brick-red precipitate after heating); iodine for starch (blue-black); ethanol emulsion test for lipids (cloudy white); Biuret for protein (violet).",
          },
        ],
        keyFormulas: [
          {
            name: "Triglyceride",
            statement: "glycerol + 3 fatty acids − 3 H₂O",
          },
        ],
        workedExample: {
          problem:
            "Explain why lipids are a more efficient long-term energy store than carbohydrates.",
          figure: acctTable(
            ["Feature", "Carbohydrates (glycogen)", "Lipids (triglycerides)"],
            [
              ["Energy per gram", "≈ 17 kJ g⁻¹", "≈ 39 kJ g⁻¹"],
              ["Water needed for storage", "Some (hydration)", "None (hydrophobic)"],
              ["Release of energy", "Fast", "Slow, sustained"],
            ],
            { title: "Energy stores compared", caption: "Lipids are denser and more compact" },
          ),
          solution:
            "Lipids store ~2× energy per gram, are insoluble so stored compactly without water of solution, and release energy slowly when hydrolysed.",
        },
      },
      questions: [
        {
          id: "edialbio-carb-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which carbohydrate is the main storage polysaccharide in animals?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lactose" },
              { id: "b", text: "Glycogen" },
              { id: "c", text: "Starch" },
              { id: "d", text: "Cellulose" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Glycogen",
                statement: "Animal storage polysaccharide of glucose.",
              },
            ],
            steps: [
              {
                reasoning: "Glycogen stored in liver and muscles.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Glycogen",
          },
        },
        {
          id: "edialbio-carb-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the products of hydrolysis of a triglyceride.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Triglyceride",
                statement: "Glycerol + 3 fatty acids.",
              },
            ],
            steps: [
              {
                reasoning: "One molecule of glycerol.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Three molecules of fatty acids.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Water is consumed in hydrolysis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Glycerol + 3 fatty acids (+ water used)",
            commonErrors: ["Saying 3 glycerol or 1 fatty acid."],
          },
        },
        {
          id: "edialbio-carb-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why vegetable oils are liquids while animal fats are solids at room temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Saturation",
                statement:
                  "Unsaturated fatty acids are liquid; saturated are solid.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Plant oils contain more unsaturated fatty acids with C=C bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "C=C 'kinks' prevent molecules packing closely → weaker intermolecular forces → lower melting point → liquid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Animal fats are mostly saturated, pack tightly, higher mp → solid.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Unsaturated oils pack loosely → liquid; saturated fats pack tightly → solid",
            commonErrors: ["Omitting the packing/intermolecular point."],
          },
        },
        {
          id: "edialbio-carb-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare carbohydrates and lipids as energy storage molecules.",
          figure: compareTables(
            {
              title: "Carbohydrates (starch / glycogen)",
              columns: ["Property", "Carbohydrate store"],
              rows: [
                ["Energy density", "≈ 17 kJ g⁻¹"],
                ["Solubility", "Insoluble polysaccharide"],
                ["Speed of access", "Fast (glycogen → glucose)"],
                ["Other roles", "Cellulose support, transport sugars"],
              ],
            },
            {
              title: "Lipids (triglycerides)",
              columns: ["Property", "Lipid store"],
              rows: [
                ["Energy density", "≈ 39 kJ g⁻¹"],
                ["Solubility", "Insoluble, hydrophobic"],
                ["Speed of access", "Slow, sustained release"],
                ["Other roles", "Insulation, membranes, waterproofing"],
              ],
            },
            { caption: "Carbohydrate vs lipid energy storage" },
          ),
          parts: [
            {
              label: "a",
              prompt: "Compare solubility and its consequences.",
              marks: 3,
            },
            { label: "b", prompt: "Compare energy yield per gram.", marks: 3 },
            {
              label: "c",
              prompt: "Give one other role of each molecule.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Storage molecules",
                statement:
                  "Lipids denser energy; carbohydrates quicker access.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Carbohydrates (starch/glycogen) are insoluble in water → compact, no osmosis issues.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Lipids also insoluble but even more hydrophobic → stored without water.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Monosaccharides are soluble but polysaccharide stores are not.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Lipids yield ~2× energy per gram vs carbohydrates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Carbohydrate energy is more quickly accessible (glycogen → glucose).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Lipids used for long-term storage.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Carbohydrate role: cellulose for cell wall support; glycogen quick energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Lipid role: insulation, membrane structure (phospholipids), waterproofing.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Further example each.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Conclude comparison.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Lipids: dense long-term store; carbohydrates: quick-access store + structural roles",
            commonErrors: ["Unstructured comparison; ignoring solubility."],
          },
        },
      ],
    },
    {
      id: "edialbio-u1-proteins-water",
      title: "Proteins and the properties of water",
      skill:
        "Describe protein structure levels, explain denaturation, and explain water's biological importance.",
      lesson: {
        sections: [
          {
            heading: "Protein structure",
            figure: processFigure(
              [
                { title: "Primary", subtitle: "amino acid sequence", icon: "book-open" },
                { title: "Secondary", subtitle: "α-helix / β-sheet", icon: "repeat" },
                { title: "Tertiary", subtitle: "3D folding", icon: "network" },
                { title: "Quaternary", subtitle: "subunits assemble", icon: "check-circle" },
              ],
              { layout: "row", caption: "Levels of protein structure" },
            ),
            body: "Amino acids join by peptide bonds to form polypeptides. Structure: primary (amino acid sequence), secondary (α-helices/β-sheets via H-bonds), tertiary (3D folding — disulfide bridges, ionic/H-bonds), quaternary (multiple subunits, e.g. haemoglobin). Shape determines function.",
          },
          {
            heading: "Denaturation",
            figure: enzymeFigure(
              "Heat or extreme pH unfolds the enzyme — the active site loses its shape",
            ),
            body: "Heat or extreme pH disrupts bonds maintaining tertiary structure → active site changes shape → enzyme/protein loses function. Denaturation is usually irreversible.",
          },
          {
            heading: "Water",
            figure: labeledFigure(
              { width: 480, height: 280 },
              [
                { t: "circle", cx: 120, cy: 90, r: 30, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2.5 },
                { t: "circle", cx: 210, cy: 70, r: 16, fill: "#fecaca", stroke: "#b91c1c", strokeWidth: 1.5 },
                { t: "circle", cx: 200, cy: 140, r: 16, fill: "#fecaca", stroke: "#b91c1c", strokeWidth: 1.5 },
                { t: "circle", cx: 330, cy: 110, r: 30, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2.5 },
                { t: "circle", cx: 420, cy: 90, r: 16, fill: "#fecaca", stroke: "#b91c1c", strokeWidth: 1.5 },
                { t: "circle", cx: 410, cy: 160, r: 16, fill: "#fecaca", stroke: "#b91c1c", strokeWidth: 1.5 },
                { t: "line", x1: 148, y1: 105, x2: 195, y2: 88, stroke: "#0284c7", strokeWidth: 2, dashed: true },
                { t: "line", x1: 145, y1: 120, x2: 195, y2: 128, stroke: "#0284c7", strokeWidth: 2, dashed: true },
                { t: "line", x1: 358, y1: 125, x2: 405, y2: 105, stroke: "#0284c7", strokeWidth: 2, dashed: true },
                { t: "line", x1: 355, y1: 140, x2: 400, y2: 148, stroke: "#0284c7", strokeWidth: 2, dashed: true },
              ],
              [
                { text: "H₂O — polar molecule", at: [60, 200], target: [120, 90] },
                { text: "Hydrogen bonds between molecules", at: [380, 230], target: [330, 130] },
                { text: "High specific heat capacity", at: [240, 30], target: [230, 90], anchor: "middle" },
              ],
              { caption: "Hydrogen bonding in water" },
            ),
            body: "Polar molecule, hydrogen bonds between molecules → high specific heat capacity, high latent heat, surface tension, solvent for ions/polar molecules. Medium for all metabolic reactions; transports substances; turgor pressure in plants; lubrication; photosynthesis reactant.",
          },
        ],
        keyFormulas: [
          {
            name: "Peptide bond",
            statement: "condensation between –NH₂ and –COOH",
          },
        ],
        workedExample: {
          problem:
            "Explain why humans maintain a constant body temperature around 37°C.",
          figure: processFigure(
            [
              { title: "External heat change", subtitle: "hot or cold", icon: "thermometer" },
              { title: "Core temperature detected", subtitle: "hypothalamus", icon: "brain" },
              { title: "Response: sweat / shiver", subtitle: "heat loss or gain", icon: "repeat" },
              { title: "~37 °C restored", subtitle: "set point reached", icon: "check-circle" },
            ],
            { layout: "row", loop: true, caption: "Negative feedback keeps body temperature constant" },
          ),
          solution:
            "Water's high specific heat capacity means large amounts of heat energy are needed to change body temperature, buffering against external fluctuations.",
        },
      },
      questions: [
        {
          id: "edialbio-prot-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which bond links amino acids in a polypeptide chain?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Glycosidic" },
              { id: "b", text: "Ester" },
              { id: "c", text: "Peptide" },
              { id: "d", text: "Hydrogen only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Peptide bond",
                statement: "Covalent bond between amino acids.",
              },
            ],
            steps: [
              {
                reasoning: "Peptide bond formed by condensation.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Peptide",
          },
        },
        {
          id: "edialbio-prot-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "State three properties of water important to living organisms.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Water",
                statement: "Hydrogen bonding → unique properties.",
              },
            ],
            steps: [
              {
                reasoning:
                  "High specific heat capacity (temperature buffering).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Universal solvent for polar/ionic substances.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "High latent heat / surface tension / cohesion; or role in transport and metabolism.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Any three valid properties",
            commonErrors: ["Listing properties without biological relevance."],
          },
        },
        {
          id: "edialbio-prot-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how denaturation affects an enzyme's function.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enzyme specificity",
                statement: "Active site shape must match substrate.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Heat/pH disrupts bonds (H-bonds, ionic) maintaining tertiary structure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Active site changes shape → no longer complementary to substrate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Enzyme-substrate complex cannot form → rate of reaction falls.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Denaturation is irreversible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Shape change → loss of active site complementarity",
            commonErrors: [
              "Saying enzyme is 'destroyed' rather than unfolded.",
            ],
          },
        },
        {
          id: "edialbio-prot-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the four levels of protein structure.",
          figure: processFigure(
            [
              { title: "Primary", subtitle: "amino acid sequence", icon: "book-open" },
              { title: "Secondary", subtitle: "α-helices / β-sheets", icon: "repeat" },
              { title: "Tertiary", subtitle: "3D folding", icon: "network" },
              { title: "Quaternary", subtitle: "multiple subunits", icon: "check-circle" },
            ],
            { layout: "row", caption: "Protein structure levels" },
          ),
          parts: [
            {
              label: "a",
              prompt: "Primary and secondary structure.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Tertiary and quaternary structure.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Explain why structure determines function with one example.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Protein structure",
                statement: "Primary→secondary→tertiary→quaternary.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Primary: sequence of amino acids linked by peptide bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Secondary: α-helices and β-pleated sheets stabilised by hydrogen bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Describe both levels.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Clear terminology.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Tertiary: 3D folding via H-bonds, ionic bonds, disulfide bridges; determines active site.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Quaternary: multiple polypeptide subunits (e.g. haemoglobin = 4 chains + haem).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Describe both levels.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Example of quaternary protein.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Example: haemoglobin's shape allows reversible O₂ binding; collagen's triple helix gives tensile strength.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude link.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Four levels; shape determines function",
            commonErrors: ["Mixing up tertiary and quaternary."],
          },
        },
        {
          id: "edialbio-prot-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student tests five solutions with Benedict's reagent, heating each for 2 minutes. The table shows the results. (a) Identify which solutions contain a reducing sugar and explain how the colour change arises. (b) Solution E gives no colour change — give one reason this result could be a false negative.",
          figure: acctTable(
            ["Solution", "Colour after heating with Benedict's"],
            [
              ["A", "Green"],
              ["B", "Yellow"],
              ["C", "Orange"],
              ["D", "Brick-red"],
              ["E", "Blue (unchanged)"],
            ],
            { title: "Benedict's test results", caption: "Colour intensity ∝ reducing sugar concentration" },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Benedict's test",
                statement: "Reducing sugars give a green→yellow→orange→brick-red precipitate on heating; blue = negative.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Solutions A–D contain reducing sugar: the blue Benedict's reagent is reduced to a coloured precipitate whose colour deepens with concentration (green < yellow < orange < brick-red).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Solution E stays blue — no reducing sugar present (non-reducing sugar such as sucrose, or no carbohydrate).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "False negative reason: heating time too short, reagent added to cold solution, or a non-reducing disaccharide (e.g. sucrose) that must first be hydrolysed.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Conclude: Benedict's detects only reducing sugars after heating; negative result needs checking before concluding absence.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "A–D positive for reducing sugar; E negative — check for non-reducing sugar or technique error",
            commonErrors: ["Saying blue means reducing sugar present; ignoring that sucrose is non-reducing."],
          },
        },
      ],
    },
  ],
};
