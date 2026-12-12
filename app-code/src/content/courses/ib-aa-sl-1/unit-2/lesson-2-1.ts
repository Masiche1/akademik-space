import type { Lesson } from "../../../types.ts";
import { graphFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson21: Lesson = {
  id: "aasl-u2-lesson-2-1",
  code: "2-1",
  title: "Lines and Function Concepts",
  goal: "I CAN work with equations of lines, and find domains, ranges, composite functions and inverse functions.",
  standards: ["SL 2.1", "SL 2.2", "SL 2.3", "SL 2.5"],
  vocabulary: [
    {
      term: "Gradient",
      definition: "The steepness of a line, $m=\\frac{y_2-y_1}{x_2-x_1}$.",
    },
    {
      term: "Perpendicular lines",
      definition: "Lines whose gradients satisfy $m_1m_2=-1$.",
    },
    {
      term: "Domain",
      definition: "The set of all permitted input values $x$ of a function.",
    },
    {
      term: "Range",
      definition: "The set of all output values $f(x)$ of a function.",
    },
    {
      term: "Composite function",
      definition: "$(f\\circ g)(x)=f(g(x))$: apply $g$ first, then $f$.",
    },
    {
      term: "Inverse function",
      definition:
        "$f^{-1}$ satisfies $f^{-1}(f(x))=x$; its graph is the reflection of $f$ in $y=x$.",
    },
  ],
  concepts: [
    {
      id: "aasl-u2-lines",
      title: "Lines, gradients, parallel and perpendicular",
      skill:
        "Find equations of lines in the forms $y=mx+c$, $y-y_1=m(x-x_1)$ and $ax+by+d=0$ and use parallel/perpendicular conditions.",
      lesson: {
        sections: [
          {
            heading: "Equations of lines",
            body: "A line through $(x_1,y_1)$ with gradient $m$ is $y-y_1=m(x-x_1)$. Parallel lines have equal gradients ($m_1=m_2$). Perpendicular lines have $m_1m_2=-1$, so the perpendicular gradient to $m$ is $-\\frac1m$.",
          },
          {
            heading: "Midpoints and perpendicular bisectors",
            body: "The midpoint of $(x_1,y_1)$ and $(x_2,y_2)$ is $\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$. The perpendicular bisector of a segment passes through the midpoint with gradient $-\\frac1m$, where $m$ is the gradient of the segment.",
            figure: graphFigure({
              x: [-2, 7],
              y: [-2, 8],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [4, 4],
                  ],
                  label: "$AB$",
                },
                {
                  kind: "fn",
                  fn: { name: "linear", a: -1, b: 4 },
                  label: "perpendicular bisector",
                  dashed: true,
                },
              ],
              points: [{ at: [2, 2], label: "M(2,2)" }],
              caption:
                "The perpendicular bisector passes through the midpoint $M$ of $AB$.",
            }),
          },
        ],
        keyFormulas: [
          { name: "Point-gradient form", statement: "$y-y_1=m(x-x_1)$" },
          { name: "Perpendicular gradients", statement: "$m_1m_2=-1$" },
        ],
        workedExample: {
          problem:
            "Find the equation of the line through $(1,2)$ perpendicular to $y=2x+5$.",
          solution:
            "Gradient $-\\frac12$. $y-2=-\\frac12(x-1)$, so $y=-\\frac12x+\\frac52$.",
          figure: graphFigure({
            x: [-4, 6],
            y: [-4, 10],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: 5 },
                label: "$y=2x+5$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: -0.5, b: 2.5 },
                label: "$y=-\\frac12x+\\frac52$",
              },
            ],
            points: [{ at: [1, 2], label: "(1,2)" }],
            caption: "The two lines meet at right angles at $(1,2)$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u2-lines-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A line $L_1$ has equation $y=3x-4$. Line $L_2$ is perpendicular to $L_1$. Write down the gradient of $L_2$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\frac13$" },
              { id: "b", text: "$-3$" },
              { id: "c", text: "$\\frac13$" },
              { id: "d", text: "$3$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "$m_1m_2=-1$",
              },
            ],
            steps: [
              {
                reasoning: "The gradient of $L_1$ is $3$.",
                working: "m_1=3",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Use $m_2=-\\frac1{m_1}$.",
                working: "m_2=-\\frac13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $-\\frac13$",
            commonErrors: [
              "Only taking the reciprocal ($\\frac13$) or only the negative ($-3$).",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The points $A(1,2)$ and $B(5,10)$ are given. Find the gradient of the perpendicular bisector of $AB$ and the $y$-coordinate of the midpoint of $AB$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Perpendicular gradient", answer: -0.5 },
              { label: "Midpoint $y$-coordinate", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient",
                statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$",
              },
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "$M=\\left(\\frac{x_1+x_2}2,\\frac{y_1+y_2}2\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Gradient of $AB$.",
                working: "m_{AB}=\\frac{10-2}{5-1}=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Perpendicular gradient.",
                working: "m=-\\frac12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Midpoint $y$-coordinate.",
                working: "\\frac{2+10}{2}=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gradient $-\\frac12$; midpoint $y$-coordinate $6$ (midpoint $(3,6)$).",
            commonErrors: ["Using $-2$ as the perpendicular gradient."],
          },
        },
        {
          id: "aasl-u2-lines-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The line $L_1$ has equation $2x+3y=12$. The line $L_2$ passes through the point $(4,1)$ and is perpendicular to $L_1$. Find the $y$-intercept of $L_2$.",
          response: {
            type: "numeric",
            parts: [{ label: "$y$-intercept of $L_2$", answer: -5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "$m_1m_2=-1$",
              },
              {
                kind: "formula",
                name: "Point-gradient form",
                statement: "$y-y_1=m(x-x_1)$",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $L_1$ to find its gradient.",
                working: "y=-\\frac23x+4,\\quad m_1=-\\frac23",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Perpendicular gradient.",
                working: "m_2=\\frac32",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Equation of $L_2$ through $(4,1)$.",
                working: "y-1=\\frac32(x-4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set $x=0$.",
                working: "y=1-6=-5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y$-intercept $=-5$",
            commonErrors: [
              "Reading the gradient of $L_1$ as $2$ or $-\\frac32$.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q4",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 10,
          stem: "The points $A(-1,3)$, $B(5,7)$ and $C(3,10)$ are the vertices of a triangle.",
          parts: [
            { label: "a", prompt: "Find the gradient of $AB$.", marks: 1 },
            {
              label: "b",
              prompt:
                "Find the equation of the perpendicular bisector of $AB$. Give your answer in the form $ax+by+d=0$, where $a,b,d\\in\\mathbb Z$.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Show that angle $ABC$ is a right angle.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the exact lengths $AB$ and $BC$, and hence find the area of triangle $ABC$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "$m_1m_2=-1$",
              },
              {
                kind: "formula",
                name: "Distance",
                statement: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$",
              },
              {
                kind: "formula",
                name: "Area of triangle",
                statement:
                  "$A=\\frac12\\times\\text{base}\\times\\text{height}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the gradient formula.",
                working: "m_{AB}=\\frac{7-3}{5-(-1)}=\\frac46=\\frac23",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Midpoint of $AB$.",
                working: "M=(2,5)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Perpendicular gradient.",
                working: "m=-\\frac32",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Equation through the midpoint.",
                working: "y-5=-\\frac32(x-2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rearrange to integer coefficients.",
                working: "2y-10=-3x+6\\Rightarrow 3x+2y-16=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Gradient of $BC$.",
                working: "m_{BC}=\\frac{10-7}{3-5}=-\\frac32",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The product of the gradients is $-1$, so $AB\\perp BC$ (AG).",
                working: "\\frac23\\times\\left(-\\frac32\\right)=-1",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Distances.",
                working:
                  "AB=\\sqrt{36+16}=\\sqrt{52}=2\\sqrt{13},\\quad BC=\\sqrt{4+9}=\\sqrt{13}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Use the right angle at $B$: area $=\\frac12\\times AB\\times BC$.",
                working: "\\frac12\\times2\\sqrt{13}\\times\\sqrt{13}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "=13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\frac23$ (b) $3x+2y-16=0$ (c) shown (d) $AB=2\\sqrt{13}$, $BC=\\sqrt{13}$, area $=13$",
            commonErrors: [
              "Not clearing fractions to integer coefficients in (b).",
              "Using the wrong sign for the perpendicular gradient.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the gradient of the line passing through the points $(3,-1)$ and $(-1,7)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-2$" },
              { id: "b", text: "$-4$" },
              { id: "c", text: "$4$" },
              { id: "d", text: "$2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient",
                statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the gradient formula to the two points.",
                working: "m=\\frac{7-(-1)}{-1-3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "m=\\frac{8}{-4}=-2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $-2$",
            commonErrors: [
              "Reversing the subtraction order in the numerator or denominator.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which point lies on the line $2x+3y=12$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(-3,5)$" },
              { id: "b", text: "$(3,3)$" },
              { id: "c", text: "$(2,2)$" },
              { id: "d", text: "$(3,2)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Point on a line",
                statement:
                  "A point $(x,y)$ lies on $ax+by+d=0$ when $ax+by+d=0$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute each point into $2x+3y-12$.",
                working: "2(3)+3(2)-12=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only $(3,2)$ gives zero; the others give $-2$, $3$ and $-3$ respectively.",
                working: "\\therefore\\ (3,2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $(3,2)$",
            commonErrors: [
              "Testing only one point and stopping, or substituting $x$ and $y$ the wrong way round.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Find the equation of the line passing through the points $(-2,5)$ and $(4,-7)$. Give your answer in the form $y=mx+c$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Gradient $m$", answer: -2 },
              { label: "$y$-intercept $c$", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient",
                statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$",
              },
              {
                kind: "formula",
                name: "Point-gradient form",
                statement: "$y-y_1=m(x-x_1)$",
              },
            ],
            steps: [
              {
                reasoning: "Find the gradient.",
                working: "m=\\frac{-7-5}{4-(-2)}=\\frac{-12}{6}=-2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $(-2,5)$ into $y-y_1=m(x-x_1)$.",
                working: "y-5=-2(x+2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange to $y=mx+c$.",
                working: "y=-2x+1\\Rightarrow c=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y=-2x+1$ (gradient $-2$, intercept $1$)",
            commonErrors: [
              "Using the wrong point when finding the gradient.",
              "Forgetting to add $5$ when rearranging.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The line $y=4x+1$ is parallel to a line which passes through the point $(2,3)$. Find the equation of this second line, giving your answer in the form $y=mx+c$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=4x+3$" },
              { id: "b", text: "$y=-\\frac14x+\\frac72$" },
              { id: "c", text: "$y=4x+11$" },
              { id: "d", text: "$y=4x-5$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallel lines",
                statement: "Parallel lines have equal gradients.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Parallel lines share the gradient $4$; substitute $(2,3)$.",
                working: "3=4(2)+c\\Rightarrow c=-5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the equation.",
                working: "y=4x-5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $y=4x-5$",
            commonErrors: [
              "Keeping $c=1$ from the original line.",
              "Using a perpendicular gradient $-\\frac14$.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The points $A(-4,7)$ and $B(6,-3)$ are given. Find the midpoint of $AB$ and the distance $AB$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Midpoint $x$-coordinate", answer: 1 },
              { label: "Midpoint $y$-coordinate", answer: 2 },
              { label: "Distance $AB$", answer: 14.142, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "$M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$",
              },
              {
                kind: "formula",
                name: "Distance",
                statement: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the midpoint formula.",
                working:
                  "M=\\left(\\frac{-4+6}{2},\\frac{7-3}{2}\\right)=(1,2)",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Set up the distance.",
                working: "d=\\sqrt{(6-(-4))^2+(-3-7)^2}=\\sqrt{10^2+(-10)^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate exactly and approximately.",
                working: "d=\\sqrt{200}=10\\sqrt2\\approx14.142",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Midpoint $(1,2)$; distance $10\\sqrt2\\approx14.1$",
            commonErrors: [
              "Using $\\frac{x_1+x_2}{2}$ on only one coordinate.",
              "Subtracting coordinates in mixed order without squaring.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the value of $k$ for which the line passing through the points $(k,3)$ and $(2,7)$ has gradient $-1$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8$" },
              { id: "b", text: "$6$" },
              { id: "c", text: "$-2$" },
              { id: "d", text: "$4$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient",
                statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$",
              },
            ],
            steps: [
              {
                reasoning: "Set the gradient equal to $-1$.",
                working: "\\frac{7-3}{2-k}=-1\\Rightarrow\\frac{4}{2-k}=-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $k$.",
                working: "4=-(2-k)\\Rightarrow k=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $k=6$",
            commonErrors: [
              "Dropping the negative sign when clearing the denominator.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The line $L_1$ has equation $3x-y=7$. The line $L_2$ passes through the point $(1,-2)$ and is perpendicular to $L_1$. Find the gradient of $L_2$ and the $x$-intercept of $L_2$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Gradient of $L_2$",
                answer: -0.333333,
                tolerance: 0.001,
              },
              { label: "$x$-intercept of $L_2$", answer: -5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "$m_1m_2=-1$",
              },
              {
                kind: "formula",
                name: "Point-gradient form",
                statement: "$y-y_1=m(x-x_1)$",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $L_1$ to find its gradient.",
                working: "y=3x-7\\Rightarrow m_1=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use the perpendicular gradient condition.",
                working: "m_2=-\\frac13",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Equation of $L_2$ through $(1,-2)$.",
                working: "y+2=-\\frac13(x-1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set $y=0$ and solve.",
                working: "2=-\\frac13(x-1)\\Rightarrow x=-5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gradient $-\\frac13$; $x$-intercept $-5$",
            commonErrors: [
              "Reading the gradient of $L_1$ as $-3$.",
              "Substituting the wrong point into the equation.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "The points $A(0,0)$, $B(6,0)$ and $C(3,4)$ are the vertices of a triangle.",
          parts: [
            { label: "a", prompt: "Find the gradient of $AC$.", marks: 1 },
            {
              label: "b",
              prompt:
                "Find the equation of the perpendicular bisector of $BC$. Give your answer in the form $ax+by+d=0$, where $a,b,d\\in\\mathbb Z$.",
              marks: 4,
            },
            { label: "c", prompt: "Show that $AC=BC=5$.", marks: 2 },
            {
              label: "d",
              prompt: "Hence find the area of triangle $ABC$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "$m_1m_2=-1$",
              },
              {
                kind: "formula",
                name: "Distance",
                statement: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$",
              },
              {
                kind: "formula",
                name: "Area of triangle",
                statement:
                  "$A=\\frac12\\times\\text{base}\\times\\text{height}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the gradient formula.",
                working: "m_{AC}=\\frac{4-0}{3-0}=\\frac43",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Find the midpoint of $BC$.",
                working:
                  "M=\\left(\\frac{6+3}{2},\\frac{0+4}{2}\\right)=\\left(\\frac92,2\\right)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Gradient of $BC$ is $\\frac{4-0}{3-6}=-\\frac43$, so the perpendicular gradient is $\\frac34$.",
                working: "m=\\frac34",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Equation through the midpoint.",
                working: "y-2=\\frac34\\left(x-\\frac92\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rearrange to integer coefficients.",
                working: "4y-8=3x-\\frac{27}{2}\\Rightarrow 6x-8y-11=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Compute $AC$.",
                working: "AC=\\sqrt{3^2+4^2}=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Compute $BC$ (AG).",
                working: "BC=\\sqrt{(-3)^2+4^2}=5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Take $AB=6$ as the base; the height is the $y$-coordinate of $C$.",
                working: "A=\\frac12\\times6\\times4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "A=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\frac43$ (b) $6x-8y-11=0$ (c) shown (d) $12$",
            commonErrors: [
              "Using the midpoint of $AB$ instead of $BC$.",
              "Forgetting to double fractions to clear the denominator in (b).",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the $y$-intercept of the line $5x-2y=10$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-5$" },
              { id: "b", text: "$-2$" },
              { id: "c", text: "$5$" },
              { id: "d", text: "$10$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Intercept",
                statement: "Set $x=0$ to find the $y$-intercept.",
              },
            ],
            steps: [
              {
                reasoning: "Set $x=0$ in the equation.",
                working: "-2y=10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $y$.",
                working: "y=-5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $-5$",
            commonErrors: [
              "Dividing $10$ by $2$ and losing the negative sign.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The points $P(-1,2)$ and $Q(5,-4)$ are given. Find the midpoint of $PQ$ and the distance $PQ$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Midpoint $x$-coordinate", answer: 2 },
              { label: "Midpoint $y$-coordinate", answer: -1 },
              { label: "Distance $PQ$", answer: 8.485281, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "$M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$",
              },
              {
                kind: "formula",
                name: "Distance",
                statement: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the midpoint formula to both coordinates.",
                working:
                  "M=\\left(\\frac{-1+5}{2},\\frac{2-4}{2}\\right)=(2,-1)",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Set up the distance.",
                working: "d=\\sqrt{(5-(-1))^2+(-4-2)^2}=\\sqrt{6^2+(-6)^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate exactly and approximately.",
                working: "d=\\sqrt{72}=6\\sqrt2\\approx8.485",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Midpoint $(2,-1)$; distance $6\\sqrt2\\approx8.49$",
            commonErrors: [
              "Writing the midpoint as $(3,-1)$ by averaging incorrectly.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 7,
          stem: "The line $L_1$ has equation $2x+y=8$. The line $L_2$ passes through the point $(1,1)$ and is perpendicular to $L_1$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the gradient of $L_1$.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the equation of $L_2$, giving your answer in the form $ax+by+d=0$, where $a,b,d\\in\\mathbb Z$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the coordinates of the point of intersection of $L_1$ and $L_2$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient",
                statement:
                  "$m=\\frac{y_2-y_1}{x_2-x_1}$ and rearranging $ax+by+d=0$",
              },
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "$m_1m_2=-1$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rearrange $L_1$.",
                working: "y=-2x+8\\Rightarrow m_1=-2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Perpendicular gradient.",
                working: "m_2=\\frac12",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Equation through $(1,1)$.",
                working: "y-1=\\frac12(x-1)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rearrange to integer coefficients.",
                working: "x-2y+1=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $y=8-2x$ into $L_2$.",
                working: "x-2(8-2x)+1=0\\Rightarrow 5x=15\\Rightarrow x=3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Find $y$.",
                working: "y=8-2(3)=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State the point.",
                working: "(3,2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $-2$ (b) $x-2y+1=0$ (c) $(3,2)$",
            commonErrors: [
              "Using $m_2=-2$ instead of the perpendicular gradient.",
              "Not substituting back to find $y$ in (c).",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the equation of the perpendicular bisector of the line segment joining $(0,0)$ and $(4,4)$. Give your answer in the form $ax+by=d$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=x+4$" },
              { id: "b", text: "$y=-x+2$" },
              { id: "c", text: "$x+y=2$" },
              { id: "d", text: "$x+y=4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "$M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$",
              },
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "$m_1m_2=-1$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Midpoint of the segment and gradient of the segment.",
                working: "M=(2,2),\\quad m=\\frac{4-0}{4-0}=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Perpendicular gradient is $-1$; equation through $(2,2)$ is $y-2=-(x-2)$, i.e. $x+y=4$.",
                working: "x+y=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $x+y=4$",
            commonErrors: [
              "Using gradient $1$ instead of $-1$ for the perpendicular.",
              "Using the origin instead of the midpoint.",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph shows the line $L_1: y=2x+1$ and the line $L_2$, which is perpendicular to $L_1$ and passes through $(0,4)$. Write down the equation of $L_2$.",
          figure: graphFigure({
            x: [-4, 4],
            y: [-6, 8],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: 1 },
                label: "$L_1$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: -0.5, b: 4 },
                label: "$L_2$",
              },
            ],
            points: [{ at: [0, 4], label: "(0,4)" }],
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=-\\frac12x+4$" },
              { id: "b", text: "$y=\\frac12x+4$" },
              { id: "c", text: "$y=-2x+4$" },
              { id: "d", text: "$y=-\\frac12x-4$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Perpendicular gradients",
                statement: "$m_1m_2=-1$",
              },
              {
                kind: "formula",
                name: "Point-gradient form",
                statement: "$y-y_1=m(x-x_1)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gradient of $L_1$ is $2$, so $L_2$ has gradient $-\\frac12$.",
                working: "m_2=-\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use point-gradient form through $(0,4)$: $y-4=-\\frac12(x-0)$, so $y=-\\frac12x+4$.",
                working: "y=-\\frac12x+4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $y=-\\frac12x+4$",
            commonErrors: [
              "Using gradient $-2$ (negating only) or $\\frac12$ (reciprocal only).",
            ],
          },
        },
        {
          id: "aasl-u2-lines-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The graph shows the segment $AB$ joining $A(1,1)$ to $B(5,3)$ and its perpendicular bisector. Find the equation of the perpendicular bisector in the form $ax+by=d$, where $a,b,d\\in\\mathbb Z$.",
          figure: graphFigure({
            x: [0, 7],
            y: [-1, 9],
            series: [
              {
                kind: "points",
                points: [
                  [1, 1],
                  [5, 3],
                ],
                label: "$AB$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: -2, b: 8 },
                label: "perpendicular bisector",
                dashed: true,
              },
            ],
            points: [{ at: [3, 2], label: "M" }],
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "$a$", answer: 2 },
              { label: "$b$", answer: 1 },
              { label: "$d$", answer: 8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient",
                statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$",
              },
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "$M=\\left(\\frac{x_1+x_2}2,\\frac{y_1+y_2}2\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Gradient of $AB$ and midpoint.",
                working: "m_{AB}=\\frac{3-1}{5-1}=\\frac12,\\quad M=(3,2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Perpendicular gradient is $-2$; equation through $M$: $y-2=-2(x-3)$.",
                working: "y=-2x+8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange into the required form.",
                working: "2x+y=8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Read off the coefficients.",
                working: "a=2,\\ b=1,\\ d=8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2x+y=8$",
            commonErrors: [
              "Using gradient $2$ or $\\frac12$ for the perpendicular.",
              "Writing $-2x+y=-8$ with a sign error.",
            ],
          },
        },
      ],
    },
    {
      id: "aasl-u2-function-concepts",
      title: "Domain, range, composite and inverse functions",
      skill:
        "Find domains and ranges, evaluate and form composites $f\\circ g$, and find $f^{-1}$.",
      lesson: {
        sections: [
          {
            heading: "Domain and range",
            body: "The domain is restricted by division by zero ($x\\ne$ a value), even roots (radicand $\\ge0$), and logarithms (argument $>0$). The range is found from the graph or by considering the minimum and maximum output values.",
            figure: graphFigure({
              x: [-1, 9],
              y: [-1, 4],
              series: [
                {
                  kind: "fn",
                  fn: { name: "sqrt", a: 1, b: 1, c: 0 },
                  label: "$y=\\sqrt{x}$",
                },
              ],
              caption:
                "The domain is $x\\ge0$ and the range is $y\\ge0$, read from the graph.",
            }),
          },
          {
            heading: "Composite and inverse functions",
            body: "$(f\\circ g)(x)=f(g(x))$; work from the inside out. To find $f^{-1}$: write $y=f(x)$, swap $x$ and $y$ (or solve for $x$), and rearrange for $y$. The domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$. Only one-to-one functions have inverses.",
          },
        ],
        keyFormulas: [
          { name: "Composite", statement: "$(f\\circ g)(x)=f(g(x))$" },
          { name: "Inverse", statement: "$f(f^{-1}(x))=x=f^{-1}(f(x))$" },
        ],
        workedExample: {
          problem: "Given $f(x)=2x+1$ find $f^{-1}(x)$.",
          solution:
            "Let $y=2x+1$. Swap: $x=2y+1$, so $y=\\frac{x-1}{2}$. Hence $f^{-1}(x)=\\frac{x-1}{2}$.",
          figure: graphFigure({
            x: [-5, 5],
            y: [-5, 5],
            series: [
              { kind: "fn", fn: { name: "linear", a: 2, b: 1 }, label: "$f$" },
              {
                kind: "fn",
                fn: { name: "linear", a: 0.5, b: -0.5 },
                label: "$f^{-1}$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 1, b: 0 },
                label: "$y=x$",
                dashed: true,
              },
            ],
            caption:
              "The graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y=x$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u2-function-concepts-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Given $f(x)=2x+3$ and $g(x)=x^2$, find $(f\\circ g)(2)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$7$" },
              { id: "b", text: "$11$" },
              { id: "c", text: "$49$" },
              { id: "d", text: "$16$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Composite function",
                statement: "$(f\\circ g)(x)=f(g(x))$",
              },
            ],
            steps: [
              {
                reasoning: "Apply $g$ first.",
                working: "g(2)=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Then apply $f$.",
                working: "f(4)=2(4)+3=11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $11$",
            commonErrors: ["Computing $(g\\circ f)(2)=g(7)=49$."],
          },
        },
        {
          id: "aasl-u2-function-concepts-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Given $f(x)=2x-1$ and $g(x)=x^2+3$, solve $(g\\circ f)(x)=19$. Give both solutions.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 2.5 },
              { label: "Solution 2", answer: -1.5 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Composite function",
                statement: "$(g\\circ f)(x)=g(f(x))$",
              },
            ],
            steps: [
              {
                reasoning: "Form the composite.",
                working: "(2x-1)^2+3=19",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Isolate the square and take both roots.",
                working: "(2x-1)^2=16\\Rightarrow 2x-1=\\pm4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve each.",
                working: "x=\\frac52\\ \\text{or}\\ x=-\\frac32",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=\\frac52$ or $x=-\\frac32$",
            commonErrors: [
              "Omitting the negative root.",
              "Computing $f(g(x))$ instead.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The function $f$ is defined by $f(x)=\\dfrac{2x+1}{x-3}$, $x\\ne3$. Find an expression for $f^{-1}(x)$ and state its domain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inverse function",
                statement: "Swap $x$ and $y$ and solve for $y$.",
              },
            ],
            steps: [
              {
                reasoning: "Swap the variables.",
                working: "x=\\frac{2y+1}{y-3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Clear the denominator and collect $y$ terms.",
                working: "xy-3x=2y+1\\Rightarrow y(x-2)=3x+1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $y$.",
                working: "f^{-1}(x)=\\frac{3x+1}{x-2}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The domain of $f^{-1}$ is the range of $f$, which excludes $2$ (the horizontal asymptote).",
                working: "x\\ne2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f^{-1}(x)=\\dfrac{3x+1}{x-2}$, $x\\ne2$",
            commonErrors: [
              "Not factorising $y$ after collecting terms.",
              "Forgetting the domain restriction.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q4",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 10,
          stem: "Let $f(x)=\\sqrt{2x-6}$ for $x\\ge3$, and $g(x)=x^2+1$ for $x\\in\\mathbb R$.",
          parts: [
            { label: "a", prompt: "Write down the range of $f$.", marks: 1 },
            {
              label: "b",
              prompt: "Find $f^{-1}(x)$ and state its domain.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Find $(g\\circ f)(x)$, giving your answer in its simplest form.",
              marks: 2,
            },
            { label: "d", prompt: "Hence solve $(g\\circ f)(x)=9$.", marks: 2 },
            {
              label: "e",
              prompt: "Find the largest possible domain of $f\\circ g$.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inverse function",
                statement: "Domain of $f^{-1}$ = range of $f$.",
              },
              {
                kind: "definition",
                name: "Composite function",
                statement: "$(g\\circ f)(x)=g(f(x))$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The square root is non-negative, and takes all values from $0$ upwards.",
                working: "f(x)\\ge0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set $y=\\sqrt{2x-6}$ and swap variables.",
                working: "x=\\sqrt{2y-6}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Square both sides.",
                working: "x^2=2y-6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve for $y$.",
                working: "f^{-1}(x)=\\frac{x^2+6}{2}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Domain of $f^{-1}$ equals the range of $f$.",
                working: "x\\ge0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $f(x)$ into $g$.",
                working: "(g\\circ f)(x)=\\left(\\sqrt{2x-6}\\right)^2+1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Simplify (valid since $x\\ge3$).",
                working: "=2x-5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Set equal to $9$.",
                working: "2x-5=9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve; $x=7\\ge3$ is in the domain.",
                working: "x=7",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Need $2(x^2+1)-6\\ge0$, i.e. $x^2\\ge2$.",
                working: "x\\le-\\sqrt2\\ \\text{or}\\ x\\ge\\sqrt2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $f(x)\\ge0$ (b) $f^{-1}(x)=\\frac{x^2+6}{2}$, $x\\ge0$ (c) $2x-5$ (d) $x=7$ (e) $|x|\\ge\\sqrt2$",
            commonErrors: [
              "Omitting the domain of $f^{-1}$.",
              "Ignoring the restriction of $f$ when solving.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Given $f(x)=x^2+1$ and $g(x)=2x$, find $(g\\circ f)(1)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6$" },
              { id: "b", text: "$5$" },
              { id: "c", text: "$8$" },
              { id: "d", text: "$4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Composite function",
                statement:
                  "$(g\\circ f)(x)=g(f(x))$: apply $f$ first, then $g$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply $f$ first.",
                working: "f(1)=1^2+1=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Then apply $g$.",
                working: "g(2)=2(2)=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $4$",
            commonErrors: ["Computing $(f\\circ g)(1)=f(2)=5$."],
          },
        },
        {
          id: "aasl-u2-function-concepts-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the domain of the function $h(x)=\\dfrac{1}{x-5}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x\\ne5$" },
              { id: "b", text: "$x\\ne0$" },
              { id: "c", text: "$x>5$" },
              { id: "d", text: "$x\\in\\mathbb R$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Domain restriction",
                statement:
                  "A rational function is undefined where its denominator is zero.",
              },
            ],
            steps: [
              {
                reasoning: "The denominator cannot be zero.",
                working: "x-5\\ne0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for the excluded value.",
                working: "x\\ne5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $x\\ne5$",
            commonErrors: [
              "Confusing the domain restriction with the $x$-intercept or writing $x>5$.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Given $f(x)=3x+2$, find $f^{-1}(11)$.",
          response: {
            type: "numeric",
            parts: [{ label: "$f^{-1}(11)$", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inverse function",
                statement:
                  "$f^{-1}(f(x))=x$, so $f^{-1}(11)$ is the value of $x$ with $f(x)=11$.",
              },
            ],
            steps: [
              {
                reasoning: "Set $f(x)=11$ and solve for $x$.",
                working: "3x+2=11",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract $2$.",
                working: "3x=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by $3$.",
                working: "x=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f^{-1}(11)=3$",
            commonErrors: [
              "Computing $f(11)=35$ instead of solving $f(x)=11$.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the range of the function $f(x)=x^2+4$ for $x\\in\\mathbb R$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y>4$" },
              { id: "b", text: "$y\\ge4$" },
              { id: "c", text: "$y\\ge0$" },
              { id: "d", text: "$y\\le4$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range of a quadratic",
                statement:
                  "Since $x^2\\ge0$, the minimum value of $x^2+4$ is $4$.",
              },
            ],
            steps: [
              {
                reasoning: "The minimum of $x^2$ is $0$, attained at $x=0$.",
                working: "x^2\\ge0\\Rightarrow x^2+4\\ge4",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "The value $4$ is included.",
                working: "y\\ge4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $y\\ge4$",
            commonErrors: [
              "Writing $y>4$ (excluding the vertex value).",
              "Using the $y$-intercept reasoning and writing $y\\ge0$.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "The function $f$ is given by $f(x)=x^2-4x+7$. By completing the square, find the coordinates of the vertex of the graph of $f$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate of vertex", answer: 2 },
              { label: "$y$-coordinate of vertex", answer: 3 },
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
                reasoning: "Complete the square on the first three terms.",
                working: "x^2-4x+7=(x-2)^2-4+7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "=(x-2)^2+3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Read the vertex from $a(x-h)^2+k$.",
                working: "h=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the $y$-coordinate.",
                working: "k=3\\Rightarrow(2,3)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Vertex $(2,3)$",
            commonErrors: ["Writing $(x+2)^2$ or forgetting to subtract $4$."],
          },
        },
        {
          id: "aasl-u2-function-concepts-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the domain of the function $f(x)=\\sqrt{x+3}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x\\le-3$" },
              { id: "b", text: "$x\\ge-3$" },
              { id: "c", text: "$x>-3$" },
              { id: "d", text: "$x\\ge3$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Domain of a square root",
                statement: "The radicand must be non-negative: $x+3\\ge0$.",
              },
            ],
            steps: [
              {
                reasoning: "Require the radicand to be non-negative.",
                working: "x+3\\ge0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve the inequality.",
                working: "x\\ge-3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $x\\ge-3$",
            commonErrors: [
              "Writing $x>-3$ (the endpoint is included).",
              "Solving $x+3\\le0$.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Given $f(x)=x^2+1$ and $g(x)=2x-1$, solve $(f\\circ g)(x)=26$. Give both solutions.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 3 },
              { label: "Solution 2", answer: -2 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Composite function",
                statement: "$(f\\circ g)(x)=f(g(x))$",
              },
            ],
            steps: [
              {
                reasoning: "Form the composite.",
                working: "f(g(x))=(2x-1)^2+1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set equal to $26$ and isolate the square.",
                working: "(2x-1)^2=25\\Rightarrow 2x-1=\\pm5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve each case.",
                working: "x=3\\ \\text{or}\\ x=-2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Both values are in the domain $\\mathbb R$.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$x=3$ or $x=-2$",
            commonErrors: [
              "Omitting the negative root.",
              "Computing $(g\\circ f)(x)$ instead.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "Let $f(x)=3x-2$ and $g(x)=x^2+1$, for $x\\in\\mathbb R$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $(f\\circ g)(x)$, giving your answer in its simplest form.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find $(g\\circ f)(x)$, giving your answer in its simplest form.",
              marks: 3,
            },
            { label: "c", prompt: "Solve $(f\\circ g)(x)=28$.", marks: 2 },
            { label: "d", prompt: "Find $f^{-1}(x)$.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Composite function",
                statement:
                  "$(f\\circ g)(x)=f(g(x))$ and $(g\\circ f)(x)=g(f(x))$.",
              },
              {
                kind: "definition",
                name: "Inverse function",
                statement: "Swap $x$ and $y$ and solve for $y$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute $g(x)$ into $f$.",
                working: "f(g(x))=3(x^2+1)-2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Simplify.",
                working: "=3x^2+1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $f(x)$ into $g$.",
                working: "g(f(x))=(3x-2)^2+1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Expand the square.",
                working: "=9x^2-12x+4+1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify.",
                working: "=9x^2-12x+5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use the result of (a).",
                working: "3x^2+1=28\\Rightarrow x^2=9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve, keeping both roots.",
                working: "x=\\pm3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Write $y=3x-2$ and swap the variables.",
                working: "x=3y-2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve for $y$.",
                working: "f^{-1}(x)=\\frac{x+2}{3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $3x^2+1$ (b) $9x^2-12x+5$ (c) $x=\\pm3$ (d) $f^{-1}(x)=\\frac{x+2}{3}$",
            commonErrors: [
              "Confusing the order of composition in (a) and (b).",
              "Writing $(3x-2)^2$ as $9x^2-4$.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is the inverse function of $f(x)=\\dfrac{x+1}{3}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{x-1}{3}$" },
              { id: "b", text: "$3(x+1)$" },
              { id: "c", text: "$3x-1$" },
              { id: "d", text: "$\\frac{x}{3}+1$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inverse function",
                statement: "Swap $x$ and $y$ and solve for $y$.",
              },
            ],
            steps: [
              {
                reasoning: "Swap the variables.",
                working: "x=\\frac{y+1}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $y$.",
                working: "y=3x-1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $3x-1$",
            commonErrors: [
              "Rearranging to $x=3y-1$ instead of solving for $y$.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The function $f$ is defined by $f(x)=\\dfrac{2}{x-1}$, $x\\ne1$. Find $f(3)$, $f(5)$ and state the value of $x$ that is excluded from the domain.",
          response: {
            type: "numeric",
            parts: [
              { label: "$f(3)$", answer: 1 },
              { label: "$f(5)$", answer: 0.5 },
              { label: "Excluded value of $x$", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Function evaluation",
                statement:
                  "Substitute the input value into $f(x)$; the denominator cannot be zero.",
              },
            ],
            steps: [
              {
                reasoning: "Evaluate $f(3)$.",
                working: "f(3)=\\frac{2}{3-1}=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate $f(5)$.",
                working: "f(5)=\\frac{2}{5-1}=0.5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Exclude where the denominator is zero.",
                working: "x-1=0\\Rightarrow x=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f(3)=1$, $f(5)=0.5$, $x\\ne1$",
            commonErrors: [
              "Computing $\\frac{x-1}{2}$ instead of $\\frac{2}{x-1}$.",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "Let $f(x)=x^2$ for $x\\ge0$, and let $g(x)=2x+1$ for $x\\in\\mathbb R$. Find $(g\\circ f)(x)$ in its simplest form and state the domain of $g\\circ f$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Composite function",
                statement:
                  "$(g\\circ f)(x)=g(f(x))$; the domain is restricted by the inner function.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $f(x)$ into $g$.",
                working: "g(f(x))=2(x^2)+1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "=2x^2+1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The inner function $f$ requires $x\\ge0$; $g$ accepts all real inputs.",
                working: "x\\ge0",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "State the domain.",
                working: "\\text{Domain: }x\\ge0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(g\\circ f)(x)=2x^2+1$, domain $x\\ge0$",
            commonErrors: ["Writing the domain as $\\mathbb R$ or $x>0$."],
          },
        },
        {
          id: "aasl-u2-function-concepts-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The functions $f$ and $g$ are defined by $f(x)=\\dfrac1x$ and $g(x)=x+1$. Find $(g\\circ f)(2)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac13$" },
              { id: "b", text: "$\\frac52$" },
              { id: "c", text: "$\\frac32$" },
              { id: "d", text: "$2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Composite function",
                statement: "$(g\\circ f)(x)=g(f(x))$: apply $f$ first.",
              },
            ],
            steps: [
              {
                reasoning: "Apply $f$ first.",
                working: "f(2)=\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Then apply $g$.",
                working: "g\\left(\\frac12\\right)=\\frac12+1=\\frac32",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\frac32$",
            commonErrors: ["Computing $(f\\circ g)(2)=f(3)=\\frac13$."],
          },
        },
        {
          id: "aasl-u2-function-concepts-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The graph shows $f(x)=\\sqrt{x}$ and its inverse $f^{-1}$. Write down the domain of $f^{-1}$.",
          figure: graphFigure({
            x: [-1, 5],
            y: [-1, 5],
            series: [
              {
                kind: "fn",
                fn: { name: "sqrt", a: 1, b: 1, c: 0 },
                label: "$f(x)=\\sqrt{x}$",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 1],
                  [2, 4],
                  [3, 9],
                ],
                label: "$f^{-1}(x)=x^2\\ (x\\ge0)$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 1, b: 0 },
                label: "$y=x$",
                dashed: true,
              },
            ],
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x\\ge0$" },
              { id: "b", text: "$x>0$" },
              { id: "c", text: "$x\\le0$" },
              { id: "d", text: "$\\mathbb R$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Domain of inverse",
                statement: "The domain of $f^{-1}$ is the range of $f$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The range of $f(x)=\\sqrt{x}$ is $y\\ge0$, so the domain of $f^{-1}$ is $x\\ge0$.",
                working: "x\\ge0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $x\\ge0$",
            commonErrors: [
              "Giving $x>0$ — the inverse includes the endpoint $(0,0).",
            ],
          },
        },
        {
          id: "aasl-u2-function-concepts-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows $f(x)=x^2-4$ for $x\\ge0$ and its inverse $f^{-1}$. (a) Write down the domain of $f$. (b) Find $f^{-1}(5)$.",
          figure: graphFigure({
            x: [-6, 13],
            y: [-6, 13],
            series: [
              {
                kind: "points",
                points: [
                  [0, -4],
                  [1, -3],
                  [2, 0],
                  [3, 5],
                  [4, 12],
                ],
                label: "$f$",
              },
              {
                kind: "points",
                points: [
                  [-4, 0],
                  [-3, 1],
                  [0, 2],
                  [5, 3],
                  [12, 4],
                ],
                label: "$f^{-1}$",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 1, b: 0 },
                label: "$y=x$",
                dashed: true,
              },
            ],
          }),
          response: {
            type: "numeric",
            parts: [{ label: "(b) $f^{-1}(5)$", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Inverse evaluation",
                statement: "$f^{-1}(a)=b\\iff f(b)=a$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Read the domain of the right-hand branch from the graph: only $x\\ge0$ is shown.",
                working: "x\\ge0",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Solve $x^2-4=5$ for $x\\ge0$ (or read the intersection with $y=5$).",
                working: "x^2=9\\Rightarrow x=3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the value.",
                working: "f^{-1}(5)=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $x\\ge0$ (b) $3$",
            commonErrors: [
              "Giving $x=-3$ — the branch $x<0$ is excluded by the domain.",
              "Computing $f(5)=21$ instead of $f^{-1}(5).",
            ],
          },
        },
      ],
    },
  ],
};
