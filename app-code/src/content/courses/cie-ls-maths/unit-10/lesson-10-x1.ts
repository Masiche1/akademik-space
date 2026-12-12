import type { Lesson } from "../../../types.ts";

export const exam101: Lesson = {
  id: "cilm-u10-exam1",
  code: "10-X1",
  title: "Exam Practice 1: Checkpoint Practice",
  goal: "I CAN answer checkpoint practice exam-style questions under timed conditions.",
  standards: ["0862: Checkpoint Practice"],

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
      id: "cilm-u10-exam1-concept",
      title: "Checkpoint Practice — exam practice",
      skill: "Apply checkpoint practice techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on checkpoint practice. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "process",
              layout: "row",
              loop: true,
              stages: [
                {
                  title: "Read",
                  detail: "Identify the skill",
                  icon: "book-open",
                },
                { title: "Plan", detail: "Choose the method", icon: "compass" },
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
              caption: "These checkpoints mix topics from Stages 7–9.",
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u10-x1-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows a rectangle and a square. Work out the area of the rectangle and state what percentage of the square's area it covers.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Rectangle inside square",
                columns: ["Shape", "Dimensions", "Area"],
                rows: [
                  ["Rectangle", "$10 \\times 6$", "?"],
                  ["Square", "$10 \\times 10$", "$100$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "area", answer: 60 },
              { label: "percentage", answer: 60 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area and percentage",
                statement:
                  "$A = lw = 60$; $\\frac{60}{100} \\times 100 = 60\\%$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$A = 10 \\times 6 = 60$; $\\frac{60}{100} = 60\\%$.",
                working: "60, 60%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Area $60$; covers $60\\%$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answers: $60$ and $60\\%$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60$ units²; $60\\%$",
            commonErrors: [
              "Computing $60 \\times 100$ — divide by the whole instead.",
            ],
          },
        },
        {
          id: "cilm-u10-x1-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows test scores. Work out the mean score.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Test scores",
                columns: ["Student", "A", "B", "C", "D", "E", "F"],
                rows: [["Score", "$6$", "$8$", "$8$", "$10$", "$12$", "$16$"]],
              },
            ],
          },
          response: { type: "numeric", parts: [{ label: "mean", answer: 10 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "$\\bar{x} = \\frac{\\sum x}{n}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sum $= 6+8+8+10+12+16 = 60$; mean $= 60 \\div 6 = 10$.",
                working: "60/6=10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Mean score is $10$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$10$",
            commonErrors: ["Dividing by $5$ — there are $6$ students."],
          },
        },
        {
          id: "cilm-u10-x1-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "A train travels 300 km at an average speed of 75 km/h. Work out the time taken, in hours.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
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
                working: "300/75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 hours",
          },
        },
        {
          id: "cilm-u10-x1-q2",
          difficulty: "challenge",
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
          id: "cilm-u10-x1-q3",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The following numbers are the scores in a game: 2, 3, 6, 7, 14, 15, 19.\n\n(a) Work out the mean score.\n(b) Work out the range.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a)", answer: 9.428571428571429 },
              { label: "(b)", answer: 17 },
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
                working: "66/7",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the smallest from the largest.",
                working: "19-2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 9.429 (b) 17",
          },
        },
        {
          id: "cilm-u10-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the highest common factor of $12$ and $18$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "36" },
              { id: "b", text: "2" },
              { id: "c", text: "3" },
              { id: "d", text: "6" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "HCF",
                statement: "Largest common factor.",
              },
            ],
            steps: [
              {
                reasoning: "Common factors include 1, 2, 3 and 6.",
                working: "6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 6",
          },
        },
        {
          id: "cilm-u10-x1-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "Find $18\\%$ of $150$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 27 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Percentage",
                statement: "Multiply by $0.18$.",
              },
            ],
            steps: [
              {
                reasoning: "$0.18\\times150=27$.",
                working: "27",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "27",
          },
        },
        {
          id: "cilm-u10-x1-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Solve $4x-5=19$ and show your working.",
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
                reasoning: "Add $5$: $4x=24$.",
                working: "4x=24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by $4$: $x=6$.",
                working: "x=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=6$",
          },
        },
        {
          id: "cilm-u10-x1-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Simplify $\\frac{14}{21}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2}{3}$" },
              { id: "b", text: "$\\frac{2}{7}$" },
              { id: "c", text: "$\\frac{7}{3}$" },
              { id: "d", text: "$\\frac{3}{7}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simplify",
                statement: "Divide numerator and denominator by 7.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{14}{21}=\\frac{2}{3}$.",
                working: "2/3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\frac{2}{3}$",
          },
        },
        {
          id: "cilm-u10-x1-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Find the area of a triangle with base $12$ cm and height $7$ cm.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 42, unit: "cm^2" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Triangle area",
                statement: "$A=\\frac12bh$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac12\\times12\\times7=42$.",
                working: "42",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "42 cm²",
          },
        },
        {
          id: "cilm-u10-x1-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how to share $\\$90$ in the ratio $2:3$ and state both shares.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ratio share",
                statement: "Total parts $=5$; each part $=18$.",
              },
            ],
            steps: [
              {
                reasoning: "One part is $90\\div5=18$.",
                working: "18",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shares are $2\\times18=36$ and $3\\times18=54$.",
                working: "36,54",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shares are $\\$36$ and $\\$54$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\$36$, $\\$54$",
          },
        },
        {
          id: "cilm-u10-x1-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the gradient of the line through $(0,1)$ and $(4,9)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "1/2" },
              { id: "c", text: "10" },
              { id: "d", text: "2" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Gradient",
                statement: "$m=\\frac{\\Delta y}{\\Delta x}$.",
              },
            ],
            steps: [
              {
                reasoning: "$m=\\frac{9-1}{4-0}=2$.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2",
          },
        },
        {
          id: "cilm-u10-x1-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The nth term is $a_n=5n-3$. Find the 10th term.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 47 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Replace $n$ by $10$.",
              },
            ],
            steps: [
              {
                reasoning: "$5(10)-3=47$.",
                working: "47",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "47",
          },
        },
        {
          id: "cilm-u10-x1-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Two angles of a triangle are $48^{\\circ}$ and $67^{\\circ}$. Find the third angle and state the rule used.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Triangle angles",
                statement: "Angles sum to $180^{\\circ}$.",
              },
            ],
            steps: [
              {
                reasoning: "Triangle angles sum to $180^{\\circ}$.",
                working: "180",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Third angle $=180-48-67=65$.",
                working: "65",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Third angle is $65^{\\circ}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$65^{\\circ}$",
          },
        },
        {
          id: "cilm-u10-x1-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the median of $3, 8, 10, 14$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10" },
              { id: "b", text: "11" },
              { id: "c", text: "8" },
              { id: "d", text: "9" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Median",
                statement: "Even count: average the two middle values.",
              },
            ],
            steps: [
              {
                reasoning: "Median $=\\frac{8+10}{2}=9$.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(b) 9",
          },
        },
        {
          id: "cilm-u10-x1-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which pack is better value: $\\pounds5$ for $10$ rolls or $\\pounds6$ for $15$ rolls?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Equal" },
              { id: "b", text: "Cannot compare" },
              { id: "c", text: "First pack" },
              { id: "d", text: "Second pack" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Unit price",
                statement: "Compare price per roll.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unit prices are $0.50$ and $0.40$; second is cheaper.",
                working: "0.40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(b) Second pack",
          },
        },
        {
          id: "cilm-u10-x1-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A rectangular lawn is $14$ m by $9$ m. Turf costs $\\pounds7$ per square metre and there is a $10\\%$ discount. Find the total cost.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Mixed problem",
                statement: "Area then cost then discount.",
              },
            ],
            steps: [
              {
                reasoning: "Area is $14\\times9=126$ m².",
                working: "126",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cost before discount is $126\\times7=882$.",
                working: "882",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Discounted cost is $882\\times0.9=793.80$.",
                working: "793.80",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total cost is $\\pounds793.80$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\pounds793.80$",
          },
        },
        {
          id: "cilm-u10-x1-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the value of $7+5\\times(12-8)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "20" },
              { id: "b", text: "47" },
              { id: "c", text: "27" },
              { id: "d", text: "55" },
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
                reasoning: "$7+5\\times4=7+20=27$.",
                working: "27",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 27",
          },
        },
      ],
    },
  ],
};
