import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  dissolvingFigure,
  processFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "cips-u2-lesson-2-2",
  code: "2-2",
  title: "Stage 5 — Materials and Their Properties",
  goal: "I CAN group materials by their properties.",
  standards: [
    "Cambridge Primary Science 0097 Stage 5: materials",
    "Cambridge Primary Science 0097 framework substrands: 5Cm, 5Cp",
  ],
  stage: 5,
  vocabulary: [
    { term: "Material", definition: "A substance that objects are made from." },
    {
      term: "Property",
      definition:
        "A characteristic of a material, like hardness or flexibility.",
    },
    {
      term: "Transparent",
      definition: "Allows light through so you can see through it.",
    },
    { term: "Opaque", definition: "Does not allow light through." },
    { term: "Soluble", definition: "Able to dissolve in a liquid." },
  ],
  concepts: [
    {
      id: "cips-u2-s5-properties",
      title: "Material properties",
      skill: "Describe and compare material properties at Stage 5 level.",
      lesson: {
        sections: [
          {
            heading: "Properties",
            body: "Materials have properties: hardness (how hard), flexibility (can it bend), transparency (can you see through), and whether they conduct heat or electricity.",
            figure: acctTable(
              ["Material", "Property", "Used for"],
              [
                ["Glass", "Transparent", "Windows"],
                ["Metal", "Conducts electricity", "Wires"],
                ["Rubber", "Flexible", "Boot soles"],
                ["Wood", "Hard and opaque", "Furniture"],
              ],
              { caption: "We choose materials because of their properties." },
            ),
          },
          {
            heading: "Choosing materials",
            body: "We choose materials for their properties. Glass is transparent so we use it for windows. Metal is strong and conducts electricity so we use it for wires.",
            figure: compareTables(
              {
                title: "Glass",
                columns: ["Property", "Yes/No"],
                rows: [
                  ["Transparent", "Yes"],
                  ["Conducts electricity", "No"],
                  ["Waterproof", "Yes"],
                ],
              },
              {
                title: "Metal",
                columns: ["Property", "Yes/No"],
                rows: [
                  ["Transparent", "No"],
                  ["Conducts electricity", "Yes"],
                  ["Strong", "Yes"],
                ],
              },
              { caption: "Different materials suit different jobs." },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is a raincoat made of plastic, not paper?",
          solution:
            "Plastic is waterproof and does not tear easily; paper would get wet and tear.",
          figure: compareTables(
            {
              title: "Plastic",
              columns: ["Property", "Raincoat needs"],
              rows: [
                ["Waterproof", "Yes — keeps rain out"],
                ["Does not tear easily", "Yes — lasts longer"],
                ["Transparent", "No need"],
              ],
            },
            {
              title: "Paper",
              columns: ["Property", "Raincoat needs"],
              rows: [
                ["Waterproof", "No — gets soggy"],
                ["Does not tear easily", "No — tears"],
                ["Lightweight", "Yes"],
              ],
            },
            { caption: "Plastic suits a raincoat better than paper." },
          ),
        },
      },
      questions: [
        {
          id: "cips-u2-s5-pr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 'transparent' mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It conducts heat" },
              { id: "b", text: "Hard" },
              { id: "c", text: "It dissolves" },
              { id: "d", text: "You can see through it" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transparent",
                statement: "Allows light through.",
              },
            ],
            steps: [
              {
                reasoning: "Transparent means you can see through it.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "See through",
          },
        },
        {
          id: "cips-u2-s5-pr-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which material is best for a window?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Glass" },
              { id: "b", text: "Cardboard" },
              { id: "c", text: "Wood" },
              { id: "d", text: "Fabric" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Material choice",
                statement: "Choose for properties.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Glass is transparent, so you can see through windows.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Glass",
          },
        },
        {
          id: "cips-u2-s5-pr-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is metal used for electrical wires?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Material choice",
                statement: "Property determines use.",
              },
            ],
            steps: [
              {
                reasoning: "Metal conducts electricity.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It is also flexible and strong.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Conducts electricity",
          },
        },
        {
          id: "cips-u2-s5-pr-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "Compare wood and metal in terms of strength and weight.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Comparing materials",
                statement: "Identify properties.",
              },
            ],
            steps: [
              {
                reasoning: "Metal is stronger than wood.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Metal is heavier than wood for the same size.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Wood is lighter and easier to work with.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Metal stronger/heavier; wood lighter",
          },
        },
        {
          id: "cips-u2-s5-pr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which material is OPAQUE?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Water" },
              { id: "b", text: "Thin plastic sheet" },
              { id: "c", text: "Clear glass" },
              { id: "d", text: "A wooden door" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Opaque",
                statement: "Does not allow light through.",
              },
            ],
            steps: [
              {
                reasoning: "Wood blocks light — opaque.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "A wooden door",
          },
        },
        {
          id: "cips-u2-s5-pr-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What property lets you see through a material?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Roughness" },
              { id: "b", text: "Transparency" },
              { id: "c", text: "Hardness" },
              { id: "d", text: "Weight" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transparency",
                statement: "Allows light through.",
              },
            ],
            steps: [
              {
                reasoning: "Transparency lets light through.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Transparency",
          },
        },
        {
          id: "cips-u2-s5-pr-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many properties are listed for materials: hardness, flexibility, transparency, conductivity?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "properties" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Properties",
                statement: "Characteristics of materials.",
              },
            ],
            steps: [
              {
                reasoning: "There are 4 properties listed.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cips-u2-s5-pr-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "You test 5 materials for flexibility. 2 bend easily and 3 are stiff. What is the total number of flexible materials found?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "materials" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Testing properties",
                statement: "Count flexible materials.",
              },
            ],
            steps: [
              {
                reasoning: "2 materials bend easily.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Total flexible = 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cips-u2-s5-pr-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which material is best for a frying pan handle because it does NOT conduct heat well?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Wood or plastic" },
              { id: "b", text: "Metal" },
              { id: "c", text: "Copper" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Material choice",
                statement: "Handles need low heat conductivity.",
              },
            ],
            steps: [
              {
                reasoning: "Wood/plastic insulate heat — safe for handles.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Wood or plastic",
          },
        },
        {
          id: "cips-u2-s5-pr-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two properties a school bag material should have and why.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Material choice",
                statement: "Properties must match the job.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First property + reason (e.g. strong — carries books).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second property + reason (e.g. waterproof — protects contents).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "e.g. strong and waterproof",
          },
        },
        {
          id: "cips-u2-s5-pr-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why glass is chosen for a window rather than wood, using properties.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transparency",
                statement: "Glass lets light through.",
              },
            ],
            steps: [
              {
                reasoning: "A window must let light through.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Glass is transparent — you can see through it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wood is opaque and blocks light.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Glass transparent; wood opaque",
          },
        },
        {
          id: "cips-u2-s5-pr-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which material conducts electricity best?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper" },
              { id: "b", text: "Plastic" },
              { id: "c", text: "Wood" },
              { id: "d", text: "Rubber" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conductor",
                statement: "Metals conduct electricity.",
              },
            ],
            steps: [
              {
                reasoning: "Copper is a metal — a good conductor.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Copper",
          },
        },
        {
          id: "cips-u2-s5-pr-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "In a materials test, 6 objects are checked for transparency: 2 are see-through and 4 are not. How many objects are opaque?",
          figure: acctTable(
            ["Result", "Number of objects"],
            [
              ["Transparent (see-through)", "2"],
              ["Opaque (not see-through)", "4"],
            ],
            { caption: "Results of the transparency test on 6 objects." },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "objects" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Testing properties",
                statement: "Opaque = not see-through.",
              },
            ],
            steps: [
              { reasoning: "$6 - 2 = 4$.", marks: 1, markCode: "M" },
              { reasoning: "4 objects are opaque.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cips-u2-s5-pr-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A coat is made of a material that is flexible and waterproof. Name two properties and explain why each matters for a coat.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Material choice",
                statement: "Properties must suit the use.",
              },
            ],
            steps: [
              {
                reasoning: "Flexible — lets the wearer move comfortably.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Waterproof — keeps rain out and wearer dry.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both properties are needed for the coat's job.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Flexible for movement; waterproof for rain",
          },
        },
        {
          id: "cips-u2-s5-pr-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which of these is a property of rubber?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is transparent" },
              { id: "b", text: "It conducts heat well" },
              { id: "c", text: "It is flexible" },
              { id: "d", text: "It is magnetic" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Flexibility",
                statement: "Rubber bends easily.",
              },
            ],
            steps: [
              {
                reasoning: "Rubber is flexible — it bends easily.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "It is flexible",
          },
        },
        {
          id: "cips-u2-s5-pr-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Define 'property' and name four material properties. (b) What does transparent mean? Give an example. (c) Why is glass used for windows? (d) Why is metal used for electrical wires? (e) Why is plastic used for a raincoat instead of paper? (f) Compare wood and metal for strength and weight. (g) What property should a frying pan handle have? (h) Describe a simple test to check if a material is transparent.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Material properties",
                statement: "Integrated Stage 5 materials answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) A characteristic of a material; hardness, flexibility, transparency, conductivity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) See-through; e.g. glass, clear plastic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(c) Transparent — lets light through.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(d) Conducts electricity; also flexible and strong.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(e) Plastic waterproof and tear-resistant; paper soaks and tears.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(f) Metal stronger/heavier; wood lighter/easier to work.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(g) Low heat conductivity — insulates, stays cool.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) Look through it or shine a light — if you can see through, it is transparent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Property def, transparency, window/wire/raincoat choices, wood vs metal, handle, transparency test.",
          },
        },
      ],
    },
    {
      id: "cips-u2-s5-solubility",
      title: "Solubility and dissolving",
      skill: "Understand soluble and insoluble materials at Stage 5 level.",
      lesson: {
        sections: [
          {
            heading: "Soluble and insoluble",
            body: "Soluble materials dissolve in water (sugar, salt). Insoluble materials do not dissolve (sand, oil).",
            figure: acctTable(
              ["Material", "In water?"],
              [
                ["Sugar", "Soluble — dissolves"],
                ["Salt", "Soluble — dissolves"],
                ["Sand", "Insoluble — settles"],
                ["Oil", "Insoluble — floats"],
              ],
              { caption: "Soluble materials dissolve; insoluble ones do not." },
            ),
          },
          {
            heading: "Testing solubility",
            body: "To test, add the material to water and stir. If it disappears, it is soluble; if it stays visible, it is insoluble.",
            figure: processFigure(
              [
                {
                  title: "Add the material to water",
                  subtitle: "in a stirred beaker",
                },
                { title: "Stir", subtitle: "mix it well" },
                { title: "Observe", subtitle: "does it disappear?" },
                { title: "Decide", subtitle: "dissolved = soluble" },
              ],
              { layout: "row", caption: "A simple solubility test." },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Is sand soluble in water?",
          solution: "No — sand does not dissolve; it settles at the bottom.",
          figure: dissolvingFigure({
            solute: "sand",
            caption:
              "Sand does not dissolve — it stays as visible grains settled at the bottom.",
          }),
        },
      },
      questions: [
        {
          id: "cips-u2-s5-so-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which material is soluble in water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Plastic" },
              { id: "b", text: "Sugar" },
              { id: "c", text: "Sand" },
              { id: "d", text: "Oil" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Soluble",
                statement: "Dissolves in liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Sugar dissolves in water.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Sugar",
          },
        },
        {
          id: "cips-u2-s5-so-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What does 'insoluble' mean?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Insoluble",
                statement: "Does not dissolve.",
              },
            ],
            steps: [
              {
                reasoning: "Insoluble means it does not dissolve in water.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Examples: sand, oil, plastic.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Does not dissolve",
          },
        },
        {
          id: "cips-u2-s5-so-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "How would you test if a powder is soluble in water?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Testing solubility",
                statement: "Add to water and observe.",
              },
            ],
            steps: [
              {
                reasoning: "Add the powder to water and stir.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "If it disappears it is soluble; if it stays, it is insoluble.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Add to water and observe",
          },
        },
        {
          id: "cips-u2-s5-so-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "Why is salt soluble but sand insoluble in water?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solubility",
                statement: "Different materials dissolve differently.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Salt particles can mix with water molecules and dissolve.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Sand particles are too large and heavy to dissolve.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "This is why they behave differently in water.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Salt dissolves; sand does not",
          },
        },
        {
          id: "cips-u2-s5-so-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which material is INSOLUBLE in water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Glucose powder" },
              { id: "b", text: "Salt" },
              { id: "c", text: "Sugar" },
              { id: "d", text: "Sand" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Insoluble",
                statement: "Does not dissolve.",
              },
            ],
            steps: [
              {
                reasoning: "Sand does not dissolve in water.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Sand",
          },
        },
        {
          id: "cips-u2-s5-so-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What do you do FIRST when testing if a material is soluble?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Freeze it" },
              { id: "b", text: "Add it to water and stir" },
              { id: "c", text: "Weigh it" },
              { id: "d", text: "Heat it" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Testing solubility",
                statement: "Add to water and observe.",
              },
            ],
            steps: [
              {
                reasoning: "Add to water and stir to test.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Add it to water and stir",
          },
        },
        {
          id: "cips-u2-s5-so-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many materials are soluble in water: sugar, salt, sand, oil, glucose?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "materials" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Soluble",
                statement: "Sugar, salt, glucose dissolve.",
              },
            ],
            steps: [
              {
                reasoning: "Sugar, salt and glucose dissolve → 3.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cips-u2-s5-so-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "You test 6 powders in water. 4 dissolve completely and 2 leave residue. What is the total number of soluble powders found?",
          figure: acctTable(
            ["Result", "Number of powders"],
            [
              ["Dissolve completely (soluble)", "4"],
              ["Leave residue (insoluble)", "2"],
            ],
            { caption: "Results of testing 6 powders in water." },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "powders" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solubility test",
                statement: "Dissolve completely = soluble.",
              },
            ],
            steps: [
              {
                reasoning: "4 powders dissolved completely.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Total soluble = 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cips-u2-s5-so-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "When a soluble material is added to water and stirred, what happens?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It sinks forever" },
              { id: "b", text: "It turns to stone" },
              { id: "c", text: "It floats" },
              { id: "d", text: "It dissolves and disappears" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Soluble",
                statement: "Dissolves in liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Soluble materials dissolve in water.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "It dissolves",
          },
        },
        {
          id: "cips-u2-s5-so-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two materials that are insoluble in water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Insoluble",
                statement: "Does not dissolve — sand, oil, plastic.",
              },
            ],
            steps: [
              {
                reasoning: "First insoluble material (e.g. sand).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second insoluble material (e.g. oil or plastic).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "e.g. sand and oil",
          },
        },
        {
          id: "cips-u2-s5-so-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how you would test whether an unknown white powder is soluble in water. Include what you would observe for each result.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Testing solubility",
                statement: "Add to water and observe.",
              },
            ],
            steps: [
              {
                reasoning: "Add a spoonful of powder to a glass of water.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Stir gently and watch.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "If it disappears → soluble; if grains remain → insoluble.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add to water, stir; disappears=soluble, remains=insoluble",
          },
        },
        {
          id: "cips-u2-s5-so-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is soluble in water: cooking oil or salt?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Salt" },
              { id: "b", text: "Cooking oil" },
              { id: "c", text: "Both" },
              { id: "d", text: "Neither" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Soluble",
                statement: "Salt dissolves; oil does not.",
              },
            ],
            steps: [
              {
                reasoning: "Salt is soluble; oil is insoluble in water.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Salt",
          },
        },
        {
          id: "cips-u2-s5-so-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A solution is made with 3 spoonfuls of salt in water. If you use 5 spoonfuls instead, will it still dissolve? Assume the water amount is the same. Explain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solubility",
                statement: "Too much solute may not fully dissolve.",
              },
            ],
            steps: [
              {
                reasoning: "Maybe not all of it — too much salt for the water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Some grains may be left if the water cannot hold more salt.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Possibly not all — too much salt may not dissolve",
          },
        },
        {
          id: "cips-u2-s5-so-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why sand settles at the bottom of water while salt disappears, using the idea of particle size.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solubility",
                statement: "Small particles dissolve; large ones sink.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Salt breaks into tiny particles that mix with water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sand particles are too large and heavy to mix.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So sand sinks while salt dissolves.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Salt particles small enough to dissolve; sand too large",
          },
        },
        {
          id: "cips-u2-s5-so-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the liquid called after a soluble solid has dissolved in it?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A solid" },
              { id: "b", text: "A gas" },
              { id: "c", text: "A solution" },
              { id: "d", text: "A mixture" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Solution",
                statement: "Liquid after dissolving.",
              },
            ],
            steps: [
              {
                reasoning: "The liquid is called a solution.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "A solution",
          },
        },
        {
          id: "cips-u2-s5-so-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Define soluble and insoluble. (b) Give two soluble and two insoluble materials. (c) Describe how to test if a powder is soluble. (d) What do you observe if it is soluble? (e) What do you observe if it is insoluble? (f) Why does sand settle at the bottom? (g) Why does salt seem to disappear? (h) Design a fair test to compare the solubility of two different sugars.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solubility",
                statement: "Integrated Stage 5 solubility answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Soluble=dissolves; insoluble=does not dissolve.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) e.g. sugar/salt soluble; sand/oil insoluble.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(c) Add to water, stir, observe.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(d) It disappears — clear solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(e) Grains remain visible or it sinks.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(f) Sand particles too large/heavy to dissolve.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(g) Breaks into tiny invisible particles spread through water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) Same water amount/temperature, same stirring; only sugar type differs; time or observe which dissolves.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Definitions, examples, test, observations, sand sinking, salt dissolving, fair test.",
          },
        },
        {
          id: "cips-u2-s5-so-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows four powders tested in water. (a) Which powders are soluble? (b) Which are insoluble? (c) How could you recover a dissolved powder from the water?",
          figure: acctTable(
            ["Powder", "What happens in water"],
            [
              ["Powder A", "Disappears completely"],
              ["Powder B", "Disappears completely"],
              ["Powder C", "Settles at the bottom"],
              ["Powder D", "Forms a separate oily layer"],
            ],
            { caption: "Solubility test results for four powders." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Solubility",
                statement:
                  "Soluble materials dissolve in water; insoluble ones do not.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Powders A and B disappear — they dissolve, so they are soluble.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Powders C and D stay visible — they are insoluble.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Evaporate the water — the dissolved powder is left behind.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A and B soluble; C and D insoluble; evaporate the water to recover the powder",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cips-u2-s5-materials-notes",
      title: "Stage 5 materials — revision notes",
      summary: "Material properties, transparency, solubility.",
      sections: [
        {
          heading: "Properties",
          body: "Hardness, flexibility, transparency, conductivity. Choose materials for their properties.",
        },
        {
          heading: "Solubility",
          body: "Soluble dissolves in water; insoluble does not. Test by adding to water and stirring.",
        },
      ],
    },
  ],
};
