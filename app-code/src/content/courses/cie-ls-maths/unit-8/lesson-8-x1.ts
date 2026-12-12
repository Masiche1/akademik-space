import type { Lesson } from "../../../types.ts";

export const exam81: Lesson = {
  id: "cilm-u8-exam1",
  code: "8-X1",
  title: "Exam Practice 1: Statistics and Probability",
  goal: "I CAN answer statistics and probability exam-style questions under timed conditions.",
  standards: ["0862: Statistics and Probability"],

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
      id: "cilm-u8-exam1-concept",
      title: "Statistics and Probability — exam practice",
      skill:
        "Apply statistics and probability techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on statistics and probability. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Key statistics formulas",
                  columns: ["Statistic", "Formula"],
                  rows: [
                    ["Mean", "$\\bar{x} = \\frac{\\sum x}{n}$"],
                    ["Median", "Middle value of ordered data"],
                    ["Sector angle", "$\\frac{f}{N} \\times 360°$"],
                    [
                      "Probability",
                      "$P = \\frac{\\text{favourable}}{\\text{total}}$",
                    ],
                    ["Expected frequency", "$E = P \\times n$"],
                  ],
                },
              ],
              caption: "Check denominators carefully on probability questions.",
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u8-x1-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The frequency table shows the number of siblings of 25 students. Work out the total frequency and state what it represents.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Number of siblings",
                columns: ["Siblings", "0", "1", "2", "3+"],
                rows: [["Frequency", "$4$", "$9$", "$8$", "$4$"]],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "total", answer: 25 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Total frequency",
                statement: "$\\sum f$ — sum of all frequencies.",
              },
            ],
            steps: [
              {
                reasoning: "$4 + 9 + 8 + 4 = 25$ students.",
                working: "4+9+8+4=25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total frequency is $25$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$25$",
            commonErrors: [
              "Counting the categories instead of summing frequencies.",
            ],
          },
        },
        {
          id: "cilm-u8-x1-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "A bag has 4 red and 6 blue counters. One counter is drawn at random. Work out the probability that it is blue.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Counters in bag",
                columns: ["Colour", "Red", "Blue", "Total"],
                rows: [["Count", "$4$", "$6$", "$10$"]],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "P(blue)", answer: 0.6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Probability",
                statement: "$P = \\frac{\\text{favourable}}{\\text{total}}$.",
              },
            ],
            steps: [
              {
                reasoning: "$P(\\text{blue}) = \\frac{6}{10} = 0.6$.",
                working: "6/10=0.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $0.6$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.6$",
            commonErrors: ["Using $4$ as the numerator — blue is $6$."],
          },
        },
        {
          id: "cilm-u8-x1-q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A car travels at a steady 50 km/h for 3 hours. Work out the distance travelled.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 150 }],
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
                working: "50\\times3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "150 km",
          },
        },
        {
          id: "cilm-u8-x1-q2",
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
          id: "cilm-u8-x1-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The following numbers are the scores in a game: 4, 4, 6, 24, 24, 27. Work out the median score.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement:
                  "Median = middle value of ordered data (average of two middle values if even count).",
              },
            ],
            steps: [
              {
                reasoning: "Average the two middle values.",
                working: "4,4,6,24,24,27",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15",
          },
        },
        {
          id: "cilm-u8-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Find the mean of the numbers $4$, $6$, $8$, $10$ and $12$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mean",
                statement: "Mean = sum of values divided by count.",
              },
            ],
            steps: [
              {
                reasoning: "Sum is 40; divide by 5.",
                working: "40/5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8",
          },
        },
        {
          id: "cilm-u8-x1-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the median of the numbers $2$, $4$, $4$, $6$, $8$?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement: "Median = middle value of ordered data.",
              },
            ],
            steps: [
              {
                reasoning: "Middle value of 5 ordered numbers is the 3rd.",
                working: "2,4,4,6,8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cilm-u8-x1-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fair die is rolled once. Work out the probability of rolling an odd number. Give your answer as a decimal.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.5 }],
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
                reasoning: "Odd faces 1,3,5 — three of six.",
                working: "3/6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.5",
          },
        },
        {
          id: "cilm-u8-x1-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A fair coin is tossed 200 times. Work out the expected number of heads.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 100 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Expectation",
                statement: "$E=P\\times n$ trials.",
              },
            ],
            steps: [
              {
                reasoning: "$200\\times0.5$",
                working: "200\\times0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100",
          },
        },
        {
          id: "cilm-u8-x1-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work out 25% of 80.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 20 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "$\\% = \\frac{p}{100}\\times n$",
              },
            ],
            steps: [
              {
                reasoning: "$0.25\\times80$",
                working: "0.25\\times80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20",
          },
        },
        {
          id: "cilm-u8-x1-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a pie chart of 60 students, 15 prefer maths. Work out the sector angle for maths.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 90, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector angle",
                statement: "$\\theta=\\frac{f}{N}\\times360°$",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{15}{60}\\times360$",
                working: "15/60\\times360",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "90°",
          },
        },
        {
          id: "cilm-u8-x1-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Of 40 students, 25 like maths. How many students do NOT like maths?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Complement",
                statement: "Not like = total minus like.",
              },
            ],
            steps: [
              {
                reasoning: "$40-25$",
                working: "40-25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15",
          },
        },
        {
          id: "cilm-u8-x1-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A coin lands heads 18 times in 40 tosses. Work out the experimental probability of heads. Give your answer as a decimal.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.45 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Experimental probability",
                statement:
                  "$P_{exp}=\\frac{\\text{occurrences}}{\\text{trials}}$",
              },
            ],
            steps: [
              {
                reasoning: "$18\\div40$",
                working: "18/40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.45",
          },
        },
        {
          id: "cilm-u8-x1-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work out the range of the numbers $5$, $9$, $2$, $7$ and $4$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Range",
                statement: "Range = largest value minus smallest value.",
              },
            ],
            steps: [
              { reasoning: "$9-2$", working: "9-2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7",
          },
        },
        {
          id: "cilm-u8-x1-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two coins are tossed once. Work out the probability of getting two heads.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.25 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement: "Outcomes: HH, HT, TH, TT — one favourable.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{1}{4}$",
                working: "1/4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.25",
          },
        },
        {
          id: "cilm-u8-x1-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A car travels 120 km in 2 hours at a steady speed. Work out its speed in km/h.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 60, unit: "km/h" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Speed", statement: "$s=\\frac{d}{t}$" },
            ],
            steps: [
              {
                reasoning: "$120\\div2$",
                working: "120/2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 km/h",
          },
        },
        {
          id: "cilm-u8-x1-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a two-way table, a single interior cell showing 12 represents...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The mean" },
              { id: "b", text: "A joint frequency" },
              { id: "c", text: "The grand total" },
              { id: "d", text: "A marginal total" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Joint frequency",
                statement: "Interior cells hold joint frequencies.",
              },
            ],
            steps: [
              {
                reasoning: "Interior cell = joint frequency.",
                working: "joint",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** A joint frequency",
          },
        },
        {
          id: "cilm-u8-x1-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain what is meant by the 'expected frequency' of an event in $n$ trials.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Expected frequency",
                statement: "$E=P\\times n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Expected frequency is the theoretical number of times the event should occur in $n$ trials.",
                working: "P\\times n",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Clear definition given.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Expected frequency $=P\\times n$ — the predicted number of occurrences in $n$ trials.",
          },
        },
      ],
    },
  ],
};
