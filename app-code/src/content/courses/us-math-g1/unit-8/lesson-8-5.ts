import type { Lesson } from "../../../types.ts";

export const lesson85: Lesson = {
  id: "m1-u8-lesson-8-5",
  code: "8-5",
  title: "Grade 1 Final Review",
  goal: "I CAN use all Grade 1 math skills together.",
  standards: [
    "1.NBT.A.1",
    "1.NBT.C.4",
    "1.NBT.C.6",
    "1.MD.A.1",
    "1.MD.B.3",
    "1.G.A.1",
    "1.G.A.2",
    "1.OA.A.1",
  ],
  vocabulary: [
    { term: "Numbers", definition: "Count to 120." },
    { term: "Place value", definition: "Tens/ones." },
    { term: "Add/Subtract", definition: "Within 20/100." },
    { term: "Measure", definition: "Length/time/data." },
    { term: "Geometry", definition: "2D/3D shapes." },
    { term: "Word problems", definition: "Story problems." },
    { term: "Solve", definition: "Find answers." },
    { term: "Check", definition: "Verify." },
  ],
  concepts: [
    {
      id: "m1-u8-grade1-final",
      title: "Grade 1 final review",
      skill: "Combine all Grade 1 math skills.",
      lesson: {
        sections: [
          {
            heading: "All Grade 1 math",
            body: "Grade 1 covers **numbers** (count to 120, place value), **operations** (add/subtract within 20/100), **measurement** (length, time, data), and **geometry** (2D/3D shapes).",
          },
          {
            heading: "You are a Grade 1 math expert!",
            body: "You can count, add, subtract, measure, tell time, work with data, and identify shapes. These are the foundations for Grade 2!",
          },
        ],
        keyFormulas: [
          {
            name: "Grade 1 math",
            statement:
              "Numbers + operations + measurement + geometry = Grade 1 mastery.",
          },
        ],
        workedExample: {
          problem:
            "Show all skills: count by 10s, solve 45+38, measure an object, tell time, identify a shape.",
          solution: "All skills demonstrated = Grade 1 mastery.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Class survey",
                columns: ["Shape", "How many"],
                rows: [
                  ["Triangle", "3"],
                  ["Square", "2"],
                  ["Circle", "4"],
                  ["All", "9"],
                ],
                strongRows: [3],
              },
            ],
            caption: "Shapes in the class",
          },
        },
      },
      questions: [
        {
          id: "m1-u8-grade1-final-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Grade 1 math includes which topics?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only counting",
              },
              {
                id: "b",
                text: "numbers, operations, measurement, geometry",
              },
              {
                id: "c",
                text: "only adding",
              },
              {
                id: "d",
                text: "only shapes",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All Grade 1 topics.",
              },
            ],
            steps: [
              {
                reasoning: "All Grade 1 topics.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all topics**",
            commonErrors: ["Lists one topic."],
          },
        },
        {
          id: "m1-u8-grade1-final-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Show all your skills: count by 10s to 100, solve 36+47, measure an object, tell the time, and identify a 3D shape.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  [
                    "method",
                    "All Grade 1",
                    "Count + solve + measure + time + shape.",
                  ],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  [
                    "method",
                    "All Grade 1",
                    "Count + solve + measure + time + shape.",
                  ],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Demonstrates all skills.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: [
              "**e.g., '10,20,...,100; 83; pencil=5in; 2:30; cube'**",
            ],
          },
        },
        {
          id: "m1-u8-grade1-final-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $58 + 34$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 92,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "50+30=80, 8+4=12=1 ten+2, 80+10+2=92.",
              },
            ],
            steps: [
              {
                reasoning: "50+30=80, 8+4=12=1 ten+2, 80+10+2=92.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(92)**",
            commonErrors: ["Does not regroup."],
          },
        },
        {
          id: "m1-u8-grade1-final-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Numbers" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Tens/ones.",
              },
              {
                id: "b",
                text: "Count to 120.",
              },
              {
                id: "c",
                text: "Within 20/100.",
              },
              {
                id: "d",
                text: "Length/time/data.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Numbers" means Count to 120.',
              },
            ],
            steps: [
              {
                reasoning: '"Numbers" means Count to 120.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Numbers** = Count to 120.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u8-grade1-final-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Place value" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Within 20/100.",
              },
              {
                id: "b",
                text: "Length/time/data.",
              },
              {
                id: "c",
                text: "2D/3D shapes.",
              },
              {
                id: "d",
                text: "Tens/ones.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Place value" means Tens/ones.',
              },
            ],
            steps: [
              {
                reasoning: '"Place value" means Tens/ones.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Place value** = Tens/ones.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u8-grade1-final-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Add/Subtract" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Length/time/data.",
              },
              {
                id: "b",
                text: "Within 20/100.",
              },
              {
                id: "c",
                text: "2D/3D shapes.",
              },
              {
                id: "d",
                text: "Story problems.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Add/Subtract" means Within 20/100.',
              },
            ],
            steps: [
              {
                reasoning: '"Add/Subtract" means Within 20/100.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Add/Subtract** = Within 20/100.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u8-grade1-final-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Measure" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "2D/3D shapes.",
              },
              {
                id: "b",
                text: "Story problems.",
              },
              {
                id: "c",
                text: "Find answers.",
              },
              {
                id: "d",
                text: "Length/time/data.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Measure" means Length/time/data.',
              },
            ],
            steps: [
              {
                reasoning: '"Measure" means Length/time/data.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Measure** = Length/time/data.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u8-grade1-final-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Geometry" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Story problems.",
              },
              {
                id: "b",
                text: "2D/3D shapes.",
              },
              {
                id: "c",
                text: "Find answers.",
              },
              {
                id: "d",
                text: "Verify.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Geometry" means 2D/3D shapes.',
              },
            ],
            steps: [
              {
                reasoning: '"Geometry" means 2D/3D shapes.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Geometry** = 2D/3D shapes.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m1-u8-grade1-final-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The frog starts at 8, jumps forward 5, then jumps back 3. Where does it land?",
          figure: {
            kind: "geometry",
            view: {
              x: [3.5, 16.5],
              y: [-1.8, 1.8],
            },
            elements: [
              {
                t: "line",
                through: [
                  [4.2, 0],
                  [15.8, 0],
                ],
              },
              {
                t: "point",
                at: [8, 0],
                label: "8",
                labelOffset: [0, 0.85],
              },
              {
                t: "point",
                at: [13, 0],
                label: "13",
                labelOffset: [0, 0.85],
              },
              {
                t: "point",
                at: [10, 0],
                label: "10",
                labelOffset: [0, 0.85],
              },
              {
                t: "segment",
                from: [8, 0.95],
                to: [13, 0.95],
                arrow: true,
                dashed: true,
              },
              {
                t: "segment",
                from: [13, 0.95],
                to: [10, 0.95],
                arrow: true,
                dashed: true,
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "Lands on",
                answer: 10,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "8 + 5 = 13, then 13 - 3 = 10.",
              },
            ],
            steps: [
              {
                reasoning: "First jump: 8 + 5 = 13. Second jump: 13 - 3 = 10.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10$",
          },
        },
        {
          id: "m1-u8-grade1-final-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph shows favorite fruits. How many more children chose the most popular fruit than the least popular fruit?",
          figure: {
            kind: "labeled",
            view: {
              width: 260,
              height: 200,
            },
            shapes: [
              {
                t: "rect",
                x: 40,
                y: 92.85714285714286,
                w: 40,
                h: 57.14285714285714,
                rx: 3,
                fill: "#e05252",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 110,
                y: 50,
                w: 40,
                h: 100,
                rx: 3,
                fill: "#3e7cb1",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "rect",
                x: 180,
                y: 121.42857142857143,
                w: 40,
                h: 28.57142857142857,
                rx: 3,
                fill: "#4c9a5f",
                stroke: "#334155",
                strokeWidth: 1.5,
              },
              {
                t: "line",
                x1: 30,
                y1: 150,
                x2: 230,
                y2: 150,
                stroke: "#334155",
                strokeWidth: 2,
              },
            ],
            labels: [
              {
                text: "4",
                at: [60, 82.85714285714286],
                anchor: "middle",
              },
              {
                text: "Apple",
                at: [60, 168],
                anchor: "middle",
              },
              {
                text: "7",
                at: [130, 40],
                anchor: "middle",
              },
              {
                text: "Banana",
                at: [130, 168],
                anchor: "middle",
              },
              {
                text: "2",
                at: [200, 111.42857142857143],
                anchor: "middle",
              },
              {
                text: "Grape",
                at: [200, 168],
                anchor: "middle",
              },
            ],
            caption: "Each bar shows how many children.",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "More",
                answer: 5,
                unit: "children",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement:
                  "Most popular is banana (7) and least is grape (2); 7 - 2 = 5.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the tallest bar (7) and shortest bar (2). 7 - 2 = 5.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$ children",
          },
        },
      ],
    },
  ],
};
