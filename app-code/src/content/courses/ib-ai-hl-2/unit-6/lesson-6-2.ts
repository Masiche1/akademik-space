import type { Lesson } from "../../../types.ts";

export const lesson62: Lesson = {
  id: "aihl-u6-lesson-6-2",
  code: "6-2",
  title: "Further Integration",
  goal: "I CAN integrate using standard results and substitution, find areas with respect to $y$, and calculate volumes of revolution.",
  standards: ["AHL 5.11", "AHL 5.12"],
  vocabulary: [
    {
      term: "Integration by substitution",
      definition:
        "Replacing part of an integrand by $u=g(x)$ so that $\\int f(g(x))g'(x)\\,dx$ becomes $\\int f(u)\\,du$. Limits must be changed too.",
    },
    {
      term: "Inverse tangent integral",
      definition: "$\\int\\frac{1}{a^2+x^2}\\,dx=\\frac1a\\arctan\\frac xa+C$.",
    },
    {
      term: "Logarithmic integral",
      definition: "$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C$.",
    },
    {
      term: "Area with respect to $y$",
      definition:
        "For a curve written as $x=g(y)$, the area between it and the $y$-axis from $y=c$ to $y=d$ is $\\int_c^d x\\,dy$.",
    },
    {
      term: "Solid of revolution",
      definition:
        "The solid formed by rotating a region through $2\\pi$ (360 degrees) about an axis.",
    },
    {
      term: "Volume of revolution",
      definition:
        "About the $x$-axis: $V=\\pi\\int_a^b y^2\\,dx$. About the $y$-axis: $V=\\pi\\int_c^d x^2\\,dy$.",
    },
  ],
  concepts: [
    {
      id: "aihl-u6-standard-integrals",
      title: "Standard integrals and substitution",
      skill:
        "Use standard results and substitution (with limits) to evaluate integrals.",
      lesson: {
        sections: [
          {
            heading: "Standard integrals",
            body: "Beyond powers, you need $\\int\\frac{1}{a^2+x^2}dx=\\frac1a\\arctan\\frac xa+C$ and $\\int\\frac{f'(x)}{f(x)}dx=\\ln|f(x)|+C$. Look for an integrand whose numerator is the derivative of the denominator.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Standard integrals",
                  columns: ["$\\int\\ldots\\,dx$", "Result"],
                  rows: [
                    ["$x^n$ $(n\\ne-1)$", "$\\frac{x^{n+1}}{n+1}+C$"],
                    ["$\\frac1x$", "$\\ln|x|+C$"],
                    ["$e^x$", "$e^x+C$"],
                    ["$\\frac{1}{a^2+x^2}$", "$\\frac1a\\arctan\\frac xa+C$"],
                    ["$\\frac{f'(x)}{f(x)}$", "$\\ln|f(x)|+C$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Substitution",
            body: "Choose $u=g(x)$ so that $g'(x)\\,dx$ appears. Replace $dx$ by $\\frac{du}{g'(x)}$ and write everything in $u$. For a definite integral, change the limits to $u$-values and never return to $x$.",
            figure: {
              kind: "process",
              layout: "row",
              stages: [
                {
                  title: "Choose $u=g(x)$",
                  detail: "Match $g'(x)\\,dx$ in the integrand",
                  icon: "calculator",
                },
                {
                  title: "Differentiate",
                  detail: "$du=g'(x)\\,dx$",
                  icon: "ruler",
                },
                {
                  title: "Change the limits",
                  detail: "Convert $x$-limits to $u$-limits",
                  icon: "arrow-right",
                },
                {
                  title: "Integrate in $u$",
                  detail: "Evaluate without returning to $x$",
                  icon: "check-circle",
                },
              ],
              caption: "Steps for a definite integral by substitution.",
            },
          },
          {
            heading: "Checking",
            body: "Differentiate your antiderivative to check, or confirm numerically on the GDC. The IB paper usually states the substitution; when it does not, choose $u$ to be the inner function.",
          },
        ],
        keyFormulas: [
          {
            name: "Inverse tangent",
            statement:
              "$\\int\\dfrac{1}{a^2+x^2}dx=\\dfrac1a\\arctan\\dfrac xa+C$",
          },
          {
            name: "Logarithmic",
            statement: "$\\int\\dfrac{f'(x)}{f(x)}dx=\\ln|f(x)|+C$",
          },
        ],
        workedExample: {
          problem: "Evaluate $\\int_0^1 xe^{x^2}dx$ using $u=x^2$.",
          solution:
            "$du=2x\\,dx$, limits $0\\to0$ and $1\\to1$. The integral is $\\frac12\\int_0^1e^u du=\\frac12(e-1)=0.859$.",
          figure: {
            kind: "graph",
            x: [0, 1.3],
            y: [0, 6],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [0.5, 0.64],
                  [1, 2.72],
                  [1.2, 5.07],
                ],
                label: "$y=xe^{x^2}$",
              },
            ],
            caption:
              "The integral is the area under $y=xe^{x^2}$ from $x=0$ to $x=1$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u6-standard-integrals-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Find $\\int\\dfrac{1}{9+x^2}\\,dx$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\arctan\\dfrac x3+C$" },
              { id: "b", text: "$\\ln(9+x^2)+C$" },
              { id: "c", text: "$\\dfrac19\\arctan\\dfrac x9+C$" },
              { id: "d", text: "$\\dfrac13\\arctan\\dfrac x3+C$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse tangent integral",
                statement:
                  "$\\int\\frac1{a^2+x^2}dx=\\frac1a\\arctan\\frac xa+C$, here $a=3$.",
              },
            ],
            steps: [
              {
                reasoning: "Identify $a^2=9$ so $a=3$.",
                working: "\\tfrac13\\arctan\\tfrac x3+C",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: ["Omitting the factor $\\frac1a$.", "Using $a=9$."],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Use the substitution $u=x^2$ to find $\\int_0^1 xe^{x^2}\\,dx$. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 0.859, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution",
                statement:
                  "Replace $x\\,dx$ by $\\frac12du$ and change the limits.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate $u=x^2$ and change the limits ($0\\to0$, $1\\to1$).",
                working: "du=2x\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate in $u$.",
                working:
                  "\\tfrac12\\int_0^1e^u\\,du=\\tfrac12\\left[e^u\\right]_0^1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "\\tfrac12(e-1)=0.859",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.859",
            commonErrors: ["Forgetting the factor $\\frac12$."],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Evaluate $\\displaystyle\\int_0^2\\frac{x}{x^2+1}\\,dx$. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 0.805, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Logarithmic integral",
                statement: "$\\int\\frac{f'}{f}dx=\\ln|f|+C$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Let $u=x^2+1$ so $du=2x\\,dx$; limits become $1$ and $5$.",
                working: "\\tfrac12\\int_1^5\\frac1u\\,du",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working: "\\tfrac12[\\ln u]_1^5=\\tfrac12\\ln5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "0.805",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac12\\ln5=0.805$",
            commonErrors: ["Leaving the limits as 0 and 2 after substituting."],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "This question is about three integrals that build towards a combined result.",
          parts: [
            {
              label: "a",
              prompt: "Find $\\displaystyle\\int\\frac{2x}{x^2+4}\\,dx$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Use the substitution $u=\\cos x$ to show that $\\displaystyle\\int_0^{\\pi/2}\\sin x\\cos^2x\\,dx=\\frac13$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate $\\displaystyle\\int_0^2\\frac{1}{x^2+4}\\,dx$, giving your answer in terms of $\\pi$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Hence evaluate $\\displaystyle\\int_0^2\\frac{2x+1}{x^2+4}\\,dx$, giving your answer to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Logarithmic integral",
                statement: "$\\int\\frac{f'}{f}dx=\\ln|f|+C$.",
              },
              {
                kind: "formula",
                name: "Inverse tangent integral",
                statement:
                  "$\\int\\frac1{a^2+x^2}dx=\\frac1a\\arctan\\frac xa+C$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The numerator is the derivative of the denominator.",
                working: "\\int\\frac{2x}{x^2+4}dx=\\ln(x^2+4)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Add the constant (the denominator is positive so no modulus needed).",
                working: "\\ln(x^2+4)+C",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Let $u=\\cos x$, so $du=-\\sin x\\,dx$; limits $0\\to1$, $\\frac\\pi2\\to0$.",
                working: "\\int_1^0-u^2\\,du",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Swap the limits to remove the minus sign.",
                working: "\\int_0^1u^2\\,du=\\left[\\tfrac{u^3}{3}\\right]_0^1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate (AG).",
                working: "\\tfrac13",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use the inverse tangent result with $a=2$.",
                working:
                  "\\left[\\tfrac12\\arctan\\tfrac x2\\right]_0^2=\\tfrac12\\arctan1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Since $\\arctan1=\\frac\\pi4$.",
                working: "\\frac\\pi8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Split into two integrals; the first uses (a) with limits 0 to 2: $\\ln8-\\ln4=\\ln2$.",
                working: "\\ln2+\\frac\\pi8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "0.6931+0.3927=1.09",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\ln(x^2+4)+C$ (b) shown (c) $\\frac\\pi8$ (d) 1.09",
            commonErrors: [
              "Not changing the limits in (b).",
              "In (d) forgetting the $+1$ part of the numerator.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find $\\displaystyle\\int\\frac{1}{x^2+4}\\,dx$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac12\\arctan\\frac{x}{2}+C$" },
              { id: "b", text: "$\\arctan\\frac{x}{2}+C$" },
              { id: "c", text: "$\\ln(x^2+4)+C$" },
              { id: "d", text: "$2\\arctan\\frac{x}{2}+C$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse tangent integral",
                statement:
                  "$\\int\\frac{1}{a^2+x^2}dx=\\frac1a\\arctan\\frac xa+C$, here $a=2$.",
              },
            ],
            steps: [
              {
                reasoning: "Identify $a^2=4$ so $a=2$.",
                working: "\\tfrac12\\arctan\\tfrac x2+C",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the result including the constant.",
                working: "\\frac12\\arctan\\frac{x}{2}+C",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Omitting the factor $\\frac12$.",
              "Using $a=4$ instead of $a=2$.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find $\\displaystyle\\int\\frac{2x}{x^2+3}\\,dx$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\ln(x^2+3)^2+C$" },
              { id: "b", text: "$\\frac{1}{x^2+3}+C$" },
              { id: "c", text: "$\\ln(x^2+3)+C$" },
              { id: "d", text: "$2\\ln(x^2+3)+C$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Logarithmic integral",
                statement:
                  "$\\int\\frac{f'}{f}dx=\\ln|f|+C$; here the numerator is the derivative of the denominator.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The numerator $2x$ is the derivative of $x^2+3$, which is always positive so no modulus is needed.",
                working: "\\ln(x^2+3)+C",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the result.",
                working: "\\ln(x^2+3)+C",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Writing $2\\ln(x^2+3)$ by treating the 2 as an extra factor.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find $\\displaystyle\\int xe^{x^2}\\,dx$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$e^{x^2}+C$" },
              { id: "b", text: "$x^2e^{x^2}+C$" },
              { id: "c", text: "$\\frac12e^{x^2}+C$" },
              { id: "d", text: "$2e^{x^2}+C$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution",
                statement:
                  "Let $u=x^2$, so $du=2x\\,dx$ and $x\\,dx=\\frac12du$.",
              },
            ],
            steps: [
              {
                reasoning: "Recognise $x\\,dx$ as half of $du$ for $u=x^2$.",
                working: "\\frac12\\int e^u\\,du",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate and return to $x$.",
                working: "\\frac12e^{x^2}+C",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Forgetting the factor $\\frac12$ from $du=2x\\,dx$.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $\\displaystyle\\int_0^1\\frac{1}{1+x^2}\\,dx$. Give your answer to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.000$" },
              { id: "b", text: "$0.693$" },
              { id: "c", text: "$0.785$" },
              { id: "d", text: "$1.571$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse tangent integral",
                statement: "$\\int\\frac{1}{1+x^2}dx=\\arctan x+C$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apply the inverse tangent result with limits 0 to 1.",
                working: "[\\arctan x]_0^1=\\arctan1-\\arctan0=\\frac{\\pi}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate to 3 significant figures.",
                working: "0.785",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $0.785$",
            commonErrors: [
              "Using $\\arctan1=\\frac{\\pi}{2}$ instead of $\\frac{\\pi}{4}$.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $\\displaystyle\\int_0^1\\frac{x^3}{x^4+1}\\,dx$. Give your answer to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.693$" },
              { id: "b", text: "$0.250$" },
              { id: "c", text: "$1.386$" },
              { id: "d", text: "$0.173$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution",
                statement:
                  "Let $u=x^4+1$, so $du=4x^3\\,dx$; limits become 1 to 2.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute and change the limits.",
                working: "\\frac14\\int_1^2\\frac{du}{u}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate and evaluate.",
                working: "\\frac14[\\ln u]_1^2=\\frac14\\ln2=0.173",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $0.173$",
            commonErrors: ["Leaving the limits as 0 and 1 after substituting."],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Use the substitution $u=x^2$ to evaluate $\\displaystyle\\int_0^2 xe^{x^2}\\,dx$. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 26.8, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution",
                statement:
                  "$du=2x\\,dx$ and limits change from $x=0,2$ to $u=0,4$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate $u=x^2$ and change the limits ($0\\to0$, $2\\to4$).",
                working: "\\frac12\\int_0^4 e^u\\,du",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working: "\\frac12[e^u]_0^4=\\frac12(e^4-1)",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "26.8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac12(e^4-1)=26.8$",
            commonErrors: ["Using limits 0 and 2 in $u$ instead of 0 and 4."],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Use the substitution $u=\\sin x$ to evaluate $\\displaystyle\\int_0^{\\pi/2}\\sin x\\cos x\\,dx$.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 0.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution",
                statement:
                  "$du=\\cos x\\,dx$ and limits change from $x=0,\\frac\\pi2$ to $u=0,1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate $u=\\sin x$ and change the limits ($0\\to0$, $\\frac\\pi2\\to1$).",
                working: "\\int_0^1 u\\,du",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working: "\\left[\\frac{u^2}{2}\\right]_0^1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac12$",
            commonErrors: [
              "Forgetting that $\\cos x\\,dx$ becomes $du$ and leaving $\\cos x$ in the integrand.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Use the substitution $u=x^3+1$ to evaluate $\\displaystyle\\int_0^1\\frac{x^2}{x^3+1}\\,dx$. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 0.231, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution",
                statement:
                  "$du=3x^2\\,dx$ and limits change from $x=0,1$ to $u=1,2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate $u=x^3+1$ and change the limits ($0\\to1$, $1\\to2$).",
                working: "\\frac13\\int_1^2\\frac{du}{u}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working: "\\frac13[\\ln u]_1^2=\\frac13\\ln2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "0.231",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac13\\ln2=0.231$",
            commonErrors: ["Writing $\\ln u$ without the factor $\\frac13$."],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Evaluate $\\displaystyle\\int_0^1 3x^2\\ln(x^3+1)\\,dx$. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 0.386, tolerance: 0.0005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution",
                statement:
                  "Let $u=x^3+1$, so $du=3x^2\\,dx$; limits become 1 and 2.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate $u=x^3+1$ and change the limits ($0\\to1$, $1\\to2$).",
                working: "\\int_1^2\\ln u\\,du",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use $\\int\\ln u\\,du=u\\ln u-u$ (integration by parts or standard result).",
                working: "\\left[u\\ln u-u\\right]_1^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the brackets.",
                working: "(2\\ln2-2)-(0-1)=2\\ln2-1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate numerically.",
                working: "0.386",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\ln2-1=0.386$",
            commonErrors: [
              "Forgetting to change the limits to 1 and 2.",
              "Evaluating $\\ln u$ at $u=0$ where it is undefined.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Evaluate $\\displaystyle\\int_0^1\\frac{2x+1}{x^2+x+1}\\,dx$. Give your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 1.099, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Logarithmic integral",
                statement:
                  "$\\int\\frac{f'}{f}dx=\\ln|f|+C$; the numerator is the derivative of the denominator.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The numerator $2x+1$ is the derivative of $x^2+x+1$, so the integral is $\\ln(x^2+x+1)$ evaluated between the limits.",
                working: "[\\ln(x^2+x+1)]_0^1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate the brackets: at $x=1$ the value is $\\ln3$, at $x=0$ it is $\\ln1=0$.",
                working: "\\ln3-\\ln1=\\ln3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate numerically.",
                working: "1.10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\ln3=1.10$",
            commonErrors: [
              "Writing $\\ln(x^2+x+1)+C$ and forgetting to apply the limits.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "This question combines the inverse tangent and logarithmic standard integrals.",
          parts: [
            {
              label: "a",
              prompt: "Find $\\displaystyle\\int\\frac{1}{x^2+9}\\,dx$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Hence evaluate $\\displaystyle\\int_0^3\\frac{1}{x^2+9}\\,dx$, giving your answer to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Use the substitution $u=x^2+1$ to evaluate $\\displaystyle\\int_0^1\\frac{x}{(x^2+1)^2}\\,dx$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse tangent integral",
                statement:
                  "$\\int\\frac{1}{a^2+x^2}dx=\\frac1a\\arctan\\frac xa+C$.",
              },
              {
                kind: "principle",
                name: "Substitution",
                statement:
                  "Change the limits to $u$-values when substituting in a definite integral.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Identify $a^2=9$ so $a=3$.",
                working: "\\frac13\\arctan\\frac x3+C",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the result including the constant.",
                working: "\\frac13\\arctan\\frac{x}{3}+C",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the limits to the antiderivative from (a).",
                working:
                  "\\left[\\frac13\\arctan\\frac x3\\right]_0^3=\\frac13\\arctan1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Since $\\arctan1=\\frac\\pi4$, the value is $\\frac{\\pi}{12}=0.262$.",
                working: "0.262",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Let $u=x^2+1$, so $du=2x\\,dx$; limits become 1 and 2.",
                working: "\\frac12\\int_1^2 u^{-2}\\,du",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Integrate $u^{-2}$.",
                working:
                  "\\frac12\\left[-\\frac{1}{u}\\right]_1^2=\\frac12\\left(1-\\frac12\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "\\frac14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\frac13\\arctan\\frac x3+C$ (b) $0.262$ (c) $\\frac14$",
            commonErrors: [
              "In (c) leaving the limits as 0 and 1.",
              "In (b) forgetting the factor $\\frac13$.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "**An integral depending on a parameter.** For $a>0$, consider $J(a)=\\displaystyle\\int_0^a\\frac{1}{a^2+x^2}\\,dx$.",
          parts: [
            {
              label: "a",
              prompt: "Show that $J(a)=\\dfrac{\\pi}{4a}$.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Evaluate $\\displaystyle\\int_0^{2a}\\frac{1}{a^2+x^2}\\,dx$ in terms of $\\arctan$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Hence find $\\displaystyle\\int_0^{10}\\frac{1}{25+x^2}\\,dx$, giving your answer to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The region under $y=\\dfrac{1}{25+x^2}$ from $x=-10$ to $x=10$ is rotated through $2\\pi$ about the $x$-axis. Write down, but do not evaluate, an integral for the volume of the solid.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse tangent integral",
                statement:
                  "$\\int\\frac{1}{a^2+x^2}dx=\\frac1a\\arctan\\frac xa+C$.",
              },
              {
                kind: "formula",
                name: "Volume of revolution",
                statement: "$V=\\pi\\int y^2\\,dx$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use the inverse tangent result with parameter $a$.",
                working: "J(a)=\\left[\\frac1a\\arctan\\frac xa\\right]_0^a",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "At $x=a$ the arctangent is $\\arctan1=\\frac\\pi4$; at $x=0$ it is 0.",
                working: "J(a)=\\frac1a\\cdot\\frac\\pi4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the result (AG).",
                working: "J(a)=\\frac{\\pi}{4a}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Apply the same antiderivative with upper limit $2a$.",
                working: "\\left[\\frac1a\\arctan\\frac xa\\right]_0^{2a}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\frac1a\\arctan2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Match $a^2=25$ so $a=5$ and the upper limit is $2a=10$.",
                working: "a=5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate $\\frac15\\arctan2$.",
                working: "0.221",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Square the function.",
                working: "y^2=\\frac{1}{(25+x^2)^2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Write the volume integral with the correct limits.",
                working: "V=\\pi\\int_{-10}^{10}\\frac{1}{(25+x^2)^2}\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Note the integrand is even, so the integral could be halved to $2\\pi\\int_0^{10}$, though this is not required.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) shown (b) $\\frac1a\\arctan2$ (c) $0.221$ (d) $V=\\pi\\int_{-10}^{10}\\frac{dx}{(25+x^2)^2}$",
            commonErrors: [
              "In (c) using $a=25$ instead of $a=5$.",
              "In (d) forgetting to square $y$ or forgetting the factor $\\pi$.",
            ],
            examinerNote:
              "Check (a): $\\frac1a\\arctan\\frac aa=\\frac{\\pi}{4a}$ agrees with the standard result.",
          },
        },
        {
          id: "aihl-u6-standard-integrals-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Use the substitution $u=x^2+1$ to evaluate $\\int_0^1\\frac{2x}{x^2+1}\\,dx$. The table shows the corresponding $u$-limits.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Limits under $u=x^2+1$",
                columns: ["$x$", "$u$"],
                rows: [
                  ["$0$", "$1$"],
                  ["$1$", "$2$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 0.693, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution with limits",
                statement:
                  "$du=2x\\,dx$, so the integral becomes $\\int_1^2\\frac{du}{u}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Differentiate $u=x^2+1$: $du=2x\\,dx$, which matches the numerator.",
                working: "du=2x\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Read the new limits from the table: $x=0\\to u=1$, $x=1\\to u=2$.",
                working: "\\int_1^2\\frac{du}{u}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate in $u$.",
                working: "[\\ln u]_1^2=\\ln2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\ln2\\approx0.693",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\ln2\\approx0.693$",
            commonErrors: [
              "Keeping the original $x$-limits instead of changing them to $u$-limits.",
            ],
          },
        },
        {
          id: "aihl-u6-standard-integrals-q18",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The graph shows the curve $y=\\frac{1}{1+x^2}$. Find the area enclosed between the curve and the $x$-axis from $x=-1$ to $x=1$, giving your answer in terms of $\\pi$.",
          figure: {
            kind: "graph",
            x: [-3, 3],
            y: [0, 1.3],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [-2, 0.2],
                  [-1, 0.5],
                  [0, 1],
                  [1, 0.5],
                  [2, 0.2],
                ],
                label: "$y=\\frac{1}{1+x^2}$",
              },
            ],
            points: [
              { at: [-1, 0], label: "$x=-1$" },
              { at: [1, 0], label: "$x=1$" },
            ],
            caption:
              "The required area is under the curve between $x=-1$ and $x=1$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 1.571, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Inverse tangent integral",
                statement: "$\\int\\frac{1}{1+x^2}dx=\\arctan x+C$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Write the area as $\\int_{-1}^{1}\\frac{1}{1+x^2}dx$.",
                working: "\\int_{-1}^{1}\\frac{dx}{1+x^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate using the arctangent rule.",
                working: "[\\arctan x]_{-1}^{1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\arctan(1)=\\frac{\\pi}{4}$ and $\\arctan(-1)=-\\frac{\\pi}{4}$.",
                working: "\\frac{\\pi}{4}-\\left(-\\frac{\\pi}{4}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify and evaluate.",
                working: "\\frac{\\pi}{2}\\approx1.571",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{\\pi}{2}\\approx1.571$",
            commonErrors: [
              "Using $\\ln|1+x^2|$ instead of the arctangent rule.",
              "Evaluating $\\arctan$ in degrees instead of radians.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u6-volumes",
      title: "Area with respect to y and volumes of revolution",
      skill:
        "Find areas using $\\int x\\,dy$ and volumes of solids formed by rotating a region about an axis.",
      lesson: {
        sections: [
          {
            heading: "Area with respect to $y$",
            body: "If a curve is more naturally written $x=g(y)$, the area between the curve and the $y$-axis between $y=c$ and $y=d$ is $\\int_c^d x\\,dy$. Always rewrite $x$ in terms of $y$ and use $y$-limits.",
          },
          {
            heading: "Rotation about the $x$-axis",
            body: "Thin discs of radius $y$ and thickness $dx$ give $V=\\pi\\int_a^b y^2\\,dx$. Square the **whole** function, not just part of it. Use the GDC for the final evaluation unless exact values are required.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 4], y: [-1, 4] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "segment",
                  from: [0, 0],
                  to: [2, 2],
                  label: "y = x",
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [2, 0],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [2, 0],
                  to: [2, 2],
                  dashed: true,
                },
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [2, 0],
                    [2, 2],
                  ],
                  fill: "rgba(59,130,246,0.25)",
                  label: "region R",
                  labelAt: [1, 0.5],
                },
              ],
              caption:
                "Rotating region R about the $x$-axis produces a solid of revolution; each thin slice is a disc of radius $y$.",
            },
          },
          {
            heading: "Rotation about the $y$-axis",
            body: "Swap the roles: $V=\\pi\\int_c^d x^2\\,dy$, writing $x^2$ as a function of $y$ and using $y$-limits.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Volumes of revolution",
                  columns: ["Axis of rotation", "Formula", "Integrand"],
                  rows: [
                    [
                      "$x$-axis",
                      "$\\pi\\int_a^b y^2\\,dx$",
                      "$y^2$ in terms of $x$",
                    ],
                    [
                      "$y$-axis",
                      "$\\pi\\int_c^d x^2\\,dy$",
                      "$x^2$ in terms of $y$",
                    ],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          {
            name: "About $x$-axis",
            statement: "$V=\\pi\\displaystyle\\int_a^b y^2\\,dx$",
          },
          {
            name: "About $y$-axis",
            statement: "$V=\\pi\\displaystyle\\int_c^d x^2\\,dy$",
          },
        ],
        workedExample: {
          problem:
            "The region under $y=\\sqrt x$ from $x=0$ to $x=4$ is rotated about the $x$-axis. Find the volume.",
          solution:
            "$V=\\pi\\int_0^4x\\,dx=\\pi\\left[\\tfrac{x^2}{2}\\right]_0^4=8\\pi\\approx25.1$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 5], y: [-1, 3.5] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "curve",
                points: [
                  [0, 0],
                  [1, 1],
                  [2, 1.41],
                  [3, 1.73],
                  [4, 2],
                ],
                smooth: true,
                label: "y = sqrt(x)",
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, 0],
                  [4, 2],
                  [3, 1.73],
                  [2, 1.41],
                  [1, 1],
                ],
                fill: "rgba(59,130,246,0.25)",
                label: "region",
                labelAt: [2, 0.5],
              },
            ],
            caption:
              "The shaded region under $y=\\sqrt x$ from $x=0$ to $x=4$ is rotated about the $x$-axis.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u6-volumes-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The region between the curve $y=f(x)$, the $x$-axis and the lines $x=a$ and $x=b$ is rotated through $2\\pi$ about the $x$-axis. Which expression gives the volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\pi\\displaystyle\\int_a^b f(x)\\,dx$" },
              { id: "b", text: "$2\\pi\\displaystyle\\int_a^b f(x)\\,dx$" },
              {
                id: "c",
                text: "$\\left(\\pi\\displaystyle\\int_a^b f(x)\\,dx\\right)^2$",
              },
              { id: "d", text: "$\\pi\\displaystyle\\int_a^b [f(x)]^2\\,dx$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution",
                statement: "$V=\\pi\\int_a^by^2\\,dx$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each slice is a disc of radius $y$, area $\\pi y^2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: ["Integrating $y$ rather than $y^2$."],
          },
        },
        {
          id: "aihl-u6-volumes-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The curve $x=e^y$ is used to define a region bounded by the curve, the $y$-axis and the lines $y=0$ and $y=2$.\n\nFind the area of the region, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 6.39, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area with respect to $y$",
                statement: "$A=\\int_c^dx\\,dy$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Integrate $x$ with respect to $y$ between the $y$-limits.",
                working: "A=\\int_0^2e^y\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working: "[e^y]_0^2=e^2-1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "6.39",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6.39",
            commonErrors: ["Using $x$-limits 0 to 2."],
          },
        },
        {
          id: "aihl-u6-volumes-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The region bounded by $y=e^x$, the $x$-axis, the $y$-axis and the line $x=1$ is rotated through $2\\pi$ about the $x$-axis.\n\nFind the volume of the solid, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Volume", answer: 10.0, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution",
                statement: "$V=\\pi\\int_a^by^2dx$.",
              },
            ],
            steps: [
              {
                reasoning: "Square the function.",
                working: "V=\\pi\\int_0^1(e^x)^2dx=\\pi\\int_0^1e^{2x}dx",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working:
                  "\\pi\\left[\\tfrac12e^{2x}\\right]_0^1=\\tfrac\\pi2(e^2-1)",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "10.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac\\pi2(e^2-1)=10.0$",
            commonErrors: [
              "Integrating $e^{2x}$ as $e^{2x}$ without the factor $\\frac12$.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**Volumes of spheres and caps.** The upper semicircle $y=\\sqrt{r^2-x^2}$ for $-r\\le x\\le r$ is rotated through $2\\pi$ about the $x$-axis to form a sphere of radius $r$. A spherical cap of height $h$ (with $0<h\\le r$) is the part of the sphere with $r-h\\le x\\le r$.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down an integral for the volume of the sphere, and simplify the integrand.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Hence show that the volume of the sphere is $\\dfrac43\\pi r^3$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "For $r=3$ and $h=1$, find the volume of the cap, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Show that, in general, the volume of the cap is $\\dfrac{\\pi h^2(3r-h)}{3}$.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "A bowl is a spherical cap of sphere radius 10 cm and height 4 cm. Find the volume of liquid it holds when full, in cm$^3$ to the nearest cm$^3$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution",
                statement: "$V=\\pi\\int y^2dx$.",
              },
              {
                kind: "property",
                name: "Symmetry",
                statement:
                  "The integrand $r^2-x^2$ is even, so $\\int_{-r}^r=2\\int_0^r$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Square the semicircle function.",
                working: "V=\\pi\\int_{-r}^{r}y^2\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Simplify the integrand.",
                working: "y^2=r^2-x^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Integrate.",
                working: "\\pi\\left[r^2x-\\tfrac{x^3}3\\right]_{-r}^{r}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Substitute the limits.",
                working:
                  "\\pi\\left[\\left(r^3-\\tfrac{r^3}3\\right)-\\left(-r^3+\\tfrac{r^3}3\\right)\\right]=\\pi\\left(\\tfrac{4r^3}{3}\\right)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "State (AG).",
                working: "V=\\tfrac43\\pi r^3",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Limits $2$ to $3$ with $r=3$.",
                working:
                  "\\pi\\int_2^3(9-x^2)\\,dx=\\pi\\left[9x-\\tfrac{x^3}3\\right]_2^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Evaluate: $(27-9)-(18-\\frac83)=\\frac83$, so $V=\\frac{8\\pi}3=8.38$.",
                working: "8.38",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Integrate from $r-h$ to $r$.",
                working: "V=\\pi\\left[r^2x-\\tfrac{x^3}3\\right]_{r-h}^{r}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Substitute and expand $(r-h)^3$: the lower value is $\\frac{2r^3}{3}-rh^2+\\frac{h^3}{3}$.",
                working:
                  "V=\\pi\\left[\\tfrac{2r^3}3-\\left(\\tfrac{2r^3}3-rh^2+\\tfrac{h^3}3\\right)\\right]",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Simplify (AG).",
                working:
                  "V=\\pi\\left(rh^2-\\tfrac{h^3}3\\right)=\\frac{\\pi h^2(3r-h)}3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Substitute $r=10$, $h=4$.",
                working: "V=\\frac{\\pi(16)(26)}{3}=\\frac{416\\pi}3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "435.6\\approx436\\ \\text{cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\pi\\int_{-r}^r(r^2-x^2)dx$ (b) shown (c) 8.38 (d) shown (e) 436 cm$^3$",
            commonErrors: [
              "Using limits $0$ to $h$ for the cap.",
              "Forgetting to square the semicircle function.",
            ],
            examinerNote: "Check (d) with (c): $\\pi(1)(9-1)/3=8\\pi/3$.",
          },
        },
        {
          id: "aihl-u6-volumes-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The region under $y=x^2$ from $x=0$ to $x=1$ is rotated through $2\\pi$ about the $x$-axis. Which expression gives the volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\pi\\displaystyle\\int_0^1 x^2\\,dx$" },
              { id: "b", text: "$\\pi\\displaystyle\\int_0^1 x^3\\,dx$" },
              { id: "c", text: "$\\pi\\displaystyle\\int_0^1 x^2\\,dx$" },
              { id: "d", text: "$\\pi\\displaystyle\\int_0^1 x^4\\,dx$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution",
                statement:
                  "$V=\\pi\\int_a^b y^2\\,dx$; here $y^2=(x^2)^2=x^4$.",
              },
            ],
            steps: [
              {
                reasoning: "Square the whole function $y=x^2$.",
                working: "y^2=x^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Write the integral.",
                working: "V=\\pi\\int_0^1 x^4\\,dx",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Squaring only part of the function and getting $x^3$ or keeping $x^2$.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A region is rotated through $2\\pi$ about the $y$-axis. The curve bounding the region is written as $x=g(y)$ between $y=c$ and $y=d$. Which expression gives the volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\pi\\displaystyle\\int_c^d g(y)\\,dy$" },
              { id: "b", text: "$\\pi\\displaystyle\\int_a^b [f(x)]^2\\,dx$" },
              { id: "c", text: "$\\pi\\displaystyle\\int_c^d [g(y)]^2\\,dy$" },
              { id: "d", text: "$2\\pi\\displaystyle\\int_c^d g(y)\\,dy$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution about $y$-axis",
                statement:
                  "$V=\\pi\\int_c^d x^2\\,dy=\\pi\\int_c^d[g(y)]^2dy$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each slice perpendicular to the $y$-axis is a disc of radius $x=g(y)$.",
                working: "V=\\pi\\int_c^d[g(y)]^2\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the result.",
                working: "\\pi\\int_c^d[g(y)]^2\\,dy",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Using $x$-limits or forgetting to square $g(y)$."],
          },
        },
        {
          id: "aihl-u6-volumes-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The curve $x=y^2$ together with the $y$-axis encloses a region between $y=0$ and $y=2$. Find the area of the region, giving your answer to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5.33$" },
              { id: "b", text: "$2.67$" },
              { id: "c", text: "$8.00$" },
              { id: "d", text: "$4.00$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area with respect to $y$",
                statement: "$A=\\int_c^d x\\,dy$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Integrate $x=y^2$ with respect to $y$ between 0 and 2.",
                working: "A=\\int_0^2 y^2\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\left[\\frac{y^3}{3}\\right]_0^2=\\frac83=2.67",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $2.67$",
            commonErrors: [
              "Integrating $y^2$ with respect to $x$ or using $x$-limits.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The region under $y=x$ from $x=0$ to $x=2$ is rotated through $2\\pi$ about the $x$-axis. Which value is the volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4\\pi$" },
              { id: "b", text: "$\\frac{16\\pi}{3}$" },
              { id: "c", text: "$8\\pi$" },
              { id: "d", text: "$\\frac{8\\pi}{3}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution",
                statement: "$V=\\pi\\int_0^2 y^2\\,dx=\\pi\\int_0^2 x^2\\,dx$.",
              },
            ],
            steps: [
              {
                reasoning: "Square $y=x$ to get $y^2=x^2$.",
                working: "V=\\pi\\int_0^2 x^2\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate: $\\pi\\left[\\frac{x^3}{3}\\right]_0^2=\\frac{8\\pi}{3}$.",
                working: "\\frac{8\\pi}{3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac{8\\pi}{3}$",
            commonErrors: [
              "Integrating $x$ instead of $x^2$ to get $2\\pi$ or $4\\pi$.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A region bounded by a curve $y=f(x)$ and the $y$-axis is to be rotated through $2\\pi$ about the $y$-axis. The curve can be written as $x=g(y)$. Which expression gives the volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\pi\\displaystyle\\int_a^b x f(x)\\,dx$" },
              { id: "b", text: "$\\pi\\displaystyle\\int_c^d [g(y)]^2\\,dy$" },
              { id: "c", text: "$\\pi\\displaystyle\\int_a^b f(x)\\,dx$" },
              { id: "d", text: "$\\pi\\displaystyle\\int_a^b [f(x)]^2\\,dx$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution about $y$-axis",
                statement:
                  "$V=\\pi\\int_c^d x^2\\,dy$; write $x$ as a function of $y$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rotation about the $y$-axis uses discs of radius $x$, so the integrand is $x^2$ and the variable of integration is $y$.",
                working: "V=\\pi\\int_c^d[g(y)]^2\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the result.",
                working: "\\pi\\int_c^d[g(y)]^2\\,dy",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Keeping $x$ as the variable of integration when rotating about the $y$-axis.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The region under $y=2x+1$ from $x=0$ to $x=1$ is rotated through $2\\pi$ about the $x$-axis. Find the volume, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Volume", answer: 13.6, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution",
                statement: "$V=\\pi\\int_a^b y^2\\,dx$.",
              },
            ],
            steps: [
              {
                reasoning: "Square the function and expand.",
                working: "V=\\pi\\int_0^1(2x+1)^2dx=\\pi\\int_0^1(4x^2+4x+1)dx",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working:
                  "\\pi\\left[\\frac{4x^3}{3}+2x^2+x\\right]_0^1=\\frac{13\\pi}{3}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "13.6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{13\\pi}{3}=13.6$",
            commonErrors: [
              "Expanding $(2x+1)^2$ as $4x^2+1$, forgetting the middle term.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The curve $x=\\sqrt{y}$ (equivalently $y=x^2$) together with the $y$-axis encloses a region between $y=0$ and $y=4$. Find the area of the region, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Area", answer: 5.33, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area with respect to $y$",
                statement: "$A=\\int_c^d x\\,dy$; here $x=\\sqrt y$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Integrate $x=\\sqrt y$ with respect to $y$ between 0 and 4.",
                working: "A=\\int_0^4 y^{1/2}\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working: "\\left[\\frac23 y^{3/2}\\right]_0^4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac23(8)=\\frac{16}{3}=5.33",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{16}{3}=5.33$",
            commonErrors: [
              "Squaring $\\sqrt y$ unnecessarily or using $x$-limits.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The region under $y=x^2$ from $x=0$ to $x=2$ is rotated through $2\\pi$ about the $y$-axis. Find the volume, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Volume", answer: 25.1, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution about $y$-axis",
                statement:
                  "$V=\\pi\\int_c^d x^2\\,dy$; write $x^2$ in terms of $y$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rotation about the $y$-axis requires $x^2$ as a function of $y$ with $y$-limits.",
                working: "V=\\pi\\int x^2\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "From $y=x^2$, $x^2=y$, and $x$ runs 0 to 2 so $y$ runs 0 to 4.",
                working: "V=\\pi\\int_0^4 y\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working: "\\pi\\left[\\frac{y^2}{2}\\right]_0^4=8\\pi",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "25.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8\\pi=25.1$",
            commonErrors: [
              "Using $x$-limits or forgetting that $x^2=y$ when changing variable.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The region under $y=\\dfrac{1}{x}$ from $x=1$ to $x=2$ is rotated through $2\\pi$ about the $x$-axis. Find the volume, giving your answer in terms of $\\pi$ and to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Volume", answer: 1.57, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of revolution",
                statement: "$V=\\pi\\int_a^b y^2\\,dx$; here $y^2=x^{-2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Square the function.",
                working: "V=\\pi\\int_1^2 x^{-2}\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate $x^{-2}$.",
                working: "\\pi\\left[-\\frac{1}{x}\\right]_1^2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate the brackets.",
                working: "\\pi\\left(-\\frac12+1\\right)=\\frac{\\pi}{2}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate numerically.",
                working: "1.57",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{\\pi}{2}=1.57$",
            commonErrors: ["Integrating $x^{-2}$ as $-2x^{-3}$ or $\\ln x$."],
          },
        },
        {
          id: "aihl-u6-volumes-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "The curves $y=x^2$ and $y=x$ intersect at $x=0$ and $x=1$, enclosing a region between them.",
          parts: [
            {
              label: "a",
              prompt: "Find the $x$-coordinates of the intersection points.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the area of the enclosed region, giving your answer to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "The region is rotated through $2\\pi$ about the $x$-axis. Find the volume of the solid, giving your answer to 3 significant figures.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area between curves",
                statement: "$A=\\int_a^b(\\text{upper}-\\text{lower})\\,dx$.",
              },
              {
                kind: "formula",
                name: "Volume of revolution",
                statement:
                  "$V=\\pi\\int_a^b(y_{\\text{outer}}^2-y_{\\text{inner}}^2)\\,dx$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Set the curves equal.",
                working: "x^2=x\\Rightarrow x=0,\\ 1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "On $[0,1]$, $y=x$ is above $y=x^2$.",
                working: "A=\\int_0^1(x-x^2)\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Integrate.",
                working:
                  "\\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1=\\frac12-\\frac13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\frac16=0.167",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Subtract the volume under $y=x^2$ from the volume under $y=x$.",
                working: "V=\\pi\\int_0^1\\left(x^2-x^4\\right)dx",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Integrate.",
                working:
                  "\\pi\\left[\\frac{x^3}{3}-\\frac{x^5}{5}\\right]_0^1=\\pi\\left(\\frac13-\\frac15\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "\\frac{2\\pi}{15}=0.419",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $x=0,1$ (b) $0.167$ (c) $0.419$",
            commonErrors: [
              "In (c) subtracting the functions before squaring: $(x-x^2)^2$ is wrong.",
            ],
            examinerNote:
              "In (c) the solid is a washer; equivalently subtract the inner solid's volume from the outer's.",
          },
        },
        {
          id: "aihl-u6-volumes-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "The region bounded by the curve $y=x^2$, the line $y=9$ and the $y$-axis is to be analysed.",
          parts: [
            {
              label: "a",
              prompt:
                "Write $x$ as a function of $y$ and state the range of $y$-values for the region.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the area of the region, giving your answer to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "The region is rotated through $2\\pi$ about the $y$-axis. Find the volume, giving your answer to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area with respect to $y$",
                statement: "$A=\\int_c^d x\\,dy$.",
              },
              {
                kind: "formula",
                name: "Volume of revolution about $y$-axis",
                statement: "$V=\\pi\\int_c^d x^2\\,dy$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Take the positive root since the region is to the right of the $y$-axis; $y$ runs from 0 to 9.",
                working: "x=\\sqrt y,\\quad 0\\le y\\le9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Integrate $x$ with respect to $y$.",
                working: "A=\\int_0^9 y^{1/2}\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Integrate.",
                working: "\\left[\\frac23y^{3/2}\\right]_0^9=\\frac23(27)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "18.0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "For rotation about the $y$-axis, $x^2=y$.",
                working: "V=\\pi\\int_0^9 y\\,dy",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Evaluate: $\\pi\\left[\\frac{y^2}{2}\\right]_0^9=\\frac{81\\pi}{2}=127$.",
                working: "127",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $x=\\sqrt y$, $0\\le y\\le9$ (b) $18.0$ (c) $127$",
            commonErrors: [
              "Using $x$-limits 0 to 3 instead of $y$-limits 0 to 9.",
              "Forgetting that $x^2=y$ for the volume.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 10,
          stem: "**Two parabolas.** The curves $y=x^2$ and $y=2x$ intersect at $x=0$ and $x=2$, enclosing a region $R$.",
          parts: [
            {
              label: "a",
              prompt: "Find the $x$-coordinates of the intersection points.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the area of $R$, giving your answer to 3 significant figures.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "The region $R$ is rotated through $2\\pi$ about the $x$-axis. Find the volume of the solid, giving your answer to 3 significant figures.",
              marks: 4,
            },
            {
              label: "d",
              prompt:
                "A cylinder of radius 2 and height 2 has volume $8\\pi$. Explain, with a reason, why the volume in part (c) is smaller than this.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area between curves",
                statement: "$A=\\int_a^b(\\text{upper}-\\text{lower})\\,dx$.",
              },
              {
                kind: "formula",
                name: "Volume of revolution",
                statement:
                  "Subtract the inner solid's volume from the outer solid's.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Set the curves equal.",
                working: "x^2=2x\\Rightarrow x=0,\\ 2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "On $[0,2]$, $y=2x$ is above $y=x^2$.",
                working: "A=\\int_0^2(2x-x^2)\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Integrate.",
                working: "\\left[x^2-\\frac{x^3}{3}\\right]_0^2=4-\\frac83",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\frac43=1.33",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The outer curve is $y=2x$ and the inner is $y=x^2$; subtract the squares before integrating.",
                working:
                  "V=\\pi\\int_0^2\\left((2x)^2-(x^2)^2\\right)dx=\\pi\\int_0^2(4x^2-x^4)dx",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Integrate.",
                working:
                  "\\pi\\left[\\frac{4x^3}{3}-\\frac{x^5}{5}\\right]_0^2=\\pi\\left(\\frac{32}{3}-\\frac{32}{5}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Simplify.",
                working: "\\frac{64\\pi}{15}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Evaluate to 3 significant figures.",
                working: "13.4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The cylinder of radius 2 contains the solid: every cross-section of $R$ at height $y$ has radius at most 2, so the revolved solid fits inside the cylinder.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Therefore its volume is less than $8\\pi\\approx25.1$.",
                working: "13.4<25.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $x=0,2$ (b) $1.33$ (c) $13.4$ (d) the solid lies inside the cylinder",
            commonErrors: [
              "In (c) computing $\\pi\\int(2x-x^2)^2dx$, which gives the wrong solid.",
              "In (d) comparing volumes without a geometric reason.",
            ],
            examinerNote:
              "Check (c): $\\frac{32}{3}-\\frac{32}{5}=\\frac{160-96}{15}=\\frac{64}{15}$, so $V=\\frac{64\\pi}{15}\\approx13.40$.",
          },
        },
        {
          id: "aihl-u6-volumes-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The graph shows the curve $y=x^2$. The region bounded by the curve, the $x$-axis and the line $x=1$ is rotated through $2\\pi$ about the $x$-axis. Find the volume of the solid formed, giving your answer to 3 significant figures.",
          figure: {
            kind: "graph",
            x: [-0.5, 1.5],
            y: [0, 1.6],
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
              { at: [1, 0], label: "$x=1$" },
              { at: [0, 0], label: "O" },
            ],
            caption:
              "The region under $y=x^2$ from $x=0$ to $x=1$ is rotated about the $x$-axis.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$V$", answer: 0.628, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume about the $x$-axis",
                statement: "$V=\\pi\\int_a^b y^2\\,dx$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Write the volume integral with $y^2=(x^2)^2=x^4$ and limits $0$ to $1$.",
                working: "V=\\pi\\int_0^1 x^4\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integrate.",
                working:
                  "V=\\pi\\left[\\frac{x^5}{5}\\right]_0^1=\\frac{\\pi}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate to 3 significant figures.",
                working: "V=\\frac{\\pi}{5}\\approx0.628",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the volume.",
                working: "0.628",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$V=\\frac{\\pi}{5}\\approx0.628$",
            commonErrors: [
              "Squaring only part of $y$ — must use $y^2=x^4$.",
              "Using $\\pi\\int y\\,dx$ (the area formula) instead of $y^2$.",
            ],
          },
        },
        {
          id: "aihl-u6-volumes-q18",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 6,
          stem: "The diagram shows the triangular region bounded by $y=x$, the $x$-axis, the $y$-axis and the line $x=2$. The region is rotated through $2\\pi$ about the $y$-axis.\n\n(a) Write down an integral for the volume $V$ of the solid formed.\n\n(b) Hence find $V$, giving your answer in terms of $\\pi$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 4], y: [-1, 4] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "segment",
                from: [0, 0],
                to: [2, 2],
                label: "y = x",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [2, 0],
                dashed: true,
              },
              {
                t: "segment",
                from: [2, 0],
                to: [2, 2],
                dashed: true,
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [2, 0],
                  [2, 2],
                ],
                fill: "rgba(59,130,246,0.25)",
                label: "region",
                labelAt: [1, 0.5],
              },
              { t: "label", at: [2.6, 0], text: "x = 2", offset: [0, -0.7] },
            ],
            caption:
              "The region is rotated about the $y$-axis (the vertical axis).",
          },
          response: { type: "open" },
          parts: [
            { label: "a", prompt: "Write down an integral for $V$.", marks: 2 },
            {
              label: "b",
              prompt: "Evaluate $V$ in terms of $\\pi$.",
              marks: 4,
            },
          ],
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume about the $y$-axis",
                statement: "$V=\\pi\\int_c^d x^2\\,dy$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "On the curve $y=x$ we have $x=y$; use $y$-limits $0$ to $2$.",
                working: "x=y,\\quad 0\\le y\\le2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Write the integral.",
                working: "V=\\pi\\int_0^2 y^2\\,dy",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Integrate.",
                working: "V=\\pi\\left[\\frac{y^3}{3}\\right]_0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate the bracket.",
                working: "\\frac{8}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Include the factor $\\pi$.",
                working: "V=\\frac{8\\pi}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the answer.",
                working: "\\frac{8\\pi}{3}\\approx8.38",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$V=\\frac{8\\pi}{3}\\approx8.38$",
            commonErrors: [
              "Using $\\pi\\int x^2\\,dx$ (about the $x$-axis formula) instead of switching to $y$-limits.",
              "Squaring $x$ but keeping $x$-limits without rewriting $x^2$ in terms of $y$.",
            ],
          },
        },
      ],
    },
  ],
};
