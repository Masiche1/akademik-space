import type { Lesson } from "../../../types.ts";
import { coordFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson82: Lesson = {
  id: "cial-m-u8-lesson-8-2",
  code: "8-2",
  title: "Implicit Differentiation",
  goal: "I CAN differentiate equations where y is not isolated.",
  standards: ["Cambridge A Level Mathematics 9709: differentiation"],
  vocabulary: [
    {
      term: "Implicit equation",
      definition: "Equation in x and y where y is not the subject.",
    },
    {
      term: "Chain rule",
      definition: "$\\frac{dy}{dx}$ of a composite function.",
    },
    {
      term: "Tangent",
      definition:
        "Line touching a curve at a point; gradient $= \\frac{dy}{dx}$.",
    },
  ],
  concepts: [
    {
      id: "cial-m-u8-implicit",
      title: "Implicit differentiation",
      skill: "Differentiate implicit equations and find tangents and normals.",
      lesson: {
        sections: [
          {
            heading: "The method",
            body: "Differentiate term by term with respect to $x$. Whenever $y$ appears, its derivative contributes $\\frac{dy}{dx}$ — e.g. $\\frac{d}{dx}(y^2) = 2y\\frac{dy}{dx}$ by the chain rule. Products like $xy$ need the product rule: $\\frac{d}{dx}(xy) = y + x\\frac{dy}{dx}$. Rearrange to make $\\frac{dy}{dx}$ the subject.",
          },
          {
            heading: "Tangents and normals",
            body: "At a point $(x_1,y_1)$, substitute into $\\frac{dy}{dx}$ to get the tangent gradient $m_T$. Normal gradient $m_N = -\\frac{1}{m_T}$. Tangent: $y - y_1 = m_T(x - x_1)$.",
            figure: coordFigure({
              view: { x: [-6.5, 6.5], y: [-6.5, 8.5] },
              elements: [
                { t: "circle", center: [0, 0], r: 5, label: "$x^2+y^2=25$" },
                {
                  t: "point",
                  at: [3, 4],
                  label: "$P(3,4)$",
                  labelOffset: [0.6, 0.5],
                },
                { t: "segment", from: [0, 0], to: [3, 4] },
                {
                  t: "line",
                  through: [
                    [-1, 7],
                    [7, 1],
                  ],
                },
                { t: "rightAngle", at: [3, 4], from: [0, 0], to: [-1, 7] },
                {
                  t: "label",
                  at: [4.6, 5.6],
                  text: "tangent",
                  offset: [0.4, 0.2],
                },
              ],
              caption:
                "The tangent at $P$ is perpendicular to the radius $OP$.",
            }),
          },
        ],
        keyFormulas: [
          { name: "d/dx(yⁿ)", statement: "$n y^{n-1}\\frac{dy}{dx}$" },
          { name: "d/dx(xy)", statement: "$y + x\\frac{dy}{dx}$" },
          { name: "Normal", statement: "$m_N = -1/m_T$" },
        ],
        workedExample: {
          problem: "Find $\\frac{dy}{dx}$ for $x^2 + y^2 = 25$.",
          solution:
            "$2x + 2y\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{x}{y}$.",
          figure: coordFigure({
            view: { x: [-6.5, 6.5], y: [-6.5, 6.5] },
            elements: [
              { t: "circle", center: [0, 0], r: 5, label: "$x^2+y^2=25$" },
              {
                t: "point",
                at: [3, 4],
                label: "$P(3,4)$",
                labelOffset: [0.6, 0.5],
              },
              { t: "segment", from: [0, 0], to: [3, 4] },
            ],
            caption:
              "Implicit differentiation gives $\\frac{dy}{dx}=-\\frac{x}{y}$; at $P$ this is $-\\frac34$.",
          }),
        },
      },
      questions: [
        {
          id: "cial-m-u8-im-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is $\\frac{d}{dx}(y^3)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3y^2$" },
              { id: "b", text: "$y^3\\frac{dy}{dx}$" },
              { id: "c", text: "$3x^2\\frac{dy}{dx}$" },
              { id: "d", text: "$3y^2\\frac{dy}{dx}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain rule",
                statement: "Inner derivative $\\frac{dy}{dx}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{d}{dx}(y^3) = 3y^2\\frac{dy}{dx}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3y^2\\frac{dy}{dx}$",
          },
        },
        {
          id: "cial-m-u8-im-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find $\\frac{dy}{dx}$ for $y^2 = x^3$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit diff",
                statement: "Differentiate each term.",
              },
            ],
            steps: [
              {
                reasoning: "$2y\\frac{dy}{dx} = 3x^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{3x^2}{2y}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{3x^2}{2y}$",
          },
        },
        {
          id: "cial-m-u8-im-q3",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find $\\frac{dy}{dx}$ for $x^2 + xy + y^2 = 7$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$\\frac{d}{dx}(xy) = y + x\\frac{dy}{dx}$.",
              },
            ],
            steps: [
              {
                reasoning: "$2x + y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Group: $(x + 2y)\\frac{dy}{dx} = -(2x + y)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx} = -\\frac{2x+y}{x+2y}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-\\frac{2x+y}{x+2y}$",
          },
        },
        {
          id: "cial-m-u8-im-q4",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "For $x^2 + y^2 = 25$, find the equation of the tangent at (3, 4).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit tangent",
                statement:
                  "Differentiate, substitute point, use $y-y_1=m(x-x_1)$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx} = -\\frac{x}{y}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At (3,4): $m_T = -\\frac{3}{4}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y - 4 = -\\frac{3}{4}(x - 3)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$4y - 16 = -3x + 9 \\Rightarrow 3x + 4y = 25$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Equation correct.", marks: 1, markCode: "M" },
              { reasoning: "Final answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$3x + 4y = 25$",
          },
        },
        {
          id: "cial-m-u8-im-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is $\\frac{d}{dx}(xy)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x\\frac{dy}{dx}$" },
              { id: "b", text: "$y + x\\frac{dy}{dx}$" },
              { id: "c", text: "$y$" },
              { id: "d", text: "$\\frac{dy}{dx}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product rule",
                statement: "$\\frac{d}{dx}(xy) = y + x\\frac{dy}{dx}$.",
              },
            ],
            steps: [
              { reasoning: "Product rule on $xy$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$y + x\\frac{dy}{dx}$",
          },
        },
        {
          id: "cial-m-u8-im-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $y^2 = x^3$, find $\\frac{dy}{dx}$ at the point (1, 1).",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit diff",
                statement: "$2y\\frac{dy}{dx} = 3x^2$ then substitute.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = \\frac{3x^2}{2y}$; at (1,1): $\\frac{3}{2}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$= 1.5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$1.5$",
          },
        },
        {
          id: "cial-m-u8-im-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find $\\frac{dy}{dx}$ for $x^2 + y^2 = 4x$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit diff",
                statement:
                  "Differentiate each term; y-terms gain $\\frac{dy}{dx}$.",
              },
            ],
            steps: [
              {
                reasoning: "$2x + 2y\\frac{dy}{dx} = 4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$2y\\frac{dy}{dx} = 4 - 2x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{2-x}{y}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{2-x}{y}$",
          },
        },
        {
          id: "cial-m-u8-im-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The gradient of the tangent to $x^2 + y^2 = 25$ at the point (3, 4) is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-3$" },
              { id: "b", text: "$-\\frac{3}{4}$" },
              { id: "c", text: "$\\frac{3}{4}$" },
              { id: "d", text: "$-\\frac{4}{3}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit tangent",
                statement:
                  "$\\frac{dy}{dx} = -\\frac{x}{y}$; substitute point.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{dy}{dx}\\big|_{(3,4)} = -\\frac{3}{4}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-\\frac{3}{4}$",
          },
        },
        {
          id: "cial-m-u8-im-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $x^2 + xy + y^2 = 7$, find $\\frac{dy}{dx}$ at the point (1, 2).",
          response: { type: "numeric", parts: [{ label: "a", answer: -0.8 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$\\frac{d}{dx}(xy) = y + x\\frac{dy}{dx}$.",
              },
            ],
            steps: [
              {
                reasoning: "$2x + y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$(x + 2y)\\frac{dy}{dx} = -(2x + y)$; $\\frac{dy}{dx} = -\\frac{2x+y}{x+2y}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At (1,2): $-\\frac{2+2}{1+4} = -\\frac{4}{5}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$= -0.8$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-0.8$",
          },
        },
        {
          id: "cial-m-u8-im-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find the equation of the tangent to $y^2 = x^3$ at the point (1, 1).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit tangent",
                statement: "Differentiate, substitute, use $y-y_1=m(x-x_1)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2y\\frac{dy}{dx} = 3x^2 \\Rightarrow \\frac{dy}{dx} = \\frac{3x^2}{2y}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At (1,1): $m_T = \\frac{3}{2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y - 1 = \\frac{3}{2}(x - 1)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$3x - 2y = 1$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$3x - 2y = 1$",
          },
        },
        {
          id: "cial-m-u8-im-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "If the tangent gradient at a point is $m_T$, the normal gradient is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{m_T}$" },
              { id: "b", text: "$m_T$" },
              { id: "c", text: "$-m_T$" },
              { id: "d", text: "$-\\frac{1}{m_T}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Normal", statement: "$m_N = -1/m_T$." },
            ],
            steps: [
              { reasoning: "Negative reciprocal.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-1/m_T$",
          },
        },
        {
          id: "cial-m-u8-im-q12",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "For $xy = 6$, find $\\frac{dy}{dx}$ at the point (2, 3).",
          response: { type: "numeric", parts: [{ label: "a", answer: -1.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Product rule",
                statement: "$y + x\\frac{dy}{dx} = 0$ for $xy=6$ (constant).",
              },
            ],
            steps: [
              {
                reasoning:
                  "$y + x\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{y}{x}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At (2,3): $-\\frac{3}{2} = -1.5$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-1.5$",
          },
        },
        {
          id: "cial-m-u8-im-q13",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Find $\\frac{dy}{dx}$ for $e^y = x^2 + y$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit diff",
                statement: "$\\frac{d}{dx}(e^y) = e^y\\frac{dy}{dx}$.",
              },
            ],
            steps: [
              {
                reasoning: "$e^y\\frac{dy}{dx} = 2x + \\frac{dy}{dx}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx}(e^y - 1) = 2x$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{dy}{dx} = \\frac{2x}{e^y - 1}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct form.", marks: 1, markCode: "M" },
              { reasoning: "Final answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{2x}{e^y - 1}$",
          },
        },
        {
          id: "cial-m-u8-im-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is an implicit equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$f(x) = x^3$" },
              { id: "b", text: "$x^2 + y^2 = 25$" },
              { id: "c", text: "$y = 3x + 2$" },
              { id: "d", text: "$y = x^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Implicit",
                statement: "y not isolated as the subject.",
              },
            ],
            steps: [
              {
                reasoning: "$x^2+y^2=25$ has y mixed with x.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x^2 + y^2 = 25$",
          },
        },
        {
          id: "cial-m-u8-im-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $x^2 + y^2 = 25$, find the gradient of the normal at the point (3, 4).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.3333, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Normal gradient",
                statement: "$m_T = -x/y$; $m_N = -1/m_T = y/x$.",
              },
            ],
            steps: [
              { reasoning: "$m_T = -\\frac{3}{4}$.", marks: 1, markCode: "M" },
              {
                reasoning: "$m_N = -\\frac{1}{-3/4} = \\frac{4}{3}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$\\approx 1.333$.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac{4}{3}$",
          },
        },
        {
          id: "cial-m-u8-im-q16",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Implicit differentiation.",
          parts: [
            { label: "a", prompt: "What is an implicit equation?", marks: 1 },
            {
              label: "b",
              prompt: "State $\\frac{d}{dx}(y^2)$ and $\\frac{d}{dx}(xy)$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find $\\frac{dy}{dx}$ for $y^2 = x^3$.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Find the tangent to $x^2+y^2=25$ at (4,3).",
              marks: 3,
            },
            {
              label: "e",
              prompt: "Find the gradient of the normal at the same point.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit diff",
                statement: "Definition+rules+derivative+tangent+normal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "y not the subject; equation in x and y.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$2y\\frac{dy}{dx}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$y + x\\frac{dy}{dx}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$2y\\frac{dy}{dx} = 3x^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$\\frac{dy}{dx} = \\frac{3x^2}{2y}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$\\frac{dy}{dx} = -\\frac{x}{y}$; at (4,3): $-\\frac{4}{3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$y - 3 = -\\frac{4}{3}(x - 4)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$4x + 3y = 25$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "$m_N = \\frac{3}{4}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Correct negative reciprocal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) y not subject (b) chain+product (c) $3x^2/2y$ (d) $4x+3y=25$ (e) $3/4$",
          },
        },
        {
          id: "cial-m-u8-im-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The diagram shows the circle $x^2 + y^2 = 25$ with point $P(-3,4)$. Find the equation of the tangent to the circle at $P$.",
          figure: coordFigure({
            view: { x: [-6.5, 6.5], y: [-6.5, 8.5] },
            elements: [
              { t: "circle", center: [0, 0], r: 5, label: "$x^2+y^2=25$" },
              {
                t: "point",
                at: [-3, 4],
                label: "$P(-3,4)$",
                labelOffset: [-1.6, 0.5],
              },
              { t: "segment", from: [0, 0], to: [-3, 4] },
              {
                t: "line",
                through: [
                  [-7, 1],
                  [1, 7],
                ],
              },
            ],
            caption:
              "Differentiate implicitly, evaluate $\\frac{dy}{dx}$ at $P$, then write the tangent.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Implicit tangent",
                statement:
                  "$\\frac{dy}{dx}=-\\frac{x}{y}$; substitute the point.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2x + 2y\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{x}{y}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At $P(-3,4)$: $m_T = \\frac{3}{4}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$y - 4 = \\frac{3}{4}(x + 3) \\Rightarrow 4y - 16 = 3x + 9$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$3x - 4y = -25$ (or $4y = 3x + 25$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3x - 4y = -25$",
            commonErrors: [
              "Sign error in $-\\frac{x}{y}$ when $x$ is negative — check $m_T = \\frac{3}{4}$, not $-\\frac{3}{4}$.",
            ],
          },
        },
        {
          id: "cial-m-u8-im-q18",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The diagram shows the circle $x^2 + y^2 = 25$ with point $Q(5,0)$. Find the equation of the normal to the circle at $Q$.",
          figure: coordFigure({
            view: { x: [-6.5, 6.5], y: [-6.5, 6.5] },
            elements: [
              { t: "circle", center: [0, 0], r: 5, label: "$x^2+y^2=25$" },
              {
                t: "point",
                at: [5, 0],
                label: "$Q(5,0)$",
                labelOffset: [0.7, -0.6],
              },
              { t: "segment", from: [0, 0], to: [5, 0] },
              {
                t: "line",
                through: [
                  [5, -3.5],
                  [5, 3.5],
                ],
                dashed: true,
              },
            ],
            caption:
              "At $Q$ the tangent is vertical, so the normal is horizontal.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Vertical tangent",
                statement:
                  "$\\frac{dy}{dx}=-\\frac{x}{y}$ is undefined at $y=0$: the tangent is vertical.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{dy}{dx} = -\\frac{x}{y}$ is undefined at $Q(5,0)$, so the tangent is the vertical line $x = 5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The normal is perpendicular to a vertical line, hence horizontal through $Q$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Normal: $y = 0$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$y = 0$",
            commonErrors: [
              "Substituting $y=0$ into $-\\frac{x}{y}$ and writing an undefined-gradient answer without interpreting it geometrically.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-m-u8-implicit-notes",
      title: "Implicit differentiation — revision notes",
      summary: "d/dx(yⁿ) = nyⁿ⁻¹ dy/dx; product rule for xy.",
      sections: [
        {
          heading: "Method",
          body: "Every y-term gains $\\frac{dy}{dx}$ via chain rule; xy needs product rule. Rearrange for $\\frac{dy}{dx}$.",
        },
        {
          heading: "Tangents",
          body: "Substitute the point for gradient; normal gradient = −1/m.",
        },
      ],
    },
  ],
};
