import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "aisl-u6-lesson-6-1",
  code: "6-1",
  title: "Differentiation",
  goal: "I CAN differentiate polynomials and negative powers, interpret the derivative as a rate of change, and find tangents and normals.",
  standards: ["SL 5.1", "SL 5.2", "SL 5.3", "SL 5.4"],
  vocabulary: [
    {
      term: "Derivative",
      definition:
        "The function $f'(x)=\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}$ giving the gradient of the curve $y=f(x)$ at each point, and the instantaneous rate of change of $y$ with respect to $x$.",
    },
    {
      term: "Power rule",
      definition:
        "If $f(x)=ax^n$ then $f'(x)=nax^{n-1}$, for any rational $n$.",
    },
    {
      term: "Increasing function",
      definition: "A function is increasing on an interval where $f'(x)>0$.",
    },
    {
      term: "Decreasing function",
      definition: "A function is decreasing on an interval where $f'(x)<0$.",
    },
    {
      term: "Tangent",
      definition:
        "The straight line touching a curve at a point, with gradient equal to $f'(x)$ at that point.",
    },
    {
      term: "Normal",
      definition:
        "The line perpendicular to the tangent at the point of contact, with gradient $-\\dfrac{1}{f'(x)}$.",
    },
  ],
  concepts: [
    {
      id: "aisl-u6-derivative-rate",
      title: "The derivative as a rate of change and the power rule",
      skill:
        "Differentiate expressions with positive, zero and negative powers and interpret the derivative in context.",
      lesson: {
        sections: [
          {
            heading: "The power rule",
            body: "If $f(x)=ax^n$, then $f'(x)=nax^{n-1}$. Differentiate a sum term by term. Rewrite roots and fractions as powers first: $\\dfrac{5}{x^2}=5x^{-2}$, so its derivative is $-10x^{-3}$. A constant differentiates to $0$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Power rule examples",
                  columns: ["$f(x)$", "$f'(x)$"],
                  rows: [
                    ["$x^3$", "$3x^2$"],
                    ["$\\dfrac{5}{x^2}=5x^{-2}$", "$-10x^{-3}$"],
                    ["$\\sqrt{x}=x^{1/2}$", "$\\frac{1}{2}x^{-1/2}$"],
                    ["$7$", "$0$"],
                  ],
                },
              ],
              caption: "Multiply by the power, then reduce the power by $1$.",
            },
          },
          {
            heading: "Rate of change",
            body: "The derivative $f'(x)$ is the gradient of the curve and the instantaneous rate of change of the output with respect to the input. Its units are (units of $y$) per (unit of $x$): if $T$ is in degrees and $t$ in minutes, $\\dfrac{\\mathrm{d}T}{\\mathrm{d}t}$ is in degrees per minute. A negative value means the quantity is decreasing.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Interpreting $\\frac{dy}{dx}$ in context",
                  columns: ["$y$", "$x$", "$\\frac{dy}{dx}$ units"],
                  rows: [
                    ["Temperature $T$ (°C)", "time $t$ (min)", "°C per minute"],
                    ["Population $P$", "time $t$ (years)", "people per year"],
                    ["Cost $C$ ($\\$$)", "quantity $q$", "$\\$$ per unit"],
                  ],
                },
              ],
              caption: "The derivative carries units of output per unit input.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Power rule",
            statement:
              "$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\left(ax^n\\right)=nax^{n-1}$",
          },
        ],
        workedExample: {
          problem: "Differentiate $f(x)=3x^4-\\dfrac{2}{x}+7$.",
          solution:
            "Write $f(x)=3x^4-2x^{-1}+7$. Then $f'(x)=12x^3+2x^{-2}=12x^3+\\dfrac{2}{x^2}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Term-by-term differentiation",
                columns: ["Term", "Derivative"],
                rows: [
                  ["$3x^4$", "$12x^3$"],
                  ["$-2x^{-1}$", "$+2x^{-2}$"],
                  ["$7$", "$0$"],
                  ["$f'(x)$", "$12x^3 + \\frac{2}{x^2}$"],
                ],
              },
            ],
            caption:
              "Rewrite $\\frac{2}{x}$ as $2x^{-1}$ before applying the power rule.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u6-derivative-rate-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Differentiate $f(x)=3x^4$ with respect to $x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12x^3$" },
              { id: "b", text: "$\\dfrac{3x^5}{5}$" },
              { id: "c", text: "$12x^4$" },
              { id: "d", text: "$3x^3$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n)=nax^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by the power and reduce the power by one.",
                working: "4\\times3x^{3}=12x^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $12x^3$",
            commonErrors: [
              "Keeping the power unchanged ($12x^4$).",
              "Integrating instead of differentiating (option d).",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Let $f(x)=2x^3-\\dfrac{5}{x^2}+4$. Find $f'(2)$.",
          response: {
            type: "numeric",
            parts: [{ label: "$f'(2)$", answer: 25.25, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n)=nax^{n-1}$, also for negative $n$.",
              },
            ],
            steps: [
              {
                reasoning: "Rewrite the fraction as a negative power.",
                working: "f(x)=2x^3-5x^{-2}+4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate term by term.",
                working: "f'(x)=6x^2+10x^{-3}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $x=2$.",
                working: "f'(2)=6(4)+\\frac{10}{8}=25.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f'(2)=25.25$",
            commonErrors: [
              "Differentiating $-5x^{-2}$ to $-10x^{-3}$ instead of $+10x^{-3}$.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The population of a bacterial colony after $t$ hours is modelled by $P(t)=1500+90t-1.5t^2$ for $0\\le t\\le 40$.\n\n**(a)** Find the rate of change of the population when $t=10$.\n\n**(b)** Find the time at which the population stops increasing.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Rate at $t=10$ (per hour)", answer: 60 },
              { label: "(b) Time (hours)", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rate of change",
                statement:
                  "$\\frac{\\mathrm{d}P}{\\mathrm{d}t}$ is the instantaneous rate of change of $P$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "P'(t)=90-3t",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $t=10$.",
                working: "P'(10)=90-30=60",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The population stops increasing when the rate of change is zero.",
                working: "90-3t=0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Solve.", working: "t=30", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 60 bacteria per hour (b) 30 hours",
            commonErrors: [
              "Substituting into $P(t)$ instead of $P'(t)$ for the rate.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A metal object is heated and then left to cool. Its temperature, $T$ degrees Celsius, $t$ minutes after cooling begins is modelled by $T(t)=20+\\dfrac{80}{t}$ for $t\\ge1$.",
          parts: [
            {
              label: "a",
              prompt: "Find the temperature of the object when $t=2$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find $\\dfrac{\\mathrm{d}T}{\\mathrm{d}t}$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the rate of change of temperature when $t=4$.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Interpret your answer to part (c).",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Find the time at which the temperature is decreasing at $0.8$ degrees per minute.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $T(2)$", answer: 60 },
              { label: "(c) Rate at $t=4$", answer: -5 },
              { label: "(e) Time (minutes)", answer: 10 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}t}(at^n)=nat^{n-1}$",
              },
              {
                kind: "definition",
                name: "Rate of change",
                statement:
                  "A negative derivative means the quantity is decreasing.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute $t=2$.",
                working: "T(2)=20+\\frac{80}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "T(2)=60",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Write $T=20+80t^{-1}$ and apply the power rule.",
                working: "T(t)=20+80t^{-1}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Differentiate.",
                working: "T'(t)=-80t^{-2}=-\\frac{80}{t^2}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $t=4$.",
                working: "T'(4)=-\\frac{80}{16}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "-5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The value is negative, so the temperature is falling.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Four minutes after cooling begins, the object is cooling at 5 degrees Celsius per minute.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning: "Set the rate equal to $-0.8$.",
                working: "-\\frac{80}{t^2}=-0.8\\Rightarrow t^2=100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Take the positive root since $t\\ge1$.",
                working: "t=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 60 degrees (b) $T'(t)=-\\frac{80}{t^2}$ (c) $-5$ (d) cooling at 5 degrees per minute (e) 10 minutes",
            commonErrors: [
              "Differentiating $\\frac{80}{t}$ as $\\frac{80}{1}$ or as $80\\ln t$.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x)=5x^3-2x+6$ with respect to $x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5x^2-2$" },
              { id: "b", text: "$15x^2-2$" },
              { id: "c", text: "$15x^3-2$" },
              { id: "d", text: "$15x^2+2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n)=nax^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the power rule to each term.",
                working: "15x^2-2+0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The constant term differentiates to zero.",
                working: "15x^2-2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $15x^2-2$",
            commonErrors: [
              "Keeping the power unchanged (option c).",
              "Differentiating the constant 6 to 6 instead of 0.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x)=x^{-2}$ with respect to $x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x^{-3}$" },
              { id: "b", text: "$-2x^{-3}$" },
              { id: "c", text: "$2x^{-1}$" },
              { id: "d", text: "$-2x^{-1}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(x^n)=nx^{n-1}$, valid for negative $n$.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by the power and reduce the power by one.",
                working: "-2x^{-2-1}=-2x^{-3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the simplified derivative.",
                working: "f'(x)=-2x^{-3}=-\\frac{2}{x^3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $-2x^{-3}$",
            commonErrors: [
              "Reducing the power incorrectly, giving $-2x^{-1}$ (option b).",
              "Losing the minus sign from the negative index.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The function $f(x)=x^2+\\dfrac{1}{x}$ can be written as $x^2+x^{-1}$. What is $f'(x)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2x-\\dfrac{1}{x^2}$" },
              { id: "b", text: "$x^2-\\dfrac{1}{x^2}$" },
              { id: "c", text: "$2x-\\dfrac{1}{x}$" },
              { id: "d", text: "$2x+\\dfrac{1}{x^2}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement: "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(x^n)=nx^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rewrite the fraction as a negative power before differentiating.",
                working: "f(x)=x^2+x^{-1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate term by term.",
                working: "f'(x)=2x-x^{-2}=2x-\\frac{1}{x^2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $2x-\\dfrac{1}{x^2}$",
            commonErrors: [
              "Keeping the minus sign of $x^{-1}$ when differentiating (option b).",
              "Differentiating $x^2$ to $x$ instead of $2x$.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Let $f(x)=x^3-6x^2+9x$. Find $f'(4)$.",
          response: {
            type: "numeric",
            parts: [{ label: "$f'(4)$", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n)=nax^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate term by term.",
                working: "f'(x)=3x^2-12x+9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $x=4$.",
                working: "f'(4)=3(16)-12(4)+9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "48-48+9=9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f'(4)=9$",
            commonErrors: ["Substituting into $f(x)$ instead of $f'(x)$."],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Let $f(x)=4x^3-\\dfrac{2}{x}+5$. Find $f'(1)$.",
          response: {
            type: "numeric",
            parts: [{ label: "$f'(1)$", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n)=nax^{n-1}$ for negative $n$ as well.",
              },
            ],
            steps: [
              {
                reasoning: "Rewrite the fraction as a negative power.",
                working: "f(x)=4x^3-2x^{-1}+5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate term by term.",
                working: "f'(x)=12x^2+2x^{-2}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $x=1$.",
                working: "f'(1)=12+2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "f'(1)=14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f'(1)=14$",
            commonErrors: [
              "Differentiating $-2x^{-1}$ to $-2x^{-2}$ instead of $+2x^{-2}$.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "The height of a projectile above the ground is $h(t)=20t-5t^2$ metres, where $t$ is the time in seconds. Find the rate of change of the height when $t=1$.",
          response: {
            type: "numeric",
            parts: [{ label: "Rate of change (m/s)", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rate of change",
                statement:
                  "$h'(t)=\\frac{\\mathrm{d}h}{\\mathrm{d}t}$ is the instantaneous rate of change of height.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate with respect to $t$.",
                working: "h'(t)=20-10t",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $t=1$.",
                working: "h'(1)=20-10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and state the units.",
                working: "10\\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 m/s",
            commonErrors: ["Evaluating $h(1)$ instead of $h'(1)$."],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The daily cost, in dollars, of producing $x$ units of a product is modelled by $C(x)=100x^2-800x+3000$ for $x>0$. Find the rate of change of the cost when $x=10$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Rate of change (dollars per unit)", answer: 1200 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rate of change",
                statement:
                  "$C'(x)$ gives the rate of change of cost with respect to the number of units.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate with respect to $x$.",
                working: "C'(x)=200x-800",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $x=10$.",
                working: "C'(10)=200(10)-800",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "1200\\text{ dollars per unit}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1200 dollars per unit",
            commonErrors: [
              "Differentiating $3000$ instead of treating it as a constant.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The population of a colony is $P(t)=40t-3t^2$, where $t$ is the time in hours. A student computes $P'(5)=10$. What does this tell you?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The population is 10 bacteria." },
              {
                id: "b",
                text: "The population reaches its maximum at $t=10$ hours.",
              },
              {
                id: "c",
                text: "The population is decreasing at a rate of 10 bacteria per hour.",
              },
              {
                id: "d",
                text: "The population is increasing at a rate of 10 bacteria per hour.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sign of the derivative",
                statement:
                  "$f'(x)>0$ means $f$ is increasing; $f'(x)<0$ means it is decreasing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Check the derivative: $P'(t)=40-6t$, so $P'(5)=40-30=10>0$.",
                working: "P'(5)=10>0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A positive derivative means the quantity is increasing.",
                working: "\\text{increasing}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** The population is increasing at 10 bacteria per hour.",
            commonErrors: [
              "Interpreting $P'(5)$ as the population itself rather than a rate of change.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Consider the function $f(x)=x^3-3x^2-9x+2$.\n\n**(a)** Find $f'(x)$.\n\n**(b)** Find $f'(2)$ and state whether $f$ is increasing or decreasing at $x=2$.\n\n**(c)** Find the values of $x$ for which the rate of change of $f$ is zero.",
          parts: [
            { label: "a", prompt: "Find $f'(x)$.", marks: 2 },
            {
              label: "b",
              prompt:
                "Find $f'(2)$ and state whether $f$ is increasing or decreasing at $x=2$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the values of $x$ for which the rate of change of $f$ is zero.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n)=nax^{n-1}$",
              },
              {
                kind: "property",
                name: "Sign of the derivative",
                statement:
                  "$f'(x)>0$: increasing; $f'(x)<0$: decreasing; $f'(x)=0$: stationary.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Differentiate term by term.",
                working: "f'(x)=3x^2-6x-9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Factorize (optional but useful).",
                working: "f'(x)=3(x-3)(x+1)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $x=2$ into $f'$.",
                working: "f'(2)=12-12-9=-9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the value.",
                working: "f'(2)=-9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Interpret the negative sign.",
                working: "f\\text{ is decreasing at }x=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set the derivative equal to zero.",
                working: "3x^2-6x-9=0\\Rightarrow x^2-2x-3=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Factorize.",
                working: "(x-3)(x+1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve.",
                working: "x=3\\text{ and }x=-1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $f'(x)=3x^2-6x-9$ (b) $f'(2)=-9$, so $f$ is decreasing (c) $x=-1$ and $x=3$",
            commonErrors: [
              "Setting $f(x)=0$ instead of $f'(x)=0$ for part (c).",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which expression gives the derivative of $f(x)=\\dfrac{3x^2-1}{x}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3-\\dfrac{1}{x^2}$" },
              { id: "b", text: "$6x-\\dfrac{1}{x^2}$" },
              { id: "c", text: "$3+\\dfrac{1}{x^2}$" },
              { id: "d", text: "$6x+\\dfrac{1}{x}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Rewrite before differentiating",
                statement:
                  "Split the fraction into powers of $x$ first: $f(x)=3x-x^{-1}$.",
              },
            ],
            steps: [
              {
                reasoning: "Rewrite the function using negative powers.",
                working: "f(x)=3x-x^{-1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate term by term.",
                working: "f'(x)=3+x^{-2}=3+\\frac{1}{x^2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $3+\\dfrac{1}{x^2}$",
            commonErrors: [
              "Differentiating the numerator and denominator separately (options c and d).",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q15",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is the derivative of $f(x)=\\dfrac{x^2+1}{x}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x-\\dfrac{1}{x^2}$" },
              { id: "b", text: "$1+\\dfrac{1}{x^2}$" },
              { id: "c", text: "$1-\\dfrac{2}{x^3}$" },
              { id: "d", text: "$1-\\dfrac{1}{x^2}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Rewrite before differentiating",
                statement: "Divide each term by $x$ to get $f(x)=x+x^{-1}$.",
              },
            ],
            steps: [
              {
                reasoning: "Rewrite the function as a sum of powers.",
                working: "f(x)=x+x^{-1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate term by term.",
                working: "f'(x)=1-x^{-2}=1-\\frac{1}{x^2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $1-\\dfrac{1}{x^2}$",
            commonErrors: [
              "Keeping the sign of $x^{-1}$ as positive (option b).",
              "Applying the power rule twice.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A particle moves along a straight line. Its displacement from a fixed point, in metres, $t$ seconds after it starts is modelled by $s(t)=t^3-6t^2+9t$ for $0\\le t\\le 4$.",
          parts: [
            {
              label: "a",
              prompt: "Find an expression for the velocity $v(t)$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find $v(4)$ and state whether the particle is moving forwards or backwards at this time.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the times at which the particle is instantaneously at rest.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Find the acceleration of the particle when $t=0$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}t}(at^n)=nat^{n-1}$",
              },
              {
                kind: "definition",
                name: "Rate of change",
                statement:
                  "Velocity is $\\frac{\\mathrm{d}s}{\\mathrm{d}t}$ and acceleration is $\\frac{\\mathrm{d}v}{\\mathrm{d}t}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Velocity is the derivative of displacement; differentiate term by term.",
                working: "v(t)=3t^2-12t+9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the velocity function.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $t=4$.",
                working: "v(4)=3(16)-12(4)+9=48-48+9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v(4)=9\\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "A positive velocity means the particle is moving forwards.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set velocity equal to zero.",
                working: "3t^2-12t+9=0\\Rightarrow t^2-4t+3=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Factorize.",
                working: "(t-1)(t-3)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve, noting both times lie in the domain.",
                working: "t=1\\text{ and }t=3\\text{ s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Acceleration is the derivative of velocity.",
                working: "a(t)=v'(t)=6t-12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Substitute $t=0$.",
                working: "a(0)=-12\\text{ m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $v(t)=3t^2-12t+9$ (b) $v(4)=9$ m/s, moving forwards (c) $t=1$ s and $t=3$ s (d) $-12$ m/s$^2$",
            commonErrors: [
              "Differentiating $s(t)$ twice for part (a) instead of once.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Differentiate $f(x) = \\dfrac{5}{x^3} + 2x^2$ with respect to $x$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Rewrite as powers",
                columns: ["Term", "Power form", "Derivative"],
                rows: [
                  ["$\\frac{5}{x^3}$", "$5x^{-3}$", "$-15x^{-4}$"],
                  ["$2x^2$", "$2x^2$", "$4x$"],
                ],
              },
            ],
            caption: "Negative powers differentiate just like positive ones.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-15x^{-4} + 4x$" },
              { id: "b", text: "$-15x^{-2} + 4x$" },
              { id: "c", text: "$15x^{-4} + 4x$" },
              { id: "d", text: "$\\frac{5}{3}x^{-4} + 4x$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement: "$\\frac{d}{dx}(ax^n) = nax^{n-1}$",
              },
            ],
            steps: [
              {
                reasoning: "Rewrite $\\frac{5}{x^3} = 5x^{-3}$.",
                working: "5x^{-3} \\Rightarrow -15x^{-4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Differentiate $2x^2 \\Rightarrow 4x$ and combine; select (a).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** $-15x^{-4} + 4x$ (i.e. $4x - \\frac{15}{x^4}$)",
            commonErrors: [
              "Keeping the exponent positive ($-15x^4$) instead of $x^{-4}$.",
              "Dropping the minus sign on the negative power.",
            ],
          },
        },
        {
          id: "aisl-u6-derivative-rate-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The graph shows $y = f(x) = x^2$. Find the instantaneous rate of change of $f$ at $x = 3$.",
          figure: {
            kind: "graph",
            x: [-1, 5],
            y: [0, 17],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: 0, c: 0 },
                label: "$y = x^2$",
              },
            ],
            points: [{ at: [3, 9], label: "$(3,9)$" }],
            caption:
              "The rate of change at $x=3$ is the gradient of the tangent there — compute $f'(3)$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$f'(3)$", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Derivative as rate of change",
                statement:
                  "$f'(x)$ is the instantaneous rate of change of $f$ at $x$.",
              },
              {
                kind: "formula",
                name: "Power rule",
                statement: "$f(x)=x^2 \\Rightarrow f'(x)=2x$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate $f(x) = x^2$.",
                working: "f'(x) = 2x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate at $x = 3$.",
                working: "f'(3) = 2(3) = 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Interpret: the curve rises at rate $6$ units per unit of $x$ at that point.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer.",
                working: "$f'(3) = 6$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f'(3) = 6$",
            commonErrors: [
              "Evaluating $f(3) = 9$ instead of $f'(3)$.",
              "Differentiating to $x^2$ instead of $2x$.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u6-increasing-tangents",
      title: "Increasing and decreasing functions, tangents and normals",
      skill:
        "Use the sign of $f'(x)$ to describe a function and find equations of tangents and normals.",
      lesson: {
        sections: [
          {
            heading: "Increasing and decreasing",
            body: "Where $f'(x)>0$ the curve rises as $x$ increases; where $f'(x)<0$ it falls. To find the intervals, solve $f'(x)=0$ to find the turning points and then test the sign of $f'$ between them (or sketch $f'$ on your GDC).",
            figure: {
              kind: "graph",
              x: [-2.5, 2.5],
              y: [-3, 3],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "cubic", a: 1, b: 0, c: -3 },
                  label: "$f(x)=x^3-3x$",
                },
              ],
              points: [
                { at: [-1, 2], label: "max" },
                { at: [1, -2], label: "min" },
              ],
              caption:
                "Increasing where $f'>0$ (outside $[-1,1]$), decreasing where $f'<0$ (inside).",
            },
          },
          {
            heading: "Tangents and normals",
            body: "At the point $(a, f(a))$ the tangent has gradient $m=f'(a)$ and equation $y-f(a)=f'(a)(x-a)$. The normal is perpendicular to the tangent, so its gradient is $-\\dfrac{1}{f'(a)}$ and its equation is $y-f(a)=-\\dfrac{1}{f'(a)}(x-a)$. Find the point first by substituting into $f(x)$, then the gradient by substituting into $f'(x)$.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 4], y: [-2, 6] },
              grid: true,
              axes: true,
              elements: [
                { t: "point", at: [1, 1], label: "$(1, f(1))$" },
                {
                  t: "curve",
                  points: [
                    [0, 0],
                    [0.5, 0.3],
                    [1.5, 2.3],
                    [2, 4],
                  ],
                  smooth: true,
                  label: "curve",
                },
                {
                  t: "segment",
                  from: [0, -1],
                  to: [2, 3],
                  label: "tangent $m$",
                },
                {
                  t: "segment",
                  from: [0, 1.5],
                  to: [2, 0.5],
                  dashed: true,
                  label: "normal",
                },
                { t: "rightAngle", at: [1, 1], from: [0, -1], to: [0, 1.5] },
              ],
              caption:
                "The normal is perpendicular to the tangent at the point of contact.",
            },
          },
        ],
        keyFormulas: [
          { name: "Tangent at $x=a$", statement: "$y-f(a)=f'(a)(x-a)$" },
          {
            name: "Normal at $x=a$",
            statement: "$y-f(a)=-\\dfrac{1}{f'(a)}(x-a)$",
          },
        ],
        workedExample: {
          problem: "Find the equation of the tangent to $y=x^2+3x$ at $x=1$.",
          solution:
            "$y(1)=4$ and $y'=2x+3$, so $y'(1)=5$. The tangent is $y-4=5(x-1)$, i.e. $y=5x-1$.",
          figure: {
            kind: "graph",
            x: [-4, 3],
            y: [-7, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: 3, c: 0 },
                label: "$y=x^2+3x$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 5, b: -1, c: 0 },
                dashed: true,
                label: "tangent $y=5x-1$",
              },
            ],
            points: [{ at: [1, 4], label: "point of contact" }],
            caption:
              "The tangent touches the curve at $(1,4)$ with matching gradient $5$.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u6-increasing-tangents-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The function $f(x)=x^2-6x$ has derivative $f'(x)=2x-6$. For which values of $x$ is $f$ decreasing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x>-6$" },
              { id: "b", text: "$x<3$" },
              { id: "c", text: "$x>3$" },
              { id: "d", text: "$x<-6$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Decreasing function",
                statement: "$f$ is decreasing where $f'(x)<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Solve $2x-6<0$.",
                working: "x<3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $x<3$",
            commonErrors: ["Reversing the inequality, giving $x>3$."],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The curve $y=x^3-2x$ passes through the point where $x=2$. Find the gradient of the normal to the curve at this point.",
          response: {
            type: "numeric",
            parts: [
              { label: "Gradient of normal", answer: -0.1, tolerance: 0.0005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement:
                  "The normal has gradient $-\\frac{1}{m}$ where $m$ is the tangent gradient.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=3x^2-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gradient of the tangent at $x=2$.",
                working: "3(4)-2=10",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Negative reciprocal.",
                working: "-\\frac1{10}=-0.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-0.1$",
            commonErrors: [
              "Giving the tangent gradient 10, or the reciprocal $\\frac1{10}$ without the negative sign.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Consider the curve $y=2x^2-3x+1$.\n\n**(a)** Find the gradient of the tangent at the point where $x=2$.\n\n**(b)** The tangent at this point crosses the $x$-axis at the point $(k, 0)$. Find $k$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Gradient", answer: 5 },
              { label: "(b) $k$", answer: 1.4, tolerance: 0.005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Tangent",
                statement:
                  "$y-y_1=m(x-x_1)$ with $m=\\frac{\\mathrm{d}y}{\\mathrm{d}x}$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate and substitute $x=2$.",
                working: "y'=4x-3,\\quad y'(2)=5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Find the point on the curve: $y(2)=8-6+1=3$.",
                working: "(2,3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation of the tangent; set $y=0$.",
                working: "y-3=5(x-2)\\Rightarrow y=5x-7,\\quad 0=5k-7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "k=1.4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 5 (b) $k=1.4$",
            commonErrors: [
              "Using the $y$-value 3 as the gradient or forgetting to find the point first.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A cross-section of a hill is modelled by the curve $f(x)=x^3-6x^2+9x+2$ for $0\\le x\\le 4$, where $x$ is the horizontal distance and $f(x)$ the height, both in hundreds of metres.",
          parts: [
            { label: "a", prompt: "Find $f'(x)$.", marks: 2 },
            {
              label: "b",
              prompt:
                "Find the two values of $x$ for which the gradient is zero.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Hence write down the values of $x$ for which $f$ is increasing, justifying your answer.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the gradient of the tangent at the point where $x=0$ and write down the equation of this tangent.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "The normal to the curve at $x=0$ meets the $x$-axis at $(p,0)$. Find $p$.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(b) Smaller value of $x$", answer: 1 },
              { label: "(b) Larger value of $x$", answer: 3 },
              { label: "(d) Gradient at $x=0$", answer: 9 },
              { label: "(e) $p$", answer: 18 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Increasing function",
                statement: "$f$ is increasing where $f'(x)>0$.",
              },
              {
                kind: "formula",
                name: "Tangent and normal",
                statement:
                  "Tangent gradient $f'(a)$; normal gradient $-\\frac{1}{f'(a)}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the power rule to each term.",
                working: "f'(x)=3x^2-12x+9",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set $f'(x)=0$ and factorize.",
                working: "3(x-1)(x-3)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve.",
                working: "x=1,\\ x=3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$f'$ is an upward parabola, positive outside its roots, so $f'(x)>0$ for $x<1$ and $x>3$.",
                working: "0\\le x<1\\ \\text{and}\\ 3<x\\le4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Justify by the sign of $f'$ (for example $f'(0)=9>0$, $f'(2)=-3<0$, $f'(4)=9>0$).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Gradient at $x=0$ and the point $(0,2)$.",
                working: "f'(0)=9,\\quad f(0)=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Tangent equation.",
                working: "y=9x+2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The normal has gradient $-\\frac19$ through $(0,2)$; set $y=0$.",
                working: "y=-\\frac19x+2,\\quad 0=-\\frac p9+2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Solve.",
                working: "p=18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $3x^2-12x+9$ (b) $x=1,3$ (c) $x<1$ and $x>3$ (d) gradient 9, $y=9x+2$ (e) $p=18$",
            commonErrors: [
              "Writing the increasing region as $1<x<3$.",
              "Using the tangent gradient for the normal.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The function $f(x)=x^2-8x+3$ has derivative $f'(x)=2x-8$. For which values of $x$ is $f$ increasing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x<-4$" },
              { id: "b", text: "$x>-4$" },
              { id: "c", text: "$x<4$" },
              { id: "d", text: "$x>4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Increasing function",
                statement: "$f$ is increasing where $f'(x)>0$.",
              },
            ],
            steps: [
              {
                reasoning: "Set the derivative greater than zero.",
                working: "2x-8>0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve the inequality.",
                working: "x>4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $x>4$",
            commonErrors: [
              "Solving $f'(x)=0$ and stopping, or reversing the inequality to $x<4$.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the gradient of the tangent to the curve $y=x^2+2x$ at the point where $x=3$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6$" },
              { id: "b", text: "$10$" },
              { id: "c", text: "$8$" },
              { id: "d", text: "$5$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient of a curve",
                statement:
                  "The gradient of the tangent is $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ evaluated at the point.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=2x+2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $x=3$.",
                working: "2(3)+2=8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $8$",
            commonErrors: [
              "Substituting into $y$ instead of $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The tangent to a curve at a point has gradient 5. What is the gradient of the normal to the curve at the same point?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-5$" },
              { id: "b", text: "$5$" },
              { id: "c", text: "$\\dfrac{1}{5}$" },
              { id: "d", text: "$-\\dfrac{1}{5}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement:
                  "The normal gradient is the negative reciprocal of the tangent gradient.",
              },
            ],
            steps: [
              {
                reasoning: "Take the reciprocal of 5.",
                working: "\\frac{1}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the negative sign for perpendicularity.",
                working: "-\\frac{1}{5}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $-\\dfrac{1}{5}$",
            commonErrors: [
              "Forgetting the negative sign (option c), or using $-5$ instead of the reciprocal.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The curve $y=x^3$ passes through the point $(2,8)$. Find the gradient of the tangent to the curve at this point, and the $x$-intercept of the tangent.",
          response: {
            type: "numeric",
            parts: [
              { label: "Gradient of tangent", answer: 12 },
              { label: "$x$-intercept", answer: 1.333, tolerance: 0.005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient of a curve",
                statement:
                  "Tangent gradient is $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ at the point.",
              },
              {
                kind: "formula",
                name: "Tangent",
                statement: "$y-y_1=m(x-x_1)$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate and substitute $x=2$.",
                working:
                  "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=3x^2,\\quad m=3(4)=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write the tangent equation through $(2,8)$.",
                working: "y-8=12(x-2)\\Rightarrow y=12x-16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set $y=0$ and solve.",
                working: "0=12x-16\\Rightarrow x=\\frac{4}{3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gradient 12; $x$-intercept $\\frac{4}{3}\\approx1.33$",
            commonErrors: ["Using the $y$-coordinate 8 as the gradient."],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The curve $y=x^2-6x+5$ has a horizontal tangent. Find the coordinates of the point where this occurs.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 3 },
              { label: "$y$-coordinate", answer: -4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Horizontal tangent",
                statement:
                  "The tangent is horizontal where $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$.",
              },
            ],
            steps: [
              {
                reasoning: "A horizontal tangent requires zero gradient.",
                working: "2x-6=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $x$.",
                working: "x=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into $y$ to find the $y$-coordinate.",
                working: "y=9-18+5=-4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(3,-4)$",
            commonErrors: [
              "Giving only $x=3$ without finding the $y$-coordinate.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "For the curve $y=3x^2-2x+4$, find the gradient of the tangent at the point where $x=2$, and find the $x$-coordinate of the point where this tangent crosses the $x$-axis.",
          response: {
            type: "numeric",
            parts: [
              { label: "Gradient of tangent", answer: 10 },
              { label: "$x$-intercept", answer: 0.8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Tangent",
                statement:
                  "$y-y_1=m(x-x_1)$ with $m=\\frac{\\mathrm{d}y}{\\mathrm{d}x}$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=6x-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gradient at $x=2$; point on curve is $(2,12)$.",
                working: "m=6(2)-2=10,\\quad y(2)=12-4+4=12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Tangent equation; set $y=0$.",
                working: "y-12=10(x-2)\\Rightarrow y=10x-8,\\quad 0=10x-8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "x=0.8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gradient 10; $x$-intercept 0.8",
            commonErrors: ["Using the $y$-value 12 as the gradient."],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "For the function $f(x)=4x-x^2$, find the gradient of the normal to the curve at the point where $x=1$.",
          response: {
            type: "numeric",
            parts: [{ label: "Gradient of normal", answer: -0.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "Normal gradient $=-\\frac{1}{f'(a)}$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "f'(x)=4-2x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gradient of the tangent at $x=1$.",
                working: "f'(1)=4-2=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Take the negative reciprocal.",
                working: "-\\frac{1}{2}=-0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-0.5$",
            commonErrors: [
              "Giving the tangent gradient 2, or the positive reciprocal $\\frac12$.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The derivative of a function $f$ is $f'(x)=2x-6$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$f$ is decreasing for $x>3$" },
              { id: "b", text: "$f$ has zero gradient for all values of $x$" },
              { id: "c", text: "$f$ is increasing for $x<3$" },
              { id: "d", text: "$f$ is increasing for $x>3$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Increasing function",
                statement: "$f$ is increasing where $f'(x)>0$.",
              },
            ],
            steps: [
              {
                reasoning: "Solve $2x-6>0$.",
                working: "x>3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the conclusion.",
                working: "f\\text{ is increasing for }x>3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $f$ is increasing for $x>3$",
            commonErrors: [
              "Reversing the inequality or solving $f'(x)=0$ and stopping.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Consider the curve $y=x^2+4x+1$.\n\n**(a)** Find $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}$.\n\n**(b)** Find the equation of the tangent to the curve at the point where $x=1$.\n\n**(c)** Find the equation of the normal to the curve at the same point.",
          parts: [
            {
              label: "a",
              prompt: "Find $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the equation of the tangent to the curve at the point where $x=1$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the equation of the normal to the curve at the same point.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n)=nax^{n-1}$",
              },
              {
                kind: "formula",
                name: "Tangent and normal",
                statement:
                  "Tangent: $y-y_1=m(x-x_1)$; normal gradient $=-\\frac{1}{m}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Differentiate term by term.",
                working: "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=2x+4",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Find the point on the curve.",
                working: "y(1)=1+4+1=6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Find the gradient and write the tangent equation.",
                working: "m=2(1)+4=6,\\quad y-6=6(x-1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working: "y=6x",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Normal gradient is the negative reciprocal.",
                working: "m_{\\text{normal}}=-\\frac{1}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Write the normal equation through $(1,6)$.",
                working: "y-6=-\\frac{1}{6}(x-1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Simplify.",
                working: "y=-\\frac{x}{6}+\\frac{37}{6}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $2x+4$ (b) $y=6x$ (c) $y=-\\frac{x}{6}+\\frac{37}{6}$",
            commonErrors: [
              "Using the tangent gradient for the normal.",
              "Not finding the point $(1,6)$ first.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For the curve $y=x^2-4x+3$, what is the gradient of the tangent at the point where $x=2$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0$" },
              { id: "b", text: "$4$" },
              { id: "c", text: "$-2$" },
              { id: "d", text: "$-1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient of a curve",
                statement:
                  "Tangent gradient is $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ at the point.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=2x-4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $x=2$.",
                working: "2(2)-4=0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $0$ (the tangent is horizontal)",
            commonErrors: [
              "Substituting into $y$ to get $-1$ instead of differentiating.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q15",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For which of the following curves is the tangent at $x=0$ horizontal (zero gradient)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=x^3-2x^2+7x$" },
              { id: "b", text: "$y=x^3-x^2$" },
              { id: "c", text: "$y=x^3+x^2-5x$" },
              { id: "d", text: "$y=x^2+x+1$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Horizontal tangent",
                statement:
                  "The tangent is horizontal where $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate each option and evaluate at $x=0$; only $y'=3x^2-2x$ gives $y'(0)=0$.",
                working: "y'=3x^2-2x\\Rightarrow y'(0)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identify the correct curve.",
                working: "y=x^3-x^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $y=x^3-x^2$",
            commonErrors: [
              "Assuming every cubic has a horizontal tangent at the origin without checking.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "Consider the function $g(x)=2x^3-3x^2-12x+5$.",
          parts: [
            { label: "a", prompt: "Find $g'(x)$.", marks: 2 },
            {
              label: "b",
              prompt: "Find the values of $x$ for which $g'(x)=0$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the gradient of the tangent at the point where $x=0$.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Write down the equation of the tangent at $x=0$.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Write down the gradient of the normal at $x=0$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement:
                  "$\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n)=nax^{n-1}$",
              },
              {
                kind: "formula",
                name: "Tangent and normal",
                statement:
                  "Tangent gradient $g'(a)$; normal gradient $-\\frac{1}{g'(a)}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Differentiate term by term.",
                working: "g'(x)=6x^2-6x-12",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set the derivative to zero and factorize.",
                working: "6x^2-6x-12=0\\Rightarrow (x-2)(x+1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve.",
                working: "x=2\\text{ and }x=-1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $x=0$ into $g'$.",
                working: "g'(0)=-12",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Find the point $(0,5)$ and write the tangent equation.",
                working: "y-5=-12(x-0)\\Rightarrow y=-12x+5",
                marks: 2,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Normal gradient is the negative reciprocal of $-12$.",
                working: "\\frac{1}{12}",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $6x^2-6x-12$ (b) $x=-1,2$ (c) $-12$ (d) $y=-12x+5$ (e) $\\frac{1}{12}$",
            commonErrors: [
              "Forgetting the negative sign when taking the reciprocal for the normal (part e).",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The graph shows a cubic $y = f(x)$. Using the graph, state the intervals on which $f$ is increasing and decreasing.",
          figure: {
            kind: "graph",
            x: [-2.5, 2.5],
            y: [-3, 3],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "cubic", a: 1, b: 0, c: -3 },
                label: "$y=x^3-3x$",
              },
            ],
            points: [
              { at: [-1, 2], label: "local max" },
              { at: [1, -2], label: "local min" },
            ],
            caption:
              "Read the turning points off the curve; the sign of the gradient changes there.",
          },
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Monotonicity",
                statement:
                  "$f'>0 \\Rightarrow$ increasing; $f'<0 \\Rightarrow$ decreasing.",
              },
            ],
            steps: [
              {
                reasoning: "Identify turning points at $x=-1$ and $x=1$.",
                working: "x=-1,\\ x=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Curve rises on $(-\\infty,-1)$ and $(1,\\infty)$.",
                working: "f \\text{ increasing for } x<-1 \\text{ or } x>1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Curve falls on $(-1,1)$.",
                working: "f \\text{ decreasing for } -1<x<1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Increasing on $x<-1$ and $x>1$; decreasing on $-1<x<1$",
            commonErrors: [
              "Reversing the intervals (saying decreasing outside $[-1,1]$).",
              "Writing $x<-1$ or $x<1$ without testing a sample point.",
            ],
          },
        },
        {
          id: "aisl-u6-increasing-tangents-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Find the equation of the normal to $y = x^3$ at the point where $x = 1$.",
          figure: {
            kind: "graph",
            x: [-1.5, 1.5],
            y: [-3, 3],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "cubic", a: 1, b: 0, c: 0 },
                label: "$y=x^3$",
              },
            ],
            points: [{ at: [1, 1], label: "$(1,1)$" }],
            caption:
              "The normal's gradient is the negative reciprocal of the tangent's.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y = -\\dfrac{1}{3}x + \\dfrac{4}{3}$" },
              { id: "b", text: "$y = 3x - 2$" },
              { id: "c", text: "$y = -\\dfrac{1}{3}x - \\dfrac{4}{3}$" },
              { id: "d", text: "$y = -x + 2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Normal line",
                statement: "$y-f(a)=-\\frac{1}{f'(a)}(x-a)$",
              },
            ],
            steps: [
              {
                reasoning: "Find the point: $f(1)=1^3=1$.",
                working: "(1, 1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Differentiate and evaluate: $f'(x)=3x^2$, $f'(1)=3$.",
                working: "m_{\\text{normal}} = -\\frac{1}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Substitute into point-gradient form: $y-1=-\\frac13(x-1)$.",
                working: "3y-3=-x+1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify to $y=-\\frac13x+\\frac43$; select (a).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $y = -\\dfrac{1}{3}x + \\dfrac{4}{3}$",
            commonErrors: [
              "Using gradient $3$ instead of $-\\frac13$ (that is the tangent).",
              "Sign error rearranging $y-1=-\\frac13(x-1)$.",
            ],
          },
        },
      ],
    },
  ],
};
