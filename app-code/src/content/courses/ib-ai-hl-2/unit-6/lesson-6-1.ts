import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "aihl-u6-lesson-6-1",
  code: "6-1",
  title: "Further Differentiation",
  goal: "I CAN differentiate using standard derivatives and the chain, product and quotient rules, solve related rates problems, and use the second derivative to find concavity and points of inflection.",
  standards: ["AHL 5.9", "AHL 5.10"],
  vocabulary: [
    {
      term: "Chain rule",
      definition:
        "If $y=f(g(x))$ then $\\frac{dy}{dx}=f'(g(x))\\,g'(x)$. Equivalently $\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}$.",
    },
    {
      term: "Product rule",
      definition: "$\\frac{d}{dx}(uv)=u\\frac{dv}{dx}+v\\frac{du}{dx}$.",
    },
    {
      term: "Quotient rule",
      definition:
        "$\\frac{d}{dx}\\left(\\frac uv\\right)=\\frac{v\\frac{du}{dx}-u\\frac{dv}{dx}}{v^2}$.",
    },
    {
      term: "Related rates",
      definition:
        "Problems in which several quantities change with time and are linked by an equation, so their rates are linked by the chain rule.",
    },
    {
      term: "Concave up / down",
      definition:
        "A curve is concave up where $f''(x)>0$ and concave down where $f''(x)<0$.",
    },
    {
      term: "Point of inflection",
      definition:
        "A point where the concavity changes, so $f''$ changes sign. Having $f''(x)=0$ is necessary but not sufficient.",
    },
  ],
  concepts: [
    {
      id: "aihl-u6-derivatives-rates",
      title: "Differentiation rules and related rates",
      skill:
        "Apply standard derivatives with the chain, product and quotient rules, and link rates of change in context.",
      lesson: {
        sections: [
          {
            heading: "Standard derivatives",
            body: "Beyond powers: $\\frac{d}{dx}\\tan x=\\sec^2x$, $\\frac{d}{dx}\\sec x=\\sec x\\tan x$, $\\frac{d}{dx}a^x=a^x\\ln a$, $\\frac{d}{dx}\\log_a x=\\frac1{x\\ln a}$, $\\frac{d}{dx}\\arcsin x=\\frac1{\\sqrt{1-x^2}}$ and $\\frac{d}{dx}\\arctan x=\\frac1{1+x^2}$. Combine them with the chain, product and quotient rules, which are all in the formula booklet.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Standard derivatives",
                  columns: ["$f(x)$", "$f'(x)$"],
                  rows: [
                    ["$\\tan x$", "$\\sec^2x$"],
                    ["$\\sec x$", "$\\sec x\\tan x$"],
                    ["$a^x$", "$a^x\\ln a$"],
                    ["$\\log_a x$", "$\\frac{1}{x\\ln a}$"],
                    ["$\\arcsin x$", "$\\frac{1}{\\sqrt{1-x^2}}$"],
                    ["$\\arctan x$", "$\\frac{1}{1+x^2}$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Related rates",
            body: "If $V$ depends on $r$ and $r$ depends on $t$, then $\\frac{dV}{dt}=\\frac{dV}{dr}\\times\\frac{dr}{dt}$. Write an equation linking the quantities, differentiate **with respect to time** (use implicit differentiation if needed), substitute the instantaneous values, and solve for the required rate.",
          },
          {
            heading: "Signs and units",
            body: "A negative rate means the quantity is decreasing. State the units of the answer (for example cm per second). Substitute values only after differentiating, because the quantities change with time.",
          },
        ],
        keyFormulas: [
          {
            name: "Chain rule",
            statement:
              "$\\dfrac{dy}{dt}=\\dfrac{dy}{dx}\\times\\dfrac{dx}{dt}$",
          },
          { name: "Product rule", statement: "$(uv)'=uv'+vu'$" },
        ],
        workedExample: {
          problem:
            "A circular ripple has radius growing at 4 cm/s. Find the rate of increase of its area when $r=10$ cm.",
          solution:
            "$A=\\pi r^2$ so $\\frac{dA}{dt}=2\\pi r\\frac{dr}{dt}=2\\pi(10)(4)=80\\pi\\approx251\\ \\text{cm}^2/\\text{s}$.",
          figure: {
            kind: "geometry",
            view: { x: [-13, 13], y: [-13, 13] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 10,
                label: "r = 10 cm",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [7.07, 7.07],
                label: "r",
              },
              { t: "point", at: [0, 0], label: "O" },
            ],
            caption:
              "The ripple's radius grows at $\\frac{dr}{dt}=4$ cm/s; its area grows at $80\\pi$ cm$^2$/s.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u6-derivatives-rates-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Differentiate $f(x)=\\tan x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\csc^2x$" },
              { id: "b", text: "$\\sec x$" },
              { id: "c", text: "$\\sec^2x$" },
              { id: "d", text: "$\\cot x$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Standard derivative",
                statement: "$\\frac{d}{dx}\\tan x=\\sec^2x$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the standard result.",
                working: "f'(x)=\\sec^2x",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Confusing with $\\frac{d}{dx}\\cot x=-\\csc^2x$."],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Let $f(x)=xe^{-x}$. Find $f'(2)$, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$f'(2)$", answer: -0.135, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product rule",
                statement: "$(uv)'=uv'+vu'$ with $u=x$, $v=e^{-x}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the product rule; the chain rule gives $\\frac{d}{dx}e^{-x}=-e^{-x}$.",
                working: "f'(x)=x(-e^{-x})+e^{-x}=(1-x)e^{-x}",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Substitute $x=2$.",
                working: "f'(2)=-e^{-2}=-0.135",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-0.135$",
            commonErrors: [
              "Differentiating $e^{-x}$ as $e^{-x}$ without the minus sign.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A spherical balloon is inflated so that its volume increases at a constant rate of $100\\ \\text{cm}^3\\text{s}^{-1}$. The volume of a sphere is $V=\\frac43\\pi r^3$ and its surface area is $S=4\\pi r^2$.\n\nWhen $r=5$ cm, find\n\n(a) the rate of increase of the radius,\n\n(b) the rate of increase of the surface area.\n\nGive your answers to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) $\\frac{dr}{dt}$ (cm/s)",
                answer: 0.318,
                tolerance: 0.0005,
              },
              {
                label: "(b) $\\frac{dS}{dt}$ (cm$^2$/s)",
                answer: 40,
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Chain rule for rates",
                statement:
                  "$\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}$ and $\\frac{dS}{dt}=\\frac{dS}{dr}\\frac{dr}{dt}$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate $V$ with respect to $r$.",
                working: "\\frac{dV}{dr}=4\\pi r^2=100\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $\\frac{dr}{dt}$.",
                working:
                  "\\frac{dr}{dt}=\\frac{100}{100\\pi}=\\frac1\\pi=0.318",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Differentiate $S$ with respect to $r$ and use the chain rule.",
                working: "\\frac{dS}{dt}=8\\pi r\\times\\frac1\\pi=8(5)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.318 cm/s (b) 40 cm$^2$/s",
            commonErrors: [
              "Substituting $r=5$ before differentiating a time-dependent quantity incorrectly.",
              "Using the rounded 0.318 in (b) and getting 39.9.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A ladder of length 5 m rests with its top against a vertical wall and its base on horizontal ground. The base slides away from the wall at a constant speed of $0.3\\ \\text{m s}^{-1}$. At time $t$ the base is $x$ m from the wall and the top is $y$ m above the ground. The ladder makes an angle $\\theta$ with the ground.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down an equation linking $x$ and $y$, and find $y$ when $x=3$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find $\\frac{dy}{dt}$ when $x=3$.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find $\\frac{d\\theta}{dt}$ when $x=3$.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Interpret the sign of your answer to part (b).",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(b) $\\frac{dy}{dt}$ (m/s)",
                answer: -0.225,
                tolerance: 0.0005,
              },
              {
                label: "(c) $\\frac{d\\theta}{dt}$ (rad/s)",
                answer: -0.075,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras",
                statement: "$x^2+y^2=5^2$.",
              },
              {
                kind: "theorem",
                name: "Chain rule for rates",
                statement: "Differentiate both sides with respect to $t$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The ladder, wall and ground form a right-angled triangle.",
                working: "x^2+y^2=25",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Substitute $x=3$.",
                working: "y^2=16,\\ y=4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Differentiate implicitly with respect to $t$.",
                working: "2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Substitute $x=3$, $y=4$, $\\frac{dx}{dt}=0.3$.",
                working: "6(0.3)+8\\frac{dy}{dt}=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve.",
                working: "\\frac{dy}{dt}=-0.225",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Link $x$ and $\\theta$: $x=5\\cos\\theta$, so differentiate with respect to $t$.",
                working: "\\frac{dx}{dt}=-5\\sin\\theta\\frac{d\\theta}{dt}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "When $x=3$, $\\sin\\theta=\\frac45$.",
                working: "0.3=-5\\left(\\tfrac45\\right)\\frac{d\\theta}{dt}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve.",
                working: "\\frac{d\\theta}{dt}=-0.075",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Negative means $y$ is decreasing: the top of the ladder slides down the wall at 0.225 m/s.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $x^2+y^2=25$; $y=4$ (b) $-0.225$ m/s (c) $-0.075$ rad/s (d) the top slides down.",
            commonErrors: [
              "Giving the speed as positive and ignoring the sign.",
              "Using $\\sin\\theta=\\frac35$.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x)=x^2e^{3x}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3x^2e^{3x}$" },
              { id: "b", text: "$e^{3x}(3x^2+2x)$" },
              { id: "c", text: "$xe^{3x}(3x+2)$" },
              { id: "d", text: "$e^{3x}(3x^2-2x)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product and chain rules",
                statement: "$(uv)'=uv'+vu'$ and $\\frac{d}{dx}e^{3x}=3e^{3x}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the product rule with $u=x^2$ and $v=e^{3x}$, using the chain rule for $e^{3x}$.",
                working: "f'(x)=x^2(3e^{3x})+2xe^{3x}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Factorise out $e^{3x}$.",
                working: "e^{3x}(3x^2+2x)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Forgetting the factor 3 from the chain rule on $e^{3x}$.",
              "Writing $2x^2e^{3x}$ instead of $2xe^{3x}$.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x)=\\arctan(2x)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2}{1+4x^2}$" },
              { id: "b", text: "$\\frac{1}{1+4x^2}$" },
              { id: "c", text: "$\\frac{2}{1+2x^2}$" },
              { id: "d", text: "$\\frac{4x}{1+4x^2}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain rule with arctangent",
                statement: "$\\frac{d}{dx}\\arctan u=\\frac{u'}{1+u^2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the chain rule with $u=2x$, so $u'=2$ and $u^2=4x^2$.",
                working: "f'(x)=\\frac{2}{1+(2x)^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the denominator.",
                working: "\\frac{2}{1+4x^2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Writing $(2x)^2$ as $2x^2$.",
              "Forgetting the numerator factor 2.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x)=\\sin(3x^2)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3\\cos(3x^2)$" },
              { id: "b", text: "$6x\\cos(3x^2)$" },
              { id: "c", text: "$6x\\sin(3x^2)$" },
              { id: "d", text: "$\\cos(3x^2)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain rule",
                statement: "$\\frac{d}{dx}\\sin u=\\cos u\\cdot u'$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the chain rule with $u=3x^2$, so $u'=6x$.",
                working: "f'(x)=\\cos(3x^2)\\cdot 6x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write in standard order.",
                working: "6x\\cos(3x^2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Using $6$ instead of $6x$ for the inner derivative.",
              "Keeping $\\sin$ instead of switching to $\\cos$.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x)=\\dfrac{2x+1}{x-3}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{7}{(2x+1)^2}$" },
              { id: "b", text: "$\\frac{-7}{(x-3)^2}$" },
              { id: "c", text: "$\\frac{-1}{(x-3)^2}$" },
              { id: "d", text: "$\\frac{7}{(x-3)^2}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Quotient rule",
                statement: "$\\left(\\frac uv\\right)'=\\frac{vu'-uv'}{v^2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the quotient rule with $u=2x+1$, $v=x-3$, $u'=2$, $v'=1$.",
                working: "f'(x)=\\frac{2(x-3)-(2x+1)}{(x-3)^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the numerator: $2x-6-2x-1=-7$.",
                working: "\\frac{-7}{(x-3)^2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Reversing the order in the numerator to get $+7$.",
              "Forgetting to square the denominator.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x)=\\ln(x^2+4)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2x}{x^2+4}$" },
              { id: "b", text: "$\\frac{1}{x^2+4}$" },
              { id: "c", text: "$\\frac{x}{x^2+4}$" },
              { id: "d", text: "$\\frac{2}{x^2+4}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain rule with logarithm",
                statement: "$\\frac{d}{dx}\\ln u=\\frac{u'}{u}$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the chain rule with $u=x^2+4$, so $u'=2x$.",
                working: "f'(x)=\\frac{2x}{x^2+4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the result.",
                working: "\\frac{2x}{x^2+4}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Writing $\\frac{2}{x^2+4}$ by forgetting the factor $x$ from $u'=2x$.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x)=\\tan(2x)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sec^2(2x)$" },
              { id: "b", text: "$2\\tan(2x)$" },
              { id: "c", text: "$2\\sec^2(2x)$" },
              { id: "d", text: "$\\sec(2x)\\tan(2x)$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain rule",
                statement: "$\\frac{d}{dx}\\tan u=\\sec^2u\\cdot u'$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the chain rule with $u=2x$, so $u'=2$.",
                working: "f'(x)=\\sec^2(2x)\\cdot 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write in standard order.",
                working: "2\\sec^2(2x)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Dropping the factor 2.",
              "Confusing with the derivative of $\\sec(2x)$.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Let $f(x)=x^3e^{-x}$. Find $f'(1)$, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$f'(1)$", answer: 0.736, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product and chain rules",
                statement: "$(uv)'=uv'+vu'$ and $\\frac{d}{dx}e^{-x}=-e^{-x}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the product rule; the chain rule gives $\\frac{d}{dx}e^{-x}=-e^{-x}$.",
                working: "f'(x)=x^3(-e^{-x})+3x^2e^{-x}=e^{-x}(3x^2-x^3)",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Substitute $x=1$.",
                working: "f'(1)=e^{-1}(3-1)=\\frac2e=0.736",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.736$",
            commonErrors: [
              "Forgetting the minus sign from $\\frac{d}{dx}e^{-x}$.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Let $f(x)=\\dfrac{x^2}{x+1}$. Find $f'(1)$.",
          response: {
            type: "numeric",
            parts: [{ label: "$f'(1)$", answer: 0.75 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Quotient rule",
                statement: "$\\left(\\frac uv\\right)'=\\frac{vu'-uv'}{v^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the quotient rule with $u=x^2$, $v=x+1$.",
                working:
                  "f'(x)=\\frac{(x+1)(2x)-x^2}{(x+1)^2}=\\frac{x^2+2x}{(x+1)^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $x=1$.",
                working: "f'(1)=\\frac{1+2}{4}=\\frac34",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                working: "0.75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.75$",
            commonErrors: ["Expanding $(x+1)(2x)-x^2$ incorrectly."],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Water is pumped into an inverted conical tank at a constant rate of $3\\ \\text{m}^3\\text{ min}^{-1}$. The tank has depth 4 m and top radius 2 m, so when the water depth is $h$ metres the surface radius is $\\frac{h}{2}$ and the volume is $V=\\frac{\\pi h^3}{12}$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find an expression for $\\frac{dV}{dt}$ in terms of $h$ and $\\frac{dh}{dt}$.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the rate at which the water level is rising when $h=2$ m, in m min$^{-1}$ to 3 significant figures.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain rule for rates",
                statement: "$\\frac{dV}{dt}=\\frac{dV}{dh}\\frac{dh}{dt}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Differentiate $V=\\frac{\\pi h^3}{12}$ with respect to $h$, then apply the chain rule.",
                working: "\\frac{dV}{dt}=\\frac{\\pi h^2}{4}\\frac{dh}{dt}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Set $\\frac{dV}{dt}=3$ and substitute $h=2$.",
                working:
                  "3=\\frac{\\pi(4)}{4}\\frac{dh}{dt}=\\pi\\frac{dh}{dt}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve for $\\frac{dh}{dt}$.",
                working: "\\frac{dh}{dt}=\\frac3\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate to 3 significant figures with units.",
                working: "0.955\\ \\text{m min}^{-1}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\frac{dV}{dt}=\\frac{\\pi h^2}{4}\\frac{dh}{dt}$ (b) $0.955\\ \\text{m min}^{-1}$",
            commonErrors: [
              "Substituting $h=2$ before differentiating $V$.",
              "Using $V=\\frac13\\pi r^2 h$ without expressing $r$ in terms of $h$.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Let $f(x)=e^x\\sin x$. Find $f'\\left(\\frac{\\pi}{2}\\right)$, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$f'(\\pi/2)$", answer: 4.81, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product rule",
                statement: "$(uv)'=uv'+vu'$ with $u=e^x$, $v=\\sin x$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the product rule.",
                working: "f'(x)=e^x\\sin x+e^x\\cos x=e^x(\\sin x+\\cos x)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Substitute $x=\\frac{\\pi}{2}$, where $\\sin=1$ and $\\cos=0$.",
                working:
                  "f'\\left(\\tfrac{\\pi}{2}\\right)=e^{\\pi/2}(1+0)=e^{\\pi/2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "4.81",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4.81$",
            commonErrors: [
              "Dropping the $\\cos x$ term from the product rule.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A street lamp is 6 m high. A person 1.8 m tall walks directly away from the point below the lamp at $0.5\\ \\text{m s}^{-1}$. Let $x$ be the person's distance from the point below the lamp and $s$ the length of her shadow.",
          parts: [
            {
              label: "a",
              prompt: "Using similar triangles, show that $s=\\frac{3x}{7}$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the rate at which the shadow lengthens, in m s$^{-1}$ to 3 significant figures.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Similar triangles",
                statement:
                  "The line from the lamp top through the person's head meets the ground at the shadow tip.",
              },
              {
                kind: "formula",
                name: "Chain rule",
                statement: "$\\frac{ds}{dt}=\\frac{ds}{dx}\\frac{dx}{dt}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The vertical drop from the lamp to the person's head is $6-1.8=4.2$ m over horizontal distance $x$; the person's height 1.8 m is over shadow length $s$.",
                working: "\\frac{4.2}{x}=\\frac{1.8}{s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Rearrange (AG).",
                working: "s=\\frac{1.8x}{4.2}=\\frac{3x}{7}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Differentiate $s$ with respect to $t$.",
                working: "\\frac{ds}{dt}=\\frac37\\frac{dx}{dt}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Substitute $\\frac{dx}{dt}=0.5$.",
                working: "\\frac{ds}{dt}=\\frac37(0.5)=\\frac{3}{14}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate to 3 significant figures.",
                working: "0.214",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "State units; positive means the shadow is lengthening.",
                working: "0.214\\ \\text{m s}^{-1}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shown (b) $0.214\\ \\text{m s}^{-1}$",
            commonErrors: [
              "Using $\\frac{6}{x}=\\frac{1.8}{s}$ and forgetting the person's height must be subtracted from the lamp height.",
              "Reporting the rate as negative.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 11,
          stem: "**A family of curves.** Consider $f(x)=x^2e^{-x}$ for $x\\ge0$.",
          parts: [
            { label: "a", prompt: "Find $f'(x)$.", marks: 2 },
            {
              label: "b",
              prompt:
                "Find the coordinates of the stationary points and determine their nature.",
              marks: 3,
            },
            { label: "c", prompt: "Find $f''(x)$.", marks: 2 },
            {
              label: "d",
              prompt:
                "Show that the points of inflection occur at $x=2\\pm\\sqrt2$ and find their $y$-coordinates to 3 significant figures.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product and chain rules",
                statement: "$(uv)'=uv'+vu'$ and $\\frac{d}{dx}e^{-x}=-e^{-x}$.",
              },
              {
                kind: "theorem",
                name: "First derivative test",
                statement:
                  "A change of sign of $f'$ from negative to positive gives a minimum; positive to negative gives a maximum.",
              },
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the product rule.",
                working: "f'(x)=2xe^{-x}-x^2e^{-x}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Factorise.",
                working: "f'(x)=xe^{-x}(2-x)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Since $e^{-x}>0$ and $x\\ge0$, $f'=0$ when $x=0$ or $x=2$.",
                working: "x=0,\\ x=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "$f'$ changes from negative to positive at $x=0$ and from positive to negative at $x=2$.",
                working: "\\text{min at }0,\\ \\text{max at }2",
                marks: 2,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Differentiate $f'(x)=(2x-x^2)e^{-x}$ using the product rule.",
                working: "f''(x)=(2-2x)e^{-x}-(2x-x^2)e^{-x}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Factorise.",
                working: "f''(x)=e^{-x}(x^2-4x+2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Solve $x^2-4x+2=0$.",
                working: "x=\\frac{4\\pm\\sqrt{16-8}}{2}=2\\pm\\sqrt2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The quadratic factor changes sign at both roots, so $f''$ changes sign and both are inflection points.",
                working: "\\text{sign change confirmed}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Evaluate $f$ at both values.",
                working: "f(2-\\sqrt2)=0.191,\\quad f(2+\\sqrt2)=0.382",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the coordinates to 3 significant figures.",
                working: "(0.586,\\ 0.191)\\ \\text{and}\\ (3.41,\\ 0.382)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $f'(x)=xe^{-x}(2-x)$ (b) minimum $(0,0)$, maximum $(2,4e^{-2})$ (c) $f''(x)=e^{-x}(x^2-4x+2)$ (d) $(0.586,0.191)$ and $(3.41,0.382)$",
            commonErrors: [
              "Forgetting the chain-rule minus sign when differentiating $e^{-x}$.",
              "Claiming inflection without checking that $f''$ changes sign.",
            ],
            examinerNote:
              "Check: $f(2-\\sqrt2)\\approx0.343\\times0.557=0.191$ and $f(2+\\sqrt2)\\approx11.66\\times0.0328=0.382$.",
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q17",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "The diagram shows a 5 m ladder leaning against a vertical wall. The foot of the ladder is 3 m from the wall and is sliding away from the wall at $0.6$ m/s. Find the rate at which the top of the ladder is sliding down the wall at this instant, in m/s.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-1, 6] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "segment",
                from: [0, 0],
                to: [0, 4],
                label: "wall",
                labelOffset: [-0.4, 0.2],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [3, 0],
                label: "ground",
                labelOffset: [0.2, -0.5],
              },
              {
                t: "segment",
                from: [3, 0],
                to: [0, 4],
                label: "5 m ladder",
                labelOffset: [0.6, 0.8],
              },
              { t: "rightAngle", at: [0, 0], from: [0, 4], to: [3, 0] },
              { t: "label", at: [3, 0], text: "x = 3", offset: [0, -0.7] },
              { t: "label", at: [0, 4], text: "y = 4", offset: [-0.7, 0] },
            ],
            caption: "The ladder forms a 3–4–5 right triangle.",
          },
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\frac{dy}{dt}$ (m/s)",
                answer: -0.45,
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Related rates",
                statement:
                  "Differentiate the constraint $x^2+y^2=25$ with respect to time.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Let $x$ be the distance of the foot from the wall and $y$ the height of the top; the ladder gives $x^2+y^2=25$.",
                working: "x^2+y^2=25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At the instant shown, $x=3$ so $y=4$ (3–4–5 triangle).",
                working: "x=3,\\ y=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Differentiate implicitly with respect to $t$: $2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0$.",
                working: "2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Substitute $\\frac{dx}{dt}=0.6$: $\\frac{dy}{dt}=-\\frac{x}{y}\\frac{dx}{dt}=-\\frac34(0.6)$.",
                working: "\\frac{dy}{dt}=-0.45",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the answer with sign (negative = sliding down) and units.",
                working: "-0.45\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{dy}{dt}=-0.45$ m/s",
            commonErrors: [
              "Dropping the negative sign and reporting the speed instead of the rate.",
              "Substituting $x=3$, $y=4$ before differentiating.",
            ],
          },
        },
        {
          id: "aihl-u6-derivatives-rates-q18",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph shows the curve $y=x^2$ and the tangent to the curve at the point $(2,4)$. Find $f'(2)$, the gradient of the curve at $x=2$.",
          figure: {
            kind: "graph",
            x: [-1, 4],
            y: [-2, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: 0, c: 0 },
                label: "$y=x^2$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 4, b: -4 },
                dashed: true,
                label: "tangent",
              },
            ],
            points: [{ at: [2, 4], label: "$(2,4)$" }],
            caption: "The tangent $y=4x-4$ touches the curve only at $(2,4)$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$f'(2)$", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Derivative as gradient",
                statement: "$f'(a)$ is the gradient of the tangent at $x=a$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The tangent has equation $y=4x-4$, so its gradient is 4; this equals $f'(2)$.",
                working: "f'(2)=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check by differentiating: $f'(x)=2x$, so $f'(2)=4$ ✓.",
                working: "2(2)=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f'(2)=4$",
            commonErrors: [
              "Reporting the $y$-coordinate 4 of the point instead of reasoning about the gradient.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u6-second-derivative",
      title: "Second derivatives, concavity and inflection",
      skill:
        "Use $f''(x)$ to find concavity, classify stationary points and locate points of inflection.",
      lesson: {
        sections: [
          {
            heading: "Concavity",
            body: "$f''(x)>0$ means the gradient is increasing, so the graph is concave up (like a cup). $f''(x)<0$ means concave down. At a stationary point ($f'(x)=0$), $f''>0$ gives a local minimum and $f''<0$ a local maximum; $f''=0$ tells you nothing.",
            figure: {
              kind: "graph",
              x: [-3, 3],
              y: [-5, 5],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: 0.5, b: 0, c: 0 },
                  label: "concave up, $f''>0$",
                },
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: -0.5, b: 0, c: 0 },
                  label: "concave down, $f''<0$",
                },
              ],
              caption:
                "The sign of $f''$ determines the concavity of the graph of $f$.",
            },
          },
          {
            heading: "Points of inflection",
            body: "A point of inflection is where concavity changes. Solve $f''(x)=0$, then **confirm** that $f''$ changes sign, for example by testing values either side. For $f(x)=x^4$, $f''(0)=0$ but there is no inflection because $f''\\ge0$ everywhere.",
          },
          {
            heading: "Graphs of derivatives",
            body: "Maximum or minimum of $f'$ corresponds to an inflection of $f$. Use this to move between the graphs of $f$, $f'$ and $f''$.",
          },
        ],
        keyFormulas: [
          {
            name: "Inflection condition",
            statement: "$f''(a)=0$ and $f''$ changes sign at $x=a$",
          },
        ],
        workedExample: {
          problem: "Find the point of inflection of $f(x)=x^3-6x^2+9x$.",
          solution:
            "$f'(x)=3x^2-12x+9$, $f''(x)=6x-12$. $f''=0$ at $x=2$ and $f''$ changes from negative to positive, so there is an inflection at $x=2$, $y=8-24+18=2$.",
          figure: {
            kind: "graph",
            x: [-1, 5],
            y: [-6, 22],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "cubic", a: 1, b: -6, c: 9 },
                label: "$y=x^3-6x^2+9x$",
              },
            ],
            points: [
              { at: [1, 4], label: "local max" },
              { at: [2, 2], label: "inflection" },
              { at: [3, 0], label: "local min" },
            ],
            caption:
              "The point of inflection $(2,2)$ lies between the local maximum $(1,4)$ and local minimum $(3,0)$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u6-second-derivative-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A function has $f'(a)=0$ and $f''(a)<0$. What can be concluded?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Point of inflection at $x=a$" },
              { id: "b", text: "Local maximum at $x=a$" },
              { id: "c", text: "Local minimum at $x=a$" },
              { id: "d", text: "Nothing can be concluded" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "If $f'(a)=0$ and $f''(a)<0$ then $f$ has a local maximum at $a$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Concave down at a stationary point gives a maximum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: ["Reversing the sign test."],
          },
        },
        {
          id: "aihl-u6-second-derivative-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the $x$-coordinate of the point of inflection of $f(x)=x^3-6x^2+9x$.",
          response: { type: "numeric", parts: [{ label: "$x$", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate twice.",
                working: "f'(x)=3x^2-12x+9,\\ f''(x)=6x-12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set the second derivative to zero.",
                working: "x=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$f''<0$ for $x<2$ and $f''>0$ for $x>2$, so the concavity changes.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$x=2$",
            commonErrors: ["Solving $f'(x)=0$ instead."],
          },
        },
        {
          id: "aihl-u6-second-derivative-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Let $f(x)=\\ln(x^2+1)$. The graph of $f$ has two points of inflection. Find the coordinates of the one with positive $x$-coordinate. Give $y$ to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 1 },
              { label: "$y$", answer: 0.693, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain and quotient rules",
                statement: "$\\frac{d}{dx}\\ln u=\\frac{u'}{u}$.",
              },
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the chain rule.",
                working: "f'(x)=\\frac{2x}{x^2+1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the quotient rule.",
                working:
                  "f''(x)=\\frac{2(x^2+1)-4x^2}{(x^2+1)^2}=\\frac{2-2x^2}{(x^2+1)^2}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Set $f''=0$ and take the positive root; the sign changes because the numerator $2(1-x^2)$ does.",
                working: "x=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(1)$.",
                working: "y=\\ln2=0.693",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(1,\\ 0.693)$",
            commonErrors: ["Dropping the factor $2x$ from the chain rule."],
          },
        },
        {
          id: "aihl-u6-second-derivative-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**A family of curves.** For $k>0$, let $f_k(x)=xe^{-kx}$ for $x\\ge0$.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that $f_k'(x)=(1-kx)e^{-kx}$ and hence that the only stationary point is at $x=\\frac1k$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Show that $f_k''(x)=k(kx-2)e^{-kx}$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Hence show that the stationary point is a local maximum, and find its $y$-coordinate.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Show that $f_k$ has a point of inflection at $x=\\frac2k$, and find its $y$-coordinate in terms of $k$.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "Show that, for all $k>0$, the points of inflection lie on the straight line $y=e^{-2}x$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product and chain rules",
                statement:
                  "$(uv)'=uv'+vu'$ and $\\frac{d}{dx}e^{-kx}=-ke^{-kx}$.",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement: "$f'=0$ and $f''<0$ gives a local maximum.",
              },
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Product rule.",
                working: "f_k'(x)=x(-ke^{-kx})+e^{-kx}=(1-kx)e^{-kx}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Since $e^{-kx}>0$, the derivative is zero only when $1-kx=0$ (AG).",
                working: "x=\\frac1k",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Differentiate $(1-kx)e^{-kx}$ with the product rule.",
                working: "f_k''(x)=(1-kx)(-ke^{-kx})+(-k)e^{-kx}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Factorise $-ke^{-kx}$.",
                working: "=-ke^{-kx}\\left[(1-kx)+1\\right]",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Simplify (AG).",
                working: "=-ke^{-kx}(2-kx)=k(kx-2)e^{-kx}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $x=\\frac1k$.",
                working:
                  "f_k''\\left(\\tfrac1k\\right)=k(1-2)e^{-1}=-\\frac ke<0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Negative, so a maximum; its $y$-coordinate is $f_k(1/k)=\\frac1ke^{-1}$.",
                working: "y=\\frac1{ke}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$f_k''=0$ when $kx-2=0$.",
                working: "x=\\frac2k",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The factor $(kx-2)$ changes from negative to positive, so $f_k''$ changes sign.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Evaluate $f_k(2/k)$.",
                working: "y=\\frac2ke^{-2}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The inflection has $x=\\frac2k$, so $\\frac1k=\\frac x2$.",
                working: "y=\\frac2ke^{-2}=x\\,e^{-2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "This holds for every $k$, so all inflection points lie on $y=e^{-2}x$.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a),(b) shown (c) maximum, $y=\\frac1{ke}$ (d) inflection at $x=\\frac2k$, $y=\\frac{2}{ke^2}$ (e) shown.",
            commonErrors: [
              "Forgetting the chain-rule factor $-k$.",
              "Claiming inflection from $f''=0$ without checking a sign change.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Let $f(x)=x^3-3x^2$. Find $f''(2)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-6$" },
              { id: "b", text: "$12$" },
              { id: "c", text: "$0$" },
              { id: "d", text: "$6$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Second derivative",
                statement: "$f''$ is the derivative of $f'$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate twice.",
                working: "f'(x)=3x^2-6x,\\quad f''(x)=6x-6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $x=2$.",
                working: "f''(2)=12-6=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $6$",
            commonErrors: [
              "Stopping at $f'(2)=0$ instead of differentiating again.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "For $f(x)=e^{-x}$, which statement about concavity is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither concave up nor concave down anywhere" },
              { id: "b", text: "Concave down for all $x$" },
              { id: "c", text: "Point of inflection at $x=0$" },
              { id: "d", text: "Concave up for all $x$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Concavity",
                statement: "$f''(x)>0$ means concave up.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate twice.",
                working: "f'(x)=-e^{-x},\\quad f''(x)=e^{-x}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$e^{-x}>0$ for all $x$, so the curve is concave up everywhere.",
                working: "f''(x)=e^{-x}>0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Thinking $f''$ can never be zero means the curve has no inflection, which is correct here but the concavity statement is what matters.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "How many points of inflection does $f(x)=x^4-4x^2$ have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "$0$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                reasoning: "Find where $f''=0$.",
                working: "f''(x)=12x^2-8=0\\Rightarrow x=\\pm\\sqrt{\\tfrac23}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$f''<0$ between the roots and $f''>0$ outside them, so the sign changes at both roots.",
                working: "2\\ \\text{points of inflection}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(c)** $2$",
            commonErrors: [
              "Assuming every root of $f''=0$ is an inflection without checking the sign change.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The curve $y=x^3+ax^2$ has a point of inflection at $x=-1$. Find the value of $a$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6$" },
              { id: "b", text: "$3$" },
              { id: "c", text: "$1$" },
              { id: "d", text: "$-3$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''(a)=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate twice and set $f''(-1)=0$.",
                working: "f''(x)=6x+2a\\Rightarrow -6+2a=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Solve for $a$; since $f''$ is linear it always changes sign.",
                working: "a=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $a=3$",
            commonErrors: ["Setting $f'(-1)=0$ instead of $f''(-1)=0$."],
          },
        },
        {
          id: "aihl-u6-second-derivative-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which of these functions has no point of inflection?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$f(x)=x^3-x$" },
              { id: "b", text: "$f(x)=x^6$" },
              { id: "c", text: "$f(x)=x^5$" },
              { id: "d", text: "$f(x)=x^3$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign is required.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For $f(x)=x^6$, $f''(x)=30x^4\\ge0$ and $f''(0)=0$ but the sign never changes.",
                working: "30x^4\\ge0\\ \\forall x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other three all have $f''$ changing sign (at $x=0$ in each case).",
                working: "x^6:\\ \\text{no inflection}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Thinking $f''(0)=0$ alone guarantees an inflection.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the coordinates of the point of inflection of $f(x)=x^3-3x^2-9x+5$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 1 },
              { label: "$y$", answer: -6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate twice.",
                working: "f'(x)=3x^2-6x-9,\\quad f''(x)=6x-6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Solve $f''=0$; the sign changes since $f''$ is linear.",
                working: "x=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(1)$.",
                working: "y=1-3-9+5=-6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(1,\\ -6)$",
            commonErrors: [
              "Solving $f'(x)=0$, which gives stationary points, not the inflection.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "For $f(x)=x^3-3x^2+4$, find the $x$-coordinate of the local minimum and the minimum value.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 2 },
              { label: "Minimum value", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Second derivative test",
                statement: "$f'=0$ and $f''>0$ gives a local minimum.",
              },
            ],
            steps: [
              {
                reasoning: "Find the stationary points.",
                working: "f'(x)=3x^2-6x=3x(x-2)\\Rightarrow x=0,\\ 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Classify using $f''(x)=6x-6$: $f''(0)=-6<0$ (maximum), $f''(2)=6>0$ (minimum).",
                working: "x=2\\ \\text{is the minimum}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $f(2)$.",
                working: "f(2)=8-12+4=0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Minimum at $x=2$, value $0$",
            commonErrors: ["Reporting $x=0$ as the minimum; it is a maximum."],
          },
        },
        {
          id: "aihl-u6-second-derivative-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Find the $x$-coordinates of the points of inflection of $f(x)=x^4-8x^2-2$. Enter both values; order does not matter.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x_1$", answer: 1.155, tolerance: 0.001 },
              { label: "$x_2$", answer: -1.155, tolerance: 0.001 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate twice.",
                working: "f''(x)=12x^2-16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve $f''=0$.",
                working: "x^2=\\frac43\\Rightarrow x=\\pm\\frac{2}{\\sqrt3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate to 3 significant figures.",
                working: "x=\\pm1.15",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$f''$ is an upward parabola, so it changes sign at both roots: both are inflections.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$x=\\pm1.15$ (i.e. $\\pm\\frac{2}{\\sqrt3}$)",
            commonErrors: [
              "Forgetting the negative root.",
              "Reporting only one value.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Let $f(x)=xe^{-x}$. Find the coordinates of the point of inflection, giving $y$ to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 2 },
              { label: "$y$", answer: 0.271, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the product and chain rules twice.",
                working: "f'(x)=(1-x)e^{-x},\\quad f''(x)=e^{-x}(x-2)",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "Since $e^{-x}>0$, $f''=0$ only at $x=2$, and the sign changes there.",
                working: "x=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(2)$.",
                working: "y=2e^{-2}=0.271",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(2,\\ 0.271)$",
            commonErrors: [
              "Differentiating $e^{-x}$ without the minus sign in the second derivative.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "Let $f(x)=x^4-4x^2-1$.",
          parts: [
            { label: "a", prompt: "Find $f'(x)$ and $f''(x)$.", marks: 2 },
            {
              label: "b",
              prompt:
                "Find the $x$-coordinates of the stationary points and classify each as a local maximum or local minimum.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find the $x$-coordinates of the points of inflection.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$f'=0$ with $f''<0$ gives a maximum; $f''>0$ gives a minimum.",
              },
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Differentiate.",
                working: "f'(x)=4x^3-8x",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Differentiate again.",
                working: "f''(x)=12x^2-8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve $f'=0$.",
                working: "4x(x^2-2)=0\\Rightarrow x=0,\\ \\pm\\sqrt2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Evaluate $f''$ at each: $f''(0)=-8<0$ (maximum); $f''(\\pm\\sqrt2)=16>0$ (minimum).",
                working: "x=0:\\ \\max;\\ x=\\pm\\sqrt2:\\ \\min",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "State the coordinates.",
                working: "\\max\\ (0,-1);\\ \\min\\ (\\pm\\sqrt2,-5)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Solve $f''=0$.",
                working:
                  "12x^2-8=0\\Rightarrow x=\\pm\\sqrt{\\tfrac23}=\\pm0.816",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$f''$ changes sign at both values (it is an upward parabola in $x^2$ terms), so both are inflections.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $f'=4x^3-8x$, $f''=12x^2-8$ (b) max $(0,-1)$, min $(\\pm\\sqrt2,-5)$ (c) $x=\\pm0.816$",
            commonErrors: [
              "Reporting $x=\\pm\\sqrt2$ as inflection points; they are minima.",
              "Forgetting the negative roots.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Let $f(x)=xe^x$.",
          parts: [
            { label: "a", prompt: "Find $f'(x)$.", marks: 1 },
            {
              label: "b",
              prompt: "Find the stationary point and determine its nature.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the coordinates of the point of inflection, giving $y$ to 3 significant figures.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product rule",
                statement: "$(uv)'=uv'+vu'$.",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement: "$f'=0$ and $f''>0$ gives a minimum.",
              },
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the product rule.",
                working: "f'(x)=xe^x+e^x=e^x(x+1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Since $e^x>0$, $f'=0$ only at $x=-1$.",
                working: "x=-1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "$f''(x)=e^x(x+2)$ so $f''(-1)=e^{-1}>0$: a minimum, with $y=-e^{-1}=-0.368$.",
                working: "\\min\\ \\left(-1,-\\tfrac1e\\right)",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Differentiate $f'$ again and solve $f''=0$.",
                working: "f''(x)=e^x(x+2)=0\\Rightarrow x=-2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate $f(-2)$.",
                working: "y=-2e^{-2}=-0.271",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$f''$ changes sign at $x=-2$, confirming an inflection.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $f'=e^x(x+1)$ (b) min $\\left(-1,-\\frac1e\\right)$ (c) $(-2,\\ -0.271)$",
            commonErrors: [
              "Forgetting that $e^x$ is never zero when solving $f'=0$.",
              "Not checking the sign change for the inflection.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 11,
          stem: "**A family of curves.** Consider $g(x)=x^2e^{x}$.",
          parts: [
            { label: "a", prompt: "Find $g'(x)$.", marks: 2 },
            {
              label: "b",
              prompt:
                "Find the coordinates of the stationary points and determine their nature.",
              marks: 3,
            },
            { label: "c", prompt: "Find $g''(x)$.", marks: 2 },
            {
              label: "d",
              prompt:
                "Show that the points of inflection occur at $x=-2\\pm\\sqrt2$ and find their $y$-coordinates to 3 significant figures.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product and chain rules",
                statement: "$(uv)'=uv'+vu'$ and $\\frac{d}{dx}e^{x}=e^{x}$.",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$g'=0$ and $g''>0$ gives a minimum; $g''<0$ gives a maximum.",
              },
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$g''=0$ with a change of sign.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the product rule.",
                working: "g'(x)=2xe^{x}+x^2e^{x}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Factorise.",
                working: "g'(x)=xe^{x}(x+2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Since $e^{x}>0$, $g'=0$ when $x=0$ or $x=-2$.",
                working: "x=0,\\ x=-2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "For $x<-2$, $g'>0$; for $-2<x<0$, $g'<0$; for $x>0$, $g'>0$. So $x=-2$ is a maximum and $x=0$ is a minimum.",
                working: "\\text{max at }-2,\\ \\text{min at }0",
                marks: 2,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Differentiate $g'(x)=(x^2+2x)e^{x}$ using the product rule.",
                working: "g''(x)=(2x+2)e^{x}+(x^2+2x)e^{x}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Factorise.",
                working: "g''(x)=e^{x}(x^2+4x+2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Solve $x^2+4x+2=0$.",
                working: "x=\\frac{-4\\pm\\sqrt{16-8}}{2}=-2\\pm\\sqrt2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The quadratic factor changes sign at both roots, so $g''$ changes sign and both are inflection points.",
                working: "\\text{sign change confirmed}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Evaluate $g$ at both values.",
                working: "g(-2+\\sqrt2)=0.191,\\quad g(-2-\\sqrt2)=0.382",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the coordinates to 3 significant figures.",
                working: "(-0.586,\\ 0.191)\\ \\text{and}\\ (-3.41,\\ 0.382)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $g'(x)=xe^{x}(x+2)$ (b) minimum $(0,0)$, maximum $(-2,4e^{-2})$ (c) $g''(x)=e^{x}(x^2+4x+2)$ (d) $(-0.586,0.191)$ and $(-3.41,0.382)$",
            commonErrors: [
              "Forgetting that $g'$ has roots at $x=0$ and $x=-2$, not $x=2$.",
              "Claiming inflection without checking that $g''$ changes sign.",
            ],
            examinerNote:
              "Check: $g(-2+\\sqrt2)\\approx0.343\\times0.557=0.191$ and $g(-2-\\sqrt2)\\approx11.66\\times0.0328=0.382$.",
          },
        },
        {
          id: "aihl-u6-second-derivative-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows $y=f''(x)$, a parabola with zeros at $x=1$ and $x=3$. Find the $x$-coordinates of the points of inflection of $f$.",
          figure: {
            kind: "graph",
            x: [-1, 5],
            y: [-3, 3],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: -4, c: 3 },
                label: "$y=f''(x)=x^2-4x+3$",
              },
            ],
            points: [
              { at: [1, 0], label: "$x=1$" },
              { at: [3, 0], label: "$x=3$" },
            ],
            caption:
              "$f''$ changes sign at each zero, so concavity of $f$ changes there.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "First $x$", answer: 1 },
              { label: "Second $x$", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of inflection",
                statement: "$f''(a)=0$ and $f''$ changes sign at $x=a$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The zeros of $f''$ are at $x=1$ and $x=3$ (read from the graph).",
                working: "x=1,\\ x=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The parabola opens upward, so $f''$ changes sign at both zeros ($+$ to $-$ at $x=1$, $-$ to $+$ at $x=3$).",
                working: "\\text{sign change at both roots}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both inflection $x$-coordinates.",
                working: "x=1\\ \\text{and}\\ x=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=1$ and $x=3$",
            commonErrors: [
              "Claiming inflection at the vertex of $f''$ instead of at its zeros.",
            ],
          },
        },
        {
          id: "aihl-u6-second-derivative-q18",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 4,
          stem: "The graph shows $y=f'(x)$ for a function $f$. The curve has a maximum at $x=2$. Find the $x$-coordinate of the point of inflection of $f$, justifying your answer.",
          figure: {
            kind: "graph",
            x: [-1, 5],
            y: [-3, 3],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: -1, b: 4, c: -3 },
                label: "$y=f'(x)=-(x-2)^2+1$",
              },
            ],
            points: [{ at: [2, 1], label: "max of $f'$" }],
            caption:
              "$f'$ has a maximum at $(2,1)$; the gradient of $f'$ changes sign there.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$x$", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Graphs of derivatives",
                statement:
                  "A maximum or minimum of $f'$ corresponds to a point of inflection of $f$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At a maximum of $f'$, the gradient of $f'$ changes from positive to negative, so $f''=(f')'$ changes sign.",
                working: "f''\\ \\text{changes sign at }x=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Since $f''$ changes sign at $x=2$, concavity of $f$ changes there.",
                working: "\\text{inflection at }x=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Read the $x$-coordinate of the maximum of $f'$ from the graph.",
                working: "x=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Justify using the sign of $f''$: positive before, negative after.",
                working: "x=2",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$x=2$",
            commonErrors: [
              "Confusing the maximum of $f'$ with a maximum of $f$.",
            ],
          },
        },
      ],
    },
  ],
};
