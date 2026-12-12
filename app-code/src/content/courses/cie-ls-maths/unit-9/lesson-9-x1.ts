import type { Lesson } from "../../../types.ts";

export const exam91: Lesson = {
  id: "cilm-u9-exam1",
  code: "9-X1",
  title: "Exam Practice 1: Problem Solving and Review",
  goal: "I CAN answer problem solving and review exam-style questions under timed conditions.",
  standards: ["0862: Problem Solving and Review"],

  vocabulary: [
    {
      term: "Place value",
      definition: "The value of a digit depends on its position in the number.",
    },
    {
      term: "Perimeter",
      definition: "The total distance around the edge of a shape.",
    },
    {
      term: "Mean",
      definition: "The average: sum of values divided by how many there are.",
    },
  ],
  concepts: [
    {
      id: "cilm-u9-exam1-concept",
      title: "Problem Solving and Review — exam practice",
      skill:
        "Apply problem solving and review techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on problem solving and review. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "process",
              layout: "row",
              loop: true,
              stages: [
                {
                  title: "Read",
                  detail: "Underline the question",
                  icon: "book-open",
                },
                { title: "Plan", detail: "Pick techniques", icon: "compass" },
                {
                  title: "Calculate",
                  detail: "Show working",
                  icon: "calculator",
                },
                {
                  title: "Check",
                  detail: "Units & estimate",
                  icon: "check-circle",
                },
              ],
              caption: "Mixed-topic questions reward a systematic approach.",
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u9-x1-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows a multi-step calculation for the cost of $35$ books at $\\pounds12$ each with a $10\\%$ discount. Work out the final cost.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Book order",
                columns: ["Step", "Calculation", "Value"],
                rows: [
                  ["Total before discount", "$35 \\times 12$", "$\\pounds420$"],
                  ["Discount $10\\%$", "$420 \\times 0.10$", "$\\pounds42$"],
                  ["Final cost", "$420 - 42$", "?"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "cost (£)", answer: 378 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Multi-step problem",
                statement: "Total $-$ discount $=$ final cost.",
              },
            ],
            steps: [
              {
                reasoning: "$420 - 42 = \\pounds378$.",
                working: "378",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check: $378$ is $90\\%$ of $420$ ✓.",
                working: "check",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final cost $\\pounds378$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\pounds378$",
            commonErrors: [
              "Applying the discount to $35$ instead of $\\pounds420$.",
            ],
          },
        },
        {
          id: "cilm-u9-x1-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows a sequence and asks for the $n$th term rule. What is the $10$th term?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Sequence",
                columns: ["Term", "$a_1$", "$a_2$", "$a_3$", "$a_4$"],
                rows: [["Value", "$7$", "$11$", "$15$", "$19$"]],
              },
            ],
            caption: "Common difference $d = 4$; $a_n = 4n + 3$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$a_{10}$", answer: 43 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arithmetic nth term",
                statement: "$a_{10} = 7 + 9 \\times 4 = 43$.",
              },
            ],
            steps: [
              {
                reasoning: "$a_{10} = 7 + (10-1) \\times 4 = 7 + 36 = 43$.",
                working: "43",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $43$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$43$",
            commonErrors: ["Using $n=10$ multiplier on $a_1$ wrongly."],
          },
        },
        {
          id: "cilm-u9-x1-q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A train travels 300 km at an average speed of 50 km/h. Work out the time taken, in hours.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$t=d/s$",
              },
            ],
            steps: [
              {
                reasoning: "Time = distance / speed.",
                working: "300/50",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 hours",
          },
        },
        {
          id: "cilm-u9-x1-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A bag contains 19 counters: 18 are red and 1 are blue. One counter is picked at random. Work out the probability that it is blue. Give your answer as a fraction in its lowest terms.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 0.05263157894736842,
                tolerance: 0.0001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement:
                  "$P(\\text{event})=\\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$",
              },
            ],
            steps: [
              {
                reasoning: "Probability = favourable / total, then simplify.",
                working: "1/19",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1/19",
          },
        },
        {
          id: "cilm-u9-x1-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "The following numbers are the scores in a game: 2, 6, 8, 14, 15, 20, 29.\n\n(a) Work out the mean score.\n(b) Work out the range.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a)", answer: 13.428571428571429 },
              { label: "(b)", answer: 27 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Averages",
                statement:
                  "Mean = sum/count; range = max - min; median = middle value.",
              },
            ],
            steps: [
              {
                reasoning: "Add all values and divide by the count.",
                working: "94/7",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the smallest from the largest.",
                working: "29-2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 13.43 (b) 27",
          },
        },
        {
          id: "cilm-u9-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In $4\\,305$, what is the value of the digit 3?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "30" },
              { id: "c", text: "3\\,000" },
              { id: "d", text: "300" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Place value",
                statement: "Each position has a different value.",
              },
            ],
            steps: [
              {
                reasoning: "The 3 is in the tens place.",
                working: "30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(b) 30",
          },
        },
        {
          id: "cilm-u9-x1-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "A cyclist travels $54$ km in $3$ hours. Work out the average speed in km/h.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 18, unit: "km/h" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Speed", statement: "$v=d/t$" },
            ],
            steps: [
              {
                reasoning: "Speed = distance / time.",
                working: "54/3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "18 km/h",
          },
        },
        {
          id: "cilm-u9-x1-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain how to find the median of $12, 4, 9, 7, 15$ and state its value.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement: "Order the data, then choose the middle value.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ordered values are $4,7,9,12,15$; the middle value is $9$.",
                working: "9",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Median is $9$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Order first; median = 9",
          },
        },
        {
          id: "cilm-u9-x1-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Angles on a straight line add up to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$270^{\\circ}$" },
              { id: "b", text: "$360^{\\circ}$" },
              { id: "c", text: "$90^{\\circ}$" },
              { id: "d", text: "$180^{\\circ}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Straight line",
                statement: "Angles on a straight line sum to $180^{\\circ}$.",
              },
            ],
            steps: [
              {
                reasoning: "A straight line is a half-turn.",
                working: "180",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(b) $180^{\\circ}$",
          },
        },
        {
          id: "cilm-u9-x1-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Write $\\frac{7}{8}$ as a decimal.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.875 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Fraction to decimal",
                statement: "Divide numerator by denominator.",
              },
            ],
            steps: [
              {
                reasoning: "$7\\div8=0.875$.",
                working: "0.875",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.875",
          },
        },
        {
          id: "cilm-u9-x1-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Solve $6x-4=20$ and show your working.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Linear equation",
                statement: "Use inverse operations.",
              },
            ],
            steps: [
              {
                reasoning: "Add $4$: $6x=24$.",
                working: "6x=24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by $6$: $x=4$.",
                working: "x=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=4$",
          },
        },
        {
          id: "cilm-u9-x1-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is better value: $\\pounds4$ for $8$ apples or $\\pounds4.50$ for $10$ apples?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "First pack" },
              { id: "b", text: "Cannot tell" },
              { id: "c", text: "Equal" },
              { id: "d", text: "Second pack" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Unit price",
                statement: "Compare price per apple.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unit prices are $0.50$ and $0.45$; second is cheaper.",
                working: "0.45",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(b) Second pack",
          },
        },
        {
          id: "cilm-u9-x1-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A rectangle is $11$ m by $6$ m. What is its area?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 66, unit: "m^2" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Rectangle area", statement: "$A=lw$." },
            ],
            steps: [
              {
                reasoning: "$11\\times6=66$.",
                working: "66",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "66 m²",
          },
        },
        {
          id: "cilm-u9-x1-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A bag contains $5$ red and $15$ blue counters. Explain how to find the probability of choosing red, then state it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement: "$P=\\text{favourable}/\\text{total}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total counters are $20$ and favourable red counters are $5$.",
                working: "5/20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify to $\\frac14$.",
                working: "1/4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Probability is $\\frac14$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac14$",
          },
        },
        {
          id: "cilm-u9-x1-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the value of $8+3\\times(10-6)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "32" },
              { id: "b", text: "12" },
              { id: "c", text: "20" },
              { id: "d", text: "44" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "BIDMAS",
                statement: "Brackets and multiplication before addition.",
              },
            ],
            steps: [
              {
                reasoning: "$8+3\\times4=8+12=20$.",
                working: "20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 20",
          },
        },
        {
          id: "cilm-u9-x1-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A price of $\\pounds80$ is increased by $15\\%$. Find the new price.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 92, unit: "pounds" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Percentage increase",
                statement: "Multiply by $1.15$.",
              },
            ],
            steps: [
              {
                reasoning: "$80\\times1.15=92$.",
                working: "92",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\pounds92$",
          },
        },
        {
          id: "cilm-u9-x1-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A rectangular garden is $12$ m by $7$ m. A path of width $1$ m surrounds it. Find the area of the path.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Composite area",
                statement: "Outer rectangle minus inner rectangle.",
              },
            ],
            steps: [
              {
                reasoning: "Outer dimensions are $14\\times9=126$ m².",
                working: "126",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Inner area is $12\\times7=84$ m².",
                working: "84",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Path area is $126-84=42$ m².",
                working: "42",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Path area is $42$ m².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$42$ m²",
          },
        },
        {
          id: "cilm-u9-x1-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The nth term of a sequence is $a_n=5n-2$. What is the 4th term?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "22" },
              { id: "b", text: "20" },
              { id: "c", text: "23" },
              { id: "d", text: "18" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Replace $n$ by $4$.",
              },
            ],
            steps: [
              {
                reasoning: "$5(4)-2=18$.",
                working: "18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 18",
          },
        },
      ],
    },
  ],
};
