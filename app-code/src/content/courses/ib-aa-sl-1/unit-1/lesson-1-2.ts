import type { Lesson } from "../../../types.ts";
import { graphFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson12: Lesson = {
  id: "aasl-u1-lesson-1-2",
  code: "1-2",
  title: "Exponents, Logarithms and Finance",
  goal: "I CAN use laws of exponents and logarithms to solve equations, and model compound interest and depreciation.",
  standards: ["SL 1.4", "SL 1.5", "SL 1.7"],
  vocabulary: [
    {
      term: "Logarithm",
      definition: "$\\log_a x=y$ means $a^y=x$, for $a>0$, $a\\ne1$, $x>0$.",
    },
    {
      term: "Natural logarithm",
      definition: "The logarithm to base $e$, written $\\ln x$.",
    },
    {
      term: "Change of base",
      definition: "The rule $\\log_a x=\\frac{\\log_b x}{\\log_b a}$.",
    },
    {
      term: "Compound interest",
      definition:
        "Interest calculated on the original amount and on previously earned interest.",
    },
    {
      term: "Depreciation",
      definition:
        "A decrease in value over time, modelled with a repeated percentage decrease.",
    },
    {
      term: "Nominal annual rate",
      definition:
        "The yearly rate $r\\%$ quoted before dividing among $k$ compounding periods per year.",
    },
  ],
  concepts: [
    {
      id: "aasl-u1-logs",
      title: "Laws of exponents and logarithms",
      skill:
        "Apply the laws of exponents and logs, change of base, and solve exponential and logarithmic equations.",
      lesson: {
        sections: [
          {
            heading: "The laws",
            body: "For $a>0$: $a^m a^n=a^{m+n}$, $\\frac{a^m}{a^n}=a^{m-n}$, $(a^m)^n=a^{mn}$. For logarithms: $\\log_a xy=\\log_a x+\\log_a y$, $\\log_a\\frac xy=\\log_a x-\\log_a y$, $\\log_a x^m=m\\log_a x$, and $\\log_a a^x=x=a^{\\log_a x}$.",
          },
          {
            heading: "Solving equations",
            body: "To solve an exponential equation, either write both sides with the same base, or take logarithms: $a^x=b\\Rightarrow x=\\frac{\\ln b}{\\ln a}$. Equations that are quadratic in $a^x$ are solved by substituting $u=a^x$ and remembering $u>0$. When solving logarithmic equations, combine logs, convert to exponential form, and always reject solutions that make a log argument non-positive.",
          },
        ],
        keyFormulas: [
          {
            name: "Product and quotient",
            statement:
              "$\\log_a xy=\\log_a x+\\log_a y,\\quad \\log_a\\frac xy=\\log_a x-\\log_a y$",
          },
          { name: "Power law", statement: "$\\log_a x^m=m\\log_a x$" },
          {
            name: "Change of base",
            statement: "$\\log_a x=\\frac{\\log_b x}{\\log_b a}$",
          },
        ],
        workedExample: {
          problem: "Solve $4^x=8$.",
          solution: "Write $2^{2x}=2^3$, so $2x=3$ and $x=\\frac32$.",
          figure: graphFigure({
            x: [-0.5, 2.5],
            y: [-1, 17],
            series: [
              {
                kind: "points",
                points: [
                  [0, 1],
                  [0.5, 2],
                  [1, 4],
                  [1.5, 8],
                  [2, 16],
                ],
                label: "$y=4^x$",
              },
              {
                kind: "points",
                points: [
                  [-0.5, 8],
                  [2.5, 8],
                ],
                label: "$y=8$",
                dashed: true,
              },
            ],
            caption:
              "The graphs of $y=4^x$ and $y=8$ intersect at $x=\\frac32$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u1-logs-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Find the exact value of $\\log_2 32-\\log_2 4$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3$" },
              { id: "b", text: "$\\frac52$" },
              { id: "c", text: "$8$" },
              { id: "d", text: "$\\log_2 28$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Quotient law",
                statement: "$\\log_a x-\\log_a y=\\log_a\\frac xy$",
              },
            ],
            steps: [
              {
                reasoning: "Evaluate each logarithm: $2^5=32$ and $2^2=4$.",
                working: "5-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $3$",
            commonErrors: [
              "Subtracting the arguments: $\\log_2(32-4)=\\log_2 28$.",
              "Dividing the logs: $\\frac52$.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $9^x=27^{x-1}$.",
          response: { type: "numeric", parts: [{ label: "$x$", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power of a power",
                statement: "$(a^m)^n=a^{mn}$",
              },
            ],
            steps: [
              {
                reasoning: "Write both sides as powers of $3$.",
                working: "3^{2x}=3^{3(x-1)}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equate the exponents.",
                working: "2x=3x-3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Solve.", working: "x=3", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x=3$",
            commonErrors: [
              "Writing $27^{x-1}=3^{3x-1}$ (not multiplying the bracket).",
              "Dividing the bases rather than rewriting to a common base.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Solve $\\log_2(x+1)+\\log_2(x-1)=3$.",
          response: { type: "numeric", parts: [{ label: "$x$", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Product law",
                statement: "$\\log_a x+\\log_a y=\\log_a xy$",
              },
              {
                kind: "definition",
                name: "Logarithm",
                statement: "$\\log_a x=y\\Leftrightarrow a^y=x$, with $x>0$.",
              },
            ],
            steps: [
              {
                reasoning: "Combine the logarithms.",
                working: "\\log_2\\left((x+1)(x-1)\\right)=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to exponential form.",
                working: "x^2-1=2^3=8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve the quadratic.",
                working: "x^2=9\\Rightarrow x=\\pm3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$x=-3$ makes $\\log_2(x-1)$ undefined, since the argument must be positive.",
                working: "x=3",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$x=3$",
            commonErrors: ["Giving both $\\pm3$ without checking the domain."],
          },
        },
        {
          id: "aasl-u1-logs-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 11,
          stem: "Consider the equation $3^{2x}-4(3^x)-45=0$.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that, with $u=3^x$, the equation can be written as $u^2-4u-45=0$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Hence find the exact solution of the equation for $x$, justifying why there is only one.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Solve $3^x=20$. Give your answer correct to 3 significant figures.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Hence, or otherwise, find $\\log_9 20$ to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power of a power",
                statement: "$3^{2x}=(3^x)^2$",
              },
              {
                kind: "formula",
                name: "Change of base",
                statement: "$\\log_a x=\\frac{\\ln x}{\\ln a}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rewrite $3^{2x}$ using the power law.",
                working: "3^{2x}=(3^x)^2=u^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Substitute into the equation (AG).",
                working: "u^2-4u-45=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Factorise the quadratic.",
                working: "(u-9)(u+5)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Roots in $u$.",
                working: "u=9\\ \\text{or}\\ u=-5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$3^x>0$ for all real $x$, so $u=-5$ is rejected.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Solve $3^x=9$.",
                working: "x=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Take logarithms of both sides.",
                working: "x=\\log_3 20=\\frac{\\ln20}{\\ln3}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "x=\\frac{2.9957}{1.0986}=2.7268",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Round to 3 s.f.",
                working: "x=2.73",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Use change of base: $\\log_9 20=\\frac{\\log_3 20}{\\log_3 9}=\\frac{\\log_3 20}{2}$.",
                working: "\\log_9 20=\\frac{2.7268}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate to 3 s.f.",
                working: "=1.36",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shown (b) $x=2$ (c) $x=2.73$ (d) $1.36$",
            commonErrors: [
              "Not rejecting $u=-5$.",
              "Writing $3^{2x}=2\\times3^x$.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $\\log_3 81$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3^4$" },
              { id: "b", text: "$4$" },
              { id: "c", text: "$27$" },
              { id: "d", text: "$\\frac13$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Logarithm",
                statement: "$\\log_a x=y\\Leftrightarrow a^y=x$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the power of $3$ equal to $81$: $3^4=81$.",
                working: "3^4=81",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the logarithm.",
                working: "\\log_3 81=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $4$",
            commonErrors: ["Answering $81$ or $3^4$ instead of the exponent."],
          },
        },
        {
          id: "aasl-u1-logs-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $\\log_4 8$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac32$" },
              { id: "b", text: "$2$" },
              { id: "c", text: "$\\frac12$" },
              { id: "d", text: "$\\frac23$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Change of base",
                statement: "$\\log_a x=\\frac{\\log_b x}{\\log_b a}$",
              },
            ],
            steps: [
              {
                reasoning: "Write both as powers of $2$: $4=2^2$, $8=2^3$.",
                working: "\\log_4 8=\\frac{3}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                working: "\\log_4 8=\\frac32",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac32$",
            commonErrors: [
              "Writing $\\frac{\\log 8}{\\log 4}=\\frac{8}{4}=2$.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Solve $5^x=125$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5$" },
              { id: "b", text: "$\\log_5 125$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$\\frac{125}{5}=25$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power of a power",
                statement: "$5^x=5^y\\Rightarrow x=y$",
              },
            ],
            steps: [
              {
                reasoning: "Write $125$ as a power of $5$.",
                working: "125=5^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equate the exponents.",
                working: "x=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $x=3$",
            commonErrors: [
              "Dividing $125$ by $5$ instead of equating exponents.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $2^{x+1}=32$.",
          response: { type: "numeric", parts: [{ label: "$x$", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power of a power",
                statement: "$2^{x+1}=2^y\\Rightarrow x+1=y$",
              },
            ],
            steps: [
              {
                reasoning: "Write $32$ as a power of $2$.",
                working: "32=2^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equate the exponents.",
                working: "x+1=5",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Solve.", working: "x=4", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x=4$",
            commonErrors: [
              "Writing $2^{x+1}=2^5$ as $x+1=5$ correctly but then giving $x=5$.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $3^{2x}=81$.",
          response: { type: "numeric", parts: [{ label: "$x$", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power of a power",
                statement: "$(a^m)^n=a^{mn}$",
              },
            ],
            steps: [
              {
                reasoning: "Write $81$ as a power of $3$.",
                working: "81=3^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equate the exponents.",
                working: "2x=4",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Solve.", working: "x=2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x=2$",
            commonErrors: ["Writing $3^{2x}=3^4$ as $2x=4$ then giving $x=4$."],
          },
        },
        {
          id: "aasl-u1-logs-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Solve $\\log_2 x+\\log_2(x-2)=3$.",
          response: { type: "numeric", parts: [{ label: "$x$", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Product law",
                statement: "$\\log_a x+\\log_a y=\\log_a xy$",
              },
              {
                kind: "definition",
                name: "Logarithm",
                statement: "$\\log_a x=y\\Leftrightarrow a^y=x$, with $x>0$.",
              },
            ],
            steps: [
              {
                reasoning: "Combine the logarithms.",
                working: "\\log_2\\left(x(x-2)\\right)=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to exponential form.",
                working: "x^2-2x=8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve the quadratic.",
                working: "x^2-2x-8=0\\Rightarrow (x-4)(x+2)=0",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$x=-2$ makes $\\log_2 x$ undefined.",
                working: "x=4",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$x=4$",
            commonErrors: ["Accepting $x=-2$ without checking the domain."],
          },
        },
        {
          id: "aasl-u1-logs-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $\\ln(e^3)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$e^3$" },
              { id: "b", text: "$1$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$\\frac{1}{3}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Inverse property",
                statement: "$\\log_a a^x=x$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the inverse property with base $e$.",
                working: "\\ln(e^3)=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $3$",
            commonErrors: ["Answering $e^3$ or $3e$."],
          },
        },
        {
          id: "aasl-u1-logs-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Evaluate $\\log_{10}1000-\\log_{10}10$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3$" },
              { id: "b", text: "$\\log_{10}990$" },
              { id: "c", text: "$1$" },
              { id: "d", text: "$2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Quotient law",
                statement: "$\\log_a x-\\log_a y=\\log_a\\frac xy$",
              },
            ],
            steps: [
              {
                reasoning: "Evaluate each logarithm.",
                working: "3-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract.",
                working: "=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $2$",
            commonErrors: ["Subtracting the arguments to get $\\log_{10}990$."],
          },
        },
        {
          id: "aasl-u1-logs-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $e^x=15$, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$x$", answer: 2.708, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$e^x=y\\Rightarrow x=\\ln y$.",
              },
            ],
            steps: [
              {
                reasoning: "Take natural logarithms of both sides.",
                working: "x=\\ln15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "x=2.70805",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to 3 s.f.",
                working: "x=2.71",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=2.71$",
            commonErrors: [
              "Writing $x=\\frac{e}{15}$ or dividing instead of taking logs.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $2^x=100$, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$x$", answer: 6.644, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Change of base",
                statement: "$\\log_2 100=\\frac{\\ln100}{\\ln2}$",
              },
            ],
            steps: [
              {
                reasoning: "Take logarithms of both sides.",
                working: "x=\\log_2 100=\\frac{\\ln100}{\\ln2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "x=\\frac{4.6052}{0.6931}=6.6439",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to 3 s.f.",
                working: "x=6.64",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=6.64$",
            commonErrors: ["Writing $x=\\frac{100}{2}=50$."],
          },
        },
        {
          id: "aasl-u1-logs-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Consider the equation $4^x-5(2^x)+6=0$.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that, with $u=2^x$, the equation becomes $u^2-5u+6=0$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Solve the equation for $x$, justifying why both solutions are valid.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Find $x$ for which $2^x=10$, giving your answer to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power of a power",
                statement: "$4^x=(2^x)^2=u^2$",
              },
              {
                kind: "definition",
                name: "Logarithm",
                statement: "$\\log_a x=y\\Leftrightarrow a^y=x$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rewrite $4^x$ and $2^x$ in terms of $u$.",
                working: "4^x=(2^x)^2=u^2,\\ 2^x=u",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Substitute (AG).",
                working: "u^2-5u+6=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Factorise.",
                working: "(u-2)(u-3)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Roots in $u$.",
                working: "u=2\\ \\text{or}\\ u=3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Both are positive, and $2^x>0$, so both are valid.",
                working: "u>0\\ \\text{for both}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Solve each equation.",
                working:
                  "2^x=2\\Rightarrow x=1;\\ 2^x=3\\Rightarrow x=\\log_2 3\\approx1.58",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Take logarithms.",
                working: "x=\\log_2 10=\\frac{\\ln10}{\\ln2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate to 3 s.f.",
                working: "x=3.32",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shown (b) $x=1$ or $x=1.58$ (c) $x=3.32$",
            commonErrors: [
              "Rejecting $u=3$ as impossible.",
              "Writing $4^x=4(2^x)$ instead of $(2^x)^2$.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "Solve the simultaneous equations involving logarithms and exponents.",
          parts: [
            {
              label: "a",
              prompt: "Solve $\\log_3(x+2)-\\log_3(x-1)=2$.",
              marks: 4,
            },
            { label: "b", prompt: "Solve $9^x=3^{x+4}$.", marks: 2 },
            {
              label: "c",
              prompt:
                "Solve $\\log_2(x+3)+\\log_2(x-3)=\\log_2 16$, justifying any rejected solutions.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Quotient law",
                statement: "$\\log_a x-\\log_a y=\\log_a\\frac xy$",
              },
              {
                kind: "definition",
                name: "Logarithm",
                statement:
                  "$\\log_a x=y\\Leftrightarrow a^y=x$, with positive arguments.",
              },
              {
                kind: "law",
                name: "Power of a power",
                statement: "$(a^m)^n=a^{mn}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Combine the logarithms using the quotient law.",
                working: "\\log_3\\frac{x+2}{x-1}=2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Convert to exponential form.",
                working: "\\frac{x+2}{x-1}=9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve the linear equation.",
                working: "x+2=9x-9\\Rightarrow x=\\frac{11}{8}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Check the domain: both arguments must be positive, so $x>1$; $\\frac{11}{8}=1.375>1$ is valid.",
                working: "x=\\frac{11}{8}\\ \\checkmark",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Write both sides as powers of $3$.",
                working: "3^{2x}=3^{x+4}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Equate exponents and solve.",
                working: "2x=x+4\\Rightarrow x=4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Combine the logarithms.",
                working: "\\log_2\\left(x^2-9\\right)=\\log_2 16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Equate arguments.",
                working: "x^2-9=16\\Rightarrow x^2=25\\Rightarrow x=\\pm5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$x=-5$ makes $\\log_2(x-3)$ undefined.",
                working: "x=5",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) $x=\\frac{11}{8}$ (b) $x=4$ (c) $x=5$",
            commonErrors: [
              "In (a) giving $x=\\frac{11}{8}$ but not checking $x>1$.",
              "In (c) accepting $x=-5$.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph shows $y=2^x$ and the horizontal line $y=k$. The two graphs intersect at the point with $x$-coordinate $5$. Find $k$.",
          figure: graphFigure({
            x: [-1, 6],
            y: [0, 40],
            series: [
              {
                kind: "points",
                points: [
                  [0, 1],
                  [1, 2],
                  [2, 4],
                  [3, 8],
                  [4, 16],
                  [5, 32],
                ],
                label: "$y=2^x$",
              },
              {
                kind: "points",
                points: [
                  [-1, 32],
                  [6, 32],
                ],
                label: "$y=k$",
                dashed: true,
              },
            ],
            caption: "The intersection occurs at $x=5$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$16$" },
              { id: "b", text: "$5$" },
              { id: "c", text: "$32$" },
              { id: "d", text: "$64$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Logarithm",
                statement: "$\\log_a x=y$ means $a^y=x$; here $k=2^5$.",
              },
            ],
            steps: [
              {
                reasoning: "At the intersection, $k=2^5$.",
                working: "k=2^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "k=32",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $k=32$",
            commonErrors: [
              "Answering $5$ — that is the $x$-coordinate, not the $y$-value.",
            ],
          },
        },
        {
          id: "aasl-u1-logs-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The table shows values of $y=\\log_2 x$ for selected $x$. Find (a) the value of $x$ for which $\\log_2 x=4.5$, (b) the exact value of $\\log_2\\frac{32}{\\sqrt2}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Values of $\\log_2 x$",
                columns: ["$x$", "$\\log_2 x$"],
                rows: [
                  ["1", "0"],
                  ["2", "1"],
                  ["4", "2"],
                  ["8", "3"],
                  ["16", "4"],
                  ["32", "5"],
                ],
              },
            ],
            caption: "Doubling $x$ adds $1$ to $\\log_2 x$.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $x$", answer: 22.6274, tolerance: 0.001 },
              { label: "(b) $\\log_2\\frac{32}{\\sqrt2}$", answer: 4.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Logarithm",
                statement: "$\\log_2 x=y\\iff x=2^y$",
              },
              {
                kind: "law",
                name: "Quotient law",
                statement: "$\\log_a\\frac xy=\\log_a x-\\log_a y$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Write $x=2^{4.5}$ and evaluate with a GDC.",
                working: "x=2^{4.5}=22.6274\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Give the answer to at least 3 s.f.",
                working: "x\\approx22.6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the quotient law and the power law.",
                working: "\\log_2 32-\\log_2\\sqrt2=5-\\tfrac12\\log_2 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $x=2^{4.5}\\approx22.6$ (b) $4.5$",
            commonErrors: [
              "Writing $x=4.5^2$ instead of $2^{4.5}$.",
              "In (b) giving $\\log_2 32-\\log_2 2=5-1=4$.",
            ],
          },
        },
      ],
    },
    {
      id: "aasl-u1-finance",
      title: "Compound interest and depreciation",
      skill:
        "Use $FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$ for growth and decay, and solve for the number of periods.",
      lesson: {
        sections: [
          {
            heading: "The compound interest formula",
            body: "An amount $PV$ invested at a nominal annual rate of $r\\%$, compounded $k$ times per year for $n$ years, grows to $FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$. Depreciation uses a negative rate: a value falling by $12\\%$ per year is multiplied by $0.88$ each year.",
          },
          {
            heading: "Finding time",
            body: "To find how long it takes for a target to be reached, form an inequality such as $1.05^n>2$ and use logarithms (or a GDC table). Because $n$ counts whole periods, round up when asked how long until a value is exceeded. Compare different compounding frequencies by comparing final values over the same time.",
          },
        ],
        keyFormulas: [
          {
            name: "Compound interest",
            statement: "$FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$",
          },
        ],
        workedExample: {
          problem:
            "$\\$1000$ is invested at $10\\%$ per year compounded annually. Find its value after $2$ years.",
          solution: "$FV=1000(1.1)^2=1000\\times1.21=\\$1210$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Value of the investment",
                columns: ["Year", "Value ($\\$$)"],
                rows: [
                  ["0", "1000"],
                  ["1", "1100"],
                  ["2", "1210"],
                ],
              },
            ],
            caption: "Each year the value is multiplied by $1.1$.",
          },
        },
      },
      questions: [
        {
          id: "aasl-u1-finance-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$\\$1000$ is invested at $10\\%$ per annum, compounded annually. Find the value of the investment after $2$ years.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\$1331$" },
              { id: "b", text: "$\\$1200$" },
              { id: "c", text: "$\\$1100$" },
              { id: "d", text: "$\\$1210$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV(1+\\frac{r}{100})^n$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by $1.1$ for each of the two years.",
                working: "FV=1000(1.1)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "FV=1210",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\$1210$",
            commonErrors: [
              "Using simple interest: $\\$1200$.",
              "Using three years: $\\$1331$.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "$\\$8000$ is invested at a nominal annual rate of $3.5\\%$, compounded quarterly. Find the value of the investment after $6$ years, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Value ($\\$$)", answer: 9860, tolerance: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $k=4$, $n=6$, $r=3.5$.",
                working: "FV=8000\\left(1+\\frac{3.5}{400}\\right)^{24}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate with a GDC.",
                working: "FV=9860.4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to 3 s.f.",
                working: "FV=\\$9860",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\$9860$",
            commonErrors: [
              "Using $n=6$ as the exponent instead of $kn=24$.",
              "Using $\\frac{3.5}{100}$ in each quarter.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A car bought for $\\$24\\,000$ depreciates by $12\\%$ each year. (a) Find its value after $5$ years, to the nearest dollar. (b) Find the number of complete years after which its value first falls below $\\$6000$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Value ($\\$$)", answer: 12666, tolerance: 1 },
              { label: "(b) Years", answer: 11 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage decrease",
                statement: "A $12\\%$ decrease multiplies by $0.88$.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by $0.88$ five times.",
                working: "V=24000(0.88)^5=12665.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round to the nearest dollar.",
                working: "V=\\$12\\,666",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Form the inequality $24000(0.88)^n<6000$, i.e. $0.88^n<0.25$, and solve using logs or GDC.",
                working: "n>\\frac{\\ln0.25}{\\ln0.88}=10.84",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round up to a whole number of years.",
                working: "n=11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\$12\\,666$ (b) $11$ years",
            commonErrors: [
              "Multiplying by $0.12$ instead of $0.88$.",
              "Dividing by $\\ln0.88$ in the wrong order or rounding down to $10$.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "Mia invests $\\$6000$ in account A, which pays $5\\%$ per annum compounded annually.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the value of her investment after $8$ years, to the nearest dollar.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the least number of complete years for the investment to more than double in value.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Account B pays a nominal annual rate of $4.8\\%$ compounded monthly. Find the value of $\\$6000$ in account B after $8$ years, and hence state, with justification, which account gives the greater value.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the formula with $k=1$, $n=8$.",
                working: "FV=6000(1.05)^8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "FV=8864.7\\approx\\$8865",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set up $6000(1.05)^n>12000$, i.e. $1.05^n>2$.",
                working: "1.05^n>2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve using logs.",
                working: "n>\\frac{\\ln2}{\\ln1.05}=14.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Round up.",
                working: "n=15",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Use $k=12$, $n=8$, so $kn=96$ and rate per month $0.4\\%$.",
                working: "FV=6000\\left(1+\\frac{4.8}{1200}\\right)^{96}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "FV=8802.1\\approx\\$8802",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Compare the values.",
                working: "8865>8802",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude: account A gives the greater value.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $\\$8865$ (b) $15$ years (c) B: $\\$8802$; account A is greater",
            commonErrors: [
              "Rounding the number of years down to $14$ so the value has not yet doubled.",
              "Using $4.8\\%$ per month.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$\\$2000$ is invested at $5\\%$ per annum, compounded annually. Find the value after $3$ years.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\$2300$" },
              { id: "b", text: "$\\$2315$" },
              { id: "c", text: "$\\$2100$" },
              { id: "d", text: "$\\$2621$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV(1+\\frac{r}{100})^n$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by $1.05$ three times.",
                working: "FV=2000(1.05)^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "FV=2315.25\\approx\\$2315",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\$2315$",
            commonErrors: [
              "Using simple interest to get $\\$2300$.",
              "Using the wrong number of years.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A machine worth $\\$5000$ depreciates by $10\\%$ each year. Find its value after $2$ years.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\$4500$" },
              { id: "b", text: "$\\$4950$" },
              { id: "c", text: "$\\$4050$" },
              { id: "d", text: "$\\$4000$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage decrease",
                statement: "A $10\\%$ decrease multiplies by $0.9$.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by $0.9$ twice.",
                working: "V=5000(0.9)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V=4050",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\$4050$",
            commonErrors: [
              "Subtracting $10\\%$ of the original twice: $\\$4000$.",
              "Multiplying by $0.1$ instead of $0.9$.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$\\$500$ is invested at a nominal annual rate of $8\\%$, compounded quarterly. Find the value after $1$ year.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\$500.80$" },
              { id: "b", text: "$\\$541$" },
              { id: "c", text: "$\\$540$" },
              { id: "d", text: "$\\$580$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$",
              },
            ],
            steps: [
              {
                reasoning: "Use $k=4$, $n=1$, so $4$ periods at $2\\%$ each.",
                working: "FV=500(1.02)^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "FV=541.2\\approx\\$541",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\$541$",
            commonErrors: [
              "Using $8\\%$ per quarter to get $\\$580$.",
              "Using simple interest $500(1.08)=540$.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "$\\$12\\,000$ is invested at a nominal annual rate of $4\\%$, compounded monthly. Find the value of the investment after $5$ years, to the nearest dollar.",
          response: {
            type: "numeric",
            parts: [{ label: "Value ($\\$$)", answer: 14652, tolerance: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $k=12$, $n=5$, $kn=60$.",
                working: "FV=12000\\left(1+\\frac{4}{1200}\\right)^{60}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate with a GDC.",
                working: "FV=14652.4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to the nearest dollar.",
                working: "FV=\\$14\\,652",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\$14\\,652$",
            commonErrors: [
              "Using $n=5$ as the exponent instead of $60$.",
              "Using $\\frac{4}{100}$ per month.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "An investment grows at $6\\%$ per annum, compounded annually. Find the number of complete years needed for the investment to double in value.",
          response: {
            type: "numeric",
            parts: [{ label: "Years", answer: 12 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$1.06^n>2$ for doubling.",
              },
            ],
            steps: [
              {
                reasoning: "Set up the inequality.",
                working: "1.06^n>2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve using logs or a GDC.",
                working: "n>\\frac{\\ln2}{\\ln1.06}=11.9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round up to a whole number of years.",
                working: "n=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12$ years",
            commonErrors: [
              "Rounding down to $11$, when the value has not yet doubled.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A car bought for $\\$20\\,000$ depreciates by $15\\%$ per year. Find its value after $4$ years, to the nearest dollar.",
          response: {
            type: "numeric",
            parts: [{ label: "Value ($\\$$)", answer: 10440, tolerance: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage decrease",
                statement: "A $15\\%$ decrease multiplies by $0.85$.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by $0.85$ four times.",
                working: "V=20000(0.85)^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V=20000\\times0.52200625=10440.1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to the nearest dollar.",
                working: "V=\\$10\\,440",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\$10\\,440$",
            commonErrors: [
              "Multiplying by $0.15$ instead of $0.85$.",
              "Subtracting $15\\%$ of the original each year (simple depreciation).",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A bank advertises a nominal annual rate of $12\\%$ compounded monthly. What is the interest rate charged each month?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6\\%$" },
              { id: "b", text: "$0.12\\%$" },
              { id: "c", text: "$1\\%$" },
              { id: "d", text: "$12\\%$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nominal annual rate",
                statement:
                  "Divide the annual rate by the number of compounding periods per year.",
              },
            ],
            steps: [
              {
                reasoning: "Divide $12\\%$ by $12$ months.",
                working: "\\frac{12}{12}=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the monthly rate.",
                working: "1\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $1\\%$",
            commonErrors: ["Using $12\\%$ each month."],
          },
        },
        {
          id: "aasl-u1-finance-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "$\\$5000$ is invested at $4\\%$ per annum, compounded annually. Find the value after $3$ years.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\$5600$" },
              { id: "b", text: "$\\$5624$" },
              { id: "c", text: "$\\$5200$" },
              { id: "d", text: "$\\$6242$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV(1+\\frac{r}{100})^n$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the formula.",
                working: "FV=5000(1.04)^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "FV=5624.3\\approx\\$5624",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\$5624$",
            commonErrors: ["Using simple interest: $\\$5600$."],
          },
        },
        {
          id: "aasl-u1-finance-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "An investment of $\\$1000$ grows at $7\\%$ per annum, compounded annually. Find the number of complete years after which the investment first exceeds $\\$2000$.",
          response: {
            type: "numeric",
            parts: [{ label: "Years", answer: 11 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$1000(1.07)^n>2000$",
              },
            ],
            steps: [
              {
                reasoning: "Set up the inequality.",
                working: "1.07^n>2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve using logs or a GDC.",
                working: "n>\\frac{\\ln2}{\\ln1.07}=10.24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round up to a whole number of years.",
                working: "n=11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$11$ years",
            commonErrors: [
              "Rounding down to $10$, when the investment has not yet doubled.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "$\\$7500$ is invested at a nominal annual rate of $5\\%$, compounded quarterly, for $2$ years. Find the value of the investment, to the nearest dollar.",
          response: {
            type: "numeric",
            parts: [{ label: "Value ($\\$$)", answer: 8284, tolerance: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $k=4$, $n=2$, $kn=8$.",
                working: "FV=7500\\left(1+\\frac{5}{400}\\right)^{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate with a GDC.",
                working: "FV=8283.6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to the nearest dollar.",
                working: "FV=\\$8284",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\$8284$",
            commonErrors: [
              "Using $n=2$ as the exponent.",
              "Using $5\\%$ per quarter.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A new phone costs $\\$900$ and depreciates by $25\\%$ each year.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the value of the phone after $3$ years, to the nearest dollar.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the number of complete years after which the value first falls below $\\$100$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the total amount by which the phone has depreciated after $8$ years, to the nearest dollar.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage decrease",
                statement: "A $25\\%$ decrease multiplies by $0.75$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Multiply by $0.75$ three times.",
                working: "V=900(0.75)^3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "V=379.69\\approx\\$380",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set up the inequality.",
                working: "900(0.75)^n<100\\Rightarrow 0.75^n<\\frac19",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Solve using logs or a GDC.",
                working: "n>\\frac{\\ln(1/9)}{\\ln0.75}=7.64",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Round up.",
                working: "n=8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Find the value after $8$ years.",
                working: "V=900(0.75)^8=90.10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Compute the depreciation as the difference.",
                working: "900-90.10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Round to the nearest dollar.",
                working: "=809.9\\approx\\$810",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $\\$380$ (b) $8$ years (c) $\\$810$",
            commonErrors: [
              "Multiplying by $0.25$ instead of $0.75$.",
              "Rounding the number of years down to $7$.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "Ahmed invests $\\$5000$ for $10$ years. Account A pays $6\\%$ per annum compounded annually. Account B pays a nominal annual rate of $5.8\\%$ compounded monthly.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the value of the investment in account A after $10$ years, to the nearest dollar.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the value of the investment in account B after $10$ years, to the nearest dollar.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Find the effective annual rate of account B, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State, with justification, which account gives the greater value after $10$ years.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$",
              },
              {
                kind: "principle",
                name: "Effective annual rate",
                statement: "$\\left(1+\\frac{r}{100k}\\right)^k-1$ per year.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the formula with $k=1$, $n=10$.",
                working: "FV=5000(1.06)^{10}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "FV=8954.2\\approx\\$8954",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $k=12$, $n=10$, so $kn=120$.",
                working: "FV=5000\\left(1+\\frac{5.8}{1200}\\right)^{120}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "FV=8917.4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Round to the nearest dollar.",
                working: "FV=\\$8917",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Apply the effective rate formula with $k=12$.",
                working: "\\left(1+\\frac{5.8}{1200}\\right)^{12}-1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate to 3 s.f.",
                working: "=0.0596\\approx5.96\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Compare the two values.",
                working: "8954>8917",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Conclude with justification.",
                working: "Account A gives the greater value",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $\\$8954$ (b) $\\$8917$ (c) $5.96\\%$ (d) account A",
            commonErrors: [
              "Using $5.8\\%$ per month.",
              "Assuming the higher nominal rate wins without checking the values.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "$\\$500$ is invested at $10\\%$ per annum, compounded annually. The table shows the value at the start of each year. Find the value at the start of year $5$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Investment value",
                columns: ["Year", "Value ($\\$$)"],
                rows: [
                  ["0", "500"],
                  ["1", "550"],
                  ["2", "605"],
                  ["3", "666"],
                  ["4", "732"],
                ],
              },
            ],
            caption:
              "Values are rounded to the nearest dollar; each year multiplies by $1.1$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\$732$" },
              { id: "b", text: "$\\$780$" },
              { id: "c", text: "$\\$805$" },
              { id: "d", text: "$\\$838$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Compound interest",
                statement: "$FV=PV\\left(1+\\frac{r}{100k}\\right)^{kn}$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the year-4 value by $1.1$.",
                working: "732.05\\times1.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and round.",
                working: "FV\\approx\\$805",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\$805$",
            commonErrors: [
              "Adding $10\\%$ of $500$ each year (simple interest).",
              "Using the unrounded value $732.05$ and reporting $732$ as the year-5 value.",
            ],
          },
        },
        {
          id: "aasl-u1-finance-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The table shows the value $V$ of a machine at the start of each year. The machine depreciates at a constant percentage rate each year. (a) Show that the annual rate of depreciation is $20\\%$. (b) Find the value of the machine at the start of year $6$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Machine value",
                columns: ["Year", "Value ($\\$$)"],
                rows: [
                  ["0", "50000"],
                  ["1", "40000"],
                  ["2", "32000"],
                  ["3", "25600"],
                  ["4", "20480"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "(b) Value ($\\$$)", answer: 16384 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Percentage decrease",
                statement:
                  "A constant percentage decrease multiplies the value by a fixed factor each year.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Compute the multiplier: $\\frac{40000}{50000}=0.8$, and the same for later years, so the value is multiplied by $0.8$ each year — a $20\\%$ decrease (AG).",
                working: "0.8\\Rightarrow 20\\%\\text{ decrease}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Multiply the year-4 value by $0.8$ twice (or use $50000(0.8)^6$).",
                working: "50000(0.8)^6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "V=16384",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) multiplier $0.8$, i.e. $20\\%$ per year (b) $\\$16\\,384$",
            commonErrors: [
              "Using $0.2$ as the multiplier instead of $0.8$.",
              "Multiplying by $0.8$ only once for two years.",
            ],
          },
        },
      ],
    },
  ],
};
