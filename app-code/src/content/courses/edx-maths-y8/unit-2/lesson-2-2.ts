import type { Lesson } from "../../../types.ts";

export const lesson22: Lesson = {
  id: "edm8-u2-lesson-2-2",
  code: "2-2",
  title: "Equations and Inequalities",
  goal: "I CAN solve linear equations, form equations from contexts and show inequalities on a number line.",
  standards: ["Y8 Algebra"],
  vocabulary: [
    {
      term: "Equation",
      definition:
        "A statement that two expressions are equal, which is true only for particular values of the unknown.",
    },
    {
      term: "Inverse operation",
      definition:
        "An operation that undoes another, such as subtraction undoing addition.",
    },
    {
      term: "Solution",
      definition:
        "A value of the unknown that makes an equation or inequality true.",
    },
    {
      term: "Inequality",
      definition:
        "A statement comparing two values using $<$, $>$, $\\le$ or $\\ge$.",
    },
    {
      term: "Integer solution",
      definition: "A whole-number value that satisfies an inequality.",
    },
  ],
  concepts: [
    {
      id: "edm8-u2-linear-equations",
      title: "Solving linear equations",
      skill: "Solve linear equations with brackets and unknowns on both sides.",
      lesson: {
        sections: [
          {
            heading: "Balancing",
            body: "Whatever you do to one side of an equation you must do to the other. Use inverse operations to isolate the unknown. For $3x-5=10$: add 5 to get $3x=15$, then divide by 3 to get $x=5$.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-1.5, 5] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [-4.5, 3.5], to: [4.5, 3.5] },
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [1.4, 3.5],
                    [2.8, 0],
                  ],
                  fill: "url(#g-amber)",
                },
                { t: "segment", from: [-4.5, 3.5], to: [-4.5, 2] },
                { t: "segment", from: [-4.5, 2], to: [-3, 2] },
                { t: "segment", from: [-3, 2], to: [-3.5, 1.2] },
                { t: "segment", from: [-3, 2], to: [-4, 1.2] },
                { t: "segment", from: [4.5, 3.5], to: [4.5, 2] },
                { t: "segment", from: [4.5, 2], to: [3, 2] },
                { t: "segment", from: [3, 2], to: [3.5, 1.2] },
                { t: "segment", from: [3, 2], to: [4, 1.2] },
                {
                  t: "label",
                  at: [-3.8, 2.6],
                  text: "$3x-5$",
                  anchor: "middle",
                },
                { t: "label", at: [3.8, 2.6], text: "$10$", anchor: "middle" },
                {
                  t: "label",
                  at: [1.4, -0.7],
                  text: "balance",
                  anchor: "middle",
                },
              ],
              caption:
                "An equation is a balance: both sides must stay equal, so do the same to each side.",
            },
          },
          {
            heading: "Brackets and unknowns on both sides",
            body: "Expand any brackets first. Then collect the $x$ terms on one side (move the smaller $x$ term) and the numbers on the other. For $3(2x-1)=4x+9$: $6x-3=4x+9$, so $2x=12$ and $x=6$. Check by substituting back into both sides.",
          },
        ],
        keyFormulas: [
          {
            name: "Balance rule",
            statement: "Do the same to both sides of the equation.",
          },
        ],
        workedExample: {
          problem: "Solve $5x-7=2x+11$.",
          solution:
            "Subtract $2x$: $3x-7=11$. Add 7: $3x=18$. Divide by 3: $x=6$. Check: $30-7=23$ and $12+11=23$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Solving $5x-7=2x+11$",
                columns: ["Step", "Equation", "Operation"],
                rows: [
                  ["Start", "$5x-7=2x+11$", ""],
                  ["Collect $x$ terms", "$3x-7=11$", "subtract $2x$"],
                  ["Collect numbers", "$3x=18$", "add 7"],
                  ["Solve", "$x=6$", "divide by 3"],
                ],
                strongRows: [3],
              },
            ],
            caption: "Check: $5(6)-7=23$ and $2(6)+11=23$ ✓.",
          },
        },
      },
      questions: [
        {
          id: "edm8-u2-linear-equations-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Solve $3x-5=10$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\frac{5}{3}$" },
              { id: "b", text: "$x=3$" },
              { id: "c", text: "$x=5$" },
              { id: "d", text: "$x=15$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse operations",
                statement:
                  "Undo addition and subtraction before multiplication and division.",
              },
            ],
            steps: [
              {
                reasoning: "Add 5 to both sides, then divide by 3.",
                working: "3x=15,\\quad x=5",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $x=5$",
            commonErrors: [
              "Forgetting to divide by 3 (giving 15).",
              "Subtracting 5 instead of adding it (giving $\\frac{5}{3}$).",
            ],
          },
        },
        {
          id: "edm8-u2-linear-equations-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Solve $4(x-3)=20$.",
          response: { type: "numeric", parts: [{ label: "x", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse operations",
                statement: "Divide both sides by 4, or expand first.",
              },
            ],
            steps: [
              {
                reasoning: "Divide both sides by 4 (or expand to $4x-12=20$).",
                working: "x-3=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add 3 to both sides.",
                working: "x=8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=8$",
            commonErrors: [
              "Expanding to $4x-3=20$.",
              "Subtracting 3 instead of adding.",
            ],
          },
        },
        {
          id: "edm8-u2-linear-equations-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Solve $3(2x-1)=4x+9$.",
          response: { type: "numeric", parts: [{ label: "x", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Balance rule",
                statement: "Do the same to both sides of the equation.",
              },
            ],
            steps: [
              {
                reasoning: "Expand the bracket.",
                working: "6x-3=4x+9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Collect $x$ terms on one side and numbers on the other.",
                working: "2x=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 2. Check: $3(11)=33$ and $24+9=33$.",
                working: "x=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=6$",
            commonErrors: [
              "Expanding to $6x-1$.",
              "Moving $4x$ across without changing its sign.",
            ],
          },
        },
        {
          id: "edm8-u2-linear-equations-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Solve each equation, showing every step of your working.",
          parts: [
            { label: "a", prompt: "Solve $7x-4=17$.", marks: 2 },
            { label: "b", prompt: "Solve $3(x+2)=2x+11$.", marks: 2 },
            { label: "c", prompt: "Solve $\\frac{2x+1}{3}=5$.", marks: 2 },
            {
              label: "d",
              prompt: "Explain why the equation $4x-3=4x+5$ has no solution.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) x", answer: 3 },
              { label: "(b) x", answer: 5 },
              { label: "(c) x", answer: 7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Balance rule",
                statement: "Do the same to both sides of the equation.",
              },
              {
                kind: "principle",
                name: "Inconsistent equation",
                statement:
                  "If an equation reduces to a false statement such as $0=8$, no value of $x$ satisfies it.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add 4 to both sides.",
                working: "7x=21",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Divide by 7.",
                working: "x=3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Expand the bracket and subtract $2x$ from both sides.",
                working: "3x+6=2x+11\\;\\Rightarrow\\;x+6=11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Subtract 6. Check: $3(7)=21$ and $10+11=21$.",
                working: "x=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Multiply both sides by 3, then subtract 1.",
                working: "2x+1=15\\;\\Rightarrow\\;2x=14",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Divide by 2.",
                working: "x=7",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Subtract $4x$ from both sides; the $x$ terms cancel.",
                working: "-3=5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "This is never true, so no value of $x$ works. (The left side is always 8 less than the right side.)",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $x=3$ (b) $x=5$ (c) $x=7$ (d) Subtracting $4x$ leaves $-3=5$, which is false, so there is no solution.",
            commonErrors: [
              "Dividing only the first term by 3 in (c).",
              "Claiming $x=0$ is a solution in (d).",
            ],
          },
        },
        {
          id: "edm8-u2-linear-equations-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The balance is level. What is the value of $x$?",
          figure: {
            kind: "geometry",
            view: { x: [-6, 6], y: [-1.5, 5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-4.5, 3.5], to: [4.5, 3.5] },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [1.4, 3.5],
                  [2.8, 0],
                ],
                fill: "url(#g-amber)",
              },
              { t: "segment", from: [-4.5, 3.5], to: [-4.5, 2] },
              { t: "segment", from: [-4.5, 2], to: [-3, 2] },
              { t: "segment", from: [-3, 2], to: [-3.5, 1.2] },
              { t: "segment", from: [-3, 2], to: [-4, 1.2] },
              { t: "segment", from: [4.5, 3.5], to: [4.5, 2] },
              { t: "segment", from: [4.5, 2], to: [3, 2] },
              { t: "segment", from: [3, 2], to: [3.5, 1.2] },
              { t: "segment", from: [3, 2], to: [4, 1.2] },
              { t: "label", at: [-3.8, 2.6], text: "$3x$", anchor: "middle" },
              { t: "label", at: [3.8, 2.6], text: "$12$", anchor: "middle" },
            ],
            caption: "A level balance means the two sides are equal: $3x=12$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=3$" },
              { id: "b", text: "$x=4$" },
              { id: "c", text: "$x=9$" },
              { id: "d", text: "$x=36$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Balance rule",
                statement:
                  "A level balance means both sides are equal; divide both sides by 3.",
              },
            ],
            steps: [
              {
                reasoning: "$3x=12$, so divide both sides by 3.",
                working: "x=12\\div3=4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $x=4$",
            commonErrors: [
              "Multiplying 12 by 3 to get 36.",
              "Subtracting 3 from 12 to get 9.",
            ],
          },
        },
        {
          id: "edm8-u2-linear-equations-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the values of the left and right sides of $3x-5=10$ for different values of $x$. For which value of $x$ are the two sides equal?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Testing $3x-5=10$",
                columns: ["$x$", "$3x-5$", "$10$"],
                rows: [
                  ["$3$", "$4$", "$10$"],
                  ["$4$", "$7$", "$10$"],
                  ["$5$", "$10$", "$10$"],
                  ["$6$", "$13$", "$10$"],
                ],
                strongRows: [2],
              },
            ],
            caption: "The solution is the value of $x$ where both sides match.",
          },
          response: { type: "numeric", parts: [{ label: "x", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solution of an equation",
                statement: "The solution makes both sides equal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read down the table to find where $3x-5$ equals 10.",
                working: "x=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Confirm by solving: $3x=15$, so $x=5$.",
                working: "x=5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=5$",
            commonErrors: [
              "Choosing $x=4$ because $3\\times4-5=7$ is 'close'.",
            ],
          },
        },
      ],
    },
    {
      id: "edm8-u2-forming-inequalities",
      title: "Forming equations and inequalities",
      skill:
        "Form and solve equations from contexts, and solve and represent inequalities on a number line.",
      lesson: {
        sections: [
          {
            heading: "Forming equations",
            body: "Let a letter stand for the unknown, write expressions for each quantity, then set up an equation. For a triangle with sides $x$, $x+3$ and $2x-1$ and perimeter 30 cm: $x+(x+3)+(2x-1)=30$, so $4x+2=30$ and $x=7$.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 12], y: [-2, 5.5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [7, 0],
                    [2.8, 4.5],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "label",
                  at: [3.5, -0.7],
                  text: "$x+3$",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [0.7, 2.1],
                  text: "$2x-1$",
                  anchor: "middle",
                },
                { t: "label", at: [5.4, 2.1], text: "$x$", anchor: "middle" },
                {
                  t: "label",
                  at: [4.8, 5.2],
                  text: "perimeter $=30$ cm",
                  anchor: "middle",
                },
              ],
              caption: "The perimeter equation is $x+(x+3)+(2x-1)=30$.",
            },
          },
          {
            heading: "Inequalities and the number line",
            body: "Solve inequalities like equations. Show the answer on a number line: an **open** circle for $<$ or $>$ (the value is not included) and a **closed** circle for $\\le$ or $\\ge$ (the value is included). The arrow points to the values that work. For $2x+3<11$, $x<4$, and the largest integer solution is 3.",
          },
        ],
        keyFormulas: [
          {
            name: "Inequality symbols",
            statement:
              "$<$ less than, $>$ greater than, $\\le$ less than or equal to, $\\ge$ greater than or equal to",
          },
        ],
        workedExample: {
          problem:
            "Solve $2x+3<11$ and write the largest integer that satisfies it.",
          solution: "$2x<8$, so $x<4$. The largest integer less than 4 is 3.",
          figure: {
            kind: "geometry",
            view: { x: [-2, 7], y: [-1.5, 3] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [-1.5, 0],
                  [6.5, 0],
                ],
              },
              ...[0, 1, 2, 3, 4, 5, 6].map((n) => ({
                t: "label" as const,
                at: [n, 0],
                text: `${n}`,
                offset: [0, -0.7] as [number, number],
              })),
              { t: "circle", center: [4, 0], r: 0.22 },
              { t: "segment", from: [4, 0.25], to: [-1, 0.25], arrow: true },
              { t: "label", at: [2.5, 1.2], text: "$x<4$", anchor: "middle" },
              {
                t: "label",
                at: [2.5, 1.9],
                text: "integers $\\ldots,1,2,3$",
                anchor: "middle",
              },
            ],
            caption:
              "Open circle at 4 (not included); arrow points to all smaller values.",
          },
        },
      },
      questions: [
        {
          id: "edm8-u2-forming-inequalities-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A number line has a closed circle at 3 with an arrow pointing to the left. Which inequality does it show?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x\\ge3$" },
              { id: "b", text: "$x<3$" },
              { id: "c", text: "$x\\le3$" },
              { id: "d", text: "$x>3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Number line notation",
                statement:
                  "A closed circle means the value is included; an arrow to the left means smaller values.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The closed circle includes 3 and the arrow points to values less than 3.",
                working: "x\\le3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $x\\le3$",
            commonErrors: [
              "Using an open circle's meaning ($x<3$).",
              "Reading the arrow direction the wrong way.",
            ],
          },
        },
        {
          id: "edm8-u2-forming-inequalities-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Solve $2x+3<11$. Write down the largest integer value of $x$ that satisfies the inequality.",
          response: {
            type: "numeric",
            parts: [{ label: "Largest integer", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solving inequalities",
                statement:
                  "Solve as for an equation: do the same to both sides.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract 3, then divide by 2.",
                working: "2x<8\\;\\Rightarrow\\;x<4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$x$ must be strictly less than 4, so 4 is not included.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x<4$; the largest integer is $3$",
            commonErrors: ["Giving 4, forgetting the inequality is strict."],
          },
        },
        {
          id: "edm8-u2-forming-inequalities-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The sides of a triangle are $x$ cm, $(x+3)$ cm and $(2x-1)$ cm. The perimeter is 30 cm. Work out the value of $x$.",
          response: { type: "numeric", parts: [{ label: "x", answer: 7 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter",
                statement: "The perimeter is the sum of the side lengths.",
              },
            ],
            steps: [
              {
                reasoning: "Form the equation from the perimeter.",
                working: "x+(x+3)+(2x-1)=30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collect like terms.",
                working: "4x+2=30\\;\\Rightarrow\\;4x=28",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 4. Check: $7+10+13=30$.",
                working: "x=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=7$",
            commonErrors: [
              "Adding $3-1$ wrongly to get $4x+4$.",
              "Dividing 30 by 4 without subtracting 2.",
            ],
          },
        },
        {
          id: "edm8-u2-forming-inequalities-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "The integer $n$ satisfies both $3n-2>10$ and $2n+5\\le17$.",
          parts: [
            { label: "a", prompt: "Solve the inequality $3n-2>10$.", marks: 2 },
            {
              label: "b",
              prompt: "Solve the inequality $2n+5\\le17$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write down all the integer values of $n$ that satisfy both inequalities.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Describe how you would show the combined solution on a number line.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(c) First integer", answer: 5 },
              { label: "(c) Second integer", answer: 6 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solving inequalities",
                statement:
                  "Solve as for an equation: do the same to both sides.",
              },
              {
                kind: "definition",
                name: "Number line notation",
                statement:
                  "Open circle for $<$ and $>$; closed circle for $\\le$ and $\\ge$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add 2 to both sides.",
                working: "3n>12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Divide by 3.",
                working: "n>4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Subtract 5 from both sides.",
                working: "2n\\le12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Divide by 2.",
                working: "n\\le6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Combine: $4<n\\le6$. The integers greater than 4 and at most 6 are 5 and 6.",
                working: "4<n\\le6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "List the integers.",
                working: "5,\\;6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Draw an open circle at 4 (4 is not included) and a closed circle at 6 (6 is included).",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Join the two circles with a line to show all values between them.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) $n>4$ (b) $n\\le6$ (c) $5$ and $6$ (d) Open circle at 4, closed circle at 6, joined by a line.",
            commonErrors: [
              "Including 4 in the list of integers.",
              "Leaving out 6 because the inequality looks 'less than'.",
            ],
            examinerNote: "(c) ft from (a) and (b).",
          },
        },
        {
          id: "edm8-u2-forming-inequalities-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The number line shows the solution of an inequality. Which inequality is shown?",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-1.5, 3] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [-4.5, 0],
                  [4.5, 0],
                ],
              },
              ...[-4, -2, 0, 2, 4].map((n) => ({
                t: "label" as const,
                at: [n, 0],
                text: `${n}`,
                offset: [0, -0.7] as [number, number],
              })),
              { t: "circle", center: [-2, 0], r: 0.25, fill: "url(#g-blue)" },
              { t: "segment", from: [-2, 0.3], to: [-4.2, 0.3], arrow: true },
              { t: "label", at: [-3, 1.4], text: "solution", anchor: "middle" },
            ],
            caption:
              "Filled (closed) circle at $-2$ means $-2$ is included; arrow points to smaller values.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x<-2$" },
              { id: "b", text: "$x\\le-2$" },
              { id: "c", text: "$x>-2$" },
              { id: "d", text: "$x\\ge-2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Number line notation",
                statement:
                  "Closed circle means the boundary value is included; arrow left means smaller values.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The filled circle at $-2$ includes $-2$, and the arrow points to values less than $-2$.",
                working: "x\\le-2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $x\\le-2$",
            commonErrors: [
              "Choosing (a) — an open circle would be needed for strict $<$.",
              "Reading the arrow as pointing right.",
            ],
          },
        },
        {
          id: "edm8-u2-forming-inequalities-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The number line shows all the integer solutions of $4x-3\\le9$. What is the largest integer value of $x$ that satisfies the inequality?",
          figure: {
            kind: "geometry",
            view: { x: [-2, 6], y: [-1.5, 3] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [-1.5, 0],
                  [5.5, 0],
                ],
              },
              ...[0, 1, 2, 3, 4, 5].map((n) => ({
                t: "label" as const,
                at: [n, 0],
                text: `${n}`,
                offset: [0, -0.7] as [number, number],
              })),
              { t: "circle", center: [3, 0], r: 0.25, fill: "url(#g-blue)" },
              { t: "segment", from: [3, 0.3], to: [-1.2, 0.3], arrow: true },
              { t: "label", at: [1, 1.4], text: "$x\\le3$", anchor: "middle" },
            ],
            caption:
              "The shaded solutions are all integers up to and including the closed circle.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Largest integer", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solving inequalities",
                statement:
                  "Solve as for an equation; closed circle includes the boundary.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Solve: $4x\\le12$, so $x\\le3$. The largest integer satisfying this is 3.",
                working: "x\\le3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Read the closed circle at 3 on the number line — 3 is included.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: [
              "Giving 4 — the boundary is at 3, not 4.",
              "Giving 2, treating the circle as open.",
            ],
          },
        },
      ],
    },
  ],
};
