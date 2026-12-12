import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "aisl-u6-lesson-6-3",
  code: "6-3",
  title: "Integration",
  goal: "I CAN integrate polynomials, use boundary conditions, find areas under curves, and approximate areas with the trapezoidal rule.",
  standards: ["SL 5.5", "SL 5.8"],
  vocabulary: [
    {
      term: "Anti-derivative",
      definition:
        "A function $F$ with $F'(x)=f(x)$; the indefinite integral $\\int f(x)\\,\\mathrm{d}x=F(x)+c$.",
    },
    {
      term: "Constant of integration",
      definition:
        "The arbitrary constant $c$ added to an indefinite integral; fixed by a boundary condition.",
    },
    {
      term: "Definite integral",
      definition:
        "$\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)$, the signed area between the curve and the $x$-axis from $a$ to $b$.",
    },
    {
      term: "Trapezoidal rule",
      definition:
        "An approximation of area using trapezoids of equal width $h$: $\\dfrac h2\\left(y_0+y_n+2(y_1+\\cdots+y_{n-1})\\right)$.",
    },
    {
      term: "Boundary condition",
      definition:
        "A known point on the curve, such as $f(1)=5$, used to find the constant of integration.",
    },
  ],
  concepts: [
    {
      id: "aisl-u6-antiderivative-area",
      title: "Anti-differentiation, definite integrals and area",
      skill:
        "Integrate powers, use boundary conditions, and evaluate definite integrals to find area.",
      lesson: {
        sections: [
          {
            heading: "Anti-differentiation",
            body: "Reverse the power rule: $\\int ax^n\\,\\mathrm{d}x=\\dfrac{ax^{n+1}}{n+1}+c$ for $n\\ne-1$. Always add the constant $c$. If a boundary condition such as $f(1)=5$ is given, substitute it to find $c$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Anti-differentiation",
                  columns: ["$\\int \\ldots \\,\\mathrm{d}x$", "Result"],
                  rows: [
                    ["$ax^n$", "$\\frac{ax^{n+1}}{n+1}+c$"],
                    ["$6x^2$", "$2x^3+c$"],
                    ["$\\frac{1}{x}=x^{-1}$", "$\\ln|x|+c$"],
                    ["$e^{2x}$", "$\\frac{1}{2}e^{2x}+c$"],
                  ],
                },
              ],
              caption: "Each antiderivative is one power higher, plus $+c$.",
            },
          },
          {
            heading: "Definite integrals and area",
            body: "$\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)$ (no constant needed). When $f(x)\\ge0$ on $[a,b]$ this equals the area between the curve and the $x$-axis. Where the curve lies below the axis the integral is negative, so take the absolute value for area. Use your GDC to check definite integrals.",
            figure: {
              kind: "graph",
              x: [0, 3],
              y: [0, 10],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: 1, b: 0, c: 0 },
                  label: "$y=x^2$",
                },
              ],
              points: [
                { at: [3, 9], label: "$(3,9)$" },
                { at: [0, 0], label: "$a=0$" },
              ],
              caption:
                "The shaded area equals $\\int_0^3 x^2\\,\\mathrm{d}x$ when the curve is above the axis.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Power rule for integration",
            statement:
              "$\\int ax^n\\,\\mathrm{d}x=\\dfrac{ax^{n+1}}{n+1}+c,\\quad n\\ne-1$",
          },
          {
            name: "Definite integral",
            statement: "$\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)$",
          },
        ],
        workedExample: {
          problem:
            "Find the area between $y=x^2$ and the $x$-axis from $x=0$ to $x=3$.",
          solution:
            "$\\int_0^3 x^2\\,\\mathrm{d}x=\\left[\\dfrac{x^3}{3}\\right]_0^3=9-0=9$.",
          figure: {
            kind: "graph",
            x: [0, 3],
            y: [0, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: 0, c: 0 },
                label: "$y=x^2$",
              },
            ],
            points: [{ at: [3, 9], label: "area $=9$" }],
            caption:
              "The area under the curve from $0$ to $3$ is exactly the definite integral.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u6-antiderivative-area-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Find $\\displaystyle\\int 6x^2\\,\\mathrm{d}x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2x^3+c$" },
              { id: "b", text: "$3x^3+c$" },
              { id: "c", text: "$6x^3+c$" },
              { id: "d", text: "$12x+c$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule for integration",
                statement:
                  "$\\int ax^n\\,\\mathrm{d}x=\\frac{ax^{n+1}}{n+1}+c$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Raise the power by one and divide by the new power.",
                working: "\\frac{6x^3}{3}+c=2x^3+c",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $2x^3+c$",
            commonErrors: [
              "Differentiating instead (option a).",
              "Forgetting to divide by the new power.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A curve $y=f(x)$ has gradient function $f'(x)=4x-3$ and passes through the point $(1,5)$. Find $f(2)$.",
          response: {
            type: "numeric",
            parts: [{ label: "$f(2)$", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Boundary condition",
                statement:
                  "Substituting a known point into $f(x)+c$ determines the constant.",
              },
            ],
            steps: [
              {
                reasoning: "Integrate the gradient function.",
                working: "f(x)=2x^2-3x+c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $f(1)=5$.",
                working: "2-3+c=5\\Rightarrow c=6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate at $x=2$.",
                working: "f(2)=8-6+6=8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f(2)=8$",
            commonErrors: ["Omitting the constant of integration."],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The curve $y=6x-x^2$ crosses the $x$-axis at the origin and at the point $(k,0)$.\n\n**(a)** Find $k$.\n\n**(b)** Find the area of the region enclosed by the curve and the $x$-axis.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $k$", answer: 6 },
              { label: "(b) Area", answer: 36 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area under a curve",
                statement: "$A=\\int_a^b y\\,\\mathrm{d}x$ when $y\\ge0$.",
              },
            ],
            steps: [
              {
                reasoning: "Solve $6x-x^2=0$.",
                working: "x(6-x)=0\\Rightarrow k=6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Set up the definite integral between 0 and 6.",
                working: "\\int_0^6(6x-x^2)\\,\\mathrm{d}x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working: "\\left[3x^2-\\frac{x^3}{3}\\right]_0^6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "108-72=36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $k=6$ (b) 36 square units",
            commonErrors: [
              "Integrating from 0 to 6 but forgetting to evaluate at both limits.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The depth, $d$ metres, of a river at a distance $x$ metres from one bank is modelled by $d(x)=x-0.1x^2$ for $0\\le x\\le10$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the width of the river.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Find the maximum depth of the river.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the cross-sectional area of the river, in m$^2$, to 3 significant figures.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Water flows at an average speed of $1.2$ m/s. Find the volume of water passing a point each second.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Find the gradient of the river bed at $x=2$.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Width (m)", answer: 10 },
              { label: "(b) Maximum depth (m)", answer: 2.5 },
              {
                label: "(c) Cross-sectional area (m$^2$)",
                answer: 16.7,
                tolerance: 0.05,
              },
              {
                label: "(d) Volume per second (m$^3$/s)",
                answer: 20,
                tolerance: 0.05,
              },
              {
                label: "(e) Gradient at $x=2$",
                answer: 0.6,
                tolerance: 0.0005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area under a curve",
                statement: "$A=\\int_a^b d(x)\\,\\mathrm{d}x$",
              },
              {
                kind: "principle",
                name: "Flow rate",
                statement:
                  "Volume per second $=$ cross-sectional area $\\times$ speed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The depth is zero at both banks: $d(x)=0$ at $x=0$ and $x=10$.",
                working: "10\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Maximum where $d'(x)=1-0.2x=0$, i.e. $x=5$.",
                working: "d'(x)=1-0.2x=0\\Rightarrow x=5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Substitute.",
                working: "d(5)=5-2.5=2.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set up the definite integral.",
                working: "\\int_0^{10}(x-0.1x^2)\\,\\mathrm{d}x",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Integrate.",
                working: "\\left[\\frac{x^2}{2}-\\frac{x^3}{30}\\right]_0^{10}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "50-\\frac{100}{3}=16.7",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Multiply area by speed (use the exact area $\\frac{50}{3}$).",
                working: "\\frac{50}{3}\\times1.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "20\\text{ m}^3/\\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "The gradient is $d'(2)=1-0.2x$.",
                working: "d'(x)=1-0.2x",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Substitute $x=2$.",
                working: "d'(2)=0.6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 10 m (b) 2.5 m (c) 16.7 m$^2$ (d) 20 m$^3$/s (e) 0.6",
            commonErrors: [
              "Using 16.7 rather than $\\frac{50}{3}$ gives 20.04 (accept).",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find $\\displaystyle\\int 4x^3\\,\\mathrm{d}x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x^4+c$" },
              { id: "b", text: "$x^3+c$" },
              { id: "c", text: "$4x^4+c$" },
              { id: "d", text: "$12x^2+c$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule for integration",
                statement:
                  "$\\int ax^n\\,\\mathrm{d}x=\\frac{ax^{n+1}}{n+1}+c$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Raise the power by one and divide by the new power.",
                working: "\\frac{4x^4}{4}+c=x^4+c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Include the constant of integration.",
                working: "+c",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $x^4+c$",
            commonErrors: [
              "Differentiating instead (option c).",
              "Forgetting to divide by the new power (option b).",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find $\\displaystyle\\int(3x^2-2x+5)\\,\\mathrm{d}x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x^3-x^2+5x$" },
              { id: "b", text: "$x^3-x^2+5x+c$" },
              { id: "c", text: "$x^3-x^2-5x+c$" },
              { id: "d", text: "$6x-2+c$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule for integration",
                statement:
                  "$\\int ax^n\\,\\mathrm{d}x=\\frac{ax^{n+1}}{n+1}+c$; constants integrate to $cx$.",
              },
            ],
            steps: [
              {
                reasoning: "Integrate each term separately.",
                working: "x^3-x^2+5x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add the constant of integration.",
                working: "x^3-x^2+5x+c",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $x^3-x^2+5x+c$",
            commonErrors: [
              "Omitting $+c$ (option b).",
              "Differentiating instead (option c).",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find $\\displaystyle\\int x^{-2}\\,\\mathrm{d}x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\dfrac{1}{x}+c$" },
              { id: "b", text: "$-\\dfrac{2}{x^3}+c$" },
              { id: "c", text: "$\\ln x+c$" },
              { id: "d", text: "$\\dfrac{1}{x}+c$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule for integration",
                statement:
                  "$\\int x^n\\,\\mathrm{d}x=\\frac{x^{n+1}}{n+1}+c$ for $n\\ne-1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Raise the power by one and divide by the new power.",
                working: "\\frac{x^{-1}}{-1}+c=-x^{-1}+c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rewrite in reciprocal form.",
                working: "-\\frac{1}{x}+c",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $-\\dfrac{1}{x}+c$",
            commonErrors: [
              "Losing the negative sign (option b).",
              "Writing $\\ln x$ as for $n=-1$; here $n=-2$.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Evaluate $\\displaystyle\\int_0^2(3x^2+1)\\,\\mathrm{d}x$.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Definite integral",
                statement: "$\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the anti-derivative.",
                working: "x^3+x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate at both limits.",
                working: "(8+2)-(0+0)=10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                working: "10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10",
            commonErrors: [
              "Forgetting to subtract the lower limit, or adding a constant $c$.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A curve has gradient function $f'(x)=8x-4$ and passes through the point $(2,10)$. Find $f(3)$.",
          response: {
            type: "numeric",
            parts: [{ label: "$f(3)$", answer: 26 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Boundary condition",
                statement:
                  "Substituting a known point into $f(x)+c$ determines the constant.",
              },
            ],
            steps: [
              {
                reasoning: "Integrate the gradient function.",
                working: "f(x)=4x^2-4x+c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use the boundary condition $f(2)=10$.",
                working: "16-8+c=10\\Rightarrow c=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write $f$.",
                working: "f(x)=4x^2-4x+2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate at $x=3$.",
                working: "f(3)=36-12+2=26",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f(3)=26$",
            commonErrors: ["Omitting the constant of integration."],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the area between the curve $y=2x+1$ and the $x$-axis from $x=0$ to $x=3$.",
          response: { type: "numeric", parts: [{ label: "Area", answer: 12 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area under a curve",
                statement: "$A=\\int_a^b y\\,\\mathrm{d}x$ when $y\\ge0$.",
              },
            ],
            steps: [
              {
                reasoning: "Set up the definite integral.",
                working: "\\int_0^3(2x+1)\\,\\mathrm{d}x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate and evaluate at both limits.",
                working: "\\left[x^2+x\\right]_0^3=(9+3)-0=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the area.",
                working: "12\\text{ square units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12 square units",
            commonErrors: [
              "Integrating $2x+1$ as $x^2+x$ but forgetting to evaluate at $x=0$.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Find the area enclosed by the curve $y=4-x^2$ and the $x$-axis.",
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 10.667, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area under a curve",
                statement:
                  "$A=\\int_a^b y\\,\\mathrm{d}x$ between the intercepts where $y\\ge0$.",
              },
            ],
            steps: [
              {
                reasoning: "Find where the curve meets the $x$-axis.",
                working: "4-x^2=0\\Rightarrow x=\\pm2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set up the integral over the symmetric interval.",
                working: "A=2\\int_0^2(4-x^2)\\,\\mathrm{d}x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate and evaluate.",
                working:
                  "2\\left[4x-\\frac{x^3}{3}\\right]_0^2=2\\left(8-\\frac{8}{3}\\right)=\\frac{32}{3}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the area (decimal form accepted).",
                working: "10.7\\text{ square units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{32}{3}\\approx10.67$ square units",
            commonErrors: [
              "Integrating from $-2$ to $2$ but keeping only half the region.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $\\displaystyle\\int_1^3 2x\\,\\mathrm{d}x$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8$" },
              { id: "b", text: "$16$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$4$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Definite integral",
                statement: "$\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)$.",
              },
            ],
            steps: [
              {
                reasoning: "Integrate $2x$ and evaluate at both limits.",
                working: "[x^2]_1^3=9-1=8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the value.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $8$",
            commonErrors: [
              "Computing $2(3-1)=4$ instead of integrating (option b).",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "The gradient function of a curve is $f'(x)=6x^2-2$ and the curve passes through the point $(1,4)$.",
          parts: [
            { label: "a", prompt: "Find $f(x)$.", marks: 3 },
            { label: "b", prompt: "Find $f(2)$.", marks: 2 },
            {
              label: "c",
              prompt: "Find $\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule for integration",
                statement:
                  "$\\int ax^n\\,\\mathrm{d}x=\\frac{ax^{n+1}}{n+1}+c$",
              },
              {
                kind: "principle",
                name: "Boundary condition",
                statement: "A known point determines the constant $c$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Integrate the gradient function.",
                working: "f(x)=2x^3-2x+c",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Use $f(1)=4$ to find $c$.",
                working: "2-2+c=4\\Rightarrow c=4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State $f$.",
                working: "f(x)=2x^3-2x+4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $x=2$.",
                working: "f(2)=16-4+4=16",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set up and integrate the definite integral.",
                working:
                  "\\int_0^2(2x^3-2x+4)\\,\\mathrm{d}x=\\left[\\frac{x^4}{2}-x^2+4x\\right]_0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate at both limits.",
                working: "(8-4+8)-0=12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the value.",
                working: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $f(x)=2x^3-2x+4$ (b) 16 (c) 12",
            commonErrors: ["Forgetting the constant $c$ in part (a)."],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which definite integral gives the area between the curve $y=x^2+3$ and the $x$-axis from $x=1$ to $x=4$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\displaystyle\\int_1^4 x^2\\,\\mathrm{d}x$" },
              {
                id: "b",
                text: "$\\displaystyle\\int_1^4(x^2+3)\\,\\mathrm{d}x$",
              },
              {
                id: "c",
                text: "$\\displaystyle\\int_0^4(x^2+3)\\,\\mathrm{d}x$",
              },
              {
                id: "d",
                text: "$\\displaystyle\\int_4^1(x^2+3)\\,\\mathrm{d}x$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area under a curve",
                statement:
                  "$A=\\int_a^b y\\,\\mathrm{d}x$ with the correct integrand and limits.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The integrand must be the full function $y=x^2+3$ and the limits are $1$ to $4$.",
                working: "\\int_1^4(x^2+3)\\,\\mathrm{d}x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching integral.",
                working: "\\text{option a}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** $\\displaystyle\\int_1^4(x^2+3)\\,\\mathrm{d}x$",
            commonErrors: [
              "Dropping the $+3$ from the integrand (option b), or reversing the limits (option c).",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the area between the curve $y=8x-x^2$ and the $x$-axis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac{256}{3}$" },
              { id: "b", text: "$128$" },
              { id: "c", text: "$\\dfrac{128}{3}$" },
              { id: "d", text: "$\\dfrac{512}{3}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area under a curve",
                statement:
                  "$A=\\int_a^b y\\,\\mathrm{d}x$ between the $x$-intercepts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Intercepts at $x=0$ and $x=8$; evaluate $\\int_0^8(8x-x^2)\\,\\mathrm{d}x=\\left[4x^2-\\frac{x^3}{3}\\right]_0^8$.",
                working: "256-\\frac{512}{3}=\\frac{256}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the value.",
                working: "\\frac{256}{3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac{256}{3}\\approx85.3$ square units",
            commonErrors: [
              "Integrating over the wrong interval or forgetting a limit.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The depth, $d$ metres, of water in a channel at a distance $x$ metres from one bank is modelled by $d(x)=2x-x^2$ for $0\\le x\\le2$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the width of the channel.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Find the maximum depth of the channel.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the cross-sectional area of the channel, in m$^2$, to 3 significant figures.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Water flows at an average speed of $0.9$ m/s. Find the volume of water passing a point each second.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Find the gradient of the channel bed at $x=0.5$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area under a curve",
                statement: "$A=\\int_a^b d(x)\\,\\mathrm{d}x$",
              },
              {
                kind: "principle",
                name: "Flow rate",
                statement:
                  "Volume per second $=$ cross-sectional area $\\times$ speed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The depth is zero at both banks: $d(0)=0$ and $d(2)=0$.",
                working: "2\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Maximum depth where $d'(x)=2-2x=0$, i.e. $x=1$.",
                working: "d'(x)=2-2x=0\\Rightarrow x=1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "d(1)=2-1=1\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set up the definite integral.",
                working: "\\int_0^2(2x-x^2)\\,\\mathrm{d}x",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Integrate and evaluate at both limits.",
                working:
                  "\\left[x^2-\\frac{x^3}{3}\\right]_0^2=4-\\frac{8}{3}=\\frac{4}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State to 3 s.f.",
                working: "1.33\\text{ m}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Multiply area by speed.",
                working: "\\frac{4}{3}\\times0.9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "1.2\\text{ m}^3/\\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "The gradient is $d'(x)=2-2x$.",
                working: "d'(0.5)=2-1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2 m (b) 1 m (c) 1.33 m$^2$ (d) 1.2 m$^3$/s (e) 1",
            commonErrors: [
              "Using the rounded area 1.33 for part (d) instead of the exact $\\frac{4}{3}$.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Evaluate $\\displaystyle\\int_0^2 \\left(3x^2 - 2\\right)\\,\\mathrm{d}x$.",
          figure: {
            kind: "graph",
            x: [-1, 3],
            y: [-4, 15],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 3, b: 0, c: -2 },
                label: "$y=3x^2-2$",
              },
            ],
            points: [{ at: [2, 10], label: "$(2,10)$" }],
            caption:
              "The definite integral is the net signed area — evaluate $F(2)-F(0)$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Integral value", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Definite integral",
                statement: "$\\int_a^b f\\,\\mathrm{d}x = F(b)-F(a)$",
              },
            ],
            steps: [
              {
                reasoning: "Integrate term by term.",
                working: "\\int(3x^2-2)\\,\\mathrm{d}x = x^3-2x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate at both limits.",
                working: "[x^3-2x]_0^2 = (8-4)-(0)=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: [
              "Including a $+c$ in a definite integral.",
              "Subtracting limits in the wrong order.",
            ],
          },
        },
        {
          id: "aisl-u6-antiderivative-area-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The derivative of a function $f$ is $f'(x)=3x^2$ and $f(1)=2$. Find the value of $f(2)$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Reconstructing $f$",
                columns: ["Step", "Working"],
                rows: [
                  ["Integrate $f'$", "$f(x)=x^3+c$"],
                  ["Use $f(1)=2$", "$1+c=2 \\Rightarrow c=1$"],
                  ["So $f(x)$", "$x^3+1$"],
                  ["Evaluate $f(2)$", "$9$"],
                ],
              },
            ],
            caption:
              "The boundary condition fixes the constant of integration.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$f(2)$", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Anti-differentiation",
                statement: "$\\int 3x^2\\,\\mathrm{d}x = x^3+c$",
              },
            ],
            steps: [
              {
                reasoning: "Integrate $f'$ with constant $c$.",
                working: "f(x)=x^3+c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the boundary condition.",
                working: "f(1)=1+c=2 \\Rightarrow c=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State $f(x)=x^3+1$ and evaluate.",
                working: "f(2)=8+1=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f(2)=9$",
            commonErrors: [
              "Forgetting $+c$ and getting $f(x)=x^3$.",
              "Using $f(1)=2$ to set $c=2$ instead of solving $1+c=2$.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u6-trapezoidal",
      title: "The trapezoidal rule",
      skill:
        "Estimate areas and definite integrals using the trapezoidal rule and assess the accuracy.",
      lesson: {
        sections: [
          {
            heading: "The rule",
            body: "Divide $[a,b]$ into $n$ strips of equal width $h=\\dfrac{b-a}{n}$ with ordinates $y_0,y_1,\\ldots,y_n$. Then $\\text{Area}\\approx\\dfrac h2\\left[y_0+y_n+2(y_1+y_2+\\cdots+y_{n-1})\\right]$. The first and last ordinates are counted once, all the others twice.",
            figure: {
              kind: "geometry",
              view: { x: [-0.5, 2.5], y: [-0.5, 3.2] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "curve",
                  points: [
                    [0, 0],
                    [0.5, 0.2],
                    [1, 0.7],
                    [1.5, 1.5],
                    [2, 2.6],
                  ],
                  smooth: true,
                  label: "curve",
                },
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [0.5, 0.2],
                    [0.5, 0],
                    [0, 0],
                  ],
                  label: "trapezium 1",
                },
                {
                  t: "region",
                  points: [
                    [0.5, 0.2],
                    [1, 0.7],
                    [1, 0],
                    [0.5, 0],
                  ],
                  label: "trapezium 2",
                },
                {
                  t: "region",
                  points: [
                    [1, 0.7],
                    [1.5, 1.5],
                    [1.5, 0],
                    [1, 0],
                  ],
                  label: "trapezium 3",
                },
                {
                  t: "region",
                  points: [
                    [1.5, 1.5],
                    [2, 2.6],
                    [2, 0],
                    [1.5, 0],
                  ],
                  label: "trapezium 4",
                },
              ],
              caption:
                "Each strip becomes a trapezium; areas are $\\frac{h}{2}(y_{i-1}+y_i)$.",
            },
          },
          {
            heading: "Accuracy",
            body: "More strips give a better estimate. For a curve that is concave (bending downward) the trapezoids lie below the curve and the estimate is an underestimate; for a convex curve it is an overestimate. The percentage error is $\\left|\\dfrac{\\text{approximate}-\\text{exact}}{\\text{exact}}\\right|\\times100\\%$. The rule is ideal for measured data where no formula is available.",
            figure: {
              kind: "graph",
              x: [0, 2],
              y: [-4, 2],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: -1, b: 0, c: 0 },
                  label: "$y=-x^2$ (concave down)",
                },
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [2, -4],
                  ],
                  dashed: true,
                  label: "chord lies below",
                },
              ],
              points: [
                { at: [0, 0], label: "start" },
                { at: [2, -4], label: "end" },
              ],
              caption:
                "For a concave-down curve the trapezoids underestimate the area.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Trapezoidal rule",
            statement:
              "$\\displaystyle\\int_a^b y\\,\\mathrm{d}x\\approx\\frac h2\\left[y_0+y_n+2(y_1+\\cdots+y_{n-1})\\right]$, with $h=\\frac{b-a}{n}$",
          },
        ],
        workedExample: {
          problem:
            "Estimate the area using ordinates $2,3,5,4,2$ at $x=0,1,2,3,4$.",
          solution:
            "$h=1$: $\\frac12\\left[2+2+2(3+5+4)\\right]=\\frac12(28)=14$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Ordinates and weighting",
                columns: ["$x$", "$y$", "Weight"],
                rows: [
                  ["0", "2", "1"],
                  ["1", "3", "2"],
                  ["2", "5", "2"],
                  ["3", "4", "2"],
                  ["4", "2", "1"],
                ],
              },
            ],
            caption:
              "End ordinates count once; interior ordinates count twice, times $\\frac{h}{2}$.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u6-trapezoidal-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The trapezoidal rule is used on the interval $0\\le x\\le8$ with strips of width 2. How many strips are used?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "4" },
              { id: "c", text: "5" },
              { id: "d", text: "3" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Strip width",
                statement: "$h=\\frac{b-a}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "$n=\\frac{8-0}{2}=4$ strips (5 ordinates).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 4",
            commonErrors: ["Counting the 5 ordinates as 5 strips."],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The table shows values of a function.\n\n| $x$ | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|\n| $y$ | 2 | 3 | 5 | 4 | 2 |\n\\nUse the trapezoidal rule with 4 strips to estimate $\\displaystyle\\int_0^4 y\\,\\mathrm{d}x$.",
          response: {
            type: "numeric",
            parts: [{ label: "Estimate", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(\\text{middle ordinates})]$",
              },
            ],
            steps: [
              {
                reasoning: "Strip width $h=1$.",
                working: "h=\\frac{4-0}{4}=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into the rule.",
                working: "\\frac12\\left[2+2+2(3+5+4)\\right]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac12(28)=14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14",
            commonErrors: [
              "Doubling the end ordinates instead of the middle ones.",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The exact value of $\\displaystyle\\int_1^3\\frac1x\\,\\mathrm{d}x$ is $\\ln 3=1.0986\\ldots$\n\n**(a)** Use the trapezoidal rule with 4 strips to estimate the integral, to 3 significant figures.\n\n**(b)** Find the percentage error of your estimate (use the unrounded estimate), to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Estimate", answer: 1.12, tolerance: 0.005 },
              {
                label: "(b) Percentage error (%)",
                answer: 1.64,
                tolerance: 0.02,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(\\text{middle})]$",
              },
              {
                kind: "formula",
                name: "Percentage error",
                statement:
                  "$\\left|\\frac{\\text{approx}-\\text{exact}}{\\text{exact}}\\right|\\times100$",
              },
            ],
            steps: [
              {
                reasoning: "Strip width $0.5$; ordinates at $x=1,1.5,2,2.5,3$.",
                working:
                  "y=1,\\ \\tfrac23,\\ \\tfrac12,\\ \\tfrac25,\\ \\tfrac13",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the rule.",
                working:
                  "\\frac{0.5}{2}\\left[1+\\tfrac13+2\\left(\\tfrac23+\\tfrac12+\\tfrac25\\right)\\right]=1.1167",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Percentage error against the exact value.",
                working: "\\frac{1.1167-1.0986}{1.0986}\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate (an overestimate, since $\\frac1x$ is convex).",
                working: "1.64\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1.12 (b) 1.64%",
            commonErrors: ["Using $h=1$ or using five strips."],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The depth $d$ (metres) of a river channel was measured at 5 m intervals across the river.\n\n| Distance $x$ (m) | 0 | 5 | 10 | 15 | 20 | 25 | 30 |\n|---|---|---|---|---|---|---|---|\n| Depth $d$ (m) | 0 | 1.2 | 2.0 | 2.6 | 1.8 | 0.9 | 0 |",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the number of strips and the width of each strip.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Use the trapezoidal rule to estimate the cross-sectional area of the river.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Water flows at an average speed of $0.8$ m/s. Find the volume of water passing per second.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A researcher models the depth by $d(x)=\\dfrac{x(30-x)}{100}$. Find the exact cross-sectional area given by this model.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Find the percentage error of the trapezoidal estimate relative to the model value, and explain why the estimate is lower than the model value.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Number of strips", answer: 6 },
              {
                label: "(b) Estimated area (m$^2$)",
                answer: 42.5,
                tolerance: 0.05,
              },
              {
                label: "(c) Volume per second (m$^3$/s)",
                answer: 34,
                tolerance: 0.05,
              },
              { label: "(d) Model area (m$^2$)", answer: 45, tolerance: 0.05 },
              {
                label: "(e) Percentage error (%)",
                answer: 5.56,
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(\\text{middle})]$",
              },
              {
                kind: "formula",
                name: "Area under a curve",
                statement: "$A=\\int_a^b d(x)\\,\\mathrm{d}x$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Seven ordinates give 6 strips, each 5 m wide.",
                working: "n=6,\\ h=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute into the rule; the end depths are 0.",
                working: "\\frac52\\left[0+0+2(1.2+2.0+2.6+1.8+0.9)\\right]",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Sum of middle ordinates is 8.5.",
                working: "\\frac52\\left[2(8.5)\\right]",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "42.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Area times speed.",
                working: "42.5\\times0.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "34\\text{ m}^3/\\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Expand and integrate.",
                working:
                  "\\int_0^{30}\\frac{30x-x^2}{100}\\,\\mathrm{d}x=\\frac1{100}\\left[15x^2-\\frac{x^3}{3}\\right]_0^{30}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\frac{13500-9000}{100}=45",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Percentage error.",
                working: "\\frac{45-42.5}{45}\\times100=5.56\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The curve is concave (bends downward), so the chords lie below the curve and the trapezoids underestimate the area.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) 6 strips of width 5 m (b) 42.5 m$^2$ (c) 34 m$^3$/s (d) 45 m$^2$ (e) 5.56%; the trapezoids lie under the concave curve",
            commonErrors: [
              "Dividing by 7 ordinates instead of using $h=5$.",
              "Computing the percentage error relative to the estimate rather than the exact value.",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Ordinates of a curve at $x=0,1,2,3,4$ are $y=1,2,4,8,16$. Use the trapezoidal rule with $h=1$ to estimate the area under the curve from $x=0$ to $x=4$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$45$" },
              { id: "b", text: "$28$" },
              { id: "c", text: "$22.5$" },
              { id: "d", text: "$17$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The end ordinates are 1 and 16; the middle ordinates are 2, 4, 8.",
                working: "y_0+y_n=17,\\quad y_1+y_2+y_3=14",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the rule.",
                working: "\\frac12[17+2(14)]=\\frac12(45)=22.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $22.5$",
            commonErrors: [
              "Doubling the end ordinates instead of the middle ones (option c gives 45 without the $\\frac12$).",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the trapezoidal rule, how are the first and last ordinates treated compared with the intermediate ordinates?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Counted twice, as are the intermediate ordinates",
              },
              {
                id: "b",
                text: "Counted once, as are the intermediate ordinates",
              },
              {
                id: "c",
                text: "Counted twice, while intermediate ordinates are counted once",
              },
              {
                id: "d",
                text: "Counted once, while intermediate ordinates are counted twice",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The formula has $y_0+y_n$ outside the bracket and $2(y_1+\\cdots+y_{n-1})$ inside.",
                working: "y_0+y_n\\text{ once};\\ 2\\times\\text{middle}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the conclusion.",
                working: "\\text{ends once, middles twice}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Counted once; intermediates counted twice",
            commonErrors: ["Reversing the weighting."],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The trapezoidal rule is applied on the interval $0\\le x\\le12$ using 8 strips of equal width. What is the width of each strip?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "$2$" },
              { id: "c", text: "$1.5$" },
              { id: "d", text: "$12$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Strip width",
                statement: "$h=\\frac{b-a}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the strip width formula.",
                working: "h=\\frac{12-0}{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "h=1.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $1.5$",
            commonErrors: [
              "Dividing by the number of ordinates (9) instead of the number of strips (8).",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Ordinates of a curve at $x=0,1,2,3,4$ are $y=1,3,6,10,15$. Use the trapezoidal rule with $h=1$ to estimate the area under the curve from $x=0$ to $x=4$.",
          response: {
            type: "numeric",
            parts: [{ label: "Estimate", answer: 27 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
            ],
            steps: [
              {
                reasoning: "Identify the end and middle ordinates.",
                working: "y_0+y_n=1+15=16,\\quad y_1+y_2+y_3=3+6+10=19",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into the rule.",
                working: "\\frac12[16+2(19)]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac12(54)=27",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "27",
            commonErrors: [
              "Weighting the end ordinates twice instead of once.",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The table shows values of a function.\n\n| $x$ | 0 | 2 | 4 | 6 | 8 |\n|---|---|---|---|---|---|\n| $y$ | 2 | 5 | 9 | 14 | 20 |\n\\nUse the trapezoidal rule to estimate $\\displaystyle\\int_0^8 y\\,\\mathrm{d}x$. Which value is the estimate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$39$" },
              { id: "b", text: "$42$" },
              { id: "c", text: "$156$" },
              { id: "d", text: "$78$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Strip width $h=2$; substitute into the rule: $\\frac{2}{2}[2+20+2(5+9+14)]$.",
                working: "\\frac22[22+2(28)]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "22+56=78",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $78$",
            commonErrors: ["Using $h=1$ or miscounting the strips."],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Ordinates of a curve at $x=0,1,2,3$ are $y=1,2,4,8$. Use the trapezoidal rule with $h=1$ to estimate the area under the curve from $x=0$ to $x=3$.",
          response: {
            type: "numeric",
            parts: [{ label: "Estimate", answer: 10.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
            ],
            steps: [
              {
                reasoning: "Identify the ordinates.",
                working: "y_0+y_n=1+8=9,\\quad y_1+y_2=2+4=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into the rule.",
                working: "\\frac12[9+2(6)]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac12(21)=10.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10.5",
            commonErrors: [
              "Using only 3 ordinates but treating the middle two as ends.",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Use the trapezoidal rule with $h=1$ on the curve $y=x^2$ from $x=0$ to $x=4$ to estimate $\\displaystyle\\int_0^4 x^2\\,\\mathrm{d}x$.",
          parts: [
            { label: "a", prompt: "Find the estimate.", marks: 2 },
            {
              label: "b",
              prompt:
                "The exact value of the integral is $\\frac{64}{3}$. Find the percentage error of the estimate.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Estimate", answer: 24 },
              { label: "(b) Percentage error (%)", answer: 12.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
              {
                kind: "formula",
                name: "Percentage error",
                statement:
                  "$\\left|\\frac{\\text{approx}-\\text{exact}}{\\text{exact}}\\right|\\times100$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Ordinates at $x=0,1,2,3,4$ are $0,1,4,9,16$.",
                working: "y=0,1,4,9,16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Apply the rule.",
                working: "\\frac12[0+16+2(1+4+9)]=24",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Percentage error against the exact value.",
                working:
                  "\\frac{24-\\frac{64}{3}}{\\frac{64}{3}}\\times100=\\frac{8}{\\frac{64}{3}}\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate (an overestimate, since $x^2$ is convex).",
                working: "12.5\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 24 (b) 12.5%",
            commonErrors: [
              "Computing the percentage error relative to the estimate instead of the exact value.",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A curve bends downwards (is concave) on the interval $[a,b]$. What does the trapezoidal rule give for the area under the curve?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An overestimate" },
              { id: "b", text: "An underestimate" },
              {
                id: "c",
                text: "An underestimate only if the number of strips is even",
              },
              { id: "d", text: "The exact value" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Accuracy of the trapezoidal rule",
                statement:
                  "For a concave curve the trapezoids lie below the curve.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For a concave (bending downward) curve the chords lie below the curve, so the trapezoids underestimate.",
                working: "\\text{trapezoids below curve}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the conclusion.",
                working: "\\text{underestimate}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** An underestimate",
            commonErrors: ["Reversing the concavity direction."],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "The depth $d$ (metres) of water in a pond was measured at 10 m intervals across the pond.\n\n| Distance $x$ (m) | 0 | 10 | 20 | 30 | 40 | 50 | 60 |\n|---|---|---|---|---|---|---|---|\n| Depth $d$ (m) | 0 | 1.5 | 2.5 | 3.0 | 2.2 | 1.0 | 0 |\n\\nUse the trapezoidal rule to estimate the cross-sectional area of the pond.",
          parts: [
            {
              label: "a",
              prompt: "State the number of strips and the width of each strip.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Use the trapezoidal rule to estimate the cross-sectional area of the pond.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Water flows at an average speed of $0.4$ m/s. Find the volume of water passing per second.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(\\text{middle ordinates})]$",
              },
              {
                kind: "principle",
                name: "Flow rate",
                statement:
                  "Volume per second $=$ cross-sectional area $\\times$ speed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Seven ordinates give six strips.",
                working: "n=6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Strip width is 10 m.",
                working: "h=10\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute into the rule; the end depths are 0.",
                working: "\\frac{10}{2}[0+0+2(1.5+2.5+3.0+2.2+1.0)]",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Sum the middle ordinates.",
                working: "1.5+2.5+3.0+2.2+1.0=10.2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "5\\times2(10.2)=102\\text{ m}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Multiply area by speed.",
                working: "102\\times0.4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "40.8\\text{ m}^3/\\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Interpret in context.",
                working: "\\text{volume passing each second}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 6 strips of width 10 m (b) 102 m$^2$ (c) 40.8 m$^3$/s",
            commonErrors: ["Using $h=1$ or counting 7 strips."],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Ordinates are $y_0=4$, $y_1=6$, $y_2=9$, $y_3=11$ at equally spaced $x$-values with strip width $h=2$. What is the trapezoidal estimate of the area?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$45$" },
              { id: "b", text: "$30$" },
              { id: "c", text: "$22.5$" },
              { id: "d", text: "$90$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the rule with $h=2$.",
                working: "\\frac{2}{2}[4+11+2(6+9)]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "15+30=45",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $45$",
            commonErrors: [
              "Using $h=1$ (giving 22.5, option d) or doubling the ends (giving 90, option c).",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Estimate $\\displaystyle\\int_0^2 x^2\\,\\mathrm{d}x$ using the trapezoidal rule with strip width $h=0.5$, and find the percentage error of the estimate (the exact value is $\\frac{8}{3}$).",
          response: {
            type: "numeric",
            parts: [
              { label: "Estimate", answer: 2.75 },
              { label: "Percentage error (%)", answer: 3.13, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
              {
                kind: "formula",
                name: "Percentage error",
                statement:
                  "$\\left|\\frac{\\text{approx}-\\text{exact}}{\\text{exact}}\\right|\\times100$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ordinates at $x=0,0.5,1,1.5,2$ are $0,0.25,1,2.25,4$.",
                working: "y=0,0.25,1,2.25,4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the rule.",
                working: "\\frac{0.5}{2}[0+4+2(0.25+1+2.25)]=0.25(11)=2.75",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Percentage error against the exact value.",
                working:
                  "\\frac{2.75-\\frac{8}{3}}{\\frac{8}{3}}\\times100=3.125\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State to 3 s.f. (an overestimate, since $x^2$ is convex).",
                working: "3.13\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Estimate 2.75; percentage error 3.13%",
            commonErrors: ["Using $h=1$ instead of $h=0.5$."],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The velocity $v$ (m/s) of a cyclist was recorded every 2 seconds.\n\n| $t$ (s) | 0 | 2 | 4 | 6 | 8 |\n|---|---|---|---|---|---|\n| $v$ (m/s) | 0 | 3 | 5 | 4 | 0 |",
          parts: [
            {
              label: "a",
              prompt:
                "State what quantity the trapezoidal estimate of $\\int_0^8 v\\,\\mathrm{d}t$ represents.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Use the trapezoidal rule to estimate this integral.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "The velocity curve is concave downwards between the measurements. State whether your estimate is likely to be an over- or under-estimate, and justify your answer.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The exact distance travelled is 26 m. Find the percentage error of your estimate.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(\\text{middle ordinates})]$",
              },
              {
                kind: "property",
                name: "Accuracy of the trapezoidal rule",
                statement:
                  "For a concave curve the trapezoids lie below the curve.",
              },
              {
                kind: "formula",
                name: "Percentage error",
                statement:
                  "$\\left|\\frac{\\text{approx}-\\text{exact}}{\\text{exact}}\\right|\\times100$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Velocity is the rate of change of distance, so the integral gives distance travelled.",
                working: "\\text{distance}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the quantity with units.",
                working: "\\text{distance in metres}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Strip width $h=2$; substitute into the rule.",
                working: "\\frac{2}{2}[0+0+2(3+5+4)]",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Sum the middle ordinates.",
                working: "3+5+4=12",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "2(12)=24\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "For a concave (bending downward) curve the trapezoids lie below the curve.",
                working: "\\text{below the curve}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the conclusion.",
                working: "\\text{underestimate}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Percentage error against the exact value.",
                working: "\\frac{|24-26|}{26}\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "7.69\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The estimate is below the exact value, consistent with the concave curve.",
                working: "\\text{underestimate confirmed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) distance travelled (m) (b) 24 m (c) underestimate for a concave curve (d) 7.69%",
            commonErrors: ["Using $h=1$ or doubling the end ordinates."],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The table gives values of $y$ at equally spaced values of $x$. Use the trapezoidal rule to estimate $\\displaystyle\\int_0^4 y\\,\\mathrm{d}x$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Ordinates",
                columns: ["$x$", "0", "1", "2", "3", "4"],
                rows: [["$y$", "1", "4", "6", "4", "1"]],
              },
            ],
            caption: "Spacing is $h=1$; four strips, five ordinates.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Estimated area", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Trapezoidal rule",
                statement: "$\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $h=1$ and weight the ordinates.",
                working: "\\tfrac12[1+1+2(4+6+4)]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum inside the brackets.",
                working: "2+2(14)=30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and state.",
                working: "\\frac{30}{2}=15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15$",
            commonErrors: [
              "Weighting the end ordinates by 2 as well (would give 17).",
              "Forgetting the factor $\\frac{h}{2}$.",
            ],
          },
        },
        {
          id: "aisl-u6-trapezoidal-q18",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The curve shown is concave upward. A student estimates the area under it between $x=0$ and $x=4$ using the trapezoidal rule with 4 equal strips. Will the estimate be an overestimate or an underestimate? Justify your answer.",
          figure: {
            kind: "graph",
            x: [0, 4],
            y: [0, 8],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 0.5, b: 0, c: 0 },
                label: "$y=\\tfrac12 x^2$ (concave up)",
              },
            ],
            caption:
              "The chords/trapezoids lie above a convex (concave-up) curve.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Concavity and trapezoids",
                statement:
                  "Trapezoids lie above a concave-up (convex) curve and below a concave-down curve.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the curve's concavity.",
                working: "y''=1>0 \\Rightarrow \\text{concave up (convex)}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Relate concavity to trapezoid position.",
                working: "\\text{trapezoids lie above the curve}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude direction of error.",
                working:
                  "\\text{estimated area} > \\text{exact area} \\Rightarrow \\text{overestimate}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State conclusion with justification.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Overestimate — the trapezoids lie above the convex curve.",
            commonErrors: [
              "Answering 'underestimate' by confusing concave-up with concave-down.",
              "Stating the conclusion without linking it to the curve's shape.",
            ],
          },
        },
      ],
    },
  ],
};
