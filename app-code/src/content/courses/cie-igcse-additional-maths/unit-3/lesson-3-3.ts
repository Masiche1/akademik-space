import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "ciam-u3-lesson-3-3",
  code: "3-3",
  title: "Trigonometric Equations",
  goal: "I CAN solve trigonometric equations in a given interval.",
  standards: ["0606: trigonometric equations"],
  vocabulary: [
    {
      term: "Principal value",
      definition: "Angle in $(-90°,90°]$ for $\\sin^{-1}$ etc.",
    },
    {
      term: "Quadrant solutions",
      definition: "Trig equations often have 2 solutions per period.",
    },
    {
      term: "Interval",
      definition: "Range like $0°\\leq\\theta\\leq360°$ restricting solutions.",
    },
    {
      term: "Periodicity",
      definition: "Trig functions repeat every $360°$ or $2\\pi$.",
    },
  ],
  concepts: [
    {
      id: "ciam-u3-s3-basic",
      title: "Basic trig equations",
      skill:
        "Solve $\\sin\\theta=k$, $\\cos\\theta=k$, $\\tan\\theta=k$ at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "The quadrant method",
            body: "Inverse trig functions only return principal values — e.g. $\\sin^{-1}\\frac12=30°$, not $150°$. But the actual equation $\\sin\\theta=\\frac12$ has solutions in every quadrant where sine is positive: Q1 and Q2, giving $30°$ and $150°$. The pattern: sine is positive in Q1,Q2 and negative in Q3,Q4; cosine is positive in Q1,Q4; tangent is positive in Q1,Q3. Always find the principal (acute) angle first, then reflect it into the correct quadrants for the sign.",
            figure: {
              kind: "geometry",
              view: {
                x: [-4, 4],
                y: [-4, 4],
              },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 3,
                },
                {
                  t: "line",
                  through: [
                    [-3.5, 0],
                    [3.5, 0],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [0, -3.5],
                    [0, 3.5],
                  ],
                },
                {
                  t: "label",
                  at: [2.1, 2.1],
                  text: "I",
                },
                {
                  t: "label",
                  at: [-2.1, 2.1],
                  text: "II",
                },
                {
                  t: "label",
                  at: [-2.1, -2.1],
                  text: "III",
                },
                {
                  t: "label",
                  at: [2.1, -2.1],
                  text: "IV",
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.3, -0.4],
                },
              ],
              caption:
                "Quadrants I–IV; signs of $\\sin\\theta$, $\\cos\\theta$, $\\tan\\theta$ repeat cyclically.",
            },
          },
          {
            heading: "Intervals and periodicity",
            body: "Trig functions repeat every $360°$ (or $2\\pi$), so without a stated interval there are infinitely many solutions — add $360°n$. Exam questions almost always give an interval like $0°\\leq\\theta\\leq360°$ or $-180°\\leq\\theta\\leq180°$; list only solutions inside it. For negative angles or intervals crossing $0°$, draw the quadrants carefully or test each candidate.",
          },
        ],
        keyFormulas: [
          {
            name: "Quadrants",
            statement:
              "$\\sin$: Q1,Q2 pos; $\\cos$: Q1,Q4 pos; $\\tan$: Q1,Q3 pos",
          },
          { name: "Periodicity", statement: "Add $360°n$ for all solutions" },
        ],
        workedExample: {
          problem:
            "Solve $\\cos\\theta=-\\frac{\\sqrt2}{2}$, $0°\\leq\\theta<360°$.",
          solution:
            "Principal value: $\\cos^{-1}(\\frac{\\sqrt2}{2})=45°$, but we need cosine negative. $\\cos$ is negative in Q2,Q3. The reference angle is $45°$, so Q2 gives $180°-45°=135°$ and Q3 gives $180°+45°=225°$. Answer: $\\theta=135°$ or $225°$.",
          figure: {
            kind: "graph",
            x: [-0.5, 6.8],
            y: [-1.6, 1.6],
            series: [
              {
                kind: "fn",
                fn: {
                  name: "cos",
                  a: 1,
                  b: 1,
                  c: 0,
                },
                label: "$y=\\cos x$",
              },
              {
                kind: "fn",
                fn: {
                  name: "linear",
                  a: 0,
                  b: -0.7071067811865476,
                  c: 0,
                },
                label: "$y=-\\frac{\\sqrt2}{2}$",
                dashed: true,
              },
            ],
            points: [
              {
                at: [2.36, -0.71],
                label: "$135^\\circ$",
              },
              {
                at: [3.93, -0.71],
                label: "$225^\\circ$",
              },
            ],
            caption:
              "Solutions of $\\cos x = -\\frac{\\sqrt2}{2}$ for $0 \\le x < 2\\pi$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u3-s3-ba-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows $y=\\cos x$ and the line $y=-\\frac12$ for $0\\leq x\\leq2\\pi$. Write down the solutions of $\\cos x=-\\frac12$.",
          figure: {
            kind: "graph",
            x: [-0.3, 6.6],
            y: [-1.6, 1.6],
            series: [
              {
                kind: "fn",
                fn: {
                  name: "cos",
                  a: 1,
                  b: 1,
                  c: 0,
                },
                label: "$y=\\cos x$",
              },
              {
                kind: "fn",
                fn: {
                  name: "linear",
                  a: 0,
                  b: -0.5,
                  c: 0,
                },
                label: "$y=-\\frac12$",
                dashed: true,
              },
            ],
            points: [
              {
                at: [2.09, -0.5],
                label: "$120^\\circ$",
              },
              {
                at: [4.19, -0.5],
                label: "$240^\\circ$",
              },
            ],
            caption:
              "Solutions of $\\cos x = -\\frac12$ for $0 \\le x < 2\\pi$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$120^\\circ$ and $240^\\circ$" },
              { id: "b", text: "$60^\\circ$ and $300^\\circ$" },
              { id: "c", text: "$120^\\circ$ only" },
              { id: "d", text: "$240^\\circ$ only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Reading intersections",
                statement:
                  "Solutions are the x-coordinates of intersections of $y=\\cos x$ with $y=-\\frac12$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Intersections occur at $x=\\frac{2\\pi}{3}$ and $x=\\frac{4\\pi}{3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "In degrees: $120^\\circ$ and $240^\\circ$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$120^\\circ$ and $240^\\circ$",
            commonErrors: [
              "Giving $60^\\circ$ and $300^\\circ$ — the positive solutions of $\\cos x=\\frac12$.",
            ],
          },
        },
        {
          id: "ciam-u3-s3-ba-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\sin\\theta=\\frac12$, $0°\\leq\\theta<360°$ gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$60°,120°$" },
              { id: "b", text: "$30°,210°$" },
              { id: "c", text: "$30°$ only" },
              { id: "d", text: "$30°,150°$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Two quadrants.",
              },
            ],
            steps: [
              {
                reasoning: "Principal $30°$; sin positive Q1,Q2 → $30°,150°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30°,150°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Solve $\\tan\\theta=1$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "technique", name: "Trig equation", statement: "Q1,Q3." },
            ],
            steps: [
              {
                reasoning: "Principal $45°$; tan positive Q1,Q3 → $45°,225°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$45°,225°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Solve $\\cos\\theta=\\frac{\\sqrt3}{2}$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "technique", name: "Trig equation", statement: "Q1,Q4." },
            ],
            steps: [
              {
                reasoning: "Principal $30°$; cos positive Q1,Q4 → $30°,330°$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Verify: $\\cos330°=\\frac{\\sqrt3}{2}$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$30°,330°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Solve $2\\sin\\theta+1=0$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Isolate then solve",
                statement: "Linear in sin.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin\\theta=-\\frac12$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Principal $-30°$ → $330°$; sin negative Q3,Q4 → $210°,330°$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Verify both in interval. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $210°,330°$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$210°,330°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\sin\\theta=-\\frac12$, $0°\\leq\\theta<360°$ gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$210°,330°$" },
              { id: "b", text: "$30°,150°$" },
              { id: "c", text: "$330°$ only" },
              { id: "d", text: "$150°,210°$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Q3,Q4 for negative sine.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reference $30°$; sin negative → $180°+30°=210°$, $360°-30°=330°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$210°,330°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many solutions does $\\sin\\theta=0.5$ have in $0°\\leq\\theta<360°$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "Two quadrants.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin\\theta=0.5$ in Q1,Q2 → $30°,150°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Number of solutions: 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "ciam-u3-s3-ba-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Solve $\\cos\\theta=0$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Cosine zero at $90°,270°$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos\\theta=0$ when $\\theta=90°$ or $270°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both in interval. ✓", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$90°,270°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\tan\\theta=\\sqrt3$, $0°\\leq\\theta<360°$ gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$60°,240°$" },
              { id: "b", text: "$240°$ only" },
              { id: "c", text: "$30°,210°$" },
              { id: "d", text: "$60°,120°$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Q1,Q3 for tangent.",
              },
            ],
            steps: [
              {
                reasoning: "Reference $60°$; tan positive → $60°,240°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60°,240°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many solutions does $\\cos\\theta=-0.5$ have in $0°\\leq\\theta<360°$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "Two quadrants.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos\\theta=-0.5$ → $120°,240°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Number of solutions: 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "ciam-u3-s3-ba-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Solve $\\sin\\theta=-\\frac{\\sqrt2}{2}$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Q3,Q4 for negative sine.",
              },
            ],
            steps: [
              {
                reasoning: "Reference $45°$; sin negative → $225°,315°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both in interval. ✓", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$225°,315°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$\\sin\\theta=0$, $0°\\leq\\theta<360°$ gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0°,180°$" },
              { id: "b", text: "$0°$ only" },
              { id: "c", text: "$0°,360°$" },
              { id: "d", text: "$90°,270°$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Sine zero at $0°,180°$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin0°=\\sin180°=0$; $360°$ excluded.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0°,180°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many solutions does $\\tan\\theta=1$ have in $-180°\\leq\\theta<180°$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "One period in interval.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\tan\\theta=1$ at $45°,225°$ → in interval $45°,-135°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Number of solutions: 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "ciam-u3-s3-ba-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Solve $\\cos\\theta=0.5$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Q1,Q4 for positive cosine.",
              },
            ],
            steps: [
              {
                reasoning: "Reference $60°$; cos positive → $60°,300°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both in interval. ✓", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$60°,300°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$\\cos\\theta=1$, $0°\\leq\\theta<360°$ gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0°$ only" },
              { id: "b", text: "$0°,180°$" },
              { id: "c", text: "$0°,360°$" },
              { id: "d", text: "No solutions" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Endpoint excluded.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos0°=1$; $360°$ is not in $[0,360)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0°$",
          },
        },
        {
          id: "ciam-u3-s3-ba-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many solutions does $\\sin\\theta=1$ have in $0°\\leq\\theta<360°$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "Single maximum.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin\\theta=1$ only at $90°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Number of solutions: 1.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "ciam-u3-s3-ba-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$\\sin\\theta=-1$, $0°\\leq\\theta<360°$ gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$90°,270°$" },
              { id: "b", text: "$270°$ only" },
              { id: "c", text: "$270°,360°$" },
              { id: "d", text: "$210°,330°$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Trig equation",
                statement: "Minimum point.",
              },
            ],
            steps: [
              { reasoning: "$\\sin270°=-1$ only.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$270°$",
          },
        },
      ],
    },
    {
      id: "ciam-u3-s3-quadratic",
      title: "Quadratic trig equations",
      skill:
        "Solve equations like $a\\sin^2\\theta+b\\sin\\theta+c=0$ at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Reducing to a quadratic",
            body: "Equations like $2\\sin^2\\theta-\\sin\\theta-1=0$ look complicated but are just quadratics in disguise — treat $\\sin\\theta$ as the unknown, factorise or use the formula, then solve each resulting basic trig equation. The same works for $\\cos\\theta$ or $\\tan\\theta$ in place of $\\sin\\theta$. If the quadratic gives values outside $[-1,1]$ for sine/cosine, reject them immediately — sine and cosine can never exceed 1.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Solving via substitution $u=\\cos\\theta$",
                  columns: [
                    "Equation in $\\cos\\theta$",
                    "$\\cos\\theta$",
                    "$\\theta$ in $[0^\\circ,360^\\circ)$",
                  ],
                  rows: [
                    [
                      "$\\cos^2\\theta-\\cos\\theta=0$",
                      "$0$ or $1$",
                      "$0^\\circ,90^\\circ,270^\\circ$",
                    ],
                    [
                      "$2\\cos^2\\theta-1=0$",
                      "$\\pm\\frac{\\sqrt2}{2}$",
                      "$45^\\circ,135^\\circ,225^\\circ,315^\\circ$",
                    ],
                    ["$\\cos^2\\theta=1$", "$\\pm1$", "$0^\\circ,180^\\circ$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Combining solution sets",
            body: "Each valid value of $\\sin\\theta$ (or cos/tan) produces its own set of angles across the quadrants. Collect all angles from all cases and sort them into the required interval. It is easy to lose solutions — write each case separately, then merge. For $\\sin^2\\theta=\\frac34$ you get $\\sin\\theta=\\pm\\frac{\\sqrt3}{2}$, which yields four angles in $[0°,360°)$: $60°,120°,240°,300°$.",
          },
        ],
        keyFormulas: [
          {
            name: "Strategy",
            statement:
              "Solve as quadratic in $\\sin\\theta$ (or cos/tan), then solve each case",
          },
        ],
        workedExample: {
          problem:
            "Solve $\\cos^2\\theta-\\cos\\theta=0$, $0°\\leq\\theta<360°$.",
          solution:
            "Factorise: $\\cos\\theta(\\cos\\theta-1)=0$ → $\\cos\\theta=0$ or $\\cos\\theta=1$. Case 1: $\\cos\\theta=0$ → $\\theta=90°,270°$. Case 2: $\\cos\\theta=1$ → $\\theta=0°$. Combined: $0°,90°,270°$. All within interval ✓.",
          figure: {
            kind: "geometry",
            view: {
              x: [-4, 4],
              y: [-4, 4],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 3,
                dashed: true,
              },
              {
                t: "segment",
                from: [0, 0],
                to: [3, 0],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0, 3],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0, -3],
              },
              {
                t: "point",
                at: [3, 0],
                label: "$0^\\circ$",
                labelOffset: [0.4, -0.4],
              },
              {
                t: "point",
                at: [0, 3],
                label: "$90^\\circ$",
                labelOffset: [-0.9, 0.3],
              },
              {
                t: "point",
                at: [0, -3],
                label: "$270^\\circ$",
                labelOffset: [-0.9, -0.3],
              },
              {
                t: "point",
                at: [0, 0],
                label: "O",
                labelOffset: [0.3, -0.4],
              },
            ],
            caption:
              "$\\cos^2\\theta-\\cos\\theta=0 \\Rightarrow \\cos\\theta=0$ or $1$: solutions $0^\\circ,90^\\circ,270^\\circ$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u3-s3-qu-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows the unit circle with the angles $30^\\circ$, $150^\\circ$, $210^\\circ$ and $330^\\circ$ marked. Which of these angles satisfy $\\sin\\theta=-\\frac12$?",
          figure: {
            kind: "geometry",
            view: {
              x: [-4, 4],
              y: [-3, 3],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 3,
              },
              {
                t: "segment",
                from: [0, 0],
                to: [2.598, 1.5],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [-2.598, 1.5],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [-2.598, -1.5],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [2.598, -1.5],
              },
              {
                t: "point",
                at: [2.598, 1.5],
                label: "$30^\\circ$",
                labelOffset: [0.5, 0.4],
              },
              {
                t: "point",
                at: [-2.598, 1.5],
                label: "$150^\\circ$",
                labelOffset: [-0.5, 0.4],
              },
              {
                t: "point",
                at: [-2.598, -1.5],
                label: "$210^\\circ$",
                labelOffset: [-0.5, -0.4],
              },
              {
                t: "point",
                at: [2.598, -1.5],
                label: "$330^\\circ$",
                labelOffset: [0.5, -0.4],
              },
              {
                t: "point",
                at: [0, 0],
                label: "O",
                labelOffset: [0.3, -0.4],
              },
            ],
            caption: "$\\sin\\theta=-\\frac12$ in quadrants III and IV.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$150^\\circ$ and $210^\\circ$" },
              { id: "b", text: "$30^\\circ$ and $330^\\circ$" },
              { id: "c", text: "$210^\\circ$ and $330^\\circ$" },
              { id: "d", text: "$150^\\circ$ and $330^\\circ$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sign of sine",
                statement: "$\\sin\\theta<0$ in quadrants III and IV.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reference angle is $30^\\circ$; negative sine puts solutions in QIII ($210^\\circ$) and QIV ($330^\\circ$).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $210^\\circ$ and $330^\\circ$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$210^\\circ$ and $330^\\circ$",
            commonErrors: [
              "Choosing $150^\\circ$ — that has $\\sin\\theta=+\\frac12$ (QII).",
            ],
          },
        },
        {
          id: "ciam-u3-s3-qu-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\sin^2\\theta-1=0$ gives $\\sin\\theta=$…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$ only" },
              { id: "b", text: "$\\pm2$" },
              { id: "c", text: "$\\pm1$" },
              { id: "d", text: "0" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Factorise",
                statement: "Difference of squares.",
              },
            ],
            steps: [
              {
                reasoning: "$(\\sin-1)(\\sin+1)=0$ → $\\sin=\\pm1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\pm1$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Solve $\\tan^2\\theta=1$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quadratic trig",
                statement: "Factorise first.",
              },
            ],
            steps: [
              {
                reasoning: "$\\tan\\theta=\\pm1$ → $45°,135°,225°,315°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$45°,135°,225°,315°$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Solve $2\\cos^2\\theta-\\cos\\theta-1=0$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quadratic trig",
                statement: "Factorise then solve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$(2\\cos\\theta+1)(\\cos\\theta-1)=0$ → $\\cos\\theta=-\\frac12$ or $1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\cos\\theta=-\\frac12$: $120°,240°$; $\\cos\\theta=1$: $0°$. All four: $0°,120°,240°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0°,120°,240°$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Solve $\\sin^2\\theta=\\frac{3}{4}$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Square root then solve",
                statement: "Two cases for sin.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin\\theta=\\pm\\frac{\\sqrt3}{2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\sin=\\frac{\\sqrt3}{2}$: $60°,120°$; $\\sin=-\\frac{\\sqrt3}{2}$: $240°,300°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "All four in interval. ✓", marks: 1, markCode: "M" },
              {
                reasoning: "Answer: $60°,120°,240°,300°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60°,120°,240°,300°$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\cos^2\\theta=1$ gives $\\cos\\theta=$…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$ only" },
              { id: "b", text: "$0$" },
              { id: "c", text: "$\\pm2$" },
              { id: "d", text: "$\\pm1$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Square root",
                statement: "Take both signs.",
              },
            ],
            steps: [
              { reasoning: "$\\cos\\theta=\\pm1$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\pm1$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many solutions does $\\tan^2\\theta=3$ have in $0°\\leq\\theta<360°$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "Tangent has two per period.",
              },
            ],
            steps: [
              {
                reasoning: "$\\tan\\theta=\\pm\\sqrt3$ → $60°,120°,240°,300°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Number of solutions: 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "ciam-u3-s3-qu-q7",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Solve $2\\sin^2\\theta+\\sin\\theta-1=0$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quadratic trig",
                statement: "Factorise then solve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$(2\\sin\\theta-1)(\\sin\\theta+1)=0$ → $\\sin\\theta=\\frac12$ or $-1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\sin\\theta=\\frac12$: $30°,150°$; $\\sin\\theta=-1$: $270°$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "All three in interval. ✓",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $30°,150°,270°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30°,150°,270°$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\sin^2\\theta=\\frac14$, $0°\\leq\\theta<360°$ has how many solutions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "2" },
              { id: "c", text: "4" },
              { id: "d", text: "1" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "Two sine values.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin\\theta=\\pm\\frac12$ gives four angles.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "ciam-u3-s3-qu-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many solutions does $\\cos^2\\theta=\\frac12$ have in $0°\\leq\\theta<360°$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "Four quadrants.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\cos\\theta=\\pm\\frac{\\sqrt2}{2}$ → $45°,135°,225°,315°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Number of solutions: 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "ciam-u3-s3-qu-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Solve $3\\tan^2\\theta-1=0$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quadratic trig",
                statement: "Isolate then solve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\tan^2\\theta=\\frac13$ → $\\tan\\theta=\\pm\\frac1{\\sqrt3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\tan\\theta=\\frac1{\\sqrt3}$: $30°,210°$; $\\tan\\theta=-\\frac1{\\sqrt3}$: $150°,330°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "All four in interval. ✓", marks: 1, markCode: "M" },
              {
                reasoning: "Answer: $30°,150°,210°,330°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30°,150°,210°,330°$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$\\sin^2\\theta-3\\sin\\theta+2=0$ gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sin\\theta=1$ only" },
              { id: "b", text: "$\\sin\\theta=1$ or $2$" },
              { id: "c", text: "$\\sin\\theta=-1$ or $2$" },
              { id: "d", text: "No real solutions" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Factorise",
                statement: "Reject $\\sin=2$.",
              },
            ],
            steps: [
              {
                reasoning: "$(\\sin-1)(\\sin-2)=0$; $\\sin=2$ impossible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sin\\theta=1$ or $2$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many solutions does $4\\cos^2\\theta-3=0$ have in $0°\\leq\\theta<360°$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "Two cos values.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\cos\\theta=\\pm\\frac{\\sqrt3}{2}$ → four angles.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Number of solutions: 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "ciam-u3-s3-qu-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Solve $\\cos^2\\theta-2\\cos\\theta+1=0$, $0°\\leq\\theta<360°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quadratic trig",
                statement: "Perfect square.",
              },
            ],
            steps: [
              {
                reasoning: "$(\\cos\\theta-1)^2=0$ → $\\cos\\theta=1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\cos\\theta=1$ → $\\theta=0°$ only.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0°$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which equation has NO solution in $0°\\leq\\theta<360°$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sin^2\\theta-1=0$" },
              { id: "b", text: "$\\cos^2\\theta=\\frac12$" },
              { id: "c", text: "$\\sin^2\\theta+1=0$" },
              { id: "d", text: "$\\tan^2\\theta=1$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Domain check",
                statement: "$\\sin^2\\ge0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sin^2\\theta+1=0$ would need $\\sin^2\\theta=-1$, impossible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sin^2\\theta+1=0$",
          },
        },
        {
          id: "ciam-u3-s3-qu-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many solutions does $\\sin^2\\theta=\\cos^2\\theta$ have in $0°\\leq\\theta<360°$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Count solutions",
                statement: "Equivalent to $\\tan^2=1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\tan^2\\theta=1$ → $\\tan\\theta=\\pm1$ → $45°,135°,225°,315°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Number of solutions: 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "ciam-u3-s3-qu-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$\\cos^2\\theta-\\cos\\theta=0$ gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0°,180°$" },
              { id: "b", text: "$0°,90°,270°$" },
              { id: "c", text: "$90°,270°$" },
              { id: "d", text: "$0°,90°$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "technique", name: "Factorise", statement: "Two cases." },
            ],
            steps: [
              {
                reasoning:
                  "$\\cos\\theta=0$ → $90°,270°$; $\\cos\\theta=1$ → $0°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0°,90°,270°$",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciam-u3-s3-eq-notes",
      title: "Trig equations — notes",
      summary: "Quadrant method and quadratic forms.",
      sections: [
        {
          heading: "Basic",
          body: "Principal value + quadrant rules. sin: Q1,Q2; cos: Q1,Q4; tan: Q1,Q3.",
        },
        {
          heading: "Quadratic",
          body: "Solve as quadratic in sin/cos/tan, then solve each result.",
        },
      ],
    },
  ],
};
