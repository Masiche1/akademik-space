import type { Lesson } from "../../../types.ts";
import { graphFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson22: Lesson = {
  id: "aasl-u2-lesson-2-2",
  code: "2-2",
  title: "Quadratic and Rational Functions",
  goal: "I CAN use the forms of a quadratic and the discriminant, and analyse reciprocal and rational functions and their asymptotes.",
  standards: ["SL 2.4", "SL 2.6", "SL 2.7", "SL 2.8"],
  vocabulary: [
    {
      term: "Vertex form",
      definition:
        "$f(x)=a(x-h)^2+k$, with vertex $(h,k)$ and axis of symmetry $x=h$.",
    },
    {
      term: "Factorised form",
      definition: "$f(x)=a(x-p)(x-q)$, with $x$-intercepts $p$ and $q$.",
    },
    {
      term: "Discriminant",
      definition:
        "$\\Delta=b^2-4ac$; it determines the number of real roots of $ax^2+bx+c=0$.",
    },
    {
      term: "Vertical asymptote",
      definition:
        "A vertical line the graph approaches but never crosses, where the denominator is zero and the numerator is not.",
    },
    {
      term: "Horizontal asymptote",
      definition:
        "A horizontal line that the graph approaches as $x\\to\\pm\\infty$.",
    },
    {
      term: "Rational function",
      definition:
        "A function of the form $\\frac{ax+b}{cx+d}$ (a ratio of linear expressions) studied in this course.",
    },
  ],
  concepts: [
    {
      id: "aasl-u2-quadratics",
      title: "Quadratic forms and the discriminant",
      skill:
        "Move between quadratic forms, find the vertex, and use $\\Delta=b^2-4ac$ to determine the nature of roots.",
      lesson: {
        sections: [
          {
            heading: "Three forms",
            body: "Standard form $ax^2+bx+c$ shows the $y$-intercept $c$ and has axis of symmetry $x=-\\frac{b}{2a}$. Factorised form $a(x-p)(x-q)$ shows the roots. Vertex form $a(x-h)^2+k$ shows the vertex, found by completing the square. If $a>0$ the vertex is a minimum; if $a<0$ a maximum.",
          },
          {
            heading: "The discriminant",
            body: "For $ax^2+bx+c=0$, $\\Delta=b^2-4ac$. If $\\Delta>0$ there are two distinct real roots, if $\\Delta=0$ one repeated root (the graph touches the $x$-axis), and if $\\Delta<0$ no real roots. A line is tangent to a curve when the equation formed by equating them has $\\Delta=0$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "The discriminant $\\Delta=b^2-4ac$",
                  columns: ["Sign of $\\Delta$", "Real roots", "Graph"],
                  rows: [
                    [
                      "$\\Delta>0$",
                      "Two distinct",
                      "Crosses the $x$-axis twice",
                    ],
                    ["$\\Delta=0$", "One repeated", "Touches the $x$-axis"],
                    ["$\\Delta<0$", "None", "Does not meet the $x$-axis"],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          {
            name: "Quadratic formula",
            statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
          },
          { name: "Axis of symmetry", statement: "$x=-\\frac{b}{2a}$" },
        ],
        workedExample: {
          problem: "Write $x^2-6x+11$ in the form $(x-h)^2+k$.",
          solution: "$x^2-6x+11=(x-3)^2-9+11=(x-3)^2+2$. Vertex $(3,2)$.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 12],
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: -6, c: 11 },
                label: "$y=(x-3)^2+2$",
              },
            ],
            points: [{ at: [3, 2], label: "vertex $(3,2)$" }],
            caption:
              "The minimum point of the parabola is the vertex $(3,2)$; the curve never meets the $x$-axis since $\\Delta<0$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u2-quadratics-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "How many real roots does the equation $2x^2-3x+5=0$ have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "None" },
              { id: "b", text: "Cannot be determined" },
              { id: "c", text: "Two" },
              { id: "d", text: "One" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Discriminant",
                statement:
                  "$\\Delta=b^2-4ac$; $\\Delta<0$ means no real roots.",
              },
            ],
            steps: [
              {
                reasoning: "Compute the discriminant.",
                working: "\\Delta=(-3)^2-4(2)(5)=9-40=-31",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta<0$, so there are no real roots.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "**(a)** None",
            commonErrors: ["Using $b^2+4ac$ or forgetting to square $b=-3$."],
          },
        },
        {
          id: "aasl-u2-quadratics-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The function $f$ is given by $f(x)=x^2-6x+11$. By completing the square, find the coordinates of the vertex of the graph of $f$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 3 },
              { label: "$y$-coordinate", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Completing the square",
                statement: "$x^2+bx=\\left(x+\\frac b2\\right)^2-\\frac{b^2}4$",
              },
            ],
            steps: [
              {
                reasoning: "Complete the square.",
                working: "x^2-6x+11=(x-3)^2-9+11",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "=(x-3)^2+2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Read the vertex.",
                working: "(3,2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Vertex $(3,2)$",
            commonErrors: ["Writing $(x+3)^2$.", "Forgetting to subtract $9$."],
          },
        },
        {
          id: "aasl-u2-quadratics-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Find the range of values of $k$ for which the equation $kx^2+4x+k=0$ has two distinct real roots.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Discriminant",
                statement: "Two distinct real roots require $\\Delta>0$.",
              },
            ],
            steps: [
              {
                reasoning: "Write the discriminant.",
                working: "\\Delta=16-4k^2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Require $\\Delta>0$.",
                working: "16-4k^2>0\\Rightarrow k^2<4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve the inequality.",
                working: "-2<k<2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "For a quadratic, $k\\ne0$ (otherwise the equation is linear).",
                working: "-2<k<2,\\ k\\ne0",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$-2<k<2$, $k\\ne0$",
            commonErrors: [
              "Writing $k<\\pm2$ or $k>2$ or $k<-2$.",
              "Omitting $k\\ne0$.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 12,
          stem: "Consider the function $f(x)=2x^2-12x+10$.",
          parts: [
            {
              label: "a",
              prompt: "Write $f(x)$ in the form $a(x-h)^2+k$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write $f(x)$ in the form $a(x-p)(x-q)$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write down the coordinates of the vertex and of the $y$-intercept of the graph of $f$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the range of values of $k$ for which $f(x)=k$ has two distinct real solutions.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "The line $y=2x+c$ is a tangent to the graph of $f$. Find the value of $c$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Completing the square",
                statement:
                  "$a(x^2+bx)=a\\left(x+\\frac b2\\right)^2-\\frac{ab^2}{4}$",
              },
              {
                kind: "formula",
                name: "Discriminant",
                statement: "$\\Delta=b^2-4ac$; tangency requires $\\Delta=0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Factor out 2 and complete the square.",
                working: "2(x^2-6x)+10=2(x-3)^2-18+10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Simplify.",
                working: "f(x)=2(x-3)^2-8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Factor out 2, then factorise the quadratic.",
                working: "2(x^2-6x+5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete the factorisation.",
                working: "f(x)=2(x-1)(x-5)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Vertex from vertex form.",
                working: "(3,-8)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$y$-intercept from the constant term.",
                working: "(0,10)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Rearrange to $2x^2-12x+(10-k)=0$ and find the discriminant.",
                working: "\\Delta=144-8(10-k)=64+8k",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Two distinct solutions need $\\Delta>0$.",
                working: "64+8k>0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve.",
                working: "k>-8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Equate the line and the curve: $2x^2-12x+10=2x+c$.",
                working: "2x^2-14x+(10-c)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Tangency means $\\Delta=0$.",
                working: "196-8(10-c)=0\\Rightarrow 116+8c=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Solve.",
                working: "c=-14.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $2(x-3)^2-8$ (b) $2(x-1)(x-5)$ (c) $(3,-8)$, $(0,10)$ (d) $k>-8$ (e) $c=-14.5$",
            commonErrors: [
              "Writing $2(x-3)^2+8$.",
              "In (d), using $\\Delta\\ge0$ (that includes the repeated root).",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the equation of the axis of symmetry of the parabola $y=2x^2-8x+1$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=4$" },
              { id: "b", text: "$x=8$" },
              { id: "c", text: "$x=-2$" },
              { id: "d", text: "$x=2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Axis of symmetry",
                statement: "$x=-\\frac{b}{2a}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $a=2$, $b=-8$.",
                working: "x=-\\frac{-8}{2(2)}=\\frac{8}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "x=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $x=2$",
            commonErrors: [
              "Using $-\\frac{b}{a}$ instead of $-\\frac{b}{2a}$.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the value of the discriminant of the quadratic equation $x^2+4x+5=0$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$20$" },
              { id: "b", text: "$-4$" },
              { id: "c", text: "$4$" },
              { id: "d", text: "$36$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Discriminant",
                statement: "$\\Delta=b^2-4ac$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $a=1$, $b=4$, $c=5$.",
                working: "\\Delta=4^2-4(1)(5)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\Delta=16-20=-4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $-4$",
            commonErrors: ["Computing $b^2+4ac$ or forgetting to square $b$."],
          },
        },
        {
          id: "aasl-u2-quadratics-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve the equation $x^2-5x+6=0$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 2 },
              { label: "Solution 2", answer: 3 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Quadratic formula",
                statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
              },
            ],
            steps: [
              {
                reasoning: "Factorise the quadratic.",
                working: "x^2-5x+6=(x-2)(x-3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the zero product property.",
                working: "x-2=0\\ \\text{or}\\ x-3=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the solutions.",
                working: "x=2\\ \\text{or}\\ x=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=2$ or $x=3$",
            commonErrors: [
              "Writing the factors as $(x+2)(x+3)$ and losing the sign.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which form of a quadratic function displays the $x$-intercepts of its graph directly?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Factorised form $a(x-p)(x-q)$" },
              { id: "b", text: "Vertex form $a(x-h)^2+k$" },
              { id: "c", text: "Standard form $ax^2+bx+c$" },
              { id: "d", text: "Reciprocal form $\\frac{a}{x-h}+k$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Factorised form",
                statement: "$f(x)=a(x-p)(x-q)$ has $x$-intercepts $p$ and $q$.",
              },
            ],
            steps: [
              {
                reasoning: "Set each factor to zero to find the intercepts.",
                working: "x=p\\ \\text{or}\\ x=q",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Identify the form.",
                working: "a(x-p)(x-q)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Factorised form",
            commonErrors: [
              "Choosing standard form, which displays the $y$-intercept instead.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The function $f$ is given by $f(x)=x^2-6x+5$. By completing the square, find the coordinates of the vertex of the graph of $f$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate of vertex", answer: 3 },
              { label: "$y$-coordinate of vertex", answer: -4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Completing the square",
                statement:
                  "$x^2+bx=\\left(x+\\frac b2\\right)^2-\\frac{b^2}{4}$",
              },
            ],
            steps: [
              {
                reasoning: "Complete the square.",
                working: "x^2-6x+5=(x-3)^2-9+5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "=(x-3)^2-4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Read the vertex.",
                working: "h=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the $y$-coordinate.",
                working: "k=-4\\Rightarrow(3,-4)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Vertex $(3,-4)$",
            commonErrors: [
              "Writing $(x+3)^2$ or adding $9$ instead of subtracting it.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Find the value of $k$ for which the equation $x^2+6x+k=0$ has a repeated root.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$k=6$" },
              { id: "b", text: "$k=-9$" },
              { id: "c", text: "$k=9$" },
              { id: "d", text: "$k=18$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Discriminant",
                statement: "A repeated root requires $\\Delta=0$.",
              },
            ],
            steps: [
              {
                reasoning: "Set the discriminant to zero.",
                working: "36-4k=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $k$.",
                working: "k=9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $k=9$",
            commonErrors: [
              "Using $\\Delta>0$ or forgetting that a repeated root needs $\\Delta=0$.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "The graph of $y=3x^2+bx+2$ has axis of symmetry $x=-2$. Find the value of $b$.",
          response: {
            type: "numeric",
            parts: [{ label: "$b$", answer: 12 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Axis of symmetry",
                statement: "$x=-\\frac{b}{2a}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula with $a=3$.",
                working: "-\\frac{b}{6}=-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $b$.",
                working: "b=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                working: "b=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$b=12$",
            commonErrors: ["Using $a=1$ and getting $b=4$."],
          },
        },
        {
          id: "aasl-u2-quadratics-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "Consider the function $f(x)=x^2-4x-5$.",
          parts: [
            {
              label: "a",
              prompt: "Write $f(x)$ in factorised form.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Write $f(x)$ in the form $(x-h)^2+k$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write down the coordinates of the vertex and the $y$-intercept of the graph of $f$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the set of values of $k$ for which $f(x)=k$ has two distinct real solutions.",
              marks: 3,
            },
            {
              label: "e",
              prompt: "Find the values of $x$ for which $f(x)=x$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Completing the square",
                statement:
                  "$x^2+bx=\\left(x+\\frac b2\\right)^2-\\frac{b^2}{4}$",
              },
              {
                kind: "formula",
                name: "Discriminant",
                statement: "Two distinct real solutions require $\\Delta>0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Factorise.",
                working: "f(x)=(x-5)(x+1)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Complete the square.",
                working: "x^2-4x-5=(x-2)^2-4-5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working: "=(x-2)^2-9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Vertex from vertex form.",
                working: "(2,-9)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$y$-intercept from the constant term.",
                working: "(0,-5)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Rearrange $f(x)=k$.",
                working: "x^2-4x-(5+k)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Find the discriminant.",
                working: "\\Delta=16+4(5+k)=36+4k",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Require $\\Delta>0$ and solve.",
                working: "36+4k>0\\Rightarrow k>-9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Set $f(x)=x$ and rearrange.",
                working: "x^2-5x-5=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Apply the quadratic formula.",
                working: "x=\\frac{5\\pm\\sqrt{45}}{2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $(x-5)(x+1)$ (b) $(x-2)^2-9$ (c) $(2,-9)$, $(0,-5)$ (d) $k>-9$ (e) $x=\\frac{5\\pm\\sqrt{45}}{2}$",
            commonErrors: [
              "Using $\\Delta\\ge0$ in (d), which includes the tangent case.",
              "Forgetting to move all terms to one side in (e).",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the minimum value of the function $f(x)=x^2-2x+7$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$7$" },
              { id: "b", text: "$-1$" },
              { id: "c", text: "$1$" },
              { id: "d", text: "$6$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Completing the square",
                statement:
                  "$x^2+bx=\\left(x+\\frac b2\\right)^2-\\frac{b^2}{4}$",
              },
            ],
            steps: [
              {
                reasoning: "Complete the square.",
                working: "x^2-2x+7=(x-1)^2-1+7=(x-1)^2+6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The minimum value is the constant term $k$.",
                working: "k=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $6$",
            commonErrors: [
              "Giving the $y$-intercept $7$ or the vertex $x$-coordinate $1$.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve the equation $3x^2+7x-6=0$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 0.666667, tolerance: 0.001 },
              { label: "Solution 2", answer: -3 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Quadratic formula",
                statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
              },
            ],
            steps: [
              {
                reasoning: "Compute the discriminant.",
                working: "\\Delta=49-4(3)(-6)=49+72=121",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the quadratic formula.",
                working: "x=\\frac{-7\\pm11}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate both roots.",
                working:
                  "x=\\frac{4}{6}=\\frac23\\ \\text{or}\\ x=\\frac{-18}{6}=-3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=\\frac23$ or $x=-3$",
            commonErrors: [
              "Using $2a=6$ incorrectly as $2a=3$.",
              "Dropping the negative root.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "The function $g$ is defined by $g(x)=-x^2+6x-5$.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the equation of the axis of symmetry of the graph of $g$.",
              marks: 1,
            },
            { label: "b", prompt: "Find the maximum value of $g$.", marks: 2 },
            { label: "c", prompt: "Write down the range of $g$.", marks: 1 },
            { label: "d", prompt: "Solve $g(x)=0$.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Axis of symmetry",
                statement: "$x=-\\frac{b}{2a}$",
              },
              {
                kind: "formula",
                name: "Quadratic formula",
                statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the axis of symmetry formula.",
                working: "x=-\\frac{6}{2(-1)}=3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate $g$ at the axis of symmetry.",
                working: "g(3)=-9+18-5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Since $a<0$ this is a maximum.",
                working: "g(3)=4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The parabola opens downward, so outputs are bounded above by the maximum.",
                working: "g(x)\\le4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Set $g(x)=0$ and factorise.",
                working: "-x^2+6x-5=0\\Rightarrow x^2-6x+5=0=(x-1)(x-5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the roots.",
                working: "x=1\\ \\text{or}\\ x=5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $x=3$ (b) $4$ (c) $g(x)\\le4$ (d) $x=1$ or $x=5$",
            commonErrors: [
              "Forgetting that $a<0$ makes the vertex a maximum.",
              "Dividing by $-1$ incorrectly in (d).",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For which values of $k$ does the equation $x^2+kx+9=0$ have no real roots?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-6<k<6$" },
              { id: "b", text: "$k>6$ or $k<-6$" },
              { id: "c", text: "$k>0$" },
              { id: "d", text: "$k=\\pm6$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Discriminant",
                statement: "No real roots require $\\Delta<0$.",
              },
            ],
            steps: [
              {
                reasoning: "Write the discriminant condition.",
                working: "k^2-36<0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve the inequality.",
                working: "-6<k<6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $-6<k<6$",
            commonErrors: [
              "Reversing the inequality and choosing $k>6$ or $k<-6$.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The graph shows $y=(x-1)(x-5)$. Write down the coordinates of the vertex of the parabola.",
          figure: graphFigure({
            x: [-1, 7],
            y: [-5, 6],
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: -6, c: 5 },
                label: "$y=(x-1)(x-5)$",
              },
            ],
            caption: "The parabola crosses the $x$-axis at $x=1$ and $x=5$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(1,-4)$" },
              { id: "b", text: "$(3,-4)$" },
              { id: "c", text: "$(3,5)$" },
              { id: "d", text: "$(6,0)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Axis of symmetry",
                statement:
                  "The vertex lies on $x=\\frac{p+q}{2}$, midway between the roots.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The vertex is midway between the roots $x=1$ and $x=5$, so $x=3$; evaluating gives $y=(3-1)(3-5)=-4$.",
                working: "(3,-4)",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** $(3,-4)$",
            commonErrors: [
              "Giving an intercept such as $(1,0)$ instead of the vertex.",
            ],
          },
        },
        {
          id: "aasl-u2-quadratics-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows a parabola which touches the $x$-axis at $(2,0)$ and passes through $(0,4)$. (a) State the value of the discriminant of $y=x^2+bx+c$. (b) Find the values of $b$ and $c$.",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 6],
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: -4, c: 4 },
                label: "$y=x^2-4x+4$",
              },
            ],
            points: [{ at: [2, 0], label: "$(2,0)$" }],
            caption: "The parabola touches the $x$-axis at its vertex $(2,0)$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "$b$", answer: -4 },
              { label: "$c$", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Discriminant",
                statement: "$\\Delta=0$ when the graph touches the $x$-axis.",
              },
              {
                kind: "property",
                name: "Vertex form",
                statement: "$y=(x-h)^2+k$ has vertex $(h,k)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Touching the $x$-axis means one repeated root, so $\\Delta=0$.",
                working: "\\Delta=0",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Vertex form with vertex $(2,0)$: $y=(x-2)^2$; expand.",
                working: "y=x^2-4x+4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Read off $b$ and $c$ (check with the point $(0,4)$: $c=4$).",
                working: "b=-4,\\ c=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\Delta=0$ (b) $b=-4$, $c=4$",
            commonErrors: [
              "Giving $\\Delta<0$ — the curve does meet the axis at one point.",
              "Writing $y=(x+2)^2$ with the wrong sign for $h$.",
            ],
          },
        },
      ],
    },
    {
      id: "aasl-u2-rational",
      title: "Reciprocal and rational functions",
      skill:
        "Find intercepts and asymptotes of $f(x)=\\frac{ax+b}{cx+d}$ and use its graph.",
      lesson: {
        sections: [
          {
            heading: "Asymptotes and intercepts",
            body: "For $f(x)=\\frac{ax+b}{cx+d}$ the vertical asymptote is where the denominator is zero, $x=-\\frac dc$. As $x\\to\\pm\\infty$, $f(x)\\to\\frac ac$, so the horizontal asymptote is $y=\\frac ac$. The $x$-intercept is $x=-\\frac ba$ (numerator zero) and the $y$-intercept is $f(0)=\\frac bd$.",
          },
          {
            heading: "Rewriting and range",
            body: "Dividing out gives a form $f(x)=\\frac ac+\\frac{k}{cx+d}$, which is a transformation of $y=\\frac1x$. The function never takes the value of its horizontal asymptote, so the range excludes $\\frac ac$ and the domain excludes $-\\frac dc$. Each branch is monotonic, and the graph is one-to-one.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Summary for $f(x)=\\frac{ax+b}{cx+d}$",
                  columns: ["Feature", "Value"],
                  rows: [
                    ["Vertical asymptote", "$x=-\\frac dc$"],
                    ["Horizontal asymptote", "$y=\\frac ac$"],
                    ["$x$-intercept", "$x=-\\frac ba$"],
                    ["$y$-intercept", "$f(0)=\\frac bd$"],
                    ["Domain", "$x\\ne-\\frac dc$"],
                    ["Range", "$y\\ne\\frac ac$"],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          {
            name: "Asymptotes",
            statement:
              "$x=-\\frac dc,\\quad y=\\frac ac$ for $f(x)=\\frac{ax+b}{cx+d}$",
          },
        ],
        workedExample: {
          problem: "State the asymptotes of $f(x)=\\frac{3x-1}{x+2}$.",
          solution:
            "Vertical: $x+2=0$ gives $x=-2$. Horizontal: $y=\\frac31=3$.",
          figure: graphFigure({
            x: [-7, 7],
            y: [-6, 12],
            series: [
              {
                kind: "points",
                points: [
                  [-5, 5.33],
                  [-3, 10],
                ],
                label: "$f$",
              },
              {
                kind: "points",
                points: [
                  [-1, -4],
                  [0, -0.5],
                  [1, 0.67],
                  [3, 1.6],
                  [5, 2],
                ],
              },
            ],
            asymptotes: [
              { axis: "x", at: -2 },
              { axis: "y", at: 3 },
            ],
            caption:
              "Vertical asymptote $x=-2$ and horizontal asymptote $y=3$ for $f(x)=\\frac{3x-1}{x+2}$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u2-rational-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Write down the equation of the vertical asymptote of $f(x)=\\dfrac{2x+1}{x-4}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=2$" },
              { id: "b", text: "$y=2$" },
              { id: "c", text: "$x=4$" },
              { id: "d", text: "$x=-4$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vertical asymptote",
                statement: "Occurs where the denominator is zero.",
              },
            ],
            steps: [
              {
                reasoning: "Set $x-4=0$.",
                working: "x=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $x=4$",
            commonErrors: [
              "Giving the horizontal asymptote $y=2$.",
              "A sign error giving $x=-4$.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The graph of $y=\\dfrac{3x-1}{x+2}$ has a vertical asymptote $x=p$ and a horizontal asymptote $y=q$. Find $p$ and $q$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$p$", answer: -2 },
              { label: "$q$", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asymptotes",
                statement: "$x=-\\frac dc$, $y=\\frac ac$",
              },
            ],
            steps: [
              {
                reasoning: "Denominator zero.",
                working: "p=-2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Ratio of leading coefficients.",
                working: "q=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$p=-2$, $q=3$",
            commonErrors: ["Reading $p=2$ from the denominator."],
          },
        },
        {
          id: "aasl-u2-rational-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Let $f(x)=\\dfrac{2x+6}{x-1}$, $x\\ne1$. Find the $x$-intercept, the $y$-intercept, the vertical asymptote and the horizontal asymptote of the graph of $f$. Enter your answers as the $x$-intercept, $y$-intercept, $x$-value of the vertical asymptote and $y$-value of the horizontal asymptote.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-intercept", answer: -3 },
              { label: "$y$-intercept", answer: -6 },
              { label: "Vertical asymptote $x=$", answer: 1 },
              { label: "Horizontal asymptote $y=$", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Intercepts and asymptotes",
                statement:
                  "Numerator zero gives $x$-intercept; $f(0)$ gives $y$-intercept; denominator zero gives the vertical asymptote.",
              },
            ],
            steps: [
              {
                reasoning: "Set the numerator to zero.",
                working: "2x+6=0\\Rightarrow x=-3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(0)$.",
                working: "f(0)=\\frac{6}{-1}=-6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Denominator zero.",
                working: "x=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Ratio of leading coefficients.",
                working: "y=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x$-intercept $-3$; $y$-intercept $-6$; $x=1$; $y=2$",
            commonErrors: [
              "Dividing $6$ by $1$ to get $+6$ for the $y$-intercept.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 11,
          stem: "Consider the function $f(x)=\\dfrac{2x+3}{x-1}$, for $x\\in\\mathbb R$, $x\\ne1$.",
          parts: [
            {
              label: "a",
              prompt: "Show that $f(x)=2+\\dfrac{5}{x-1}$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write down the equations of the vertical and horizontal asymptotes of the graph of $f$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the coordinates of the axes intercepts of the graph of $f$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write down the range of $f$ and explain why $f$ has an inverse function.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Solve $f(x)=x$. Give your answers to 3 significant figures.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asymptotes",
                statement:
                  "Vertical where the denominator is zero; horizontal from the limit as $x\\to\\pm\\infty$.",
              },
              {
                kind: "property",
                name: "Inverse function",
                statement:
                  "A function has an inverse if and only if it is one-to-one.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Write the numerator in terms of $(x-1)$.",
                working: "2x+3=2(x-1)+5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Divide through by $x-1$ (AG).",
                working: "f(x)=\\frac{2(x-1)+5}{x-1}=2+\\frac5{x-1}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Vertical asymptote.",
                working: "x=1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Horizontal asymptote.",
                working: "y=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$x$-intercept: numerator zero.",
                working: "\\left(-\\frac32,0\\right)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$y$-intercept: $f(0)=\\frac{3}{-1}$.",
                working: "(0,-3)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The function never reaches its horizontal asymptote value.",
                working: "f(x)\\in\\mathbb R,\\ f(x)\\ne2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Each $y$-value is produced by exactly one $x$-value (one-to-one), so an inverse exists.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning:
                  "Set $\\frac{2x+3}{x-1}=x$ and clear the denominator.",
                working: "2x+3=x^2-x\\Rightarrow x^2-3x-3=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Apply the quadratic formula.",
                working: "x=\\frac{3\\pm\\sqrt{21}}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate to 3 s.f.",
                working: "x=3.79\\ \\text{or}\\ x=-0.791",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $x=1$, $y=2$ (c) $(-1.5,0)$, $(0,-3)$ (d) $f(x)\\ne2$; one-to-one (e) $x=3.79$ or $-0.791$",
            commonErrors: [
              "Giving the range as all reals.",
              "Not rearranging to a quadratic in (e).",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the equation of the horizontal asymptote of the graph of $f(x)=\\dfrac{4x+1}{2x-3}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=4$" },
              { id: "b", text: "$y=-\\frac23$" },
              { id: "c", text: "$x=\\frac32$" },
              { id: "d", text: "$y=2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Horizontal asymptote",
                statement: "$y=\\frac ac$ for $f(x)=\\frac{ax+b}{cx+d}$",
              },
            ],
            steps: [
              {
                reasoning: "Take the ratio of the leading coefficients.",
                working: "y=\\frac{4}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the asymptote.",
                working: "y=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $y=2$",
            commonErrors: [
              "Giving the vertical asymptote $x=\\frac32$ or inverting the ratio.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the domain of the function $f(x)=\\dfrac{3x-1}{x+4}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x\\ne4$" },
              { id: "b", text: "$x\\ne-4$" },
              { id: "c", text: "$x\\ne\\frac13$" },
              { id: "d", text: "$x> -4$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Domain restriction",
                statement: "The denominator cannot be zero.",
              },
            ],
            steps: [
              {
                reasoning: "Set the denominator equal to zero.",
                working: "x+4=0\\Rightarrow x=-4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Exclude that value.",
                working: "x\\ne-4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $x\\ne-4$",
            commonErrors: [
              "Giving $x\\ne4$ (sign error) or $x\\ne\\frac13$ (confusing numerator and denominator).",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The function $f$ is defined by $f(x)=\\dfrac{x+5}{x-2}$, $x\\ne2$. Find the $x$-intercept and the $y$-intercept of the graph of $f$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-intercept", answer: -5 },
              { label: "$y$-intercept", answer: -2.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Intercepts",
                statement:
                  "Numerator zero gives the $x$-intercept; $f(0)$ gives the $y$-intercept.",
              },
            ],
            steps: [
              {
                reasoning: "Set the numerator to zero.",
                working: "x+5=0\\Rightarrow x=-5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(0)$.",
                working: "f(0)=\\frac{5}{-2}=-\\frac52",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the $y$-intercept.",
                working: "y=-2.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x$-intercept $-5$; $y$-intercept $-2.5$",
            commonErrors: [
              "Dividing $5$ by $2$ and getting $+2.5$ for the $y$-intercept.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is equivalent to $f(x)=\\dfrac{3x-2}{x+1}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3+\\dfrac{5}{x+1}$" },
              { id: "b", text: "$3-\\dfrac{1}{x+1}$" },
              { id: "c", text: "$-3+\\dfrac{1}{x+1}$" },
              { id: "d", text: "$3-\\dfrac{5}{x+1}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Division of polynomials",
                statement:
                  "Write the numerator as a multiple of the denominator plus a remainder.",
              },
            ],
            steps: [
              {
                reasoning: "Write $3x-2=3(x+1)-5$.",
                working: "\\frac{3x-2}{x+1}=\\frac{3(x+1)-5}{x+1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Split the fraction.",
                working: "=3-\\frac{5}{x+1}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $3-\\dfrac{5}{x+1}$",
            commonErrors: ["Writing $3x-2=3(x+1)+5$ (wrong remainder sign)."],
          },
        },
        {
          id: "aasl-u2-rational-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Let $f(x)=\\dfrac{x-3}{x+1}$, $x\\ne-1$. Write down the equations of the vertical and horizontal asymptotes, and find the coordinates of the axes intercepts.",
          response: {
            type: "numeric",
            parts: [
              { label: "Vertical asymptote $x=$", answer: -1 },
              { label: "Horizontal asymptote $y=$", answer: 1 },
              { label: "$x$-intercept", answer: 3 },
              { label: "$y$-intercept", answer: -3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asymptotes and intercepts",
                statement:
                  "$x=-\\frac dc$, $y=\\frac ac$; numerator zero gives $x$-intercept, $f(0)$ gives $y$-intercept.",
              },
            ],
            steps: [
              {
                reasoning: "Denominator zero.",
                working: "x=-1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Ratio of leading coefficients.",
                working: "y=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Set numerator to zero.",
                working: "x-3=0\\Rightarrow x=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(0)$.",
                working: "f(0)=\\frac{-3}{1}=-3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=-1$, $y=1$; $x$-intercept $3$, $y$-intercept $-3$",
            commonErrors: ["Giving the vertical asymptote as $x=1$."],
          },
        },
        {
          id: "aasl-u2-rational-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "What is the range of the function $f(x)=\\dfrac{2x+1}{x-3}$, $x\\ne3$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$f(x)\\in\\mathbb R$" },
              { id: "b", text: "$f(x)\\ne2$" },
              { id: "c", text: "$f(x)\\ne-3$" },
              { id: "d", text: "$f(x)\\ne\\frac12$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range of a rational function",
                statement:
                  "The function never attains its horizontal asymptote value $y=\\frac ac$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the horizontal asymptote.",
                working: "y=\\frac{2}{1}=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The range excludes this value.",
                working: "f(x)\\ne2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $f(x)\\ne2$",
            commonErrors: [
              "Excluding the $x$-intercept or vertical asymptote value instead.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Let $f(x)=\\dfrac{2x-1}{x+2}$, $x\\ne-2$. Find $f(3)$, $f(-3)$ and $f(0)$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$f(3)$", answer: 1 },
              { label: "$f(-3)$", answer: 7 },
              { label: "$f(0)$", answer: -0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Function evaluation",
                statement: "Substitute the input value into $f(x)$.",
              },
            ],
            steps: [
              {
                reasoning: "Evaluate $f(3)$.",
                working: "f(3)=\\frac{6-1}{3+2}=\\frac55=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(-3)$.",
                working: "f(-3)=\\frac{-6-1}{-3+2}=\\frac{-7}{-1}=7",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(0)$.",
                working: "f(0)=\\frac{-1}{2}=-0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f(3)=1$, $f(-3)=7$, $f(0)=-0.5$",
            commonErrors: [
              "Sign errors when both numerator and denominator are negative.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "Consider the function $f(x)=\\dfrac{x+6}{x-2}$, for $x\\in\\mathbb R$, $x\\ne2$.",
          parts: [
            {
              label: "a",
              prompt: "Show that $f(x)=1+\\dfrac{8}{x-2}$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write down the equations of the vertical and horizontal asymptotes of the graph of $f$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the coordinates of the axes intercepts of the graph of $f$.",
              marks: 2,
            },
            { label: "d", prompt: "Write down the range of $f$.", marks: 1 },
            {
              label: "e",
              prompt:
                "Solve $f(x)=x$. Give your answers correct to 3 significant figures.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asymptotes",
                statement:
                  "Vertical where the denominator is zero; horizontal from the ratio of leading coefficients.",
              },
              {
                kind: "property",
                name: "Range of a rational function",
                statement:
                  "The function never attains its horizontal asymptote value.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Write the numerator in terms of $(x-2)$.",
                working: "x+6=(x-2)+8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Divide through by $x-2$ (AG).",
                working: "f(x)=\\frac{(x-2)+8}{x-2}=1+\\frac8{x-2}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Vertical asymptote.",
                working: "x=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Horizontal asymptote.",
                working: "y=1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$x$-intercept: numerator zero.",
                working: "\\left(-6,0\\right)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$y$-intercept: $f(0)=\\frac{6}{-2}$.",
                working: "(0,-3)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The function never reaches its horizontal asymptote value.",
                working: "f(x)\\ne1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Set $\\frac{x+6}{x-2}=x$ and clear the denominator.",
                working: "x+6=x^2-2x\\Rightarrow x^2-3x-6=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Apply the quadratic formula.",
                working: "x=\\frac{3\\pm\\sqrt{33}}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate to 3 s.f.",
                working: "x=4.37\\ \\text{or}\\ x=-1.37",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $x=2$, $y=1$ (c) $(-6,0)$, $(0,-3)$ (d) $f(x)\\ne1$ (e) $x=4.37$ or $x=-1.37$",
            commonErrors: [
              "Giving the range as all real numbers.",
              "Forgetting to check that both solutions are valid ($x\\ne2$).",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the $y$-intercept of the graph of $f(x)=\\dfrac{4x-2}{x+3}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\frac23$" },
              { id: "b", text: "$\\frac43$" },
              { id: "c", text: "$\\frac23$" },
              { id: "d", text: "$-\\frac32$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Intercept",
                statement: "The $y$-intercept is $f(0)$.",
              },
            ],
            steps: [
              {
                reasoning: "Evaluate $f(0)$.",
                working: "f(0)=\\frac{-2}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the intercept.",
                working: "y=-\\frac23",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $-\\frac23$",
            commonErrors: ["Inverting the fraction to get $-\\frac32$."],
          },
        },
        {
          id: "aasl-u2-rational-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Let $f(x)=\\dfrac{x-1}{x+4}$, $x\\ne-4$. Find the $x$-intercept, the $y$-intercept and the value of $f(3)$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-intercept", answer: 1 },
              { label: "$y$-intercept", answer: -0.25 },
              { label: "$f(3)$", answer: 0.285714, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Intercepts",
                statement:
                  "Numerator zero gives $x$-intercept; $f(0)$ gives $y$-intercept.",
              },
            ],
            steps: [
              {
                reasoning: "Set the numerator to zero.",
                working: "x-1=0\\Rightarrow x=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(0)$.",
                working: "f(0)=\\frac{-1}{4}=-0.25",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(3)$.",
                working: "f(3)=\\frac{2}{7}\\approx0.286",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$x$-intercept $1$; $y$-intercept $-0.25$; $f(3)\\approx0.286$",
            commonErrors: [
              "Computing $\\frac{x+4}{x-1}$ instead of $\\frac{x-1}{x+4}$.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "The function $g$ is defined by $g(x)=\\dfrac{3-x}{x+2}$, $x\\ne-2$.",
          parts: [
            {
              label: "a",
              prompt: "Show that $g(x)=-1+\\dfrac{5}{x+2}$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write down the equations of the vertical and horizontal asymptotes of the graph of $g$.",
              marks: 2,
            },
            { label: "c", prompt: "Solve $g(x)=0$.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Division of polynomials",
                statement:
                  "Write the numerator as a multiple of the denominator plus a remainder.",
              },
              {
                kind: "property",
                name: "Asymptotes",
                statement:
                  "Vertical where the denominator is zero; horizontal from the constant term after division.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Write $3-x=-(x+2)+5$.",
                working: "\\frac{3-x}{x+2}=\\frac{-(x+2)+5}{x+2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Split the fraction (AG).",
                working: "g(x)=-1+\\frac5{x+2}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Vertical asymptote.",
                working: "x=-2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Horizontal asymptote.",
                working: "y=-1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set the numerator to zero.",
                working: "3-x=0\\Rightarrow x=3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the solution.",
                working: "x=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shown (b) $x=-2$, $y=-1$ (c) $x=3$",
            commonErrors: [
              "Writing the horizontal asymptote as $y=1$ instead of $y=-1$.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "The graph of $f(x)=\\dfrac{x+2}{x-3}$ has vertical and horizontal asymptotes which intersect at a point. Find the coordinates of this point.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(-3,1)$" },
              { id: "b", text: "$(-2,3)$" },
              { id: "c", text: "$(3,-1)$" },
              { id: "d", text: "$(3,1)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asymptotes",
                statement:
                  "Vertical $x=-\\frac dc$, horizontal $y=\\frac ac$; their intersection is the centre of symmetry.",
              },
            ],
            steps: [
              {
                reasoning: "Find both asymptotes.",
                working: "x=3\\ \\text{and}\\ y=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the intersection point.",
                working: "(3,1)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $(3,1)$",
            commonErrors: [
              "Giving the $x$-intercept $(-2,0)$ instead of the asymptote intersection.",
            ],
          },
        },
        {
          id: "aasl-u2-rational-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph shows $y=\\dfrac{x-2}{x+1}$ together with its asymptotes. Write down the equations of the vertical and horizontal asymptotes.",
          figure: graphFigure({
            x: [-6, 8],
            y: [-5, 6],
            series: [
              {
                kind: "points",
                points: [
                  [-4, 2],
                  [-3, 2.5],
                  [-2, 4],
                ],
                label: "$f$",
              },
              {
                kind: "points",
                points: [
                  [0, -2],
                  [2, 0],
                  [4, 0.4],
                  [6, 0.57],
                ],
              },
            ],
            asymptotes: [
              { axis: "x", at: -1 },
              { axis: "y", at: 1 },
            ],
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Vertical asymptote $x$", answer: -1 },
              { label: "Horizontal asymptote $y$", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asymptotes",
                statement:
                  "For $f(x)=\\frac{ax+b}{cx+d}$: $x=-\\frac dc$ and $y=\\frac ac$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the vertical asymptote from the graph (or set $x+1=0$).",
                working: "x=-1",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Read the horizontal asymptote (or use $\\frac ac=\\frac11$).",
                working: "y=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=-1$ and $y=1$",
            commonErrors: ["Swapping the asymptotes or giving $x=1$, $y=-1$."],
          },
        },
        {
          id: "aasl-u2-rational-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows $y=\\dfrac{2x+3}{x-1}$ with its asymptotes. Find the coordinates of the point where the two asymptotes intersect.",
          figure: graphFigure({
            x: [-5, 8],
            y: [-5, 9],
            series: [
              {
                kind: "points",
                points: [
                  [-3, 0.75],
                  [-2, 0.33],
                  [-1, -0.5],
                  [0, -3],
                ],
                label: "$f$",
              },
              {
                kind: "points",
                points: [
                  [2, 7],
                  [4, 3.67],
                  [6, 3],
                ],
              },
            ],
            asymptotes: [
              { axis: "x", at: 1 },
              { axis: "y", at: 2 },
            ],
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 1 },
              { label: "$y$-coordinate", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asymptotes",
                statement:
                  "For $f(x)=\\frac{ax+b}{cx+d}$: $x=-\\frac dc$, $y=\\frac ac$.",
              },
            ],
            steps: [
              {
                reasoning: "Vertical asymptote where $x-1=0$.",
                working: "x=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Horizontal asymptote $y=\\frac21=2$.",
                working: "y=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The asymptotes intersect at $(1,2)$.",
                working: "(1,2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(1,2)$",
            commonErrors: [
              "Giving the intercepts of the curve instead of the asymptote intersection.",
            ],
          },
        },
      ],
    },
  ],
};
