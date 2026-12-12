import type { Lesson } from "../../../types.ts";

export const lesson62: Lesson = {
  id: "aisl-u6-lesson-6-2",
  code: "6-2",
  title: "Optimization",
  goal: "I CAN find and classify stationary points and solve optimization problems in context.",
  standards: ["SL 5.6", "SL 5.7"],
  vocabulary: [
    {
      term: "Stationary point",
      definition: "A point on a curve where $f'(x)=0$.",
    },
    {
      term: "Local maximum",
      definition:
        "A stationary point where the gradient changes from positive to negative; $f''(x)<0$.",
    },
    {
      term: "Local minimum",
      definition:
        "A stationary point where the gradient changes from negative to positive; $f''(x)>0$.",
    },
    {
      term: "Second derivative",
      definition:
        "The derivative of the derivative, $f''(x)=\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$.",
    },
    {
      term: "Objective function",
      definition:
        "The quantity (area, cost, profit) that is to be maximized or minimized.",
    },
    {
      term: "Constraint",
      definition:
        "A condition linking the variables, used to write the objective function in terms of one variable.",
    },
  ],
  concepts: [
    {
      id: "aisl-u6-stationary-points",
      title: "Stationary points and their nature",
      skill:
        "Find stationary points and classify them as local maxima or minima using the sign of $f'$ or the second derivative.",
      lesson: {
        sections: [
          {
            heading: "Finding stationary points",
            body: "Solve $f'(x)=0$ to find the $x$-coordinates, then substitute into $f(x)$ to find the $y$-coordinates. The tangent is horizontal at a stationary point.",
            figure: {
              kind: "graph",
              x: [0, 4],
              y: [0, 8],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: 1, b: -4, c: 7 },
                  label: "$y=x^2-4x+7$",
                },
              ],
              points: [{ at: [2, 3], label: "stationary point" }],
              caption: "At $x=2$ the tangent is horizontal: $f'(2)=0$.",
            },
          },
          {
            heading: "Classifying them",
            body: "**Second derivative test:** if $f''(a)>0$ the point is a local minimum; if $f''(a)<0$ it is a local maximum. If $f''(a)=0$ the test is inconclusive, so check the sign of $f'$ either side. **Sign test:** a change of $f'$ from $+$ to $-$ gives a maximum, and from $-$ to $+$ a minimum.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Classifying a stationary point",
                  columns: ["Test", "Minimum", "Maximum"],
                  rows: [
                    ["Second derivative", "$f''(a)>0$", "$f''(a)<0$"],
                    ["Sign of $f'$ either side", "$-$ to $+$", "$+$ to $-$"],
                  ],
                },
              ],
              caption:
                "Both tests agree on whether the curve turns up or down.",
            },
          },
        ],
        keyFormulas: [
          { name: "Stationary point", statement: "$f'(x)=0$" },
          {
            name: "Second derivative test",
            statement: "$f''(a)>0$: minimum; $f''(a)<0$: maximum",
          },
        ],
        workedExample: {
          problem: "Find and classify the stationary point of $y=x^2-4x+7$.",
          solution:
            "$y'=2x-4=0$ gives $x=2$, $y=3$. Since $y''=2>0$, the point $(2,3)$ is a local minimum.",
          figure: {
            kind: "graph",
            x: [0, 4],
            y: [0, 8],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: -4, c: 7 },
                label: "$y=x^2-4x+7$",
              },
            ],
            points: [{ at: [2, 3], label: "$(2,3)$ minimum" }],
            caption:
              "The parabola opens upward, so its vertex is a local minimum.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u6-stationary-points-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Find the $x$-coordinate of the stationary point of $y=x^2-4x+7$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=2$" },
              { id: "b", text: "$x=4$" },
              { id: "c", text: "$x=3$" },
              { id: "d", text: "$x=-2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$",
              },
            ],
            steps: [
              {
                reasoning: "Set $2x-4=0$.",
                working: "x=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $x=2$",
            commonErrors: ["Setting $y=0$ instead of $y'=0$."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the $x$-coordinates of the stationary points of $f(x)=x^3-12x$. Enter the values in either order.",
          response: {
            type: "numeric",
            parts: [
              { label: "Value 1", answer: -2 },
              { label: "Value 2", answer: 2 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$f'(x)=0$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "f'(x)=3x^2-12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Set equal to zero.",
                working: "3x^2-12=0\\Rightarrow x^2=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take both roots.",
                working: "x=\\pm2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=-2$ and $x=2$",
            commonErrors: ["Giving only the positive root."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A function is defined by $f(x)=x^3-3x^2-9x+4$.\n\\nThe function has a local minimum at $x=3$. Find the coordinates of this minimum point, and use the second derivative to show that it is a minimum.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 3 },
              { label: "$y$-coordinate", answer: -23 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$f'(a)=0$ and $f''(a)>0$ implies a local minimum at $x=a$.",
              },
            ],
            steps: [
              {
                reasoning: "Verify the stationary point.",
                working: "f'(x)=3x^2-6x-9=3(x-3)(x+1),\\quad f'(3)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into $f$.",
                working: "f(3)=27-27-27+4=-23",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Second derivative.",
                working: "f''(x)=6x-6,\\quad f''(3)=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$f''(3)>0$, so $(3,-23)$ is a local minimum.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$(3,-23)$, a local minimum since $f''(3)=12>0$",
            commonErrors: ["Giving $f''(3)$ as the $y$-coordinate."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A company's weekly profit, $P$ thousand dollars, when it produces $x$ hundred units is modelled by $P(x)=-x^3+9x^2-15x-10$ for $0\\le x\\le 7$.",
          parts: [
            { label: "a", prompt: "Find $P'(x)$.", marks: 2 },
            {
              label: "b",
              prompt: "Find the values of $x$ for which $P'(x)=0$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find $P''(x)$ and use it to classify each stationary point.",
              marks: 3,
            },
            { label: "d", prompt: "Find the maximum profit.", marks: 2 },
            {
              label: "e",
              prompt:
                "State the number of units that should be produced to maximize profit.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(b) Smaller value of $x$", answer: 1 },
              { label: "(b) Larger value of $x$", answer: 5 },
              { label: "(d) Maximum profit (thousand dollars)", answer: 15 },
              { label: "(e) Units", answer: 500 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$P'(x)=0$",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement: "$P''<0$: local maximum; $P''>0$: local minimum.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Differentiate term by term.",
                working: "P'(x)=-3x^2+18x-15",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set to zero and divide by $-3$.",
                working: "x^2-6x+5=0\\Rightarrow(x-1)(x-5)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve.",
                working: "x=1,\\ x=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Second derivative.",
                working: "P''(x)=-6x+18",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "At $x=1$: $P''=12>0$, a local minimum.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "At $x=5$: $P''=-12<0$, a local maximum.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Substitute $x=5$.",
                working: "P(5)=-125+225-75-10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "P(5)=15",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "$x=5$ hundred units.",
                working: "500\\text{ units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $-3x^2+18x-15$ (b) $x=1,5$ (c) minimum at $x=1$, maximum at $x=5$ (d) 15 thousand dollars (e) 500 units",
            commonErrors: [
              "Giving $x=5$ rather than 500 units.",
              "Not checking the end points of the domain; here $P(7)=-17$ and $P(0)=-10$, both less than 15.",
            ],
          },
        },
        {
          id: "aisl-u6-stationary-points-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the $x$-coordinate of the stationary point of $y=x^2+6x+5$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=6$" },
              { id: "b", text: "$x=-1$" },
              { id: "c", text: "$x=3$" },
              { id: "d", text: "$x=-3$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=0$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "\\frac{\\mathrm{d}y}{\\mathrm{d}x}=2x+6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set equal to zero and solve.",
                working: "2x+6=0\\Rightarrow x=-3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $x=-3$",
            commonErrors: ["Setting $y=0$ instead of $y'=0$."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The function $f(x)=x^3-12x^2+36x$ has stationary points. At which values of $x$ do they occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=2$ and $x=6$" },
              { id: "b", text: "$x=-2$ and $x=-6$" },
              { id: "c", text: "$x=4$ and $x=9$" },
              { id: "d", text: "$x=3$ only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$f'(x)=0$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "f'(x)=3x^2-24x+36=3(x-2)(x-6)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set equal to zero and solve.",
                working: "x=2\\text{ and }x=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $x=2$ and $x=6$",
            commonErrors: [
              "Dropping the factor 3 and mis-solving the quadratic.",
            ],
          },
        },
        {
          id: "aisl-u6-stationary-points-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The function $f(x)=x^3-3x$ has a stationary point at $x=-1$. What is the nature of this stationary point?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Local minimum" },
              { id: "b", text: "Local maximum" },
              { id: "c", text: "Point of inflexion" },
              {
                id: "d",
                text: "It cannot be determined from the information given",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$f'(a)=0$ and $f''(a)<0$ implies a local maximum at $x=a$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the second derivative.",
                working: "f''(x)=6x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate at $x=-1$; it is negative, so the point is a local maximum.",
                working: "f''(-1)=-6<0\\Rightarrow\\text{local maximum}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Local maximum",
            commonErrors: [
              "Evaluating $f''$ at $x=1$ by mistake, or reversing the sign test.",
            ],
          },
        },
        {
          id: "aisl-u6-stationary-points-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the $x$-coordinates of the stationary points of $f(x)=x^3-3x^2+4$. Enter both values.",
          response: {
            type: "numeric",
            parts: [
              { label: "Value 1", answer: 0 },
              { label: "Value 2", answer: 2 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$f'(x)=0$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "f'(x)=3x^2-6x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set equal to zero and factorize.",
                working: "3x(x-2)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for both roots.",
                working: "x=0\\text{ and }x=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=0$ and $x=2$",
            commonErrors: ["Dividing by $x$ and losing the root $x=0$."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "For $f(x)=x^3-12x$, find the $x$-coordinate of the local maximum and the $x$-coordinate of the local minimum.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate of local maximum", answer: -2 },
              { label: "$x$-coordinate of local minimum", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$f''(a)<0$: local maximum; $f''(a)>0$: local minimum.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "f'(x)=3x^2-12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve $f'(x)=0$.",
                working: "x=\\pm2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second derivative.",
                working: "f''(x)=6x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Classify: $f''(-2)=-12<0$ gives a maximum; $f''(2)=12>0$ gives a minimum.",
                working: "\\text{max at }x=-2,\\ \\text{min at }x=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Local maximum at $x=-2$; local minimum at $x=2$",
            commonErrors: [
              "Swapping the classifications, or giving $y$-coordinates instead of $x$-coordinates.",
            ],
          },
        },
        {
          id: "aisl-u6-stationary-points-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The function $f(x)=2x^3-15x^2+36x+10$ has stationary points. At which values of $x$ do they occur?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=-2$ and $x=-3$" },
              { id: "b", text: "$x=2$ and $x=3$" },
              { id: "c", text: "$x=2$ and $x=6$" },
              { id: "d", text: "$x=3$ and $x=6$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$f'(x)=0$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "f'(x)=6x^2-30x+36",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set to zero and factorize: $6(x-2)(x-3)=0$.",
                working: "x=2\\text{ and }x=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $x=2$ and $x=3$",
            commonErrors: ["Arithmetic slips when factorizing $x^2-5x+6$."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A function is defined by $f(x)=x^3-3x^2-9x+15$. Find the coordinates of the local maximum point and the coordinates of the local minimum point.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $x$-coordinate", answer: -1 },
              { label: "(a) $y$-coordinate", answer: 20 },
              { label: "(b) $x$-coordinate", answer: 3 },
              { label: "(b) $y$-coordinate", answer: -12 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$f'(x)=0$",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement: "$f''<0$: maximum; $f''>0$: minimum.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate and solve $f'(x)=0$.",
                working: "f'(x)=3x^2-6x-9=3(x-3)(x+1)\\Rightarrow x=-1,3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second derivative.",
                working: "f''(x)=6x-6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Classify: $f''(-1)=-12<0$ maximum; $f''(3)=12>0$ minimum.",
                working: "x=-1:\\ \\text{max},\\quad x=3:\\ \\text{min}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(-1)=-1-3+9+15$.",
                working: "f(-1)=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the maximum point.",
                working: "(-1,20)",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Evaluate $f(3)=27-27-27+15$ and state the minimum point.",
                working: "f(3)=-12,\\quad (3,-12)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Local maximum $(-1,20)$; local minimum $(3,-12)$",
            commonErrors: [
              "Swapping maximum and minimum.",
              "Arithmetic errors evaluating $f$ at the stationary points.",
            ],
          },
        },
        {
          id: "aisl-u6-stationary-points-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For which of the following functions does the second derivative test fail to classify the stationary point at $x=0$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$f(x)=x^3+x$" },
              { id: "b", text: "$f(x)=x^2$" },
              { id: "c", text: "$f(x)=5-x^2$" },
              { id: "d", text: "$f(x)=x^4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Second derivative test",
                statement: "If $f''(a)=0$ the test is inconclusive.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For $f(x)=x^4$: $f'(0)=0$ and $f''(x)=12x^2$, so $f''(0)=0$ — inconclusive.",
                working: "f''(0)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The other options have $f''(0)\\ne0$ (or no stationary point at 0).",
                working: "\\text{only }x^4\\text{ fails}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $f(x)=x^4$",
            commonErrors: ["Checking only $f'(0)=0$ and not $f''(0)$."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A function is defined by $f(x)=2x^3-3x^2-12x+1$.",
          parts: [
            {
              label: "a",
              prompt: "Find the $x$-coordinates of the stationary points.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Use the second derivative to classify each stationary point.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find the coordinates of the local maximum.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$f'(x)=0$",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement: "$f''<0$: maximum; $f''>0$: minimum.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Differentiate.",
                working: "f'(x)=6x^2-6x-12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Set to zero and factorize.",
                working: "6(x-2)(x+1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve.",
                working: "x=-1\\text{ and }x=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Second derivative.",
                working: "f''(x)=12x-6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "At $x=2$: $f''(2)=18>0$, a local minimum.",
                working: "f''(2)=18>0\\Rightarrow\\text{min}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "At $x=-1$: $f''(-1)=-18<0$, a local maximum.",
                working: "f''(-1)=-18<0\\Rightarrow\\text{max}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Evaluate $f(-1)=-2-3+12+1$.",
                working: "f(-1)=8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the coordinates.",
                working: "(-1,8)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $x=-1,2$ (b) minimum at $x=2$, maximum at $x=-1$ (c) $(-1,8)$",
            commonErrors: ["Evaluating $f''$ at the wrong $x$-value."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The function $f(x)=x^2-8x+5$ has a stationary point. What is its nature?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Local minimum" },
              { id: "b", text: "Neither — it is not a stationary point" },
              { id: "c", text: "Point of inflexion" },
              { id: "d", text: "Local maximum" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$f''(x)=2>0$ everywhere, so the stationary point is a local minimum.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The parabola opens upwards (or $f''=2>0$), so the vertex is a minimum.",
                working: "f''(x)=2>0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the nature of the stationary point.",
                working: "\\text{local minimum}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Local minimum",
            commonErrors: [
              "Confusing an upward-opening parabola's vertex with a maximum.",
            ],
          },
        },
        {
          id: "aisl-u6-stationary-points-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the $x$-coordinates of the stationary points of $f(x)=4x^3-3x^2-18x+7$. Enter both values.",
          response: {
            type: "numeric",
            parts: [
              { label: "Value 1", answer: -1 },
              { label: "Value 2", answer: 1.5 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stationary point",
                statement: "$f'(x)=0$",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "f'(x)=12x^2-6x-18",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set equal to zero and factorize.",
                working: "6(2x-3)(x+1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "x=-1\\text{ and }x=\\frac{3}{2}=1.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=-1$ and $x=1.5$",
            commonErrors: ["Sign errors when factorizing $2x^2-x-3$."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A function is defined by $f(x)=x^3-12x+5$.",
          parts: [
            { label: "a", prompt: "Find $f'(x)$.", marks: 2 },
            {
              label: "b",
              prompt: "Find the $x$-coordinates of the stationary points.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Classify each stationary point using the second derivative.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Find the coordinates of the local maximum.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Find the coordinates of the local minimum.",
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
                kind: "theorem",
                name: "Second derivative test",
                statement: "$f''<0$: maximum; $f''>0$: minimum.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Differentiate term by term.",
                working: "f'(x)=3x^2-12",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set to zero and solve.",
                working: "3x^2-12=0\\Rightarrow x=\\pm2",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Second derivative and classification.",
                working:
                  "f''(x)=6x;\\quad f''(-2)=-12<0\\Rightarrow\\text{max},\\quad f''(2)=12>0\\Rightarrow\\text{min}",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Evaluate $f(-2)=-8+24+5$ and state coordinates.",
                working: "f(-2)=21,\\quad (-2,21)",
                marks: 2,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Evaluate $f(2)=8-24+5$ and state coordinates.",
                working: "f(2)=-11,\\quad (2,-11)",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $3x^2-12$ (b) $x=-2,2$ (c) max at $x=-2$, min at $x=2$ (d) $(-2,21)$ (e) $(2,-11)$",
            commonErrors: ["Swapping the maximum and minimum points."],
          },
        },
        {
          id: "aisl-u6-stationary-points-q17",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Find and classify the stationary points of $f(x) = x^3 - 3x$.",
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
              { at: [-1, 2], label: "max?" },
              { at: [1, -2], label: "min?" },
            ],
            caption:
              "Classify each point using $f''$ or the sign change of $f'$.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Second derivative test",
                statement: "$f''>0$ minimum; $f''<0$ maximum.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate and solve $f'(x)=0$.",
                working: "f'(x)=3x^2-3=0 \\Rightarrow x=\\pm1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find the $y$-coordinates.",
                working: "f(-1)=2,\\quad f(1)=-2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Compute $f''(x)=6x$; $f''(-1)=-6<0$ gives a max, $f''(1)=6>0$ a min.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both classified points.",
                working:
                  "(-1,2) \\text{ local max},\\ (1,-2) \\text{ local min}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Max at $(-1,2)$; min at $(1,-2)$",
            commonErrors: [
              "Swapping max and min, or stopping at $x=\\pm1$ without coordinates.",
            ],
          },
        },
        {
          id: "aisl-u6-stationary-points-q18",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "For $f(x) = 2x^3 - 9x^2 + 12x$, find the local maximum value and the local minimum value of $f$.",
          figure: {
            kind: "graph",
            x: [0.3, 2.7],
            y: [0, 7],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "cubic", a: 2, b: -9, c: 12 },
                label: "$f(x)=2x^3-9x^2+12x$",
              },
            ],
            points: [
              { at: [1, 5], label: "max" },
              { at: [2, 4], label: "min" },
            ],
            caption:
              "Two stationary points — evaluate $f$ at each after classifying.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Local maximum value", answer: 5 },
              { label: "Local minimum value", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stationary points",
                statement: "$f'(x)=0$.",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement: "$f''>0$ min; $f''<0$ max.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate and solve.",
                working: "f'(x)=6x^2-18x+12=6(x-1)(x-2) \\Rightarrow x=1,2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Classify with $f''(x)=12x-18$: $f''(1)<0$ max, $f''(2)>0$ min.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate at both points.",
                working: "f(1)=2-9+12=5,\\quad f(2)=16-36+24=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State values.",
                working: "\\text{max}=5,\\ \\text{min}=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Local max $=5$, local min $=4$",
            commonErrors: [
              "Finding stationary points but reporting $x$-values as the answer.",
              "Arithmetic slips evaluating $f(2)$.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u6-optimization",
      title: "Optimization in context",
      skill:
        "Build a function of one variable from a constraint, differentiate, and interpret the optimal value.",
      lesson: {
        sections: [
          {
            heading: "Setting up the model",
            body: "Identify the quantity to optimize (the objective), then use the constraint to express it in terms of one variable. State the domain from the context (lengths must be positive). For a rectangle with perimeter fixed, express one side using the perimeter and substitute into the area.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 7], y: [-1, 8] },
              grid: true,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [4, 0],
                    [4, 6],
                    [0, 6],
                  ],
                  label: "rectangle",
                },
                { t: "label", at: [2, -0.7], text: "width $x$" },
                { t: "label", at: [5.2, 3], text: "length $10-x$" },
              ],
              caption:
                "Perimeter $20$ forces length $=10-x$, giving area $A=x(10-x)$.",
            },
          },
          {
            heading: "Solving and interpreting",
            body: "Differentiate, set the derivative to zero, solve, and justify that you have a maximum or minimum (second derivative or sign change). Then answer the question in context with units, and check the answer lies inside the domain. Your GDC can also graph the function and find the turning point to verify.",
            figure: {
              kind: "graph",
              x: [0, 10],
              y: [-10, 30],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: -1, b: 10, c: 0 },
                  label: "$A(x)=10x-x^2$",
                },
              ],
              points: [{ at: [5, 25], label: "maximum" }],
              caption: "The area curve peaks where $A'(x)=0$, at $x=5$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Optimum condition",
            statement: "$\\dfrac{\\mathrm{d}A}{\\mathrm{d}x}=0$",
          },
          {
            name: "Cylinder",
            statement: "$V=\\pi r^2h,\\quad A=2\\pi r^2+2\\pi rh$",
          },
        ],
        workedExample: {
          problem: "A rectangle has perimeter 20 m. Find the maximum area.",
          solution:
            "Sides $x$ and $10-x$, so $A=10x-x^2$. $A'=10-2x=0$ gives $x=5$ and $A''=-2<0$, a maximum. $A=5\\times5=25$ m$^2$.",
          figure: {
            kind: "graph",
            x: [0, 10],
            y: [-10, 30],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: -1, b: 10, c: 0 },
                label: "$A(x)=x(10-x)$",
              },
            ],
            points: [{ at: [5, 25], label: "$(5, 25)$ m$^2$" }],
            caption: "Area is maximized at the vertex of the parabola.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u6-optimization-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A rectangle has width $x$ metres and perimeter 20 metres. Which expression gives its area?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x(10-x)$" },
              { id: "b", text: "$x(20-x)$" },
              { id: "c", text: "$20x$" },
              { id: "d", text: "$x(20-2x)$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter",
                statement: "$2(\\text{length}+\\text{width})=20$",
              },
            ],
            steps: [
              {
                reasoning: "Length $=10-x$, so area $=x(10-x)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $x(10-x)$",
            commonErrors: [
              "Using 20 as the sum of length and width instead of 10.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The area of a rectangle is $A(x)=x(10-x)$ for $0<x<10$. Find the value of $x$ that maximizes the area and the maximum area.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 5 },
              { label: "Maximum area", answer: 25 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optimization",
                statement: "A maximum occurs where $A'(x)=0$ and $A''(x)<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Expand and differentiate.",
                working: "A=10x-x^2,\\quad A'=10-2x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set to zero.",
                working: "x=5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute.",
                working: "A(5)=5\\times5=25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=5$, maximum area 25",
            commonErrors: ["Giving the maximum area as $x=5$."],
          },
        },
        {
          id: "aisl-u6-optimization-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A closed cylindrical can must hold exactly 500 cm$^3$. Its radius is $r$ cm and its height is $h$ cm. The surface area is $S=2\\pi r^2+2\\pi rh$.\n\\nFind the radius that minimizes the surface area and the minimum surface area. Give both to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Radius (cm)", answer: 4.3, tolerance: 0.005 },
              {
                label: "Minimum surface area (cm$^2$)",
                answer: 349,
                tolerance: 0.5,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Volume", statement: "$V=\\pi r^2h$" },
              {
                kind: "principle",
                name: "Optimization",
                statement:
                  "Minimum where $\\frac{\\mathrm{d}S}{\\mathrm{d}r}=0$ and $\\frac{\\mathrm{d}^2S}{\\mathrm{d}r^2}>0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use the volume constraint to eliminate $h$ and substitute into $S$.",
                working:
                  "h=\\frac{500}{\\pi r^2},\\quad S=2\\pi r^2+\\frac{1000}{r}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate.",
                working:
                  "\\frac{\\mathrm{d}S}{\\mathrm{d}r}=4\\pi r-\\frac{1000}{r^2}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Set to zero.",
                working: "4\\pi r^3=1000\\Rightarrow r^3=\\frac{250}{\\pi}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Solve (it is a minimum since $S''=4\\pi+\\frac{2000}{r^3}>0$).",
                working: "r=4.30",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute back.",
                working: "S=2\\pi(4.3013)^2+\\frac{1000}{4.3013}=349",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r=4.30$ cm, minimum surface area $349$ cm$^2$",
            commonErrors: [
              "Forgetting to eliminate $h$, leaving two variables.",
            ],
            examinerNote:
              "Accept a GDC minimum of the graph of $S$ as an alternative method for the last two marks.",
          },
        },
        {
          id: "aisl-u6-optimization-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A farmer has 240 m of fencing to build a rectangular enclosure against a straight wall. The enclosure has two ends of width $x$ metres, a front fence parallel to the wall, and one divider parallel to the ends, so no fencing is needed along the wall. The length of the enclosure along the wall is $y$ metres.",
          parts: [
            {
              label: "a",
              prompt: "Show that the total area is $A=240x-3x^2$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find $\\dfrac{\\mathrm{d}A}{\\mathrm{d}x}$.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Find the value of $x$ that gives the maximum area.",
              marks: 2,
            },
            { label: "d", prompt: "Find the maximum area.", marks: 2 },
            {
              label: "e",
              prompt: "Show that this value of $x$ gives a maximum.",
              marks: 1,
            },
            {
              label: "f",
              prompt:
                "State the largest possible value of $x$ in this model, and explain why.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(c) $x$ (m)", answer: 40 },
              { label: "(d) Maximum area (m$^2$)", answer: 4800 },
              { label: "(f) Upper limit for $x$ (m)", answer: 80 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Constraint",
                statement: "Total fencing: $3x+y=240$.",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$A''<0$ at a stationary point gives a local maximum.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Three widths and one length use all the fencing, so $y=240-3x$.",
                working: "3x+y=240\\Rightarrow y=240-3x",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Area is width times length (AG).",
                working: "A=xy=x(240-3x)=240x-3x^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Differentiate.",
                working: "\\frac{\\mathrm{d}A}{\\mathrm{d}x}=240-6x",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set the derivative to zero.",
                working: "240-6x=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve.",
                working: "x=40",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Substitute $x=40$.",
                working: "A=240(40)-3(1600)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate (the enclosure is 40 m by 120 m).",
                working: "A=4800",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The second derivative is $-6<0$, so $x=40$ gives a maximum.",
                working: "\\frac{\\mathrm{d}^2A}{\\mathrm{d}x^2}=-6<0",
                marks: 1,
                markCode: "R",
              },
              {
                part: "f",
                reasoning: "The length $y=240-3x$ must be positive.",
                working: "240-3x>0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "f",
                reasoning:
                  "Hence $x<80$; the limit is 80 m (at which the length becomes zero).",
                working: "x<80",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) shown (b) $240-6x$ (c) $x=40$ m (d) $4800$ m$^2$ (e) $A''=-6<0$ (f) $x<80$ because the length must be positive",
            commonErrors: ["Counting only two widths and writing $y=240-2x$."],
          },
        },
        {
          id: "aisl-u6-optimization-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A rectangle has perimeter 24 m. If its width is $x$ metres, which expression gives its area?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$24x$" },
              { id: "b", text: "$x(24-x)$" },
              { id: "c", text: "$x(12-2x)$" },
              { id: "d", text: "$x(12-x)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter",
                statement: "$2(\\text{length}+\\text{width})=24$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The length is $12-x$, so the area is width times length.",
                working: "A=x(12-x)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching expression.",
                working: "x(12-x)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $x(12-x)$",
            commonErrors: [
              "Using 24 instead of 12 as the sum of length and width.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The area of a rectangle is modelled by $A(x)=x(10-x)$ for $0<x<10$. Which value of $x$ gives the maximum area?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=5$" },
              { id: "b", text: "$x=8$" },
              { id: "c", text: "$x=2$" },
              { id: "d", text: "$x=10$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optimization",
                statement: "A maximum occurs where $A'(x)=0$ and $A''(x)<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "A'(x)=10-2x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set to zero and solve.",
                working: "10-2x=0\\Rightarrow x=5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $x=5$",
            commonErrors: [
              "Substituting endpoints of the domain instead of solving $A'(x)=0$.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A closed cylindrical can of volume 500 cm$^3$ has radius $r$ cm and height $h$ cm. Which expression gives the surface area $S=2\\pi r^2+2\\pi rh$ after eliminating $h$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\pi r^2+\\dfrac{500}{r}$" },
              { id: "b", text: "$2\\pi r^2+\\dfrac{1000}{r}$" },
              { id: "c", text: "$\\pi r^2+\\dfrac{1000}{r}$" },
              { id: "d", text: "$2\\pi r^2+500\\pi r$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume",
                statement: "$V=\\pi r^2h=500$",
              },
              {
                kind: "technique",
                name: "Eliminating a variable",
                statement:
                  "Solve the constraint for $h$ and substitute into $S$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $\\pi r^2h=500$, $h=\\frac{500}{\\pi r^2}$, so $2\\pi rh=\\frac{1000}{r}$.",
                working:
                  "h=\\frac{500}{\\pi r^2}\\Rightarrow 2\\pi rh=\\frac{1000}{r}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into $S$.",
                working: "S=2\\pi r^2+\\frac{1000}{r}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $2\\pi r^2+\\dfrac{1000}{r}$",
            commonErrors: [
              "Forgetting the factor of 2 in $2\\pi rh$, giving $\\frac{500}{r}$ (option b).",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the maximum value of $A(x)=12x-x^2$ and the value of $x$ at which it occurs.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$", answer: 6 },
              { label: "Maximum value", answer: 36 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optimization",
                statement: "A maximum occurs where $A'(x)=0$ and $A''(x)<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "A'(x)=12-2x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set to zero and solve.",
                working: "x=6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute back.",
                working: "A(6)=72-36=36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=6$, maximum value 36",
            commonErrors: [
              "Giving the maximum value as $x=6$ instead of $A(6)=36$.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "The sum of two positive numbers is 18. Find the maximum possible product of the two numbers.",
          response: {
            type: "numeric",
            parts: [{ label: "Maximum product", answer: 81 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optimization",
                statement:
                  "Write the product in terms of one variable using the constraint, then maximize.",
              },
            ],
            steps: [
              {
                reasoning:
                  "If the numbers are $x$ and $18-x$, the product is $P=x(18-x)=18x-x^2$.",
                working: "P=18x-x^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate and set to zero.",
                working: "P'=18-2x=0\\Rightarrow x=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product (a maximum since $P''=-2<0$).",
                working: "P=9\\times9=81",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "81",
            commonErrors: [
              "Maximizing the sum instead of the product, or giving $x=9$ as the answer.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A farmer has 100 m of fencing to build a rectangular enclosure against a straight wall. No fencing is needed along the wall. The enclosure has width $x$ m (two sides) and length $y$ m along the wall. Find the maximum possible area of the enclosure.",
          response: {
            type: "numeric",
            parts: [{ label: "Maximum area (m$^2$)", answer: 1250 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Constraint",
                statement: "Fencing used: $2x+y=100$.",
              },
              {
                kind: "principle",
                name: "Optimization",
                statement:
                  "Maximum where $\\frac{\\mathrm{d}A}{\\mathrm{d}x}=0$ and $\\frac{\\mathrm{d}^2A}{\\mathrm{d}x^2}<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Use the constraint to eliminate $y$.",
                working: "y=100-2x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write the area and differentiate.",
                working:
                  "A=x(100-2x)=100x-2x^2,\\quad \\frac{\\mathrm{d}A}{\\mathrm{d}x}=100-4x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set the derivative to zero and solve.",
                working: "100-4x=0\\Rightarrow x=25",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Substitute back; $y=50$ and $A=1250$ m$^2$ (a maximum since $A''=-4<0$).",
                working: "A=25\\times50=1250",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1250 m$^2$",
            commonErrors: [
              "Counting fencing along the wall, writing $2x+2y=100$.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A company's profit, in thousands of dollars, when it produces $x$ hundred units is $P(x)=-x^2+20x-30$. Find the number of units that should be produced to maximize profit.",
          response: {
            type: "numeric",
            parts: [{ label: "Units", answer: 1000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optimization",
                statement: "Maximum profit where $P'(x)=0$ and $P''(x)<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate.",
                working: "P'(x)=-2x+20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set to zero and solve.",
                working: "-2x+20=0\\Rightarrow x=10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$x=10$ hundred units; $P''=-2<0$ confirms a maximum.",
                working: "10\\text{ hundred units}=1000\\text{ units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1000 units",
            commonErrors: ["Giving $x=10$ rather than 1000 units."],
          },
        },
        {
          id: "aisl-u6-optimization-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A rectangle has width $x$ metres and area 48 m$^2$. Which expression gives its perimeter?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x+\\dfrac{48}{x}$" },
              { id: "b", text: "$2x+\\dfrac{48}{x}$" },
              { id: "c", text: "$2x+48x$" },
              { id: "d", text: "$2x+\\dfrac{96}{x}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area",
                statement:
                  "$\\text{length}\\times\\text{width}=48$, so length $=\\frac{48}{x}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Length is $\\frac{48}{x}$, so perimeter is $2\\left(x+\\frac{48}{x}\\right)=2x+\\frac{96}{x}$.",
                working: "P=2x+\\frac{96}{x}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching expression.",
                working: "2x+\\frac{96}{x}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $2x+\\dfrac{96}{x}$",
            commonErrors: [
              "Forgetting the factor of 2 in the perimeter (option b).",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A rectangle has perimeter 36 m. Let its width be $x$ metres.",
          parts: [
            {
              label: "a",
              prompt: "Show that the area of the rectangle is $A=18x-x^2$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the value of $x$ that maximizes the area.",
              marks: 2,
            },
            { label: "c", prompt: "Find the maximum area.", marks: 2 },
            {
              label: "d",
              prompt: "Show that this value of $x$ gives a maximum.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter",
                statement: "$2(x+\\text{length})=36$",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$A''(x)<0$ at a stationary point gives a local maximum.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The length is $18-x$.",
                working: "\\text{length}=18-x",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Area is width times length (AG).",
                working: "A=x(18-x)=18x-x^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Differentiate and set to zero.",
                working: "A'=18-2x=0\\Rightarrow x=9",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $x=9$.",
                working: "A=18(9)-81=81",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$A''(x)=-2<0$ for all $x$, so $x=9$ gives a maximum.",
                working: "A''=-2<0",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shown (b) $x=9$ m (c) 81 m$^2$ (d) $A''=-2<0$",
            commonErrors: [
              "Using perimeter 36 as the sum of length and width instead of half of it.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A rectangular box has a square base of side $x$ cm and height $h$ cm. Its volume is 1000 cm$^3$, so $h=\\dfrac{1000}{x^2}$. Which expression gives the total surface area $S$ in terms of $x$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2x^2+\\dfrac{1000}{x}$" },
              { id: "b", text: "$x^2+\\dfrac{4000}{x}$" },
              { id: "c", text: "$2x^2+\\dfrac{4000}{x}$" },
              { id: "d", text: "$2x^2+4000x$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Surface area",
                statement: "$S=2x^2+4xh$ for a box with square base.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute $h=\\frac{1000}{x^2}$ into $4xh$: $4xh=\\frac{4000}{x}$.",
                working: "4xh=4x\\cdot\\frac{1000}{x^2}=\\frac{4000}{x}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write the full expression.",
                working: "S=2x^2+\\frac{4000}{x}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $2x^2+\\dfrac{4000}{x}$",
            commonErrors: [
              "Using $2xh$ instead of $4xh$ for the four side faces.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A company's profit is $P(x)=-2x^2+40x-100$ thousand dollars when $x$ hundred units are produced. What is the maximum profit?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "200 thousand dollars" },
              { id: "b", text: "50 thousand dollars" },
              { id: "c", text: "150 thousand dollars" },
              { id: "d", text: "100 thousand dollars" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optimization",
                statement: "Maximum where $P'(x)=0$ and $P''(x)<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate and set to zero.",
                working: "P'(x)=-4x+40=0\\Rightarrow x=10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate; $P''=-4<0$ confirms a maximum.",
                working: "P(10)=-200+400-100=100",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 100 thousand dollars",
            commonErrors: [
              "Giving $x=10$ instead of the maximum profit value.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A farmer has 80 m of fencing to build a rectangular enclosure of width $x$ m and length $y$ m. A fence parallel to the widths divides the enclosure into two pens, so the fencing consists of two lengths and three widths.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that $2y+3x=80$ and that the total area is $A=40x-1.5x^2$.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Find the value of $x$ that maximizes the area.",
              marks: 2,
            },
            { label: "c", prompt: "Find the maximum area.", marks: 2 },
            {
              label: "d",
              prompt: "Justify that this value of $x$ gives a maximum.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "State the corresponding length $y$.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Constraint",
                statement: "Fencing used: $2y+3x=80$.",
              },
              {
                kind: "theorem",
                name: "Second derivative test",
                statement:
                  "$A''<0$ at a stationary point gives a local maximum.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Two lengths and three widths use all the fencing.",
                working: "2y+3x=80",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve for $y$.",
                working: "y=40-1.5x",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Area is $xy$ (AG).",
                working: "A=x(40-1.5x)=40x-1.5x^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Differentiate and set to zero.",
                working: "A'=40-3x=0\\Rightarrow x=\\frac{40}{3}",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $x=\\frac{40}{3}$ and $y=20$.",
                working:
                  "A=\\frac{40}{3}\\times20=\\frac{800}{3}\\approx266.7\\text{ m}^2",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$A''(x)=-3<0$, so the stationary point is a maximum.",
                working: "A''=-3<0",
                marks: 2,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "State the length.",
                working: "y=20\\text{ m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $x=\\frac{40}{3}$ m (c) $\\frac{800}{3}\\approx267$ m$^2$ (d) $A''=-3<0$ (e) $y=20$ m",
            commonErrors: ["Counting only two widths, writing $2y+2x=80$."],
          },
        },
        {
          id: "aisl-u6-optimization-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A rectangle has perimeter 30 cm. Find the width $x$ that maximizes its area, and the maximum area.",
          figure: {
            kind: "graph",
            x: [0, 15],
            y: [-15, 65],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: -1, b: 15, c: 0 },
                label: "$A(x)=x(15-x)$",
              },
            ],
            points: [{ at: [7.5, 56.25], label: "maximum" }],
            caption:
              "Length is $15-x$ from the perimeter; area peaks at the vertex.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Width $x$ (cm)", answer: 7.5 },
              { label: "Maximum area (cm$^2$)", answer: 56.25 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optimization",
                statement: "Maximum where $A'(x)=0$ and $A''(x)<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Length $=15-x$, so $A=x(15-x)=15x-x^2$.",
                working: "A=15x-x^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate and solve $A'=0$.",
                working: "15-2x=0 \\Rightarrow x=7.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the area.",
                working: "A(7.5)=7.5\\times7.5=56.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Confirm $A''=-2<0$ so it is a maximum; state values.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=7.5$ cm, maximum area $56.25$ cm$^2$",
            commonErrors: [
              "Using $15$ as the length instead of $15-x$.",
              "Reporting $x=7.5$ as the area.",
            ],
          },
        },
        {
          id: "aisl-u6-optimization-q18",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "Two positive numbers $x$ and $y$ have sum 24. Find the maximum possible value of their product $P = xy$.",
          figure: {
            kind: "graph",
            x: [0, 24],
            y: [-20, 150],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: -1, b: 24, c: 0 },
                label: "$P(x)=x(24-x)$",
              },
            ],
            points: [{ at: [12, 144], label: "maximum" }],
            caption:
              "Substituting $y=24-x$ turns the product into a quadratic in one variable.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Maximum product", answer: 144 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Constraint substitution",
                statement: "Use $y=24-x$ to write $P$ in terms of $x$ only.",
              },
              {
                kind: "principle",
                name: "Optimization",
                statement: "Maximum where $P'(x)=0$ and $P''(x)<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute the constraint.",
                working: "P=x(24-x)=24x-x^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Differentiate and solve.",
                working: "P'=24-2x=0 \\Rightarrow x=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Justify maximum.",
                working: "P''=-2<0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the product.",
                working: "P(12)=12\\times12=144",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer with context.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Maximum product $=144$ (when $x=y=12$)",
            commonErrors: [
              "Forgetting the constraint and treating $x,y$ as independent.",
              "Reporting $x=12$ instead of the product.",
            ],
          },
        },
      ],
    },
  ],
};
