import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "ciam-u6-lesson-6-3",
  code: "4-5",
  title: "Further Differentiation",
  goal: "I CAN use product, quotient and chain rules to differentiate.",
  standards: ["0606: differentiation rules"],
  vocabulary: [
    {
      term: "Product rule",
      definition: "$(uv)'=u'v+uv'$ for product of functions.",
    },
    {
      term: "Quotient rule",
      definition: "$\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$.",
    },
    {
      term: "Chain rule",
      definition:
        "Derivative of composite $f(g(x))$ is $f'(g(x))\\cdot g'(x)$.",
    },
    {
      term: "Composite",
      definition: "Function of a function, e.g. $(2x+1)^3$.",
    },
  ],
  concepts: [
    {
      id: "ciam-u6-s3-product",
      title: "Product and quotient rules",
      skill: "Differentiate products and quotients at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Product rule",
            body: "When differentiating a product $y=u(x)v(x)$ you cannot just multiply the derivatives — the product rule says $\\frac{dy}{dx}=u'v+uv'$. Think of it as: differentiate the first factor keeping the second fixed, add the first factor times the derivative of the second. For example, $y=x^2\\sin x$ needs both terms because both factors depend on $x$.",
            figure: {
              kind: "geometry",
              view: {
                x: [-0.5, 10.5],
                y: [-1.5, 3.5],
              },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, -0.6],
                    [3.4, -0.6],
                    [3.4, 0.6],
                    [0, 0.6],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "label",
                  at: [1.7, 0],
                  text: "$u$",
                },
                {
                  t: "segment",
                  from: [3.5, 0],
                  to: [4.3, 0],
                  arrow: true,
                },
                {
                  t: "polygon",
                  points: [
                    [4.5, -0.6],
                    [7.9, -0.6],
                    [7.9, 0.6],
                    [4.5, 0.6],
                  ],
                  fill: "url(#g-green)",
                },
                {
                  t: "label",
                  at: [6.2, 0],
                  text: "$v$",
                },
                {
                  t: "segment",
                  from: [8, 0],
                  to: [8.8, 0],
                  arrow: true,
                },
                {
                  t: "polygon",
                  points: [
                    [9, -0.6],
                    [12.4, -0.6],
                    [12.4, 0.6],
                    [9, 0.6],
                  ],
                  fill: "url(#g-red)",
                },
                {
                  t: "label",
                  at: [10.7, 0],
                  text: "$(uv)'$",
                },
              ],
              caption: "Differentiate $u$ and $v$ separately, then combine.",
            },
          },
          {
            heading: "Quotient rule",
            body: "For a quotient $y=\\frac{u}{v}$, the derivative is $\\frac{u'v-uv'}{v^2}$ — top times derivative of bottom minus bottom times derivative of top, all over bottom squared. Note the order: it is $u'v - uv'$, not the other way round, and the denominator is squared.",
          },
        ],
        keyFormulas: [
          { name: "Product", statement: "$(uv)'=u'v+uv'$" },
          {
            name: "Quotient",
            statement: "$\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$",
          },
        ],
        workedExample: {
          problem: "Differentiate $y=x^2(3x-1)$.",
          solution:
            "Expand first: $y=3x^3-x^2$ → $\\frac{dy}{dx}=9x^2-2x$. (Or product rule: $2x(3x-1)+x^2(3)=6x^2-2x+3x^2=9x^2-2x$ — same answer.)",
          figure: {
            kind: "graph",
            x: [-2, 5],
            y: [-6, 42],
            series: [
              {
                kind: "fn",
                fn: {
                  name: "cubic",
                  a: 3,
                  b: -2,
                  c: 6,
                },
                label: "$y=(x^2+2)(3x-1)=3x^3-2x^2+6x-2$",
              },
            ],
            points: [
              {
                at: [1, 7],
                label: "P(1,7)",
              },
            ],
            caption:
              "Product rule gives $\\frac{dy}{dx}=9x^2-4x+6$; at $x=1$ gradient $=11$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u6-s3-pr-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows the product rule: differentiate $u$ and $v$ separately then combine as $(uv)'=u'v+uv'$. For $y=x^2(x+2)$, find $\\frac{dy}{dx}$ when $x=1$.",
          figure: {
            kind: "geometry",
            view: {
              x: [-0.5, 10.5],
              y: [-1.5, 3.5],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, -0.6],
                  [3.4, -0.6],
                  [3.4, 0.6],
                  [0, 0.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "label",
                at: [1.7, 0],
                text: "$u=x^2$",
              },
              {
                t: "segment",
                from: [3.5, 0],
                to: [4.3, 0],
                arrow: true,
              },
              {
                t: "polygon",
                points: [
                  [4.5, -0.6],
                  [7.9, -0.6],
                  [7.9, 0.6],
                  [4.5, 0.6],
                ],
                fill: "url(#g-green)",
              },
              {
                t: "label",
                at: [6.2, 0],
                text: "$v=x+2$",
              },
              {
                t: "segment",
                from: [8, 0],
                to: [8.8, 0],
                arrow: true,
              },
              {
                t: "polygon",
                points: [
                  [9, -0.6],
                  [12.4, -0.6],
                  [12.4, 0.6],
                  [9, 0.6],
                ],
                fill: "url(#g-red)",
              },
              {
                t: "label",
                at: [10.7, 0],
                text: "$(uv)'$",
              },
            ],
            caption: "Apply the rule: $u'=2x$, $v'=1$.",
          },
          response: { type: "numeric", parts: [{ label: "dy/dx", answer: 7 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product rule",
                statement: "$(uv)'=u'v+uv'$ with $u=x^2$, $v=x+2$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}=2x(x+2)+x^2(1)=3x^2+4x$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "At $x=1$: $3+4=7$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7",
            commonErrors: [
              "Using $u'=x$ instead of $u'=2x$ — power rule drops the power by one AND multiplies by it.",
            ],
          },
        },
        {
          id: "ciam-u6-s3-pr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(x^3\\cdot x^2)$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x^5+x^6$" },
              { id: "b", text: "$5x^4$" },
              { id: "c", text: "$6x^5$" },
              { id: "d", text: "$5x^6$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Simplify first",
                statement: "Combine powers.",
              },
            ],
            steps: [
              {
                reasoning: "$x^3\\cdot x^2=x^5$ → $\\frac{d}{dx}=5x^4$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5x^4$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Use the product rule to differentiate $y=x^2e^x$ at $x=0$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$(uv)'=u'v+uv'$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=2x\\cdot e^x+x^2\\cdot e^x=e^x(x^2+2x)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "At $x=0$: $e^0(0+0)=0$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0",
          },
        },
        {
          id: "ciam-u6-s3-pr-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Differentiate $y=\\frac{x^2+1}{x}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quotient rule",
                statement: "Or simplify first.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Simplify: $y=x+\\frac1x=x+x^{-1}$ → $\\frac{dy}{dx}=1-x^{-2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Quotient check: $\\frac{2x\\cdot x-(x^2+1)\\cdot1}{x^2}=\\frac{2x^2-x^2-1}{x^2}=\\frac{x^2-1}{x^2}=1-\\frac{1}{x^2}$. ✓",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Answer: $1-\\frac{1}{x^2}$ or $\\frac{x^2-1}{x^2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1-\\frac{1}{x^2}$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Differentiate $y=x^3\\ln x$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "With $\\frac{d}{dx}\\ln x=\\frac1x$.",
              },
            ],
            steps: [
              {
                reasoning: "$u=x^3$, $v=\\ln x$; $u'=3x^2$, $v'=\\frac1x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{dy}{dx}=3x^2\\ln x+x^3\\cdot\\frac1x=3x^2\\ln x+x^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Factor: $x^2(3\\ln x+1)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x^2(3\\ln x+1)$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(x\\sin x)$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x\\cos x$" },
              { id: "b", text: "$\\sin x+x\\cos x$" },
              { id: "c", text: "$\\cos x$" },
              { id: "d", text: "$\\sin x\\cos x$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$(uv)'=u'v+uv'$.",
              },
            ],
            steps: [
              {
                reasoning: "$u=x$, $v=\\sin x$: $\\sin x+x\\cos x$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sin x+x\\cos x$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q6",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ of $y=x^2e^x$ at $x=1$ (to 3 s.f.).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 8.15, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$(uv)'=u'v+uv'$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=e^x(x^2+2x)$ → at $x=1$: $e(1+2)=3e\\approx8.15$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $3e\\approx8.15$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$3e$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Differentiate $y=x^3e^x$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$(uv)'=u'v+uv'$.",
              },
            ],
            steps: [
              {
                reasoning: "$u=x^3$, $v=e^x$: $\\frac{dy}{dx}=3x^2e^x+x^3e^x$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$=x^2e^x(x+3)$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x^2e^x(x+3)$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the quotient rule $\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$, the numerator is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$uv'-u'v$" },
              { id: "b", text: "$u'v+uv'$" },
              { id: "c", text: "$u'v'+uv$" },
              { id: "d", text: "$u'v-uv'$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Quotient rule",
                statement: "Order matters.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Top-derivative times bottom, minus top times bottom-derivative.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$u'v-uv'$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ of $y=\\frac{x}{x+1}$ at $x=0$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quotient rule",
                statement: "$(u/v)'$ formula.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=\\frac{(x+1)-x}{(x+1)^2}=\\frac{1}{(x+1)^2}$ → at $x=0$: 1.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 1.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "ciam-u6-s3-pr-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Differentiate $y=\\frac{x}{x^2+1}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quotient rule",
                statement: "$(u/v)'$ formula.",
              },
            ],
            steps: [
              {
                reasoning: "$u=x$, $v=x^2+1$: $u'=1$, $v'=2x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\frac{dy}{dx}=\\frac{1(x^2+1)-x(2x)}{(x^2+1)^2}=\\frac{1-x^2}{(x^2+1)^2}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              {
                reasoning: "Answer: $\\frac{1-x^2}{(1+x^2)^2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{1-x^2}{(x^2+1)^2}$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(x^2\\ln x)$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x^2/x$" },
              { id: "b", text: "$2x\\ln x$" },
              { id: "c", text: "$2x\\ln x+x^2$" },
              { id: "d", text: "$x(2\\ln x+1)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "With $\\frac{d}{dx}\\ln x=\\frac1x$.",
              },
            ],
            steps: [
              {
                reasoning: "$2x\\ln x+x^2\\cdot\\frac1x=x(2\\ln x+1)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x(2\\ln x+1)$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ of $y=xe^x$ at $x=0$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$(uv)'=u'v+uv'$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}=e^x+xe^x=e^x(1+x)$ → at $x=0$: 1.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 1.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "ciam-u6-s3-pr-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Differentiate $y=\\frac{3x-2}{x+1}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quotient rule",
                statement: "$(u/v)'$ formula.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}=\\frac{3(x+1)-(3x-2)}{(x+1)^2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=\\frac{3x+3-3x+2}{(x+1)^2}=\\frac{5}{(x+1)^2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Simplify check: $\\frac{3x-2}{x+1}=3-\\frac{5}{x+1}$ → derivative $\\frac{5}{(x+1)^2}$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{5}{(x+1)^2}$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ of $y=x^2\\sin x$ at $x=0$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$(uv)'=u'v+uv'$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=2x\\sin x+x^2\\cos x$ → at $x=0$: 0.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 0.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0",
          },
        },
        {
          id: "ciam-u6-s3-pr-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Differentiate $y=\\frac{x^2}{x+1}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Quotient rule",
                statement: "$(u/v)'$ formula.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$u=x^2$, $v=x+1$: $\\frac{dy}{dx}=\\frac{2x(x+1)-x^2}{(x+1)^2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$=\\frac{2x^2+2x-x^2}{(x+1)^2}=\\frac{x^2+2x}{(x+1)^2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check via rewrite: $\\frac{x^2}{x+1}=x-1+\\frac{1}{x+1}$ → derivative $1-\\frac{1}{(x+1)^2}=\\frac{x^2+2x}{(x+1)^2}$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{x^2+2x}{(x+1)^2}$",
          },
        },
        {
          id: "ciam-u6-s3-pr-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(x^2e^x)$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$e^x(x^2+2x)$" },
              { id: "b", text: "$x^2e^x$" },
              { id: "c", text: "$e^x(x^2+x)$" },
              { id: "d", text: "$2xe^x$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$(uv)'=u'v+uv'$.",
              },
            ],
            steps: [
              {
                reasoning: "$2xe^x+x^2e^x=e^x(x^2+2x)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$e^x(x^2+2x)$",
          },
        },
      ],
    },
    {
      id: "ciam-u6-s3-chain",
      title: "Chain rule",
      skill: "Differentiate composite functions at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Chain rule",
            body: "When a function is a function of another function — like $(2x+1)^3$ or $\\sin(3x)$ — differentiate the outer function first, then multiply by the derivative of the inner function. Symbolically, if $y=f(g(x))$ then $\\frac{dy}{dx}=f'(g(x))\\cdot g'(x)$. It is often described as 'differentiate the outside, leave the inside, then multiply by the derivative of the inside'.",
            figure: {
              kind: "geometry",
              view: {
                x: [-0.5, 10.5],
                y: [-1.5, 3.5],
              },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, -0.6],
                    [3.4, -0.6],
                    [3.4, 0.6],
                    [0, 0.6],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "label",
                  at: [1.7, 0],
                  text: "$x$",
                },
                {
                  t: "segment",
                  from: [3.5, 0],
                  to: [4.3, 0],
                  arrow: true,
                },
                {
                  t: "polygon",
                  points: [
                    [4.5, -0.6],
                    [7.9, -0.6],
                    [7.9, 0.6],
                    [4.5, 0.6],
                  ],
                  fill: "url(#g-green)",
                },
                {
                  t: "label",
                  at: [6.2, 0],
                  text: "$u=f(x)$",
                },
                {
                  t: "segment",
                  from: [8, 0],
                  to: [8.8, 0],
                  arrow: true,
                },
                {
                  t: "polygon",
                  points: [
                    [9, -0.6],
                    [12.4, -0.6],
                    [12.4, 0.6],
                    [9, 0.6],
                  ],
                  fill: "url(#g-red)",
                },
                {
                  t: "label",
                  at: [10.7, 0],
                  text: "$y=g(u)$",
                },
              ],
              caption:
                "Work from the outside in: $\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}$.",
            },
          },
          {
            heading: "Recognising composites",
            body: "Look for a 'big' function wrapped around a 'small' one: powers of linear expressions, trig of multiples of $x$, exponentials of expressions, logs of expressions. The inner function is whatever is inside the outer operation. Always finish by multiplying by the derivative of the inner part — the most common error is forgetting this final factor.",
          },
        ],
        keyFormulas: [
          {
            name: "Chain rule",
            statement: "$\\frac{dy}{dx}=f'(g(x))\\cdot g'(x)$",
          },
          {
            name: "Power of linear",
            statement: "$\\frac{d}{dx}(ax+b)^n=an(ax+b)^{n-1}$",
          },
        ],
        workedExample: {
          problem: "Differentiate $y=(3x-2)^4$.",
          solution:
            "Outer: $u^4$ with $u=3x-2$. $\\frac{dy}{dx}=4(3x-2)^3\\cdot3=12(3x-2)^3$.",
          figure: {
            kind: "graph",
            x: [-1.5, 2.5],
            y: [0, 18],
            series: [
              {
                kind: "points",
                points: [
                  [-1.5, 15.19],
                  [-1, 8],
                  [-0.5, 1.69],
                  [0, 1],
                  [0.5, 1.69],
                  [1, 8],
                  [1.5, 15.19],
                  [2, 27],
                  [2.5, 42.88],
                ],
                label: "$y=(x^2+1)^3$",
              },
              {
                kind: "fn",
                fn: {
                  name: "linear",
                  a: 24,
                  b: -24,
                  c: 0,
                },
                label: "$y=24x-24$",
              },
            ],
            points: [
              {
                at: [1, 8],
                label: "P(1,8)",
              },
            ],
            caption:
              "Chain rule: tangent to $y=(x^2+1)^3$ at $(1,8)$ is $y=24x-24$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u6-s3-ch-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows $y=(x^2+1)^3$ with its tangent at $P(1,8)$. Write down the equation of the tangent.",
          figure: {
            kind: "graph",
            x: [-1.5, 2.5],
            y: [0, 18],
            series: [
              {
                kind: "points",
                points: [
                  [-1.5, 15.19],
                  [-1, 8],
                  [-0.5, 1.69],
                  [0, 1],
                  [0.5, 1.69],
                  [1, 8],
                  [1.5, 15.19],
                  [2, 27],
                  [2.5, 42.88],
                ],
                label: "$y=(x^2+1)^3$",
              },
              {
                kind: "fn",
                fn: {
                  name: "linear",
                  a: 24,
                  b: -24,
                  c: 0,
                },
                label: "$y=24x-24$",
              },
            ],
            points: [
              {
                at: [1, 8],
                label: "P(1,8)",
              },
            ],
            caption: "Tangent touches only at $P$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=24x-24$" },
              { id: "b", text: "$y=24x-16$" },
              { id: "c", text: "$y=8x$" },
              { id: "d", text: "$y=3x^2+1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain rule",
                statement: "$\\frac{dy}{dx}=3(x^2+1)^2\\cdot 2x$.",
              },
            ],
            steps: [
              {
                reasoning: "At $x=1$: $\\frac{dy}{dx}=3(4)(2)=24$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y-8=24(x-1)\\Rightarrow y=24x-24$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y=24x-24$",
            commonErrors: [
              "Forgetting the inner derivative $2x$: gives gradient $12$ instead of $24$.",
            ],
          },
        },
        {
          id: "ciam-u6-s3-ch-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(2x+1)^2$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2(2x+1)$" },
              { id: "b", text: "$8(2x+1)^3$" },
              { id: "c", text: "$4(2x+1)$" },
              { id: "d", text: "$(2x+1)$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Outer × inner derivative.",
              },
            ],
            steps: [
              {
                reasoning: "$2(2x+1)\\cdot2=4(2x+1)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4(2x+1)$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Differentiate $y=\\sin(3x)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Trig composite.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}=\\cos(3x)\\cdot3=3\\cos(3x)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$3\\cos(3x)$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Differentiate $y=(x^2+3)^5$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Inner is $x^2+3$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}=5(x^2+3)^4\\cdot2x$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$=10x(x^2+3)^4$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$10x(x^2+3)^4$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Differentiate $y=e^{2x^2}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Exponential composite.",
              },
            ],
            steps: [
              {
                reasoning: "Inner $u=2x^2$, outer $e^u$; $u'=4x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx}=e^{2x^2}\\cdot4x=4xe^{2x^2}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Verify by expansion intuition: derivative of $e^{g(x)}$ is $g'(x)e^{g(x)}$. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4xe^{2x^2}$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(3x-1)^5$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5(3x-1)^4$" },
              { id: "b", text: "$\\frac{(3x-1)^6}{6}$" },
              { id: "c", text: "$15(3x-1)^5$" },
              { id: "d", text: "$15(3x-1)^4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Outer × inner derivative.",
              },
            ],
            steps: [
              {
                reasoning: "$5(3x-1)^4\\cdot3=15(3x-1)^4$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15(3x-1)^4$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q6",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ of $y=(2x+1)^3$ at $x=0$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Outer × inner derivative.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=3(2x+1)^2\\cdot2=6(2x+1)^2$ → at $x=0$: $6(1)^2=6$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 6.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6",
          },
        },
        {
          id: "ciam-u6-s3-ch-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Differentiate $y=(x^2-1)^3$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Inner is $x^2-1$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}=3(x^2-1)^2\\cdot2x$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$=6x(x^2-1)^2$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$6x(x^2-1)^2$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(\\sin 5x)$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac15\\cos 5x$" },
              { id: "b", text: "$5\\cos 5x$" },
              { id: "c", text: "$5\\sin 5x$" },
              { id: "d", text: "$\\cos 5x$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Trig composite.",
              },
            ],
            steps: [
              {
                reasoning: "$\\cos(5x)\\cdot5=5\\cos 5x$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5\\cos 5x$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ of $y=e^{3x}$ at $x=1$ (to 3 s.f.).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 60.3, tolerance: 0.1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Exponential composite.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=3e^{3x}$ → at $x=1$: $3e^3\\approx60.3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $3e^3\\approx60.3$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3e^3$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Differentiate $y=\\ln(2x+1)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Log composite.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}=\\frac{1}{2x+1}\\cdot2$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$=\\frac{2}{2x+1}$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{2}{2x+1}$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(\\cos 2x^2)$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4x\\sin 2x^2$" },
              { id: "b", text: "$-4x\\sin 2x^2$" },
              { id: "c", text: "$-\\sin 2x^2$" },
              { id: "d", text: "$-2x\\sin 2x^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Trig of quadratic.",
              },
            ],
            steps: [
              {
                reasoning: "$-\\sin(2x^2)\\cdot4x=-4x\\sin 2x^2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-4x\\sin 2x^2$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ of $y=(x+1)^4$ at $x=1$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 32 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Outer × inner derivative.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=4(x+1)^3$ → at $x=1$: $4\\times8=32$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 32.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "32",
          },
        },
        {
          id: "ciam-u6-s3-ch-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Differentiate $y=\\sqrt{3x^2+1}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Power of expression.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$y=(3x^2+1)^{1/2}$ → $\\frac{dy}{dx}=\\frac12(3x^2+1)^{-1/2}\\cdot6x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=\\frac{3x}{\\sqrt{3x^2+1}}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              {
                reasoning: "Answer: $\\frac{3x}{\\sqrt{3x^2+1}}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{3x}{\\sqrt{3x^2+1}}$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ of $y=(2x-3)^5$ at $x=2$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 10 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Outer × inner derivative.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx}=5(2x-3)^4\\cdot2=10(2x-3)^4$ → at $x=2$: $10(1)^4=10$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 10.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10",
          },
        },
        {
          id: "ciam-u6-s3-ch-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Differentiate $y=(x^3+2)^4$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Inner is $x^3+2$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}=4(x^3+2)^3\\cdot3x^2$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$=12x^2(x^3+2)^3$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              {
                reasoning: "Answer: $12x^2(x^3+2)^3$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12x^2(x^3+2)^3$",
          },
        },
        {
          id: "ciam-u6-s3-ch-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$\\frac{d}{dx}(\\ln x^2)$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2}{x}$" },
              { id: "b", text: "$2x$" },
              { id: "c", text: "$\\frac{1}{x^2}$" },
              { id: "d", text: "$\\frac{2x}{x^2}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chain rule",
                statement: "Log composite.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{1}{x^2}\\cdot2x=\\frac{2}{x}$ (also $\\ln x^2=2\\ln x$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{2}{x}$",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciam-u6-s3-rules-notes",
      title: "Further differentiation — notes",
      summary: "Product, quotient, chain rules.",
      sections: [
        {
          heading: "Product",
          body: "$(uv)'=u'v+uv'$. Don't just multiply derivatives.",
        },
        {
          heading: "Quotient",
          body: "$\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$ — order matters.",
        },
        {
          heading: "Chain",
          body: "$f(g(x))'=f'(g(x))\\cdot g'(x)$ — outside derivative times inside derivative.",
        },
      ],
    },
  ],
};
