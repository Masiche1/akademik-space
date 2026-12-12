import type { Lesson } from "../../../types.ts";

export const exam21: Lesson = {
  id: "cilm-u2-exam1",
  code: "2-X1",
  title: "Exam Practice 1: Ratio, Proportion and Rates",
  goal: "I CAN answer ratio, proportion and rates exam-style questions under timed conditions.",
  standards: ["0862: Ratio, Proportion and Rates"],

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
      id: "cilm-u2-exam1-concept",
      title: "Ratio, Proportion and Rates — exam practice",
      skill:
        "Apply ratio, proportion and rates techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on ratio, proportion and rates. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Checkpoint checklist",
                  columns: ["Step", "What to do"],
                  rows: [
                    ["1", "Identify the quantities and their units"],
                    ["2", "Write the ratio or rate formula"],
                    ["3", "Work in consistent units"],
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
          id: "cilm-u2-x1-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "On the map, two buildings are $4$ cm apart. The scale of the map is $1:5\\,000$. What is the real distance between them, in metres?",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-2.5, 3.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-3, 0], to: [3, 0] },
              { t: "point", at: [-3, 0], label: "A", labelOffset: [0, 0.6] },
              { t: "point", at: [3, 0], label: "B", labelOffset: [0, 0.6] },
              {
                t: "label",
                at: [0, -0.7],
                text: "$4$ cm on the map",
                anchor: "middle",
              },
              {
                t: "label",
                at: [0, 2.6],
                text: "Scale $1:5\\,000$",
                anchor: "middle",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 200, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Scale conversion",
                statement: "Real = map distance x scale denominator.",
              },
            ],
            steps: [
              {
                reasoning: "$4 \\times 5000 = 20000$ cm $= 200$ m.",
                working: "4\\times5000=20000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 m",
          },
        },
        {
          id: "cilm-u2-x1-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "The distance–time graph shows a train journey at constant speed. Work out the speed of the train in km/h.",
          figure: {
            kind: "graph",
            x: [0, 5],
            y: [0, 140],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 60],
                  [4, 120],
                ],
                label: "Distance (km)",
              },
            ],
            points: [{ at: [2, 60], label: "(2 h, 60 km)" }],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Speed", answer: 30, unit: "km/h" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Speed", statement: "$s=d/t$." },
            ],
            steps: [
              {
                reasoning: "$60 \\div 2 = 30$ km/h.",
                working: "60\\div2=30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 km/h",
          },
        },
        {
          id: "cilm-u2-x1-q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A cyclist covers 200 km in 4 hours. Work out the average speed in km/h.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 50 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$s=d/t$",
              },
            ],
            steps: [
              {
                reasoning: "Speed = distance / time.",
                working: "200/4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50 km/h",
          },
        },
        {
          id: "cilm-u2-x1-q2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A bag contains 8 counters: 5 are red and 3 are blue. One counter is picked at random. Work out the probability that it is blue. Give your answer as a fraction in its lowest terms.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.375, tolerance: 0.0001 }],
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
                working: "3/8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3/8",
          },
        },
        {
          id: "cilm-u2-x1-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "The following numbers are the scores in a game: 5, 11, 14, 14, 16, 17, 24. Work out the mode.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mode",
                statement: "Mode = most frequent value.",
              },
            ],
            steps: [
              {
                reasoning: "Find the most frequent value.",
                working: "frequency",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14",
          },
        },
        {
          id: "cilm-u2-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Share $\\pounds90$ in the ratio $2:3$. Work out the larger share.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 54, unit: "pounds" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sharing in ratio",
                statement: "One part = total / sum of parts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total parts = 5; one part = 18; larger share = 3 x 18.",
                working: "3\\times18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\\pounds54",
          },
        },
        {
          id: "cilm-u2-x1-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A car travels $180$ km in $3$ hours. Work out its average speed in km/h.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 60, unit: "km/h" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$s=d/t$.",
              },
            ],
            steps: [
              {
                reasoning: "Speed = distance / time.",
                working: "180/3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 km/h",
          },
        },
        {
          id: "cilm-u2-x1-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a ratio of $3:5$ sharing a total of $64$, work out the size of the first share.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 24 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sharing in ratio",
                statement: "First share = (3/8) x total.",
              },
            ],
            steps: [
              {
                reasoning: "One part = 64/8 = 8; first share = 3 x 8.",
                working: "3\\times8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "24",
          },
        },
        {
          id: "cilm-u2-x1-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "$y$ is directly proportional to $x$. When $x = 4$, $y = 12$. Work out $y$ when $x = 7$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 21 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Direct proportion",
                statement: "$y=kx$ with $k = y/x$.",
              },
            ],
            steps: [
              {
                reasoning: "k = 12/4 = 3; y = 3 x 7 = 21.",
                working: "3\\times7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "21",
          },
        },
        {
          id: "cilm-u2-x1-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$2$ litres of squash cost $\\pounds3.60$. Work out the cost per litre.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 1.8, unit: "pounds per litre" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Unit price",
                statement: "Price per litre = total price / volume.",
              },
            ],
            steps: [
              {
                reasoning: "3.60 / 2.",
                working: "3.60/2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\\pounds1.80 per litre",
          },
        },
        {
          id: "cilm-u2-x1-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A train travels $75$ km at an average speed of $50$ km/h. Work out the time taken in hours.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 1.5, unit: "hours" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$t=d/s$.",
              },
            ],
            steps: [
              {
                reasoning: "Time = 75 / 50.",
                working: "75/50",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1.5 hours",
          },
        },
        {
          id: "cilm-u2-x1-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a map with scale $1:20000$, two towns are $4$ cm apart. Work out the real distance in km.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 0.8, unit: "km" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Map scale",
                statement: "Real distance = map distance x scale.",
              },
            ],
            steps: [
              {
                reasoning: "4 x 20000 = 80000 cm = 0.8 km.",
                working: "80000\\text{ cm}=0.8\\text{ km}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.8 km",
          },
        },
        {
          id: "cilm-u2-x1-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The following numbers are the scores in a game: 5, 10, 15, 20. Work out the mean score.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 12.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mean",
                statement: "Mean = sum / count.",
              },
            ],
            steps: [
              {
                reasoning: "Sum = 50; divide by 4.",
                working: "50/4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12.5",
          },
        },
        {
          id: "cilm-u2-x1-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A car uses $6$ litres of fuel for every $90$ km. Work out how much fuel it uses for $240$ km.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 16, unit: "litres" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Direct proportion",
                statement: "Fuel per km is constant: 6/90 litres per km.",
              },
            ],
            steps: [
              {
                reasoning: "240/90 x 6 = 16 litres.",
                working: "(240/90)\\times6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16 litres",
          },
        },
        {
          id: "cilm-u2-x1-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$144$ is shared in the ratio $3:5$. Work out the larger share.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 90 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sharing in ratio",
                statement: "Larger share = (5/8) x 144.",
              },
            ],
            steps: [
              {
                reasoning: "144/8 = 18; 5 x 18 = 90.",
                working: "5\\times18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "90",
          },
        },
        {
          id: "cilm-u2-x1-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A jacket costing $\\pounds60$ is reduced by $25\\%$. Work out the sale price in pounds.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 45, unit: "pounds" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage discount",
                statement: "Sale price = 75% of original.",
              },
            ],
            steps: [
              {
                reasoning: "0.75 x 60.",
                working: "0.75\\times60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "\\pounds45",
          },
        },
        {
          id: "cilm-u2-x1-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A block of metal has mass $300$ g and volume $50$ cm³. Work out its density in g/cm³.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 6, unit: "g/cm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "Density = mass / volume.",
              },
            ],
            steps: [
              {
                reasoning: "300 / 50.",
                working: "300/50",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 g/cm^3",
          },
        },
        {
          id: "cilm-u2-x1-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A cyclist rides at $16$ km/h. (a) Find the distance covered in $3.5$ hours. (b) Find the time to cover $88$ km.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a)", answer: 56, unit: "km" },
              { label: "(b)", answer: 5.5, unit: "hours" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$d=st$; $t=d/s$.",
              },
            ],
            steps: [
              {
                reasoning: "Distance = speed x time.",
                working: "16\\times3.5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Time = distance / speed.",
                working: "88/16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 56 km (b) 5.5 hours",
          },
        },
      ],
    },
  ],
};
