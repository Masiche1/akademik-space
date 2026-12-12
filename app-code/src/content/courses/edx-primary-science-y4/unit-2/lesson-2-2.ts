import type { Lesson } from "../../../types.ts";
import { acctTable, dataGraph, particleFigure, plantFigure } from "../figures.ts";

export const lesson212: Lesson = {
  id: "edps4-u2-lesson-2-2",
  code: "2-2",
  title: "Skeleton, Muscles and Movement",
  goal: "I CAN describe how the skeleton and muscles enable movement.",
  standards: ["Year 4 Science: Movement"],
  vocabulary: [
    { term: "Ligament", definition: "Tissue connecting bones at joints." },
    { term: "Tendon", definition: "Tissue connecting muscle to bone." },
    {
      term: "Voluntary/involuntary",
      definition: "Controlled / automatic movement.",
    },
    { term: "Antagonistic pair", definition: "Two muscles working together." },
  ],
  concepts: [
    {
      id: "edps4-u2-movement",
      title: "How movement works",
      skill: "Explain the roles of bones, joints, muscles and tendons.",
      lesson: {
        sections: [
          {
            heading: "Movement system",
            body: "**Bones** provide framework; **joints** allow movement; **muscles** pull on bones via **tendons**; **ligaments** hold bones together at joints; **cartilage** cushions. Muscles work in **antagonistic pairs** — one contracts while other relaxes.",
            figure: plantFigure({ caption: "Movement system" }),
          },
          {
            heading: "Joint types",
            body: "**Ball and socket** (hip/shoulder — all directions), **hinge** (elbow/knee — one direction), **pivot** (neck — rotation), **gliding** (wrist — sliding), **saddle** (thumb — two directions).",
            figure: acctTable(["Key point"], [["Ball and socket (hip/shoulder — all directions), hinge (elbow/knee — one direct…"]], { caption: "Joint types" }),
          },
        ],
        keyFormulas: [
          { name: "Tendon", statement: "Muscle to bone" },
          { name: "Ligament", statement: "Bone to bone" },
          { name: "Antagonistic pair", statement: "Contract + relax" },
        ],
        workedExample: {
          problem: "What connects muscle to bone?",
          solution: "Tendon.",
          figure: acctTable(["Key point"], [["What connects muscle to bone?"]], { caption: "What connects muscle to bone?" }),
        },
      },
      questions: [
        {
          id: "edps4-u2-mv-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What connects muscle to bone?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tendon" },
              { id: "b", text: "Ligament" },
              { id: "c", text: "Cartilage" },
              { id: "d", text: "Joint" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tendon",
                statement: "Muscle to bone.",
              },
            ],
            steps: [{ reasoning: "Tendon connects.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Tendon",
            commonErrors: ["Confused with ligament."],
          },
        },
        {
          id: "edps4-u2-mv-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is an antagonistic muscle pair?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Two muscles pushing" },
              { id: "b", text: "One contracts while other relaxes" },
              { id: "c", text: "Muscles in pairs of legs" },
              { id: "d", text: "Muscles that never work" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Antagonistic pair",
                statement: "Contract + relax.",
              },
            ],
            steps: [
              { reasoning: "Recall definition.", marks: 1, markCode: "M" },
              { reasoning: "Answer: contract+relax.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(b)** One contracts while other relaxes",
            commonErrors: ["Wrong definition."],
          },
        },
        {
          id: "edps4-u2-mv-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Match: tendon, ligament, cartilage to their roles.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Connective tissues",
                statement:
                  "Tendon=muscle-bone; ligament=bone-bone; cartilage=cushion.",
              },
            ],
            steps: [
              { reasoning: "Tendon correct.", marks: 1, markCode: "A" },
              { reasoning: "Ligament correct.", marks: 1, markCode: "A" },
              { reasoning: "Cartilage correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Tendon: muscle→bone; ligament: bone→bone; cartilage: cushions joints",
            commonErrors: ["Mismatched."],
          },
        },
        {
          id: "edps4-u2-mv-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why you can't bend your elbow in both directions with one muscle.",
          parts: [
            { label: "a", prompt: "Muscle action", marks: 1 },
            { label: "b", prompt: "Pair needed", marks: 1 },
            { label: "c", prompt: "Why pairs", marks: 1 },
            { label: "d", prompt: "Full explanation", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Muscle pairs",
                statement: "Muscles only pull — need pair for both directions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Pull explained.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Pair identified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Need explained.",
                marks: 1,
                markCode: "A",
              },
              { part: "d", reasoning: "Coherent.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "Muscles only pull; biceps pulls arm up while triceps relaxes, then triceps pulls down while biceps relaxes",
            commonErrors: ["No pair explanation."],
          },
        },
      ],
    },
    {
      id: "edps4-u2-skeleton",
      title: "The skeleton's functions",
      skill: "Describe all functions of the skeleton and bone structure.",
      lesson: {
        sections: [
          {
            heading: "Skeleton functions",
            body: "**Support** (framework), **protect** (skull→brain, ribs→heart/lungs, spine→spinal cord), **movement** (with muscles), **blood cell production** (bone marrow), **mineral storage** (calcium, phosphorus).",
            figure: acctTable(["Key point"], [["Support (framework), protect (skull→brain, ribs→heart/lungs, spine→spinal cord)…"]], { caption: "Skeleton functions" }),
          },
          {
            heading: "Bone structure",
            body: "Bones are living tissue — **compact bone** outer layer, **spongy bone** inner (lightweight), **bone marrow** inside (makes blood cells), covered by **periosteum**. Bones are strong but lightweight.",
            figure: particleFigure("solid", { caption: "Bone structure" }),
          },
        ],
        keyFormulas: [
          { name: "Bone marrow", statement: "Makes blood cells" },
          { name: "Compact bone", statement: "Hard outer layer" },
          { name: "Spongy bone", statement: "Lightweight inner" },
        ],
        workedExample: {
          problem: "Where are blood cells made?",
          solution: "Bone marrow inside bones.",
          figure: acctTable(["Key point"], [["Bone marrow inside bones."]], { caption: "Where are blood cells made?" }),
        },
      },
      questions: [
        {
          id: "edps4-u2-sk-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where are blood cells made?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Liver" },
              { id: "b", text: "Muscles" },
              { id: "c", text: "Bone marrow" },
              { id: "d", text: "Heart" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Bone marrow",
                statement: "Makes blood cells.",
              },
            ],
            steps: [
              { reasoning: "Bone marrow makes.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(c)** Bone marrow",
            commonErrors: ["Wrong organ."],
          },
        },
        {
          id: "edps4-u2-sk-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two bones that protect organs.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pelvis and spine" },
              { id: "b", text: "Tibia and fibula" },
              { id: "c", text: "Skull and ribs" },
              { id: "d", text: "Femur and humerus" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Protection",
                statement: "Skull→brain; ribs→heart/lungs.",
              },
            ],
            steps: [
              {
                reasoning: "Identify protective bones.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: skull+ribs.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "**(c)** Skull and ribs",
            commonErrors: ["Limb bones chosen."],
          },
        },
        {
          id: "edps4-u2-sk-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "List four functions of the skeleton.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Skeleton functions",
                statement: "Support, protect, move, blood cells, minerals.",
              },
            ],
            steps: [
              { reasoning: "Function 1-2.", marks: 1, markCode: "A" },
              { reasoning: "Function 3-4.", marks: 1, markCode: "A" },
              { reasoning: "All four.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Support, protect organs, enable movement, produce blood cells (also store minerals)",
            commonErrors: ["Fewer than four."],
          },
        },
        {
          id: "edps4-u2-sk-q4",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how bone structure makes bones both strong and lightweight.",
          parts: [
            { label: "a", prompt: "Compact bone", marks: 1 },
            { label: "b", prompt: "Spongy bone", marks: 1 },
            { label: "c", prompt: "Combined effect", marks: 1 },
            { label: "d", prompt: "Full explanation", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Bone structure",
                statement: "Compact=strong; spongy=lightweight.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Compact described.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Spongy described.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Effect explained.",
                marks: 1,
                markCode: "A",
              },
              { part: "d", reasoning: "Coherent.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "Hard compact outer layer gives strength; honeycombed spongy inner reduces weight while keeping structure",
            commonErrors: ["No structure link."],
          },
        },
        {
          id: "edps4-u2-sk-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows a line graph of readings recorded in five trials. Describe the overall trend in the data and suggest one reason that could explain it.",
          figure: dataGraph(
            [[1, 2], [2, 4], [3, 5], [4, 7], [5, 9]],
            {
              x: [0, 6],
              y: [0, 10],
              label: "readings",
              caption: "Skeleton, Muscles and Movement — trial measurements.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reading a line graph",
                statement: "A line graph shows how a measured quantity changes; describe the overall trend before interpreting what it means.",
              },
            ],
            steps: [
              { reasoning: "Reads individual values from the graph correctly (e.g. about 2 at trial 1 and 9 at trial 5)", marks: 1, markCode: "B" },
              { reasoning: "Identifies the overall upward trend across the five trials", marks: 1, markCode: "B" },
              { reasoning: "Describes the pattern precisely as an increase/steady rise rather than listing every point", marks: 1, markCode: "B" },
              { reasoning: "Suggests a plausible explanation that links to the increasing pattern", marks: 1, markCode: "R" },
            ],
            finalAnswer: "The readings rise steadily from about 2 to 9 across the five trials, so the measured quantity increases over the trials.",
            commonErrors: [
              "Listing each point instead of describing the overall trend.",
              "Suggesting an explanation that is not linked to the increasing pattern.",
            ],
            examinerNote: "B marks for reading the trend; R mark for a plausible linked explanation.",
          },
        },
      ],
    },
  ],
};
