import type { Lesson } from "../../../types.ts";

export const exam11: Lesson = {
  id: "cilm-u1-exam1",
  code: "1-X1",
  title: "Exam Practice 1: Number Foundations",
  goal: "I CAN answer number foundations exam-style questions under timed conditions.",
  standards: ["0862: Number Foundations"],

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
      id: "cilm-u1-exam1-concept",
      title: "Number Foundations — exam practice",
      skill: "Apply number foundations techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on number foundations. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Checkpoint checklist",
                  columns: ["Step", "What to do"],
                  rows: [
                    ["1", "Read the question twice"],
                    ["2", "Write down the key numbers and units"],
                    ["3", "Show your working clearly"],
                    ["4", "Check the answer is sensible"],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u1-x1-q17",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The table shows the digits of a number placed in a place-value chart. Write down the number.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Place-value chart",
                columns: [
                  "Ten",
                  "Unit",
                  ".",
                  "Tenth",
                  "Hundredth",
                  "Thousandth",
                ],
                rows: [["$0$", "$6$", ".", "$1$", "$2$", "$5$"]],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Number", answer: 6.125 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Place value",
                statement:
                  "Read digits across the columns to build the number.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reading the chart: $6$ units, $1$ tenth, $2$ hundredths, $5$ thousandths gives $6.125$.",
                working: "6.125",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6.125",
          },
        },
        {
          id: "cilm-u1-x1-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The bar chart shows the number of goals a team scored in each of 6 matches. Work out the mean number of goals per match.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-0.6, 2] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-0.5, 0], to: [7.5, 0] },
              {
                t: "polygon",
                points: [
                  [0.2, 0],
                  [0.9, 0],
                  [0.9, 0.4],
                  [0.2, 0.4],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [0.55, 0.55], text: "1", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [1.3, 0],
                  [2, 0],
                  [2, 0.8],
                  [1.3, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.65, 0.95], text: "2", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [2.4, 0],
                  [3.1, 0],
                  [3.1, 1.2],
                  [2.4, 1.2],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [2.75, 1.35], text: "3", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [3.5, 0],
                  [4.2, 0],
                  [4.2, 0.8],
                  [3.5, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.85, 0.95], text: "2", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [4.6, 0],
                  [5.3, 0],
                  [5.3, 1.6],
                  [4.6, 1.6],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [4.95, 1.75], text: "4", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [5.7, 0],
                  [6.4, 0],
                  [6.4, 0.8],
                  [5.7, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [6.05, 0.95], text: "2", anchor: "middle" },
              { t: "label", at: [0.55, -0.4], text: "M1", anchor: "middle" },
              { t: "label", at: [1.65, -0.4], text: "M2", anchor: "middle" },
              { t: "label", at: [2.75, -0.4], text: "M3", anchor: "middle" },
              { t: "label", at: [3.85, -0.4], text: "M4", anchor: "middle" },
              { t: "label", at: [4.95, -0.4], text: "M5", anchor: "middle" },
              { t: "label", at: [6.05, -0.4], text: "M6", anchor: "middle" },
            ],
            caption: "Goals per match (bar heights show the number of goals).",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 2.33, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "Mean = sum of values / number of values.",
              },
            ],
            steps: [
              {
                reasoning: "Total goals = 1+2+3+2+4+2 = 14 over 6 matches.",
                working: "14/6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean = 14/6 = 2.33 (2 s.f.).",
                working: "2.33",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.33 goals",
          },
        },
        {
          id: "cilm-u1-x1-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "A car travels at a steady 50 km/h for 4 hours. Work out the distance travelled.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 200 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$d=st$",
              },
            ],
            steps: [
              {
                reasoning: "Distance = speed x time.",
                working: "50\\times4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 km",
          },
        },
        {
          id: "cilm-u1-x1-q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A card is chosen at random from a standard pack of 52 playing cards. Work out the probability of choosing a face card. Give your answer as a fraction in its lowest terms.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 0.23076923076923078,
                tolerance: 0.0001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement: "$P=\\frac{\\text{favourable}}{\\text{total}}$",
              },
            ],
            steps: [
              {
                reasoning: "12 favourable cards out of 52.",
                working: "12/52",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12/52",
          },
        },
        {
          id: "cilm-u1-x1-q3",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The following numbers are the scores in a game: 3, 13, 20, 21, 21, 26, 30.\n\n(a) Work out the mean score.\n(b) Work out the range.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a)", answer: 19.142857142857142 },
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
                working: "134/7",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the smallest from the largest.",
                working: "30-3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 19.14 (b) 27",
          },
        },
        {
          id: "cilm-u1-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work out $3 \\times 7 + 12$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 33 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "BIDMAS",
                statement: "Multiplication before addition.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply first, then add.",
                working: "21+12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "33",
          },
        },
        {
          id: "cilm-u1-x1-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A shop sells pencils in packs of 8. Work out how many pencils are in 6 packs.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 48 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Repeated addition",
                statement: "Total = number of packs x pencils per pack.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply pack size by number of packs.",
                working: "8\\times6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "48 pencils",
          },
        },
        {
          id: "cilm-u1-x1-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Round 4.567 to 2 decimal places.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4.57 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Rounding",
                statement:
                  "Look at the third decimal place to decide rounding.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Third decimal is 7, so round the second decimal up.",
                working: "4.567 \\to 4.57",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4.57",
          },
        },
        {
          id: "cilm-u1-x1-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Write 0.375 as a fraction in its simplest form.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.375, tolerance: 0.0001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Decimal to fraction",
                statement:
                  "Three decimal places means thousandths: 375/1000 = 3/8.",
              },
            ],
            steps: [
              {
                reasoning:
                  "0.375 = 375/1000; divide numerator and denominator by 125.",
                working: "3/8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3/8",
          },
        },
        {
          id: "cilm-u1-x1-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out 15% of 60.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of amount",
                statement: "15% = 0.15; multiply by the amount.",
              },
            ],
            steps: [
              {
                reasoning: "0.15 x 60.",
                working: "0.15\\times60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9",
          },
        },
        {
          id: "cilm-u1-x1-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A rectangle is 7 cm long and 4 cm wide. Work out its perimeter in cm.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 22, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter of rectangle",
                statement: "P = 2(l + w).",
              },
            ],
            steps: [
              {
                reasoning: "P = 2(7 + 4) = 2 x 11.",
                working: "2\\times11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "22 cm",
          },
        },
        {
          id: "cilm-u1-x1-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out $7 \\times 8 - 19$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 37 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "BIDMAS",
                statement: "Multiplication before subtraction.",
              },
            ],
            steps: [
              {
                reasoning: "56 - 19.",
                working: "56-19",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "37",
          },
        },
        {
          id: "cilm-u1-x1-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Convert 2.5 km to metres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 2500, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Metric conversion",
                statement: "1 km = 1000 m.",
              },
            ],
            steps: [
              {
                reasoning: "2.5 x 1000.",
                working: "2.5\\times1000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2500 m",
          },
        },
        {
          id: "cilm-u1-x1-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work out the mean of the numbers 4, 8, 10 and 14.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "Mean = sum of values / number of values.",
              },
            ],
            steps: [
              {
                reasoning: "Sum = 36; divide by 4.",
                working: "36/4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9",
          },
        },
        {
          id: "cilm-u1-x1-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Calculate $\\frac{1}{4} + \\frac{1}{2}$. Give your answer as a decimal.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.75, tolerance: 0.0001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Adding fractions",
                statement: "Common denominator: 1/4 + 2/4 = 3/4.",
              },
            ],
            steps: [
              {
                reasoning: "3/4 = 0.75.",
                working: "3/4=0.75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.75",
          },
        },
        {
          id: "cilm-u1-x1-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Work out $48 \\div 6 + 9 \\times 2$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 26 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "BIDMAS",
                statement:
                  "Division and multiplication before addition; left to right.",
              },
            ],
            steps: [
              {
                reasoning: "8 + 18 = 26.",
                working: "8+18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "26",
          },
        },
        {
          id: "cilm-u1-x1-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A bag contains 5 red counters and 3 blue counters. One counter is picked at random. Work out the probability that it is blue. Give your answer as a decimal.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.375, tolerance: 0.0001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement: "P = favourable / total = 3/8.",
              },
            ],
            steps: [
              {
                reasoning: "3 blue out of 8 total; 3/8 = 0.375.",
                working: "3/8=0.375",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.375",
          },
        },
        {
          id: "cilm-u1-x1-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The following numbers are the scores in a game: 4, 9, 11, 14, 16, 20.\n\n(a) Work out the median score.\n(b) Work out the range.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a)", answer: 12.5 },
              { label: "(b)", answer: 16 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Averages",
                statement:
                  "Median = average of two middle values for even count; range = max - min.",
              },
            ],
            steps: [
              {
                reasoning: "Middle values are 11 and 14; median = (11+14)/2.",
                working: "(11+14)/2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Range = 20 - 4 = 16.",
                working: "20-4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 12.5 (b) 16",
          },
        },
      ],
    },
  ],
};
