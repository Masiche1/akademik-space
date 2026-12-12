import type { Lesson } from "../../../types.ts";

export const lesson35: Lesson = {
  id: "mpk-u3-lesson-3-5",
  code: "3-5",
  title: "Add Within 10",
  goal: "I CAN add two numbers whose total is 10 or less.",
  standards: ["ELOF-PK.MATH.ADD.2"],
  vocabulary: [
    { term: "Within 10", definition: "Numbers up to 10." },
    { term: "Fact", definition: "A number fact you know by heart." },
    { term: "Sum", definition: "The answer to addition." },
    { term: "Make ten", definition: "Use 10 as a helper number." },
    { term: "Fluent", definition: "Answer quickly without counting all." },
    { term: "Strategy", definition: "A smart way to solve." },
  ],
  concepts: [
    {
      id: "mpk-u3-add-within-10",
      title: "Adding within 10",
      skill: "Recall and use addition facts with totals up to 10.",
      lesson: {
        sections: [
          {
            heading: "Know your facts",
            body: "Facts like 3 + 2 = 5, 4 + 4 = 8 should be quick. Practice them until you can say them without counting every time.",
            figure: {
              kind: "labeled",
              view: { width: 360, height: 120 },
              shapes: [
                { t: "circle", cx: 60, cy: 60, r: 16, fill: "url(#g-blue)" },
                { t: "circle", cx: 110, cy: 60, r: 16, fill: "url(#g-blue)" },
                { t: "circle", cx: 160, cy: 60, r: 16, fill: "url(#g-blue)" },
                { t: "circle", cx: 240, cy: 60, r: 16, fill: "url(#g-green)" },
                { t: "circle", cx: 290, cy: 60, r: 16, fill: "url(#g-green)" },
                { t: "circle", cx: 340, cy: 60, r: 16, fill: "url(#g-green)" },
                { t: "circle", cx: 390, cy: 60, r: 16, fill: "url(#g-green)" },
              ],
              labels: [
                { text: "3 + 4", at: [110, 20], anchor: "middle" },
                { text: "= 7", at: [225, 105], anchor: "middle" },
              ],
              caption: "The fact 3 + 4 = 7.",
            },
          },
          {
            heading: "Use strategies",
            body: "**Count on** from the bigger number, or **make ten**: for 8 + 2, you know 8 + 2 = 10. Strategies help when a fact is not automatic yet.",
          },
        ],
        keyFormulas: [
          { name: "Addition facts", statement: "a + b = sum where sum <= 10" },
          {
            name: "Count on",
            statement: "Start at bigger number, count up by smaller.",
          },
        ],
        workedExample: {
          problem: "Solve 6 + 3 using count on.",
          solution: "Start at 6, count on 3: 7, 8, 9. **6 + 3 = 9.**",
          figure: {
            kind: "labeled",
            view: { width: 420, height: 130 },
            shapes: [
              { t: "circle", cx: 45, cy: 60, r: 15, fill: "url(#g-blue)" },
              { t: "circle", cx: 90, cy: 60, r: 15, fill: "url(#g-blue)" },
              { t: "circle", cx: 135, cy: 60, r: 15, fill: "url(#g-blue)" },
              { t: "circle", cx: 180, cy: 60, r: 15, fill: "url(#g-blue)" },
              { t: "circle", cx: 225, cy: 60, r: 15, fill: "url(#g-blue)" },
              { t: "circle", cx: 270, cy: 60, r: 15, fill: "url(#g-blue)" },
              { t: "circle", cx: 345, cy: 60, r: 15, fill: "url(#g-green)" },
              { t: "circle", cx: 390, cy: 60, r: 15, fill: "url(#g-green)" },
              { t: "circle", cx: 435, cy: 60, r: 15, fill: "url(#g-green)" },
            ],
            labels: [
              { text: "6", at: [157, 20], anchor: "middle" },
              { text: "+ 3", at: [390, 20], anchor: "middle" },
              { text: "= 9", at: [240, 110], anchor: "middle" },
            ],
            caption: "Count on from 6: 7, 8, 9.",
          },
        },
      },
      questions: [
        {
          id: "mpk-u3-add-within-10-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 3 + 4?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 7,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count on from 3: 4, ..., 7. 3 + 4 = 7.",
              },
            ],
            steps: [
              {
                reasoning: "Count on from 3: 4, ..., 7. 3 + 4 = 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7$",
            commonErrors: ["Counts both numbers again instead of counting on."],
          },
        },
        {
          id: "mpk-u3-add-within-10-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 3 + 4?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "7",
              },
              {
                id: "b",
                text: "8",
              },
              {
                id: "c",
                text: "5",
              },
              {
                id: "d",
                text: "10",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Make a ten or count on: 3 + 4 = 7.",
              },
            ],
            steps: [
              {
                reasoning: "Make a ten or count on: 3 + 4 = 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**7**",
            commonErrors: ["Adds the digits instead of the quantities."],
          },
        },
        {
          id: "mpk-u3-add-within-10-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 5 + 3?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 8,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Count on from 5: 6, ..., 8. 5 + 3 = 8.",
              },
            ],
            steps: [
              {
                reasoning: "Count on from 5: 6, ..., 8. 5 + 3 = 8.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8$",
            commonErrors: ["Counts both numbers again instead of counting on."],
          },
        },
        {
          id: "mpk-u3-add-within-10-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "7 + 2 = ?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "8",
              },
              {
                id: "b",
                text: "9",
              },
              {
                id: "c",
                text: "10",
              },
              {
                id: "d",
                text: "5",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "7 + 2 = 9.",
              },
            ],
            steps: [
              {
                reasoning: "7 + 2 = 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**9**",
            commonErrors: ["Counts 7, 8 and stops."],
          },
        },
        {
          id: "mpk-u3-add-within-10-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "4 + 4 = ?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 8,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "4 + 4 = 8.",
              },
            ],
            steps: [
              {
                reasoning: "4 + 4 = 8.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8$",
            commonErrors: ["Says 9 or 7."],
          },
        },
        {
          id: "mpk-u3-add-within-10-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Solve 6 + 3 by counting on from 6.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sum",
                answer: 9,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Start at 6, count on 3: 7, 8, 9.",
              },
            ],
            steps: [
              {
                reasoning: "Start at 6, count on 3: 7, 8, 9.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "6 + 3 = 9.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: ["Counts both numbers from 1."],
          },
        },
        {
          id: "mpk-u3-add-within-10-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Within 10" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A number fact you know by heart.",
              },
              {
                id: "b",
                text: "Numbers up to 10.",
              },
              {
                id: "c",
                text: "The answer to addition.",
              },
              {
                id: "d",
                text: "Use 10 as a helper number.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Within 10" means Numbers up to 10.',
              },
            ],
            steps: [
              {
                reasoning: '"Within 10" means Numbers up to 10.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Within 10** = Numbers up to 10.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u3-add-within-10-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fact" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The answer to addition.",
              },
              {
                id: "b",
                text: "Use 10 as a helper number.",
              },
              {
                id: "c",
                text: "Answer quickly without counting all.",
              },
              {
                id: "d",
                text: "A number fact you know by heart.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fact" means A number fact you know by heart.',
              },
            ],
            steps: [
              {
                reasoning: '"Fact" means A number fact you know by heart.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fact** = A number fact you know by heart.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "mpk-u3-add-within-10-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The picture shows two groups of counters joined together. How many counters are there in all?",
          figure: {
            kind: "labeled",
            view: { width: 540, height: 130 },
            shapes: [
              { t: "circle", cx: 50, cy: 60, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 105, cy: 60, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 160, cy: 60, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 215, cy: 60, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 270, cy: 60, r: 16, fill: "url(#g-amber)" },
              { t: "circle", cx: 340, cy: 60, r: 16, fill: "url(#g-violet)" },
              { t: "circle", cx: 395, cy: 60, r: 16, fill: "url(#g-violet)" },
              { t: "circle", cx: 450, cy: 60, r: 16, fill: "url(#g-violet)" },
              { t: "circle", cx: 505, cy: 60, r: 16, fill: "url(#g-violet)" },
            ],
            labels: [
              { text: "5", at: [160, 20], anchor: "middle" },
              { text: "+ 4", at: [422, 20], anchor: "middle" },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "In all", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Join groups",
                statement: "5 + 4 = 9 in all.",
              },
            ],
            steps: [
              {
                reasoning: "Count all the counters: 5 + 4 = 9.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: [
              "Counts the two groups separately and gives two answers.",
            ],
          },
        },
        {
          id: "mpk-u3-add-within-10-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Look at the picture. What is the total number of dots?",
          figure: {
            kind: "labeled",
            view: { width: 500, height: 130 },
            shapes: [
              { t: "circle", cx: 55, cy: 60, r: 16, fill: "url(#g-green)" },
              { t: "circle", cx: 110, cy: 60, r: 16, fill: "url(#g-green)" },
              { t: "circle", cx: 190, cy: 60, r: 16, fill: "url(#g-cyan)" },
              { t: "circle", cx: 245, cy: 60, r: 16, fill: "url(#g-cyan)" },
              { t: "circle", cx: 300, cy: 60, r: 16, fill: "url(#g-cyan)" },
              { t: "circle", cx: 355, cy: 60, r: 16, fill: "url(#g-cyan)" },
              { t: "circle", cx: 410, cy: 60, r: 16, fill: "url(#g-cyan)" },
              { t: "circle", cx: 465, cy: 60, r: 16, fill: "url(#g-cyan)" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "8" },
              { id: "c", text: "9" },
              { id: "d", text: "10" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Add within 10",
                statement: "2 + 6 = 8 in all.",
              },
            ],
            steps: [
              {
                reasoning: "Count all the dots: 2 green plus 6 blue = 8.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**8**",
            commonErrors: ["Counts only one colour of dots."],
          },
        },
      ],
    },
  ],
};
