import type { Lesson } from "../../../types.ts";

export const lesson32: Lesson = {
  id: "ciam-u3-lesson-3-2",
  code: "3-2",
  title: "Trigonometric Identities",
  goal: "I CAN use trigonometric identities to simplify and solve.",
  standards: ["0606: trigonometric identities"],
  vocabulary: [
    {
      term: "Identity",
      definition: "Equation true for all values of variable.",
    },
    {
      term: "Pythagorean identity",
      definition: "$\\sin^2\\theta+\\cos^2\\theta=1$.",
    },
    {
      term: "Double angle",
      definition: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$ etc.",
    },
    {
      term: "Reciprocal",
      definition:
        "$\\csc=\\frac1\\sin$, $\\sec=\\frac1\\cos$, $\\cot=\\frac1{\\tan}$.",
    },
  ],
  concepts: [
    {
      id: "ciam-u3-s2-basic",
      title: "Basic identities",
      skill: "Use Pythagorean and reciprocal identities at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "The master identity",
            body: "The Pythagorean identity $\\sin^2\\theta+\\cos^2\\theta=1$ comes straight from Pythagoras applied to the unit circle — it is true for every angle. From it you can derive the other two forms: divide by $\\cos^2\\theta$ to get $1+\\tan^2\\theta=\\sec^2\\theta$, or by $\\sin^2\\theta$ to get $1+\\cot^2\\theta=\\csc^2\\theta$. These let you convert between trig functions freely, which is essential for simplifying expressions and proving identities.",
            figure: {
              kind: "geometry",
              view: {
                x: [-1.5, 4.5],
                y: [-1.5, 4],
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
                  to: [1.93, 2.3],
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [1.93, 0],
                },
                {
                  t: "segment",
                  from: [1.93, 0],
                  to: [1.93, 2.3],
                  dashed: true,
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [3, 0],
                  to: [1.93, 2.3],
                  radius: 0.8,
                  label: "\\theta",
                },
                {
                  t: "label",
                  at: [0.9, -0.5],
                  text: "cos $\\theta$",
                },
                {
                  t: "label",
                  at: [2.45, 1.3],
                  text: "sin $\\theta$",
                },
                {
                  t: "label",
                  at: [1.93, 2.65],
                  text: "P",
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.3, -0.4],
                },
              ],
              caption:
                "On the unit circle, $\\sin\\theta$ and $\\cos\\theta$ are the coordinates of $P$.",
            },
          },
          {
            heading: "Using identities",
            body: "To simplify an expression containing squares of trig functions, replace $\\sin^2\\theta$ with $1-\\cos^2\\theta$ (or vice versa) to reduce to a single function. For example $\\frac{\\sin^2\\theta}{1-\\cos^2\\theta}=\\frac{\\sin^2\\theta}{\\sin^2\\theta}=1$. To prove an identity, work on one side only — usually the more complicated side — until it matches the other; never move terms across the equals sign in an identity proof.",
          },
        ],
        keyFormulas: [
          {
            name: "Pythagorean",
            statement: "$\\sin^2\\theta+\\cos^2\\theta=1$",
          },
          {
            name: "Tangent forms",
            statement:
              "$1+\\tan^2\\theta=\\sec^2\\theta$; $1+\\cot^2\\theta=\\csc^2\\theta$",
          },
        ],
        workedExample: {
          problem: "Simplify $\\sin^2\\theta\\sec^2\\theta$.",
          solution:
            "$\\sec^2\\theta=\\frac{1}{\\cos^2\\theta}$, so the expression is $\\frac{\\sin^2\\theta}{\\cos^2\\theta}=\\tan^2\\theta$. Alternatively: $\\sin^2\\theta\\cdot\\frac{1}{\\cos^2\\theta}=\\tan^2\\theta$ directly.",
          figure: {
            kind: "geometry",
            view: {
              x: [-1.5, 5.5],
              y: [-1.5, 4.5],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, 0],
                  [4, 3],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "rightAngle",
                at: [4, 0],
                from: [0, 0],
                to: [4, 3],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 0],
                to: [4, 3],
                radius: 0.9,
                label: "\\theta",
              },
              {
                t: "label",
                at: [2, -0.55],
                text: "$4$",
              },
              {
                t: "label",
                at: [4.55, 1.5],
                text: "$3$",
              },
              {
                t: "label",
                at: [1.7, 2.2],
                text: "$5$",
              },
            ],
            caption:
              "Right triangle with angle $\\theta$: $\\sin\\theta=\\frac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta=\\frac{\\text{adj}}{\\text{hyp}}$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u3-s2-ba-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the right-angled triangle shown, the hypotenuse is $5$ and the side opposite $\\theta$ is $3$. Write down $\\cos\\theta$.",
          figure: {
            kind: "geometry",
            view: {
              x: [-1.5, 5.5],
              y: [-1.5, 4.5],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, 0],
                  [4, 3],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "rightAngle",
                at: [4, 0],
                from: [0, 0],
                to: [4, 3],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 0],
                to: [4, 3],
                radius: 0.9,
                label: "\\theta",
              },
              {
                t: "label",
                at: [4.55, 1.5],
                text: "$3$",
              },
              {
                t: "label",
                at: [1.7, 2.2],
                text: "$5$",
              },
            ],
            caption:
              "Right triangle: hypotenuse $5$, side opposite $\\theta$ is $3$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{3}{5}$" },
              { id: "b", text: "$\\frac{4}{5}$" },
              { id: "c", text: "$\\frac{5}{4}$" },
              { id: "d", text: "$\\frac{3}{4}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pythagoras then ratio",
                statement:
                  "Find the adjacent side, then use $\\cos\\theta=\\frac{\\text{adj}}{\\text{hyp}}$.",
              },
            ],
            steps: [
              {
                reasoning: "Adjacent side $=\\sqrt{5^2-3^2}=\\sqrt{16}=4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\cos\\theta=\\frac{4}{5}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\cos\\theta=\\frac{4}{5}$",
            commonErrors: [
              "Writing $\\cos\\theta=\\frac{3}{5}$ — that is $\\sin\\theta$.",
            ],
          },
        },
        {
          id: "ciam-u3-s2-ba-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\sin^2\\theta+\\cos^2\\theta$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sin 2\\theta$" },
              { id: "b", text: "1" },
              { id: "c", text: "$\\cos 2\\theta$" },
              { id: "d", text: "$\\tan\\theta$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagorean identity",
                statement: "Sum of squares = 1.",
              },
            ],
            steps: [
              {
                reasoning: "Identity: $\\sin^2+\\cos^2=1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "ciam-u3-s2-ba-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "If $\\sin\\theta=\\frac35$, find $\\cos\\theta$ (acute).",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.8 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pythagorean",
                statement: "Solve for cos.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\cos^2\\theta=1-\\frac9{25}=\\frac{16}{25}$ → $\\cos\\theta=\\frac45$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $0.8$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac45$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Prove $\\sin\\theta\\sec\\theta=\\tan\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Identity proof",
                statement: "Use reciprocal identity.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sec\\theta=\\frac{1}{\\cos\\theta}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "LHS $=\\frac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta$ = RHS. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Proven.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proven",
          },
        },
        {
          id: "ciam-u3-s2-ba-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Show that $\\frac{1-\\cos^2\\theta}{\\sin\\theta}=\\sin\\theta$ for $\\sin\\theta\\neq0$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Identity proof",
                statement: "Use Pythagorean.",
              },
            ],
            steps: [
              {
                reasoning: "$1-\\cos^2\\theta=\\sin^2\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "LHS $=\\frac{\\sin^2\\theta}{\\sin\\theta}=\\sin\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Condition $\\sin\\theta\\neq0$ ensures division valid.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Proven. ✓", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proven",
          },
        },
        {
          id: "ciam-u3-s2-ba-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\sec\\theta$ is equal to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{\\tan\\theta}$" },
              { id: "b", text: "$\\frac{1}{\\sin\\theta}$" },
              { id: "c", text: "$\\cos\\theta$" },
              { id: "d", text: "$\\frac{1}{\\cos\\theta}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reciprocal",
                statement: "$\\sec=\\frac1\\cos$.",
              },
            ],
            steps: [
              {
                reasoning: "Secant is reciprocal of cosine.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sec\\theta=\\frac{1}{\\cos\\theta}$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "If $\\cos\\theta=\\frac{5}{13}$ for an acute angle, find $\\sin\\theta$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.923, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagorean",
                statement: "$\\sin^2+\\cos^2=1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sin^2\\theta=1-\\frac{25}{169}=\\frac{144}{169}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\sin\\theta=\\frac{12}{13}\\approx0.923$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{12}{13}$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Prove that $\\cos\\theta\\sec\\theta=\\cos^2\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Identity proof",
                statement: "Use reciprocal identity.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sec\\theta=\\frac{1}{\\cos\\theta}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "LHS $=\\cos\\theta\\cdot\\frac{1}{\\cos\\theta}=\\cos^2\\theta$ = RHS. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Proven.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proven",
          },
        },
        {
          id: "ciam-u3-s2-ba-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The identity $1+\\tan^2\\theta$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\csc^2\\theta$" },
              { id: "b", text: "$\\sec^2\\theta$" },
              { id: "c", text: "$\\cos^2\\theta$" },
              { id: "d", text: "$\\sin^2\\theta$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Tangent form",
                statement: "Divide Pythagorean by $\\cos^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$1+\\tan^2\\theta=\\sec^2\\theta$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sec^2\\theta$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "If $\\tan\\theta=\\frac34$ for an acute angle, find $\\cos\\theta$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.8 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pythagorean",
                statement: "Use $1+\\tan^2=\\sec^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sec^2\\theta=1+\\frac{9}{16}=\\frac{25}{16}$ → $\\sec\\theta=\\frac54$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\cos\\theta=\\frac45=0.8$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.8$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Prove that $\\tan\\theta\\cos\\theta=\\sin\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Identity proof",
                statement: "Use $\\tan=\\frac{\\sin}{\\cos}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\tan\\theta\\cos\\theta=\\frac{\\sin\\theta}{\\cos\\theta}\\cdot\\cos\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=\\sin\\theta$ = RHS. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Proven.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proven",
          },
        },
        {
          id: "ciam-u3-s2-ba-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The identity $1+\\cot^2\\theta$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sec^2\\theta$" },
              { id: "b", text: "$\\tan^2\\theta$" },
              { id: "c", text: "$\\csc^2\\theta$" },
              { id: "d", text: "$1$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Cotangent form",
                statement: "Divide Pythagorean by $\\sin^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$1+\\cot^2\\theta=\\csc^2\\theta$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\csc^2\\theta$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "If $\\cos\\theta=-\\frac45$ for an obtuse angle, find $\\sin\\theta$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.6 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pythagorean",
                statement: "Choose positive sine.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sin^2\\theta=1-\\frac{16}{25}=\\frac{9}{25}$; obtuse angle has $\\sin\\theta>0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\sin\\theta=\\frac35=0.6$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.6$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q13",
          difficulty: "core",
          totalMarks: 4,
          stem: "Prove that $(\\sin\\theta+\\cos\\theta)^2=1+2\\sin\\theta\\cos\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Identity proof",
                statement: "Expand and use Pythagorean.",
              },
            ],
            steps: [
              {
                reasoning:
                  "LHS $=\\sin^2\\theta+2\\sin\\theta\\cos\\theta+\\cos^2\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$=(\\sin^2\\theta+\\cos^2\\theta)+2\\sin\\theta\\cos\\theta=1+2\\sin\\theta\\cos\\theta$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Equals RHS. ✓", marks: 1, markCode: "M" },
              { reasoning: "Proven.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proven",
          },
        },
        {
          id: "ciam-u3-s2-ba-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For $\\sin\\theta\\neq0$, which expression always equals 1?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sin\\theta\\csc\\theta$" },
              { id: "b", text: "$\\sin\\theta+\\csc\\theta$" },
              { id: "c", text: "$\\sin\\theta\\tan\\theta$" },
              { id: "d", text: "$\\sin\\theta\\sec\\theta$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reciprocal",
                statement: "$\\sin\\csc=1$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin\\theta\\cdot\\frac{1}{\\sin\\theta}=1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sin\\theta\\csc\\theta$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Evaluate $\\sin^2 30°+\\cos^2 60°$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Exact values",
                statement: "Use standard angles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sin30°=\\frac12$, $\\cos60°=\\frac12$ → $\\frac14+\\frac14=\\frac12$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $0.5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.5$",
          },
        },
        {
          id: "ciam-u3-s2-ba-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement is NOT an identity?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$",
              },
              { id: "b", text: "$\\sec\\theta=\\frac{1}{\\cos\\theta}$" },
              { id: "c", text: "$\\sin^2\\theta+\\cos^2\\theta=2$" },
              { id: "d", text: "$1+\\tan^2\\theta=\\sec^2\\theta$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagorean",
                statement: "Sum of squares is 1.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin^2+\\cos^2=1$, not 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Option a",
          },
        },
      ],
    },
    {
      id: "ciam-u3-s2-double",
      title: "Double angle and compound angle",
      skill: "Use double-angle identities at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Where they come from",
            body: "Double-angle formulae express $\\sin 2\\theta$, $\\cos 2\\theta$ and $\\tan 2\\theta$ in terms of $\\sin\\theta$ and $\\cos\\theta$. They arise from the compound-angle formulae with both angles equal. The three forms of $\\cos 2\\theta$ — $\\cos^2\\theta-\\sin^2\\theta$, $2\\cos^2\\theta-1$, $1-2\\sin^2\\theta$ — are all equivalent via the Pythagorean identity, and you choose whichever suits the problem (e.g. use $2\\cos^2\\theta-1$ when you know $\\cos\\theta$ but not $\\sin\\theta$).",
          },
          {
            heading: "Finding values",
            body: "Given one trig value, first find the others using $\\sin^2+\\cos^2=1$, choosing signs from the quadrant. Then apply the double-angle formulae. For exact values, look for Pythagorean triples: if $\\sin\\theta=\\frac35$ then $\\cos\\theta=\\frac45$ (acute), giving $\\sin2\\theta=\\frac{24}{25}$ and $\\cos2\\theta=\\frac{7}{25}$.",
          },
        ],
        keyFormulas: [
          {
            name: "Double angle",
            statement: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$",
          },
          {
            name: "Cos double",
            statement:
              "$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=2\\cos^2\\theta-1=1-2\\sin^2\\theta$",
          },
        ],
        workedExample: {
          problem: "Find $\\cos2\\theta$ given $\\cos\\theta=\\frac{1}{3}$.",
          solution:
            "Use $\\cos2\\theta=2\\cos^2\\theta-1$ (only cos needed): $2\\times\\frac19-1=\\frac{2}{9}-\\frac{9}{9}=-\\frac79$. This is much faster than finding $\\sin\\theta$ first.",
          figure: {
            kind: "geometry",
            view: {
              x: [-1.5, 4.2],
              y: [-1, 4],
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
                to: [3, 0],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [2.298, 1.928],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0.521, 2.955],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [3, 0],
                to: [2.298, 1.928],
                radius: 0.7,
                label: "\\theta",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [3, 0],
                to: [0.521, 2.955],
                radius: 1.15,
                label: "2\\theta",
              },
              {
                t: "point",
                at: [0, 0],
                label: "O",
                labelOffset: [0.3, -0.4],
              },
              {
                t: "point",
                at: [3, 0],
                label: "A",
              },
              {
                t: "point",
                at: [0.521, 2.955],
                label: "C",
                labelOffset: [0.4, 0.2],
              },
            ],
            caption:
              "Angle $AOC=2\\theta$ when $\\angle AOB=\\angle BOC=\\theta$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u3-s2-db-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows angles $\\theta$ and $2\\theta$ at the centre $O$ of a circle. Given $\\cos\\theta=\\frac{4}{5}$, use $\\cos2\\theta=2\\cos^2\\theta-1$ to find $\\cos2\\theta$.",
          figure: {
            kind: "geometry",
            view: {
              x: [-1.5, 4.2],
              y: [-1, 4],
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
                to: [3, 0],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [2.298, 1.928],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0.521, 2.955],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [3, 0],
                to: [2.298, 1.928],
                radius: 0.7,
                label: "\\theta",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [3, 0],
                to: [0.521, 2.955],
                radius: 1.15,
                label: "2\\theta",
              },
              {
                t: "point",
                at: [0, 0],
                label: "O",
                labelOffset: [0.3, -0.4],
              },
            ],
            caption: "$\\angle AOC = 2\\theta$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "cos 2θ", answer: 0.28, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\cos2\\theta=2\\cos^2\\theta-1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute $\\cos\\theta=\\frac45$: $2\\left(\\frac{16}{25}\\right)-1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=\\frac{32}{25}-1=\\frac{7}{25}=0.28$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\cos2\\theta=\\frac{7}{25}$",
            commonErrors: [
              "Using $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$ without finding $\\sin\\theta$.",
            ],
          },
        },
        {
          id: "ciam-u3-s2-db-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\sin2\\theta$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sin^2\\theta-\\cos^2\\theta$" },
              { id: "b", text: "$\\sin\\theta+\\cos\\theta$" },
              { id: "c", text: "$2\\sin\\theta\\cos\\theta$" },
              { id: "d", text: "$2\\sin\\theta$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Double angle",
                statement: "Standard identity.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\sin\\theta\\cos\\theta$",
          },
        },
        {
          id: "ciam-u3-s2-db-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "If $\\cos\\theta=\\frac{1}{2}$, find $\\cos2\\theta$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cos double",
                statement: "$2\\cos^2-1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\cos2\\theta=2(\\frac14)-1=\\frac12-1=-\\frac12$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $-0.5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-\\frac12$",
          },
        },
        {
          id: "ciam-u3-s2-db-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "If $\\sin\\theta=\\frac45$ (acute), find $\\sin2\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Double angle",
                statement: "Find cos first.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos\\theta=\\sqrt{1-\\frac{16}{25}}=\\frac35$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\sin2\\theta=2\\times\\frac45\\times\\frac35=\\frac{24}{25}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $\\frac{24}{25}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{24}{25}$",
          },
        },
        {
          id: "ciam-u3-s2-db-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Prove $\\frac{\\sin2\\theta}{1+\\cos2\\theta}=\\tan\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Identity proof",
                statement: "Substitute double angles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$; $1+\\cos2\\theta=1+(1-2\\sin^2\\theta)=2\\cos^2\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "LHS $=\\frac{2\\sin\\theta\\cos\\theta}{2\\cos^2\\theta}=\\frac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Alternative: $1+\\cos2\\theta=2\\cos^2\\theta$ directly. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Proven.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proven",
          },
        },
        {
          id: "ciam-u3-s2-db-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\cos2\\theta$ can be written as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1+\\sin^2\\theta$" },
              { id: "b", text: "$\\cos^2\\theta+\\sin^2\\theta$" },
              { id: "c", text: "$2\\cos^2\\theta-1$" },
              { id: "d", text: "$2\\sin\\theta$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cos double",
                statement: "One of three forms.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos2\\theta=2\\cos^2\\theta-1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\cos^2\\theta-1$",
          },
        },
        {
          id: "ciam-u3-s2-db-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "If $\\cos\\theta=\\frac35$ for an acute angle, find $\\sin2\\theta$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.96 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Double angle",
                statement: "Find sin first.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sin\\theta=\\frac45$; $\\sin2\\theta=2\\times\\frac45\\times\\frac35=\\frac{24}{25}=0.96$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 0.96.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.96$",
          },
        },
        {
          id: "ciam-u3-s2-db-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Given $\\sin\\theta=\\frac{5}{13}$ for an acute angle, find $\\cos2\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cos double",
                statement: "$1-2\\sin^2\\theta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\cos2\\theta=1-2\\left(\\frac{5}{13}\\right)^2=1-\\frac{50}{169}=\\frac{119}{169}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              {
                reasoning: "Final: $\\frac{119}{169}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{119}{169}$",
          },
        },
        {
          id: "ciam-u3-s2-db-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The expression $\\sin2\\theta$ can be rewritten as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sin\\theta(1-\\cos\\theta)$" },
              { id: "b", text: "$\\sin^2\\theta-\\cos^2\\theta$" },
              { id: "c", text: "$2\\sin\\theta\\cos\\theta$" },
              { id: "d", text: "$2\\tan\\theta$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Double angle", statement: "Standard." },
            ],
            steps: [
              {
                reasoning: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\sin\\theta\\cos\\theta$",
          },
        },
        {
          id: "ciam-u3-s2-db-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "If $\\sin\\theta=\\frac23$ for an acute angle, find $\\cos2\\theta$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.111, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cos double",
                statement: "$1-2\\sin^2\\theta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\cos2\\theta=1-2\\times\\frac49=1-\\frac89=\\frac19\\approx0.111$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $\\frac19$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac19$",
          },
        },
        {
          id: "ciam-u3-s2-db-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Prove that $\\frac{\\sin2\\theta}{\\sin\\theta}=2\\cos\\theta$ for $\\sin\\theta\\neq0$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Identity proof",
                statement: "Use double angle.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "LHS $=\\frac{2\\sin\\theta\\cos\\theta}{\\sin\\theta}=2\\cos\\theta$ = RHS. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Proven.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proven",
          },
        },
        {
          id: "ciam-u3-s2-db-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$\\tan2\\theta$ can be written as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\tan\\theta$" },
              { id: "b", text: "$\\frac{2\\tan\\theta}{1-\\tan^2\\theta}$" },
              { id: "c", text: "$\\frac{\\sin2\\theta}{\\cos\\theta}$" },
              { id: "d", text: "$1-\\tan^2\\theta$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Tan double",
                statement: "Standard identity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\tan2\\theta=\\frac{2\\tan\\theta}{1-\\tan^2\\theta}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{2\\tan\\theta}{1-\\tan^2\\theta}$",
          },
        },
        {
          id: "ciam-u3-s2-db-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "If $\\tan\\theta=\\frac{5}{12}$ for an acute angle, find $\\sin2\\theta$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.71, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Double angle",
                statement: "Find sin/cos from tan.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\sin\\theta=\\frac5{13}$, $\\cos\\theta=\\frac{12}{13}$; $\\sin2\\theta=\\frac{120}{169}\\approx0.71$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $\\frac{120}{169}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{120}{169}$",
          },
        },
        {
          id: "ciam-u3-s2-db-q13",
          difficulty: "core",
          totalMarks: 4,
          stem: "Prove that $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$ using $\\cos(\\alpha+\\beta)$ with $\\alpha=\\beta=\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Derive identity",
                statement: "Compound angle formula.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\cos(\\theta+\\theta)=\\cos\\theta\\cos\\theta-\\sin\\theta\\sin\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$. ✓",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equivalently $2\\cos^2\\theta-1$ by Pythagorean.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Proven.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proven",
          },
        },
        {
          id: "ciam-u3-s2-db-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "If $\\cos\\theta=\\frac{\\sqrt3}{2}$, then $\\cos2\\theta=$",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\frac12$" },
              { id: "b", text: "$\\frac34$" },
              { id: "c", text: "$\\frac{\\sqrt3}{2}$" },
              { id: "d", text: "$\\frac12$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cos double",
                statement: "$2\\cos^2-1$.",
              },
            ],
            steps: [
              {
                reasoning: "$2\\times\\frac34-1=\\frac12$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac12$",
          },
        },
        {
          id: "ciam-u3-s2-db-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "If $\\sin\\theta=\\frac12$ for an acute angle, find $\\cos2\\theta$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cos double",
                statement: "$1-2\\sin^2\\theta$.",
              },
            ],
            steps: [
              {
                reasoning: "$1-2\\times\\frac14=1-\\frac12=\\frac12$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $0.5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.5$",
          },
        },
        {
          id: "ciam-u3-s2-db-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is equivalent to $\\cos2\\theta$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\cos^2\\theta-1$" },
              { id: "b", text: "$\\sin^2\\theta+\\cos^2\\theta$" },
              { id: "c", text: "$1-\\sin^2\\theta$" },
              { id: "d", text: "$2\\sin\\theta\\cos\\theta$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cos double",
                statement: "Equivalent forms.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos2\\theta=2\\cos^2\\theta-1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\cos^2\\theta-1$",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciam-u3-s2-id-notes",
      title: "Trig identities — notes",
      summary: "Pythagorean, reciprocal, double angle.",
      sections: [
        {
          heading: "Basic",
          body: "$\\sin^2+\\cos^2=1$; $\\tan=\\sin/\\cos$; sec/csc/cot reciprocals.",
        },
        {
          heading: "Double angle",
          body: "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$; $\\cos2\\theta$ three forms.",
          figure: {
            kind: "geometry",
            view: {
              x: [-4, 4],
              y: [-1, 5],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 3.6],
                  [-2.6, 0],
                  [2.6, 0],
                ],
                fill: "url(#g-green)",
              },
              {
                t: "angle",
                at: [0, 3.6],
                from: [-2.6, 0],
                to: [2.6, 0],
                radius: 0.8,
                label: "2\\theta",
              },
              {
                t: "angle",
                at: [-2.6, 0],
                from: [0, 3.6],
                to: [2.6, 0],
                radius: 0.7,
                label: "\\theta",
              },
              {
                t: "angle",
                at: [2.6, 0],
                from: [0, 3.6],
                to: [-2.6, 0],
                radius: 0.7,
                label: "\\theta",
              },
              {
                t: "label",
                at: [0, 4.1],
                text: "A",
              },
              {
                t: "label",
                at: [-2.95, -0.35],
                text: "B",
              },
              {
                t: "label",
                at: [2.95, -0.35],
                text: "C",
              },
            ],
            caption:
              "Isosceles triangle: apex angle $2\\theta$, base angles $\\theta$.",
          },
        },
      ],
    },
  ],
};
