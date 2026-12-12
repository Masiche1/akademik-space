import type { Lesson } from "../../../types.ts";

export const exam61: Lesson = {
  id: "cilm-u6-exam1",
  code: "6-X1",
  title: "Exam Practice 1: Measure: Area, Volume and Units",
  goal: "I CAN answer measure: area, volume and units exam-style questions under timed conditions.",
  standards: ["0862: Measure: Area, Volume and Units"],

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
      id: "cilm-u6-exam1-concept",
      title: "Measure: Area, Volume and Units — exam practice",
      skill:
        "Apply measure: area, volume and units techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on measure: area, volume and units. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Key measure formulas",
                  columns: ["Shape", "Area / Volume"],
                  rows: [
                    ["Rectangle", "$A = lw$, $V = lwh$"],
                    ["Triangle", "$A = \\frac{1}{2}bh$"],
                    ["Cylinder", "$V = \\pi r^2 h$"],
                    ["Speed", "$s = \\frac{d}{t}$"],
                    ["Density", "$\\rho = \\frac{m}{V}$"],
                  ],
                },
              ],
              caption: "Always check the units on measurement answers.",
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u6-x1-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the dimensions of a rectangular tank. Work out its volume in cm³.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Tank dimensions",
                columns: ["Length", "Width", "Height"],
                rows: [["$50$ cm", "$30$ cm", "$20$ cm"]],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 30000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Cuboid volume",
                statement: "$V=lwh$",
              },
            ],
            steps: [
              {
                reasoning: "$V = 50 \\times 30 \\times 20$.",
                working: "50\\times30\\times20",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$V = 30\\,000$ cm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$30\\,000$ cm³",
            commonErrors: ["Adding dimensions instead of multiplying."],
          },
        },
        {
          id: "cilm-u6-x1-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows a journey. Work out the average speed in km/h.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Journey data",
                columns: ["Distance", "Time", "Average speed"],
                rows: [["$210$ km", "$3$ hours", "?"]],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 70 }],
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
                reasoning: "$s = 210 \\div 3$.",
                working: "210\\div3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$s = 70$ km/h.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$70$ km/h",
            commonErrors: ["Multiplying distance by time."],
          },
        },
        {
          id: "cilm-u6-x1-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "A train travels 120 km at an average speed of 60 km/h. Work out the time taken, in hours.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 2 }],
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
                working: "120/60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 hours",
          },
        },
        {
          id: "cilm-u6-x1-q2",
          difficulty: "core",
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
          id: "cilm-u6-x1-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "The following numbers are the scores in a game: 19, 23, 24, 26, 30.\n\n(a) Work out the mean score.\n(b) Work out the range.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a)", answer: 24.4 },
              { label: "(b)", answer: 11 },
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
                working: "122/5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the smallest from the largest.",
                working: "30-19",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 24.4 (b) 11",
          },
        },
        {
          id: "cilm-u6-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A rectangle measures $9$ cm by $5$ cm. Work out its perimeter.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 28 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Perimeter",
                statement: "$P=2(l+w)$",
              },
            ],
            steps: [
              {
                reasoning: "$P=2(9+5)=28$ cm.",
                working: "28",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "28 cm",
            commonErrors: ["Giving $45$ — that's the area."],
          },
        },
        {
          id: "cilm-u6-x1-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Convert $2.4$ kg to grams.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$240$ g" },
              { id: "b", text: "$24$ g" },
              { id: "c", text: "$0.0024$ g" },
              { id: "d", text: "$2400$ g" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "kg to g",
                statement: "$1$ kg $=1000$ g.",
              },
            ],
            steps: [
              {
                reasoning: "$2.4\\times1000=2400$ g.",
                working: "2400",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $2400$ g",
            commonErrors: ["Choosing (b) — off by factor of 10."],
          },
        },
        {
          id: "cilm-u6-x1-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A triangle has base $12$ cm and perpendicular height $7$ cm. Work out its area.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 42 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Triangle area",
                statement: "$A=\\frac{1}{2}bh$",
              },
            ],
            steps: [
              {
                reasoning: "$A=\\frac{1}{2}\\times12\\times7=42$ cm².",
                working: "42",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "42 cm²",
            commonErrors: ["$84$ — forgot the $\\frac{1}{2}$."],
          },
        },
        {
          id: "cilm-u6-x1-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A cuboid measures $4$ cm × $3$ cm × $2$ cm. Work out its volume.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 24 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Cuboid volume",
                statement: "$V=lwh$",
              },
            ],
            steps: [
              {
                reasoning: "$V=4\\times3\\times2=24$ cm³.",
                working: "24",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Volume is $24$ cm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "24 cm³",
            commonErrors: ["$9$ — added dimensions instead of multiplying."],
          },
        },
        {
          id: "cilm-u6-x1-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "An $8 \\times 6$ rectangle has a $2 \\times 2$ square cut from a corner. Work out the remaining area.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$44$ units²" },
              { id: "b", text: "$48$ units²" },
              { id: "c", text: "$52$ units²" },
              { id: "d", text: "$40$ units²" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Composite area",
                statement: "Area $=48-4=44$.",
              },
            ],
            steps: [
              {
                reasoning: "$8\\times6-2\\times2=48-4=44$.",
                working: "44",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $44$ units²",
            commonErrors: [
              "Choosing (b) — added the cut-out instead of subtracting.",
            ],
          },
        },
        {
          id: "cilm-u6-x1-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Convert $1.8$ litres to millilitres.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 1800 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "L to ml",
                statement: "$1$ L $=1000$ ml.",
              },
            ],
            steps: [
              {
                reasoning: "$1.8\\times1000=1800$ ml.",
                working: "1800",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1800 ml",
            commonErrors: ["$18$ ml — wrong factor."],
          },
        },
        {
          id: "cilm-u6-x1-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A car travels $150$ km at an average speed of $60$ km/h. Work out the time taken, in hours.",
          response: { type: "open" },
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
                reasoning: "Rearrange $t=\\frac{d}{s}$.",
                working: "t=d/s",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$t=150\\div60=2.5$ hours.",
                working: "2.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$2.5$ hours ($2$ h $30$ min).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.5$ hours",
            commonErrors: ["$150\\times60$ — time is distance ÷ speed."],
          },
        },
        {
          id: "cilm-u6-x1-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a $1:250$ scale drawing, a line is $4$ cm long. What is the real length in metres?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$10$ m" },
              { id: "b", text: "$100$ m" },
              { id: "c", text: "$1$ m" },
              { id: "d", text: "$40$ m" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Scale",
                statement: "Real $=$ drawing $\\times$ factor; convert cm→m.",
              },
            ],
            steps: [
              {
                reasoning: "$4\\times250=1000$ cm $=10$ m.",
                working: "10\\text{ m}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $10$ m",
            commonErrors: ["Choosing (c) — forgot to convert cm to m."],
          },
        },
        {
          id: "cilm-u6-x1-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object has mass $90$ g and volume $30$ cm³. Work out its density.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 3 }],
          },
          markscheme: {
            principles: [
              { kind: "convention", name: "Density", statement: "$\\rho=m/V$" },
            ],
            steps: [
              {
                reasoning: "$\\rho=90\\div30=3$ g/cm³.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Density is $3$ g/cm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3 g/cm³",
            commonErrors: ["$0.33$ — inverted the formula."],
          },
        },
        {
          id: "cilm-u6-x1-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The volume of a cylinder is given by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\pi r^2 h$" },
              { id: "b", text: "$\\frac{1}{3}\\pi r^2 h$" },
              { id: "c", text: "$\\pi r h^2$" },
              { id: "d", text: "$2\\pi rh$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Cylinder volume",
                statement: "$V=\\pi r^2 h$.",
              },
            ],
            steps: [
              {
                reasoning: "Cylinder volume $=\\pi r^2 h$.",
                working: "\\pi r^2 h",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\pi r^2 h$",
            commonErrors: [
              "Choosing (a) — that's the curved surface area formula.",
            ],
          },
        },
        {
          id: "cilm-u6-x1-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A rectangular water tank measures $50$ cm × $30$ cm × $40$ cm. Work out its capacity in litres ($1$ L $= 1000$ cm³).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Volume conversion",
                statement: "$V=lwh$; $1$ L $=1000$ cm³.",
              },
            ],
            steps: [
              {
                reasoning: "$V=50\\times30\\times40=60\\,000$ cm³.",
                working: "60000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$60\\,000\\div1000=60$ litres.",
                working: "60",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Capacity $=60$ litres.", marks: 1, markCode: "M" },
              {
                reasoning: "Correct units and conversion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60$ litres",
            commonErrors: ["Giving $60\\,000$ litres — must divide by $1000$."],
          },
        },
        {
          id: "cilm-u6-x1-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Convert $750$ ml to litres.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$75$ L" },
              { id: "b", text: "$0.075$ L" },
              { id: "c", text: "$7.5$ L" },
              { id: "d", text: "$0.75$ L" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "ml to L",
                statement: "$1$ L $=1000$ ml.",
              },
            ],
            steps: [
              {
                reasoning: "$750\\div1000=0.75$ L.",
                working: "0.75",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $0.75$ L",
            commonErrors: ["Choosing (a) — divided by $100$ not $1000$."],
          },
        },
        {
          id: "cilm-u6-x1-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car uses $7$ litres of fuel for every $100$ km. Work out the fuel used, in millilitres, for a journey of $350$ km.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Fuel consumption",
                statement: "Fuel $=\\frac{7}{100}\\times d$; $1$ L $=1000$ ml.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fuel $=7\\times3.5=24.5$ litres (or $\\frac{7}{100}\\times350$).",
                working: "24.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$24.5\\times1000=24\\,500$ ml.",
                working: "24500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fuel used $=24\\,500$ ml.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct scaling and conversion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$24\\,500$ ml",
            commonErrors: ["Using $7$ litres per km instead of per $100$ km."],
          },
        },
      ],
    },
  ],
};
