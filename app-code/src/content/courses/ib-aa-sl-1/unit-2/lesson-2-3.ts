import type { Lesson } from "../../../types.ts";
import { graphFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson23: Lesson = {
  id: "aasl-u2-lesson-2-3",
  code: "2-3",
  title: "Exponential and Logarithmic Functions and Transformations",
  goal: "I CAN work with exponential and logarithmic functions and models, transform graphs, and solve equations graphically and analytically.",
  standards: ["SL 2.9", "SL 2.10", "SL 2.11"],
  vocabulary: [
    {
      term: "Exponential function",
      definition:
        "A function $f(x)=ka^x$ (or $ke^{rx}$) with $a>0$, $a\\ne1$; its graph has a horizontal asymptote.",
    },
    {
      term: "Natural logarithm",
      definition: "$\\ln x=\\log_e x$, the inverse of $e^x$.",
    },
    {
      term: "Asymptote",
      definition:
        "A line that a graph approaches arbitrarily closely without reaching it.",
    },
    {
      term: "Translation",
      definition:
        "A shift of a graph: $y=f(x-h)+k$ moves it $h$ units right and $k$ units up.",
    },
    {
      term: "Stretch",
      definition:
        "A scaling of a graph: $y=pf(x)$ is a vertical stretch by factor $p$; $y=f(qx)$ is a horizontal stretch by factor $\\frac1q$.",
    },
    {
      term: "Reflection",
      definition:
        "$y=-f(x)$ reflects in the $x$-axis; $y=f(-x)$ reflects in the $y$-axis.",
    },
  ],
  concepts: [
    {
      id: "aasl-u2-exp-log",
      title: "Exponential and logarithmic functions and models",
      skill:
        "Use $e^x$ and $\\ln x$ as inverses, solve exponential equations, and interpret exponential growth and decay models.",
      lesson: {
        sections: [
          {
            heading: "Inverse functions",
            body: "The functions $e^x$ and $\\ln x$ are inverses: $\\ln(e^x)=x$ and $e^{\\ln x}=x$. The graph of $y=\\ln x$ is the reflection of $y=e^x$ in the line $y=x$; it has a vertical asymptote $x=0$ and domain $x>0$. The graph of $y=e^x$ has a horizontal asymptote $y=0$ and range $y>0$.",
            figure: graphFigure({
              x: [-3, 3],
              y: [-3, 8],
              series: [
                {
                  kind: "fn",
                  fn: { name: "exp", a: 1, b: 1, c: 0 },
                  label: "$y=e^x$",
                },
                {
                  kind: "fn",
                  fn: { name: "log", a: 1, b: 1, c: 0 },
                  label: "$y=\\ln x$",
                },
                {
                  kind: "fn",
                  fn: { name: "linear", a: 1, b: 0 },
                  label: "$y=x$",
                  dashed: true,
                },
              ],
              caption:
                "$y=\\ln x$ is the reflection of $y=e^x$ in $y=x$: the horizontal asymptote $y=0$ becomes the vertical asymptote $x=0$.",
            }),
          },
          {
            heading: "Models",
            body: "Growth and decay are modelled by $N=N_0e^{kt}$ with $k>0$ for growth and $k<0$ for decay. $N_0$ is the initial value (when $t=0$). To find the time for a given value, divide and take natural logs. The half-life satisfies $e^{kt}=\\frac12$, so $t=\\frac{\\ln2}{|k|}$. A model such as $N=A+Be^{-kt}$ has a horizontal asymptote $N=A$, the long-term value.",
          },
        ],
        keyFormulas: [
          {
            name: "Inverse relationship",
            statement: "$\\ln(e^x)=x,\\quad e^{\\ln x}=x$",
          },
          { name: "Exponential model", statement: "$N=N_0e^{kt}$" },
        ],
        workedExample: {
          problem: "Solve $e^{2x}=7$.",
          solution:
            "Take natural logs: $2x=\\ln7$, so $x=\\frac12\\ln7\\approx0.973$.",
          figure: graphFigure({
            x: [-3, 2.5],
            y: [-1, 16],
            series: [
              {
                kind: "fn",
                fn: { name: "exp", a: 1, b: 2, c: 0 },
                label: "$y=e^{2x}$",
              },
              {
                kind: "points",
                points: [
                  [-3, 7],
                  [2.5, 7],
                ],
                label: "$y=7$",
                dashed: true,
              },
            ],
            caption:
              "The intersection has $x$-coordinate $\\frac12\\ln7\\approx0.97$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u2-exp-log-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Solve the equation $e^x=5$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\frac{5}{e}$" },
              { id: "b", text: "$x=\\frac{\\ln5}{e}$" },
              { id: "c", text: "$x=e^5$" },
              { id: "d", text: "$x=\\ln5$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$e^x=a\\Leftrightarrow x=\\ln a$",
              },
            ],
            steps: [
              {
                reasoning: "Take the natural logarithm of both sides.",
                working: "\\ln(e^x)=\\ln5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $\\ln(e^x)=x$.",
                working: "x=\\ln5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $x=\\ln5$",
            commonErrors: [
              "Confusing $e^5$ with $\\ln5$ (swapping the inverse functions).",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A population of bacteria is modelled by $P=200e^{0.03t}$, where $t$ is the time in hours. Find the time for the population to reach $500$. Give your answer in hours, correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$t$ (hours)", answer: 30.5, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$e^x=a\\Leftrightarrow x=\\ln a$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $P=500$ and divide by $200$.",
                working: "e^{0.03t}=2.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take natural logarithms.",
                working: "0.03t=\\ln2.5=0.91629",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve and round.",
                working: "t=30.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$t=30.5$ hours",
            commonErrors: ["Taking $\\ln500$ without first dividing by $200$."],
          },
        },
        {
          id: "aasl-u2-exp-log-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The function $f$ is defined by $f(x)=e^{2x}-3$, for $x\\in\\mathbb R$. (a) Write down the range of $f$. (b) Find $f^{-1}(x)$ and state its domain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range of an exponential",
                statement: "$e^{2x}>0$ for all real $x$.",
              },
              {
                kind: "definition",
                name: "Inverse function",
                statement: "Domain of $f^{-1}$ = range of $f$.",
              },
            ],
            steps: [
              {
                reasoning: "Since $e^{2x}>0$, subtracting $3$ gives the range.",
                working: "f(x)>-3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Swap $x$ and $y$ and rearrange.",
                working: "x=e^{2y}-3\\Rightarrow e^{2y}=x+3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take natural logs.",
                working: "f^{-1}(x)=\\frac12\\ln(x+3)",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "The domain of $f^{-1}$ is the range of $f$.",
                working: "x>-3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $f(x)>-3$ (b) $f^{-1}(x)=\\frac12\\ln(x+3)$, $x>-3$",
            commonErrors: [
              "Giving the range as $f(x)\\ge-3$.",
              "Writing $\\ln(x+3)/2$ as $\\ln\\frac{x+3}{2}$.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 11,
          stem: "The mass $M$ grams of a radioactive substance after $t$ days is modelled by $M(t)=80e^{-0.05t}$, $t\\ge0$.",
          parts: [
            { label: "a", prompt: "Write down the initial mass.", marks: 1 },
            {
              label: "b",
              prompt:
                "Find the mass after $10$ days, correct to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the half-life of the substance, correct to 3 significant figures.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Find the time taken for the mass to fall to $5$ grams, correct to 3 significant figures.",
              marks: 3,
            },
            {
              label: "e",
              prompt:
                "Write down the equation of the horizontal asymptote of the graph of $M$ and interpret it in context.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Exponential decay",
                statement: "$M=M_0e^{-kt}$ with $k>0$",
              },
              {
                kind: "definition",
                name: "Half-life",
                statement: "The time $T$ at which $M(T)=\\frac12M(0)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Set $t=0$.",
                working: "M(0)=80\\text{ g}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $t=10$.",
                working: "M(10)=80e^{-0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate to 3 s.f.",
                working: "=48.5\\text{ g}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set the mass equal to half the initial mass.",
                working: "80e^{-0.05t}=40\\Rightarrow e^{-0.05t}=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Take natural logarithms.",
                working: "-0.05t=\\ln0.5\\Rightarrow t=\\frac{\\ln2}{0.05}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "t=13.9\\text{ days}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Set $M=5$ and divide by $80$.",
                working: "e^{-0.05t}=\\frac{5}{80}=\\frac1{16}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Take natural logarithms.",
                working: "t=\\frac{\\ln16}{0.05}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "t=55.5\\text{ days}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "As $t\\to\\infty$, $e^{-0.05t}\\to0$.",
                working: "M=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "In context: the mass decays towards zero in the long term but never reaches it.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $80$ g (b) $48.5$ g (c) $13.9$ days (d) $55.5$ days (e) $M=0$; the mass approaches zero",
            commonErrors: [
              "Using $+0.05$ in the exponent.",
              "Forgetting the minus sign when taking logs, producing a negative time.",
            ],
            examinerNote:
              "Note that (d) is consistent with (c): $5$ g is $4$ half-lives, and $4\\times13.86=55.45$.",
          },
        },
        {
          id: "aasl-u2-exp-log-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Solve the equation $\\ln x=2$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=2e$" },
              { id: "b", text: "$x=\\frac{e}{2}$" },
              { id: "c", text: "$x=\\ln 2$" },
              { id: "d", text: "$x=e^2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$\\ln x=a\\Leftrightarrow x=e^a$",
              },
            ],
            steps: [
              {
                reasoning: "Exponentiate both sides with base $e$.",
                working: "x=e^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the solution.",
                working: "x=e^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $x=e^2$",
            commonErrors: [
              "Writing $x=2e$ or $x=e/2$ instead of exponentiating.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Simplify the expression $\\ln(e^x)$, where $x\\in\\mathbb R$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$e^x$" },
              { id: "b", text: "$\\ln x$" },
              { id: "c", text: "$x$" },
              { id: "d", text: "$\\frac1x$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inverse functions",
                statement: "$\\ln(e^x)=x$ for all real $x$.",
              },
            ],
            steps: [
              {
                reasoning: "Use the inverse relationship.",
                working: "\\ln(e^x)=x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the simplified form.",
                working: "x",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $x$",
            commonErrors: [
              "Confusing $\\ln(e^x)$ with $e^{\\ln x}$ or with $e^x$.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve the equation $e^{3x}=10$, giving your answer in terms of natural logarithms and then to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$ (3 s.f.)", answer: 0.767528, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$e^x=a\\Leftrightarrow x=\\ln a$",
              },
            ],
            steps: [
              {
                reasoning: "Take natural logarithms of both sides.",
                working: "3x=\\ln10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by $3$.",
                working: "x=\\frac{\\ln10}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate to 3 s.f.",
                working: "x=0.768",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=\\frac{\\ln10}{3}\\approx0.768$",
            commonErrors: [
              "Dividing $\\ln10$ by the exponent $3$ incorrectly or writing $3\\ln10$.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Solve the equation $e^{x+1}=5$. Which expression gives $x$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\ln(5)+e$" },
              { id: "b", text: "$x=\\frac{5}{e}$" },
              { id: "c", text: "$x=\\ln5-1$" },
              { id: "d", text: "$x=\\ln5+1$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$e^{x+1}=5\\Rightarrow x+1=\\ln5$",
              },
            ],
            steps: [
              {
                reasoning: "Take natural logarithms and subtract $1$.",
                working: "x+1=\\ln5\\Rightarrow x=\\ln5-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the correct expression.",
                working: "x=\\ln5-1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $x=\\ln5-1$",
            commonErrors: ["Adding $1$ instead of subtracting it."],
          },
        },
        {
          id: "aasl-u2-exp-log-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Solve the equation $e^{2x}-3e^x+2=0$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 0 },
              { label: "Solution 2", answer: 0.693147, tolerance: 0.001 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Substitution",
                statement: "Let $u=e^x$ to reduce to a quadratic in $u$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $u=e^x$.",
                working: "u^2-3u+2=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Factorise and solve for $u$.",
                working: "(u-1)(u-2)=0\\Rightarrow u=1\\ \\text{or}\\ u=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Back-substitute $e^x=u$.",
                working:
                  "e^x=1\\Rightarrow x=0;\\quad e^x=2\\Rightarrow x=\\ln2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both solutions.",
                working: "x=0\\ \\text{or}\\ x=\\ln2\\approx0.693",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=0$ or $x=\\ln2\\approx0.693$",
            commonErrors: [
              "Treating $e^{2x}$ as $(e^x)^2$ incorrectly or forgetting $x=0$ is valid.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Simplify $\\ln 6-\\ln 2$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\ln 3$" },
              { id: "b", text: "$3$" },
              { id: "c", text: "$\\ln 8$" },
              { id: "d", text: "$\\ln 4$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Logarithm laws",
                statement: "$\\ln a-\\ln b=\\ln\\frac ab$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the subtraction law.",
                working: "\\ln6-\\ln2=\\ln\\frac62=\\ln3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the simplified value.",
                working: "\\ln3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\ln3$",
            commonErrors: [
              "Computing $\\ln(6-2)=\\ln4$ or $\\ln(6\\times2)=\\ln12$.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Solve the equation $\\ln(x+1)+\\ln(x-1)=\\ln8$.",
          response: {
            type: "numeric",
            parts: [{ label: "$x$", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Logarithm laws",
                statement: "$\\ln a+\\ln b=\\ln(ab)$",
              },
              {
                kind: "property",
                name: "Logarithm domain",
                statement: "Arguments must be positive: $x>1$.",
              },
            ],
            steps: [
              {
                reasoning: "Combine the logarithms.",
                working:
                  "\\ln\\left((x+1)(x-1)\\right)=\\ln8\\Rightarrow x^2-1=8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve the quadratic.",
                working: "x^2=9\\Rightarrow x=\\pm3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reject $x=-3$ since $x-1$ would be negative.",
                working: "x=3",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "State the valid solution.",
                working: "x=3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=3$",
            commonErrors: [
              "Giving both $x=3$ and $x=-3$ without checking the domain.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The temperature $T$ degrees Celsius of a cooling object after $t$ minutes is modelled by $T(t)=20+80e^{-0.1t}$, $t\\ge0$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the initial temperature of the object.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the temperature after $10$ minutes, correct to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the time at which the temperature is $40$ degrees Celsius, correct to 3 significant figures.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Write down the equation of the horizontal asymptote of the graph of $T$ and interpret it in context.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Find the time taken for the difference $T-20$ to halve from its initial value.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Exponential decay model",
                statement: "$T=A+Be^{-kt}$ has horizontal asymptote $T=A$.",
              },
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$e^x=a\\Leftrightarrow x=\\ln a$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Set $t=0$.",
                working: "T(0)=20+80=100\\text{ }^\\circ\\text{C}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $t=10$.",
                working: "T=20+80e^{-1}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate to 3 s.f.",
                working: "=49.4\\text{ }^\\circ\\text{C}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set $T=40$ and isolate the exponential.",
                working: "80e^{-0.1t}=20\\Rightarrow e^{-0.1t}=0.25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Take natural logarithms.",
                working: "-0.1t=\\ln0.25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve and evaluate.",
                working: "t=\\frac{\\ln4}{0.1}=13.9\\text{ minutes}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "As $t\\to\\infty$, $e^{-0.1t}\\to0$.",
                working: "T=20",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "In context: the object cools towards room temperature $20$ degrees Celsius but never reaches it.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning: "Halving the difference means $80e^{-0.1t}=40$.",
                working: "e^{-0.1t}=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Solve.",
                working: "t=\\frac{\\ln2}{0.1}=6.93\\text{ minutes}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $100$ degrees Celsius (b) $49.4$ degrees Celsius (c) $13.9$ minutes (d) $T=20$; the object cools towards $20$ degrees Celsius (e) $6.93$ minutes",
            commonErrors: [
              "Forgetting the minus sign when taking logs, giving a negative time.",
              "Using $T=0$ as the asymptote instead of $T=20$.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the equation of the horizontal asymptote of the graph of $y=e^x+2$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=0$" },
              { id: "b", text: "$y=2$" },
              { id: "c", text: "$y=e^x$" },
              { id: "d", text: "$y=0$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Asymptote of exponential",
                statement:
                  "$e^x\\to0$ as $x\\to-\\infty$, so $y=e^x+2$ has asymptote $y=2$.",
              },
            ],
            steps: [
              {
                reasoning: "As $x\\to-\\infty$, $e^x\\to0$.",
                working: "y\\to2",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "State the asymptote.",
                working: "y=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $y=2$",
            commonErrors: [
              "Giving $y=0$ (the asymptote of $y=e^x$) or the line $x=0$.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A quantity $A$ is modelled by $A=3e^{0.5t}$, where $t$ is time in hours. Find the value of $t$ when $A=12$, correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "$t$ (hours)", answer: 2.772589, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$e^x=a\\Leftrightarrow x=\\ln a$.",
              },
            ],
            steps: [
              {
                reasoning: "Set $A=12$ and divide by $3$.",
                working: "e^{0.5t}=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take natural logarithms.",
                working: "0.5t=\\ln4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve and evaluate.",
                working: "t=2\\ln4=2.77\\text{ hours}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$t=2.77$ hours",
            commonErrors: ["Taking $\\ln12$ without first dividing by $3$."],
          },
        },
        {
          id: "aasl-u2-exp-log-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "The function $f$ is defined by $f(x)=\\ln(2x+4)$.",
          parts: [
            { label: "a", prompt: "Write down the domain of $f$.", marks: 1 },
            {
              label: "b",
              prompt: "Find the $y$-intercept of the graph of $f$.",
              marks: 1,
            },
            { label: "c", prompt: "Solve $f(x)=2$.", marks: 2 },
            { label: "d", prompt: "Find $f^{-1}(x)$.", marks: 3 },
            { label: "e", prompt: "Write down the range of $f$.", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Domain of logarithm",
                statement: "The argument must be positive: $2x+4>0$.",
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
                reasoning: "Require the argument to be positive.",
                working: "2x+4>0\\Rightarrow x>-2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate $f(0)$.",
                working: "f(0)=\\ln4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set $\\ln(2x+4)=2$ and exponentiate.",
                working: "2x+4=e^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve.",
                working: "x=\\frac{e^2-4}{2}\\approx2.69",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Write $y=\\ln(2x+4)$ and swap.",
                working: "x=\\ln(2y+4)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Exponentiate.",
                working: "e^x=2y+4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve for $y$.",
                working: "f^{-1}(x)=\\frac{e^x-4}{2}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "The logarithm takes all real values.",
                working: "f(x)\\in\\mathbb R",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $x>-2$ (b) $\\ln4$ (c) $x\\approx2.69$ (d) $f^{-1}(x)=\\frac{e^x-4}{2}$ (e) $\\mathbb R$",
            commonErrors: [
              "Writing the domain as $x\\ge-2$ (the endpoint is excluded).",
              "Forgetting the factor of $2$ when solving in (c) and (d).",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following is the inverse function of $y=\\ln x+1$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=e^{x-1}$" },
              { id: "b", text: "$y=\\ln(x-1)$" },
              { id: "c", text: "$y=e^{x+1}$" },
              { id: "d", text: "$y=e^x+1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inverse function",
                statement: "Swap $x$ and $y$, then isolate $y$.",
              },
            ],
            steps: [
              {
                reasoning: "Swap and isolate the logarithm.",
                working: "x=\\ln y+1\\Rightarrow \\ln y=x-1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Exponentiate.",
                working: "y=e^{x-1}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $y=e^{x-1}$",
            commonErrors: [
              "Writing $e^x+1$ (adding instead of subtracting in the exponent).",
              "Writing $e^{x+1}$.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph shows $y=\\ln x$ and the horizontal line $y=2$. The graphs intersect at the point $P$. Find the exact $x$-coordinate of $P$.",
          figure: graphFigure({
            x: [0.2, 12],
            y: [-1, 4],
            series: [
              {
                kind: "fn",
                fn: { name: "log", a: 1, b: 1, c: 0 },
                label: "$y=\\ln x$",
              },
              {
                kind: "points",
                points: [
                  [1, 2],
                  [12, 2],
                ],
                label: "$y=2$",
                dashed: true,
              },
            ],
            caption: "The intersection satisfies $\\ln x=2$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$e$" },
              { id: "b", text: "$e^2$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$\\ln 2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$\\ln x=y\\iff x=e^y$",
              },
            ],
            steps: [
              {
                reasoning: "At the intersection $\\ln x=2$.",
                working: "\\ln x=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Exponentiate both sides.",
                working: "x=e^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $x=e^2$",
            commonErrors: [
              "Writing $x=2^e$ or $x=\\ln 2$ — confusing the roles of $e$ and $\\ln$.",
            ],
          },
        },
        {
          id: "aasl-u2-exp-log-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The table shows values of a quantity $N$ at integer times $t$. The values follow an exponential decay model $N=1000e^{kt}$. (a) Find the value of $N$ when $t=10$. (b) Find the half-life of the quantity.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Values of $N$",
                columns: ["$t$", "$N$"],
                rows: [
                  ["0", "1000"],
                  ["1", "818.7"],
                  ["2", "670.3"],
                  ["3", "548.8"],
                  ["4", "449.3"],
                  ["5", "367.9"],
                ],
              },
            ],
            caption:
              "Each year $N$ is multiplied by the same factor, approximately $e^{-0.2}$.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $N$ at $t=10$", answer: 135.3, tolerance: 0.1 },
              { label: "(b) Half-life", answer: 3.47, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Exponential model",
                statement: "$N=N_0e^{kt}$",
              },
              {
                kind: "property",
                name: "Half-life",
                statement: "$e^{kt}=\\frac12$ gives $t=\\frac{\\ln2}{|k|}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Find $k$ from the table: $\\frac{818.7}{1000}=e^k$ so $k=-0.2$ (or continue the pattern).",
                working: "k=\\ln(0.8187)\\approx-0.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate at $t=10$.",
                working: "N=1000e^{-2}=135.3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the half-life formula with $k=-0.2$.",
                working: "t=\\frac{\\ln2}{0.2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "t=3.47",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $N=135.3$ (b) $3.47$",
            commonErrors: [
              "Using $k=0.2$ (losing the negative sign).",
              "Finding the time for $N$ to halve using linear reasoning.",
            ],
          },
        },
      ],
    },
    {
      id: "aasl-u2-transformations",
      title: "Transformations of graphs and solving equations",
      skill:
        "Apply and describe transformations $y=af(b(x-c))+d$-type, and solve equations graphically and analytically.",
      lesson: {
        sections: [
          {
            heading: "Translations, stretches and reflections",
            body: "From $y=f(x)$: $y=f(x)+k$ translates up $k$; $y=f(x-h)$ translates right $h$; $y=pf(x)$ stretches vertically with scale factor $p$; $y=f(qx)$ stretches horizontally with scale factor $\\frac1q$; $y=-f(x)$ reflects in the $x$-axis; $y=f(-x)$ reflects in the $y$-axis. Operations inside the brackets act on $x$ and work in the opposite way to how they appear; operations outside act on $y$ and work as written.",
            figure: graphFigure({
              x: [-4, 4],
              y: [-5, 8],
              series: [
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: 1, b: 0, c: 0 },
                  label: "$y=x^2$",
                },
                {
                  kind: "fn",
                  fn: { name: "quadratic", a: 2, b: -4, c: -1 },
                  label: "$y=2(x-1)^2-3$",
                },
              ],
              caption:
                "$y=2(x-1)^2-3$ is $y=x^2$ translated $1$ right and $3$ down, then stretched vertically by factor $2$.",
            }),
          },
          {
            heading: "Order and solving equations",
            body: "When several transformations are combined, apply those inside the brackets in the order given by solving for the new $x$, and the outside ones last. For example for $y=2f(x+1)-3$, a point $(a,b)$ maps to $(a-1,\\ 2b-3)$. Equations that cannot be solved analytically are solved on a GDC by finding the intersection of the graphs, and the answer is given to 3 significant figures unless stated.",
          },
        ],
        keyFormulas: [
          {
            name: "Translation",
            statement: "$y=f(x-h)+k$: $(a,b)\\mapsto(a+h,\\ b+k)$",
          },
          {
            name: "Stretch",
            statement:
              "$y=pf(qx)$: $(a,b)\\mapsto\\left(\\frac aq,\\ pb\\right)$",
          },
        ],
        workedExample: {
          problem:
            "The point $(2,5)$ is on $y=f(x)$. Find the image point on $y=3f(x-1)$.",
          solution:
            "Horizontal translation 1 right: $x=3$. Vertical stretch factor 3: $y=15$. Image $(3,15)$.",
        },
      },
      questions: [
        {
          id: "aasl-u2-transformations-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The graph of $y=f(x)$ is translated $3$ units to the right and $2$ units up. Which is the equation of the image?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=f(x+3)+2$" },
              { id: "b", text: "$y=f(x-2)+3$" },
              { id: "c", text: "$y=f(x-3)+2$" },
              { id: "d", text: "$y=f(x-3)-2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Translations",
                statement: "$y=f(x-h)+k$ moves the graph $h$ right and $k$ up.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Right $3$ gives $x-3$ inside; up $2$ gives $+2$ outside.",
                working: "y=f(x-3)+2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $y=f(x-3)+2$",
            commonErrors: ["Using $x+3$ for a shift to the right."],
          },
        },
        {
          id: "aasl-u2-transformations-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The point $A(2,5)$ lies on the graph of $y=f(x)$. Find the coordinates of the image of $A$ on the graph of $y=2f(x+1)-3$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 1 },
              { label: "$y$-coordinate", answer: 7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Transformations of points",
                statement: "For $y=pf(x+h)+k$: $(a,b)\\mapsto(a-h,\\ pb+k)$.",
              },
            ],
            steps: [
              {
                reasoning: "Inside the bracket $x+1$ shifts left by $1$.",
                working: "x=2-1=1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Stretch vertically by $2$.",
                working: "5\\times2=10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Translate down $3$.",
                working: "y=10-3=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(1,7)$",
            commonErrors: [
              "Shifting right to $x=3$.",
              "Computing $2(5-3)=4$ (wrong order).",
            ],
          },
        },
        {
          id: "aasl-u2-transformations-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "The graph of $y=x^2$ is transformed to the graph of $y=g(x)$, where $g(x)=2x^2-12x+19$. Write $g(x)$ in the form $a(x-h)^2+k$ and describe a sequence of two transformations that maps $y=x^2$ onto $y=g(x)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Completing the square",
                statement:
                  "$ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2+\\ldots$",
              },
            ],
            steps: [
              {
                reasoning: "Factor out 2 and complete the square.",
                working: "2(x^2-6x)+19=2\\left((x-3)^2-9\\right)+19",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "g(x)=2(x-3)^2+1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "The factor 2 is a vertical stretch.",
                working: "\\text{Vertical stretch, scale factor }2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Then translate to move the vertex from the origin to $(3,1)$.",
                working:
                  "\\text{Translation }\\begin{pmatrix}3\\\\1\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$g(x)=2(x-3)^2+1$: vertical stretch with scale factor $2$, then translation $\\begin{pmatrix}3\\\\1\\end{pmatrix}$.",
            commonErrors: [
              "Using $2(x-3)^2-1$ (sign error in $-18+19$).",
              "Translating by $\\begin{pmatrix}-3\\\\1\\end{pmatrix}$.",
            ],
          },
        },
        {
          id: "aasl-u2-transformations-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 12,
          stem: "The graph of $y=\\ln x$ is transformed to the graph of $y=g(x)$, where $g(x)=\\ln(x-2)+1$.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the transformation that maps $y=\\ln x$ onto $y=g(x)$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write down the equation of the vertical asymptote of the graph of $g$.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Find the exact $x$-intercept of the graph of $g$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Solve $g(x)=3$. Give your answer correct to 3 significant figures.",
              marks: 2,
            },
            { label: "e", prompt: "Find $g^{-1}(x)$.", marks: 3 },
            {
              label: "f",
              prompt: "Write down the domain and the range of $g^{-1}$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Translations",
                statement: "$y=f(x-h)+k$ moves the graph $h$ right and $k$ up.",
              },
              {
                kind: "definition",
                name: "Inverse function",
                statement:
                  "Swap $x$ and $y$; domain of $f^{-1}$ is the range of $f$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Translation $2$ right (from $x-2$).",
                working: "\\begin{pmatrix}2\\\\1\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "And $1$ up, so a translation by vector $\\begin{pmatrix}2\\\\1\\end{pmatrix}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The asymptote $x=0$ moves $2$ right.",
                working: "x=2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set $g(x)=0$.",
                working: "\\ln(x-2)=-1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Exponentiate.",
                working: "x=2+e^{-1}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Rearrange and exponentiate.",
                working: "\\ln(x-2)=2\\Rightarrow x-2=e^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "x=2+7.389=9.39",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Write $y=\\ln(x-2)+1$ and swap.",
                working: "x=\\ln(y-2)+1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Rearrange.",
                working: "\\ln(y-2)=x-1\\Rightarrow y-2=e^{x-1}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "State the inverse.",
                working: "g^{-1}(x)=2+e^{x-1}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "f",
                reasoning:
                  "The range of $g$ is all real numbers, so the domain of $g^{-1}$ is $\\mathbb R$.",
                working: "x\\in\\mathbb R",
                marks: 1,
                markCode: "A",
              },
              {
                part: "f",
                reasoning: "The range of $g^{-1}$ is the domain of $g$.",
                working: "g^{-1}(x)>2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) translation $\\begin{pmatrix}2\\\\1\\end{pmatrix}$ (b) $x=2$ (c) $2+e^{-1}$ (d) $9.39$ (e) $2+e^{x-1}$ (f) $x\\in\\mathbb R$, $g^{-1}(x)>2$",
            commonErrors: [
              "Translating left instead of right.",
              "Stating the domain of $g^{-1}$ as $x>2$.",
            ],
          },
        },
        {
          id: "aasl-u2-transformations-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph of $y=f(x)$ is reflected in the $x$-axis. Which equation describes the image?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=-x+f(x)$" },
              { id: "b", text: "$y=f(-x)$" },
              { id: "c", text: "$y=f(x)+1$" },
              { id: "d", text: "$y=-f(x)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reflections",
                statement:
                  "$y=-f(x)$ reflects in the $x$-axis; $y=f(-x)$ reflects in the $y$-axis.",
              },
            ],
            steps: [
              {
                reasoning: "Negating the output reflects in the $x$-axis.",
                working: "y=-f(x)",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "State the equation.",
                working: "y=-f(x)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $y=-f(x)$",
            commonErrors: [
              "Choosing $y=f(-x)$, which is a reflection in the $y$-axis.",
            ],
          },
        },
        {
          id: "aasl-u2-transformations-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph of $y=f(x)$ is transformed to the graph of $y=f(2x)$. Describe this transformation.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vertical stretch with scale factor $2$" },
              { id: "b", text: "Horizontal stretch with scale factor $2$" },
              {
                id: "c",
                text: "Horizontal stretch with scale factor $\\frac12$",
              },
              { id: "d", text: "Translation $2$ units to the left" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Horizontal stretch",
                statement:
                  "$y=f(qx)$ is a horizontal stretch with scale factor $\\frac1q$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Inside the bracket acts on $x$ with scale factor $\\frac1q$.",
                working: "q=2\\Rightarrow\\frac1q=\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the transformation.",
                working: "\\text{Horizontal stretch, sf }\\frac12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Horizontal stretch with scale factor $\\frac12$",
            commonErrors: ["Giving scale factor $2$ (the reciprocal error)."],
          },
        },
        {
          id: "aasl-u2-transformations-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The point $(3,4)$ lies on the graph of $y=f(x)$. Find the coordinates of the image of this point on the graph of $y=f(x-2)+1$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 5 },
              { label: "$y$-coordinate", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Translations",
                statement: "$y=f(x-h)+k$ maps $(a,b)\\mapsto(a+h,b+k)$.",
              },
            ],
            steps: [
              {
                reasoning: "Translation $2$ right shifts $x$ by $+2$.",
                working: "x=3+2=5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Translation $1$ up shifts $y$ by $+1$.",
                working: "y=4+1=5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the image point.",
                working: "(5,5)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(5,5)$",
            commonErrors: ["Shifting left to $x=1$ instead of right."],
          },
        },
        {
          id: "aasl-u2-transformations-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The graph of $y=f(x)$ is transformed to the graph of $y=f(x+3)$. Describe the transformation.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Translation $3$ units up" },
              { id: "b", text: "Translation $3$ units to the right" },
              { id: "c", text: "Translation $3$ units to the left" },
              { id: "d", text: "Horizontal stretch with scale factor $3$." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Translations",
                statement:
                  "$y=f(x-h)$ moves the graph $h$ units right; $y=f(x+h)$ moves it $h$ units left.",
              },
            ],
            steps: [
              {
                reasoning: "$x+3$ inside the bracket corresponds to $h=-3$.",
                working: "h=-3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the direction.",
                working: "3 units left",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Translation $3$ units to the left",
            commonErrors: ["Describing a shift to the right."],
          },
        },
        {
          id: "aasl-u2-transformations-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The point $(5,-3)$ lies on the graph of $y=f(x)$. Find the coordinates of the image of this point on the graph of $y=-f(x)+4$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 5 },
              { label: "$y$-coordinate", answer: 7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reflections and translations",
                statement:
                  "$y=-f(x)+4$ reflects in the $x$-axis then translates up $4$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The $x$-coordinate is unchanged by these transformations.",
                working: "x=5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Reflect the $y$-coordinate: $-(-3)=3$.",
                working: "y=3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Translate up $4$.",
                working: "y=3+4=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(5,7)$",
            commonErrors: ["Forgetting the reflection and writing $y=1$."],
          },
        },
        {
          id: "aasl-u2-transformations-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "The point $(a,b)$ lies on the graph of $y=f(x)$. Which point lies on the graph of $y=2f(3x)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\left(3a,\\ 2b\\right)$" },
              { id: "b", text: "$(a+3,\\ 2b)$." },
              { id: "c", text: "$\\left(\\frac a3,\\ \\frac b2\\right)$" },
              { id: "d", text: "$\\left(\\frac a3,\\ 2b\\right)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stretches of points",
                statement:
                  "$y=pf(qx)$ maps $(a,b)\\mapsto\\left(\\frac aq,\\ pb\\right)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Horizontal stretch factor $\\frac13$ and vertical stretch factor $2$.",
                working: "\\left(\\frac a3,\\ 2b\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Match the image point.",
                working: "\\left(\\frac a3,\\ 2b\\right)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\left(\\frac a3,\\ 2b\\right)$",
            commonErrors: [
              "Multiplying $a$ by $3$ instead of dividing by $3$.",
            ],
          },
        },
        {
          id: "aasl-u2-transformations-q11",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph shows $y=x^2$ and its image $y=g(x)$ after a single translation. Write down the equation of $y=g(x)$.",
          figure: graphFigure({
            x: [-1, 5],
            y: [0, 10],
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: 0, c: 0 },
                label: "$y=x^2$",
              },
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: -4, c: 5 },
                label: "$y=g(x)$",
              },
            ],
            points: [
              { at: [0, 0], label: "$(0,0)$" },
              { at: [2, 1], label: "$(2,1)$" },
            ],
            caption: "The vertex moves from $(0,0)$ to $(2,1)$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=(x+2)^2+1$" },
              { id: "b", text: "$y=(x-2)^2+1$" },
              { id: "c", text: "$y=(x-2)^2-1$" },
              { id: "d", text: "$y=(x+2)^2-1$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Translations",
                statement: "$y=f(x-h)+k$ moves the graph $h$ right and $k$ up.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The vertex moves right $2$ and up $1$, so replace $x$ by $x-2$ and add $1$.",
                working: "y=(x-2)^2+1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Match the image equation to the choices.",
                working: "y=x^2-4x+5=(x-2)^2+1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $y=(x-2)^2+1$",
            commonErrors: [
              "Writing $(x+2)^2+1$ — a shift left instead of right.",
            ],
          },
        },
        {
          id: "aasl-u2-transformations-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows $y=e^x$ and its image $y=e^{x-2}+1$ under a translation. The line $y=5$ is also shown. Find the $x$-coordinate of the point where the image meets the line $y=5$, correct to 3 significant figures.",
          figure: graphFigure({
            x: [-1, 5],
            y: [-1, 8],
            series: [
              {
                kind: "fn",
                fn: { name: "exp", a: 1, b: 1, c: 0 },
                label: "$y=e^x$",
                dashed: true,
              },
              {
                kind: "fn",
                fn: { name: "exp", a: 0.1353, b: 1, c: 1 },
                label: "$y=e^{x-2}+1$",
              },
              {
                kind: "points",
                points: [
                  [-1, 5],
                  [5, 5],
                ],
                label: "$y=5$",
                dashed: true,
              },
            ],
            caption: "The image of $y=e^x$ translated $2$ right and $1$ up.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "$x$", answer: 3.39, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Translations",
                statement:
                  "$y=e^{x-2}+1$ is $y=e^x$ shifted $2$ right and $1$ up.",
              },
              {
                kind: "definition",
                name: "Natural logarithm",
                statement: "$e^y=a\\iff y=\\ln a$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Set the image equal to $5$: $e^{x-2}+1=5$, so $e^{x-2}=4$.",
                working: "e^{x-2}=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take natural logs.",
                working: "x-2=\\ln4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate to 3 s.f.",
                working: "x=2+1.386=3.39",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=3.39$",
            commonErrors: [
              "Solving $e^x=5$ on the original curve, giving $x=\\ln5=1.61$.",
            ],
          },
        },
      ],
    },
  ],
};
