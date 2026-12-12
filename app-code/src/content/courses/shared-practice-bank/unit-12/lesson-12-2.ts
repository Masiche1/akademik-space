import type { Lesson, Question } from "../../../types.ts";
import { mcqQ, tfQ, numQ, openQ } from "./mixlib.ts";

/* ===== Concept 1: Asymptotes and intercepts ===== */

const c1: Question[] = [
  mcqQ({
    id: "bank-u12-func-s1-q1",
    difficulty: "foundation",
    stem: "Find the vertical asymptote of $f(x)=\\dfrac{x-1}{x+2}$.",
    choices: ["$y=1$", "$x=1$", "$x=-2$", "$x=2$"],
    correct: 2,
    steps: [
      { reasoning: "A vertical asymptote occurs where the denominator is zero (and the numerator is not).", working: "$x+2=0 \\Rightarrow x=-2$", markCode: "M" },
      { reasoning: "Vertical asymptote: $x=-2$.", markCode: "A" },
    ],
    finalAnswer: "$x=-2$",
    commonErrors: ["Reporting the numerator's zero ($x=1$) as the asymptote."],
  }),
  mcqQ({
    id: "bank-u12-func-s1-q2",
    difficulty: "foundation",
    stem: "Find the horizontal asymptote of $f(x)=\\dfrac{x-1}{x+2}$.",
    choices: ["$y=-2$", "$y=1$", "$y=-1$", "No horizontal asymptote"],
    correct: 1,
    steps: [
      { reasoning: "Equal degrees: divide leading coefficients, or take the limit as $x\\to\\infty$.", working: "$y=\\frac{1}{1}=1$", markCode: "M" },
      { reasoning: "Horizontal asymptote: $y=1$.", markCode: "A" },
    ],
    finalAnswer: "$y=1$",
  }),
  mcqQ({
    id: "bank-u12-func-s2-q1",
    difficulty: "foundation",
    stem: "Find the vertical asymptote of $f(x)=\\dfrac{x+3}{x-4}$.",
    choices: ["$x=-3$", "$x=4$", "$x=-4$", "$y=4$"],
    correct: 1,
    steps: [
      { reasoning: "Set the denominator to zero.", working: "$x-4=0 \\Rightarrow x=4$", markCode: "M" },
      { reasoning: "Vertical asymptote: $x=4$.", markCode: "A" },
    ],
    finalAnswer: "$x=4$",
  }),
  mcqQ({
    id: "bank-u12-func-s2-q2",
    difficulty: "core",
    stem: "Find the horizontal asymptote of $f(x)=\\dfrac{2x+1}{x-3}$.",
    choices: ["$y=2$", "$y=\\frac{1}{-3}$", "$y=1$", "No horizontal asymptote"],
    correct: 0,
    steps: [
      { reasoning: "Equal degrees: ratio of leading coefficients.", working: "$y=\\frac{2}{1}=2$", markCode: "M" },
      { reasoning: "Horizontal asymptote: $y=2$.", markCode: "A" },
    ],
    finalAnswer: "$y=2$",
  }),
  mcqQ({
    id: "bank-u12-func-s2-q3",
    difficulty: "core",
    stem: "What is the horizontal asymptote of $f(x)=\\dfrac{x^2+1}{x+1}$?",
    choices: ["$y=0$", "$y=1$", "$y=x+1$", "None — the numerator's degree is higher"],
    correct: 3,
    steps: [
      { reasoning: "When the numerator's degree exceeds the denominator's, there is no horizontal asymptote (the function grows without bound).", working: "$\\deg(x^2+1)=2>1=\\deg(x+1)$", markCode: "M" },
      { reasoning: "No horizontal asymptote exists.", markCode: "A" },
    ],
    finalAnswer: "None",
    commonErrors: ["Dividing leading coefficients when degrees differ — that rule only applies to equal degrees."],
  }),
  mcqQ({
    id: "bank-u12-func-s2-q4",
    difficulty: "challenge",
    stem: "What are the asymptotes of $f(x)=\\dfrac{x^2-1}{x-1}$?",
    choices: ["$x=1$ and $y=1$", "A hole at $x=1$; no vertical asymptote", "$x=1$ only", "$y=0$ and $x=1$"],
    correct: 1,
    steps: [
      { reasoning: "$x^2-1=(x-1)(x+1)$, so $f(x)=x+1$ for $x\\neq1$ — a removable hole, not an asymptote.", working: "$f(x)=\\frac{(x-1)(x+1)}{x-1}=x+1$ ($x\\neq1$)", markCode: "M" },
      { reasoning: "There is a hole at $x=1$ and no vertical asymptote.", markCode: "A" },
    ],
    finalAnswer: "Hole at $x=1$; no asymptotes",
    commonErrors: ["Reporting $x=1$ as a vertical asymptote without checking for a common factor."],
  }),
  numQ({
    id: "bank-u12-func-s1-q7",
    difficulty: "foundation",
    stem: "Find the $x$-intercept of $f(x)=3x-9$.",
    answers: [{ answer: 3 }],
    steps: [
      { reasoning: "Set $f(x)=0$ and solve.", working: "$3x-9=0 \\Rightarrow x=3$", markCode: "M" },
      { reasoning: "$x$-intercept is $3$ (point $(3,0)$).", markCode: "A" },
    ],
    finalAnswer: "$x=3$",
  }),
  numQ({
    id: "bank-u12-func-s2-q5",
    difficulty: "foundation",
    stem: "Find the $y$-intercept of $f(x)=2x+6$.",
    answers: [{ answer: 6 }],
    steps: [
      { reasoning: "The $y$-intercept is $f(0)$.", working: "$f(0)=2(0)+6=6$", markCode: "M" },
      { reasoning: "$y$-intercept is $6$ (point $(0,6)$).", markCode: "A" },
    ],
    finalAnswer: "$y=6$",
  }),
  mcqQ({
    id: "bank-u12-func-s2-q6",
    difficulty: "foundation",
    stem: "Which type of function never has an asymptote?",
    choices: [
      "An exponential function",
      "A rational function",
      "A polynomial function",
      "A logarithmic function",
    ],
    correct: 2,
    steps: [
      { reasoning: "Polynomials are continuous everywhere and grow without bound — no vertical, horizontal or oblique asymptotes.", markCode: "A" },
    ],
    finalAnswer: "Polynomial function",
  }),
  mcqQ({
    id: "bank-u12-func-s3-q1",
    difficulty: "core",
    stem: "What are the asymptotes of $f(x)=\\dfrac{1}{x-5}$?",
    choices: ["$x=5$ and $y=0$", "$x=-5$ and $y=5$", "$y=5$ only", "$x=0$ and $y=0$"],
    correct: 0,
    steps: [
      { reasoning: "Vertical asymptote where denominator is zero; horizontal asymptote from degree comparison (denominator higher degree).", working: "$x=5$; $\\deg$ num $0<$ den $1 \\Rightarrow y=0$", markCode: "M" },
      { reasoning: "Asymptotes: $x=5$ and $y=0$.", markCode: "A" },
    ],
    finalAnswer: "$x=5$, $y=0$",
  }),
  mcqQ({
    id: "bank-u12-func-s3-q2",
    difficulty: "core",
    stem: "Which statement about $f(x)=e^x$ is correct?",
    choices: [
      "It has a vertical asymptote at $x=0$",
      "It has a horizontal asymptote $y=0$",
      "It has a horizontal asymptote $y=1$",
      "It has no asymptotes",
    ],
    correct: 1,
    steps: [
      { reasoning: "As $x\\to-\\infty$, $e^x\\to0$ but never reaches it — horizontal asymptote $y=0$.", working: "$\\lim_{x\\to-\\infty}e^x=0$", markCode: "M" },
      { reasoning: "Horizontal asymptote: $y=0$.", markCode: "A" },
    ],
    finalAnswer: "$y=0$",
  }),
];

/* ===== Concept 2: Composite and inverse functions ===== */

const c2: Question[] = [
  mcqQ({
    id: "bank-u12-comp-s1-q1",
    difficulty: "core",
    stem: "Let $f(x)=x^2-2$ and $g(x)=\\sqrt{x+3}$. Find $f(g(x))$ in simplified form.",
    choices: ["$x-1$", "$x^2+1$", "$\\sqrt{x+3}-2$", "$x+1$"],
    correct: 3,
    steps: [
      { reasoning: "Substitute $g(x)$ into $f(x)$.", working: "$f(g(x))=(\\sqrt{x+3})^2-2=x+3-2=x+1$", markCode: "M" },
      { reasoning: "$f(g(x))=x+1$.", markCode: "A" },
    ],
    finalAnswer: "$x+1$",
    commonErrors: ["Computing $g(f(x))$ instead of $f(g(x))$ — order matters."],
  }),
  tfQ({
    id: "bank-u12-comp-s1-q2",
    difficulty: "foundation",
    stem: "Swapping $x$ and $y$, then solving for $y$, is the general method for finding the inverse of a function.",
    answer: true,
    steps: [
      { reasoning: "Write $y=f(x)$, interchange $x$ and $y$, solve for $y$; the result is $f^{-1}(x)$.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-comp-s1-q3",
    difficulty: "core",
    stem: "Find the inverse of $f(x)=\\dfrac{2x+3}{x-1}$.",
    choices: [
      "$f^{-1}(x)=\\dfrac{x+3}{x-2}$",
      "$f^{-1}(x)=\\dfrac{x-3}{x+2}$",
      "$f^{-1}(x)=\\dfrac{2x-3}{x+1}$",
      "$f^{-1}(x)=\\dfrac{x+1}{x-3}$",
    ],
    correct: 0,
    steps: [
      { reasoning: "Swap and solve: $x=\\frac{2y+3}{y-1} \\Rightarrow xy-x=2y+3 \\Rightarrow y(x-2)=x+3$.", working: "$y=\\frac{x+3}{x-2}$", markCode: "M" },
      { reasoning: "$f^{-1}(x)=\\frac{x+3}{x-2}$.", markCode: "A" },
    ],
    finalAnswer: "$f^{-1}(x)=\\frac{x+3}{x-2}$",
    commonErrors: ["Sign errors when collecting $y$-terms; check by composing $f(f^{-1}(x))=x$."],
  }),
  mcqQ({
    id: "bank-u12-comp-s1-q4",
    difficulty: "core",
    stem: "Find the inverse of $f(x)=x^2-9$, restricted to $x\\ge 0$.",
    choices: [
      "$f^{-1}(x)=\\sqrt{x+9}$",
      "$f^{-1}(x)=\\pm\\sqrt{x+9}$",
      "$f^{-1}(x)=\\sqrt{x-9}$",
      "$f^{-1}(x)=x^2+9$",
    ],
    correct: 0,
    steps: [
      { reasoning: "Swap: $x=y^2-9 \\Rightarrow y=\\pm\\sqrt{x+9}$. The restriction $x\\ge0$ selects the positive root.", working: "$f^{-1}(x)=\\sqrt{x+9}$ (domain $x\\ge-9$)", markCode: "M" },
      { reasoning: "Correct inverse is $\\sqrt{x+9}$.", markCode: "A" },
    ],
    finalAnswer: "$f^{-1}(x)=\\sqrt{x+9}$",
  }),
  mcqQ({
    id: "bank-u12-comp-s1-q5",
    difficulty: "core",
    stem: "Let $f(x)=\\dfrac{1}{x}$ and $g(x)=\\sqrt{x-7}$. Find the domain of $f(g(x))$.",
    choices: ["$x\\neq 7$", "$x>7$", "All real numbers", "$x\\ge 7"],
    correct: 1,
    steps: [
      { reasoning: "$f(g(x))=\\frac{1}{\\sqrt{x-7}}$: need $x-7\\ge0$ for the root AND $\\sqrt{x-7}\\neq0$ for the denominator.", working: "$x-7>0 \\Rightarrow x>7$", markCode: "M" },
      { reasoning: "Domain is $x>7$.", markCode: "A" },
    ],
    finalAnswer: "$x>7$",
    commonErrors: ["Allowing $x=7$, where the denominator becomes zero."],
  }),
  mcqQ({
    id: "bank-u12-comp-s2-q1",
    difficulty: "core",
    stem: "Let $f(x)=x^2-2$ and $g(x)=\\sqrt{x+3}$. What is the domain of $f(g(x))$?",
    choices: ["$x>-3$", "$x\\ge -1$", "All real numbers", "$x\\ge -3$"],
    correct: 3,
    steps: [
      { reasoning: "The composite contains $\\sqrt{x+3}$, requiring $x+3\\ge0$.", working: "$x\\ge -3$", markCode: "M" },
      { reasoning: "Domain is $x\\ge-3$.", markCode: "A" },
    ],
    finalAnswer: "$x\\ge -3$",
  }),
  mcqQ({
    id: "bank-u12-comp-s2-q2",
    difficulty: "core",
    stem: "Let $f(x)=x^2-2$ and $g(x)=\\sqrt{x+3}$. Find $g(f(x))$ in simplified form.",
    choices: ["$\\sqrt{x^2+1}$", "$\\sqrt{x^2-2}+3$", "$x^2+1$", "$\\sqrt{x^2-5}$"],
    correct: 0,
    steps: [
      { reasoning: "Substitute $f(x)$ into $g$: $g(f(x))=\\sqrt{(x^2-2)+3}=\\sqrt{x^2+1}$.", working: "$\\sqrt{x^2+1}$", markCode: "M" },
      { reasoning: "Result: $\\sqrt{x^2+1}$.", markCode: "A" },
    ],
    finalAnswer: "$\\sqrt{x^2+1}$",
    commonErrors: ["Confusing $f(g(x))$ with $g(f(x))$ — composition order matters."],
  }),
  mcqQ({
    id: "bank-u12-comp-s2-q3",
    difficulty: "foundation",
    stem: "Find the inverse of $f(x)=3x-6$.",
    choices: ["$f^{-1}(x)=\\frac{x}{3}+6$", "$f^{-1}(x)=\\frac{x+6}{3}$", "$f^{-1}(x)=3x+6$", "$f^{-1}(x)=\\frac{x-6}{3}$"],
    correct: 1,
    steps: [
      { reasoning: "Swap and solve: $x=3y-6 \\Rightarrow y=\\frac{x+6}{3}$.", working: "$f^{-1}(x)=\\frac{x+6}{3}$", markCode: "M" },
      { reasoning: "Correct inverse.", markCode: "A" },
    ],
    finalAnswer: "$f^{-1}(x)=\\frac{x+6}{3}$",
  }),
  mcqQ({
    id: "bank-u12-comp-s2-q4",
    difficulty: "core",
    stem: "Find $f(f(x))$ for $f(x)=2x+1$.",
    choices: ["$4x+1$", "$4x+3$", "$2x^2+2x+1$", "$4x+2$"],
    correct: 1,
    steps: [
      { reasoning: "Apply $f$ twice: $f(f(x))=2(2x+1)+1$.", working: "$=4x+2+1=4x+3$", markCode: "M" },
      { reasoning: "$f(f(x))=4x+3$.", markCode: "A" },
    ],
    finalAnswer: "$4x+3$",
  }),
  mcqQ({
    id: "bank-u12-comp-s2-q5",
    difficulty: "foundation",
    stem: "What is the domain of $f(x)=\\dfrac{1}{x+2}$?",
    choices: ["All real numbers", "$x\\neq -2$", "$x>0$", "$x\\neq 2$"],
    correct: 1,
    steps: [
      { reasoning: "The denominator cannot be zero.", working: "$x+2\\neq0 \\Rightarrow x\\neq-2$", markCode: "A" },
    ],
    finalAnswer: "$x\\neq -2$",
  }),
  mcqQ({
    id: "bank-u12-comp-s2-q6",
    difficulty: "foundation",
    stem: "What is the range of $f(x)=x^2$?",
    choices: ["All real numbers", "$y\\ge 0$", "$y>0$", "$y\\le 0$"],
    correct: 1,
    steps: [
      { reasoning: "A square is never negative; $x^2=0$ is achieved at $x=0$.", working: "$x^2\\ge 0$", markCode: "A" },
    ],
    finalAnswer: "$y\\ge 0$",
  }),
  mcqQ({
    id: "bank-u12-comp-s3-q1",
    difficulty: "core",
    stem: "Find the inverse of $f(x)=5-2x$.",
    choices: ["$f^{-1}(x)=\\frac{x-5}{2}$", "$f^{-1}(x)=\\frac{5-x}{2}$", "$f^{-1}(x)=2x-5$", "$f^{-1}(x)=\\frac{x}{2}-5$"],
    correct: 1,
    steps: [
      { reasoning: "Swap and solve: $x=5-2y \\Rightarrow 2y=5-x \\Rightarrow y=\\frac{5-x}{2}$.", working: "$f^{-1}(x)=\\frac{5-x}{2}$", markCode: "M" },
      { reasoning: "Correct inverse.", markCode: "A" },
    ],
    finalAnswer: "$f^{-1}(x)=\\frac{5-x}{2}$",
  }),
  tfQ({
    id: "bank-u12-comp-s3-q2",
    difficulty: "core",
    stem: "$f(x)=x^2$ is one-to-one on its whole domain, so it has an inverse without any restriction.",
    answer: false,
    steps: [
      { reasoning: "$f(-2)=f(2)=4$ — two inputs give the same output, so $f$ is not one-to-one and needs a domain restriction (e.g. $x\\ge0$) for an inverse to exist.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-comp-s3-q3",
    difficulty: "challenge",
    stem: "If $f$ and $g$ are inverse functions, which statement is always true?",
    choices: [
      "$f(g(x))=g(f(x))$ for all $x$",
      "$f(g(x))=x$ and $g(f(x))=x$ on the appropriate domains",
      "$f(g(x))=1$",
      "Nothing — inverse functions have no special property",
    ],
    correct: 1,
    steps: [
      { reasoning: "By definition, inverse functions undo each other: $f(g(x))=x$ and $g(f(x))=x$ where defined.", markCode: "A" },
    ],
    finalAnswer: "$f(g(x))=x$, $g(f(x))=x$",
  }),
];

/* ===== Concept 3: Modelling with functions ===== */

const c3: Question[] = [
  mcqQ({
    id: "bank-u12-mod-s1-q1",
    difficulty: "core",
    stem: "A table shows: $(2,18)$, $(3,12)$, $(6,6)$, $(9,4)$. Identify the model type.",
    choices: ["Quadratic", "Exponential", "Rational (inverse proportion)", "Linear"],
    correct: 2,
    steps: [
      { reasoning: "Check the product $xy$: $2\\times18=3\\times12=6\\times6=9\\times4=36$ — constant product means inverse proportion.", working: "$xy=36 \\Rightarrow y=\\frac{36}{x}$", markCode: "M" },
      { reasoning: "Model is rational / inverse proportion.", markCode: "A" },
    ],
    finalAnswer: "Rational (inverse proportion)",
  }),
  openQ({
    id: "bank-u12-mod-s1-q2",
    difficulty: "core",
    stem: "Match each pattern to its model type: **Constant second differences**, **Constant product**, **Constant first differences**, **Constant ratio** — with model types **quadratic**, **rational (inverse proportion)**, **linear**, **exponential**.",
    steps: [
      { reasoning: "Second differences constant $\\Rightarrow$ quadratic; product $xy=k$ constant $\\Rightarrow$ inverse proportion; first differences constant $\\Rightarrow$ linear; common ratio $\\Rightarrow$ exponential.", working: "2nd diff$\\to$quadratic; product$\\to$rational; 1st diff$\\to$linear; ratio$\\to$exponential", markCode: "A" },
    ],
    finalAnswer: "Constant second differences = quadratic; constant product = rational; constant first differences = linear; constant ratio = exponential",
  }),
  mcqQ({
    id: "bank-u12-mod-s1-q3",
    difficulty: "core",
    stem: "As the number of workers on a fixed job increases, the time to finish decreases, with workers $\\times$ time always equal to the same value. Which model fits?",
    choices: ["Rational (inverse proportion)", "Linear", "Quadratic", "Exponential"],
    correct: 0,
    steps: [
      { reasoning: "Constant product $xy=k$ is the signature of inverse proportion.", working: "$xy=k$", markCode: "A" },
    ],
    finalAnswer: "Rational (inverse proportion)",
  }),
  mcqQ({
    id: "bank-u12-mod-s1-q4",
    difficulty: "foundation",
    stem: "A company's profit increases by exactly $\\$500$ every month. Which model fits?",
    choices: ["Linear", "Rational", "Exponential", "Quadratic"],
    correct: 0,
    steps: [
      { reasoning: "A constant first difference (constant rate of change) indicates a linear model.", working: "$P(x)=500x+C$", markCode: "A" },
    ],
    finalAnswer: "Linear",
  }),
  tfQ({
    id: "bank-u12-mod-s2-q1",
    difficulty: "foundation",
    stem: "A quadratic function's domain is restricted to only the values near its vertex.",
    answer: false,
    steps: [
      { reasoning: "A quadratic's domain is all real numbers; the parabola extends indefinitely left and right regardless of the vertex.", working: "Domain $=(-\\infty,\\infty)$", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-mod-s2-q2",
    difficulty: "core",
    stem: "The domain of a rational function excludes any $x$ that makes its denominator zero.",
    answer: true,
    steps: [
      { reasoning: "Division by zero is undefined, so those $x$-values are removed from the domain (vertical asymptotes or holes).", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-mod-s2-q3",
    difficulty: "core",
    stem: "A table shows $y$-values $2, 4, 8, 16$ for equally spaced $x$-values. Which model fits best?",
    choices: ["Linear", "Quadratic", "Exponential", "Rational"],
    correct: 2,
    steps: [
      { reasoning: "Each term doubles — constant ratio $2$ indicates exponential growth.", working: "$\\frac{4}{2}=\\frac{8}{4}=\\frac{16}{8}=2$", markCode: "M" },
      { reasoning: "Model is exponential.", markCode: "A" },
    ],
    finalAnswer: "Exponential",
  }),
  mcqQ({
    id: "bank-u12-mod-s2-q4",
    difficulty: "core",
    stem: "A table shows first differences of $3, 5, 7, 9$ and second differences all equal to $2$. Which model fits?",
    choices: ["Linear", "Quadratic", "Exponential", "Rational"],
    correct: 1,
    steps: [
      { reasoning: "Constant second differences are the signature of a quadratic.", working: "$\\Delta^2 y = 2$ (constant)", markCode: "A" },
    ],
    finalAnswer: "Quadratic",
  }),
  mcqQ({
    id: "bank-u12-mod-s2-q5",
    difficulty: "foundation",
    stem: "A table shows $y$-values $5, 8, 11, 14$ for equally spaced $x$. Which model fits?",
    choices: ["Linear", "Quadratic", "Exponential", "Rational"],
    correct: 0,
    steps: [
      { reasoning: "First differences are constant ($+3$), indicating a linear model.", working: "$\\Delta y = 3$ (constant)", markCode: "A" },
    ],
    finalAnswer: "Linear",
  }),
  mcqQ({
    id: "bank-u12-mod-s2-q6",
    difficulty: "core",
    stem: "A town's population doubles every 5 years. Which model type describes this growth?",
    choices: ["Linear", "Quadratic", "Exponential", "Rational"],
    correct: 2,
    steps: [
      { reasoning: "Constant percent (ratio) growth per period is exponential.", working: "$P(t)=P_0\\cdot 2^{t/5}$", markCode: "A" },
    ],
    finalAnswer: "Exponential",
  }),
  mcqQ({
    id: "bank-u12-mod-s3-q1",
    difficulty: "core",
    stem: "What is the range of $f(x)=x^2+3$?",
    choices: ["All real numbers", "$y\\ge 3$", "$y>3$", "$y\\le 3$"],
    correct: 1,
    steps: [
      { reasoning: "The minimum of $x^2+3$ is $3$ (at $x=0$), and it grows without bound.", working: "$x^2\\ge0 \\Rightarrow x^2+3\\ge3$", markCode: "M" },
      { reasoning: "Range is $y\\ge3$.", markCode: "A" },
    ],
    finalAnswer: "$y\\ge 3$",
  }),
  mcqQ({
    id: "bank-u12-mod-s3-q2",
    difficulty: "core",
    stem: "A function's graph is a parabola with vertex at $(2,-1)$. Which family does it belong to?",
    choices: ["Linear", "Quadratic", "Exponential", "Rational"],
    correct: 1,
    steps: [
      { reasoning: "A parabola with a vertex is the graph of a quadratic function.", markCode: "A" },
    ],
    finalAnswer: "Quadratic",
  }),
  mcqQ({
    id: "bank-u12-mod-s3-q3",
    difficulty: "challenge",
    stem: "The pairs $(1,6)$, $(2,10)$, $(3,14)$, $(4,18)$ are fitted by which model?",
    choices: ["$y=4x+2$", "$y=2x^2+4$", "$y=6\\cdot 2^{x-1}$", "$y=\\frac{6}{x}$"],
    correct: 0,
    steps: [
      { reasoning: "First differences are constant $+4$, so linear with slope 4; check: $4(1)+2=6$ ✓.", working: "$y=4x+2$", markCode: "M" },
      { reasoning: "Correct model is $y=4x+2$.", markCode: "A" },
    ],
    finalAnswer: "$y=4x+2$",
    commonErrors: ["Testing only the first point — always verify against all given points."],
  }),
  mcqQ({
    id: "bank-u12-mod-s3-q4",
    difficulty: "challenge",
    stem: "The pairs $(1,3)$, $(2,12)$, $(3,48)$, $(4,192)$ are fitted by which model?",
    choices: ["$y=3x^2$", "$y=9x-6$", "$y=3\\cdot 4^{x-1}$", "$y=\\frac{12}{x}$"],
    correct: 2,
    steps: [
      { reasoning: "Common ratio $\\frac{12}{3}=\\frac{48}{12}=\\frac{192}{48}=4$ — exponential with first term 3.", working: "$y=3\\cdot4^{x-1}$", markCode: "M" },
      { reasoning: "Correct model is $y=3\\cdot 4^{x-1}$.", markCode: "A" },
    ],
    finalAnswer: "$y=3\\cdot4^{x-1}$",
  }),
];

export const lesson122: Lesson = {
  id: "bank-u12-functions",
  code: "12-2",
  title: "Functions: Asymptotes, Inverses & Modelling",
  goal: "I CAN find vertical and horizontal asymptotes and intercepts, evaluate composite and inverse functions including domains of compositions, and identify linear, quadratic, exponential and rational models from data patterns.",
  standards: ["IB.AA.2.9", "IB.AA.3.11", "IB.AI.SL.1.11"],
  vocabulary: [
    {
      term: "Vertical asymptote",
      definition: "A vertical line $x=a$ that the graph approaches but never crosses, occurring where a denominator is zero (without a common factor).",
    },
    {
      term: "Composite function",
      definition: "$f(g(x))$ means apply $g$ first, then $f$; the domain is restricted by the inner function.",
    },
    {
      term: "Inverse function",
      definition: "$f^{-1}$ undoes $f$: $f(f^{-1}(x))=x$, found by swapping $x$ and $y$ and solving.",
    },
  ],
  concepts: [
    {
      id: "bank-u12-asymptotes",
      title: "Asymptotes and intercepts",
      skill:
        "Locate vertical and horizontal asymptotes of rational and exponential functions, find intercepts, and recognise when a zero denominator gives a hole rather than an asymptote.",
      lesson: {
        sections: [
          {
            heading: "Vertical and horizontal asymptotes",
            body: "Vertical asymptotes sit where the denominator is zero (after cancelling common factors). Horizontal asymptotes come from degree comparison: denominator higher $\\Rightarrow y=0$; equal degrees $\\Rightarrow$ ratio of leading coefficients; numerator higher $\\Rightarrow$ none.",
          },
          {
            heading: "Intercepts",
            body: "The $x$-intercept solves $f(x)=0$; the $y$-intercept is $f(0)$. Polynomial functions never have asymptotes.",
          },
        ],
        keyFormulas: [
          {
            name: "Horizontal asymptote (equal degrees)",
            statement: "$y=\\frac{\\text{leading coefficient of numerator}}{\\text{leading coefficient of denominator}}$",
          },
        ],
        workedExample: {
          problem: "Find the asymptotes of $f(x)=\\frac{x-1}{x+2}$.",
          solution: "$x=-2$ (denominator zero) and $y=1$ (equal degrees, ratio of leading coefficients).",
        },
      },
      questions: c1,
    },
    {
      id: "bank-u12-comp-inv",
      title: "Composite and inverse functions",
      skill:
        "Evaluate $f(g(x))$ and $g(f(x))$, determine domains of composites, and find inverse functions including restricted-domain cases.",
      lesson: {
        sections: [
          {
            heading: "Composition",
            body: "$f(g(x))$ applies $g$ first. The domain of the composite is limited by BOTH functions' requirements — e.g. a square root inside and a nonzero denominator outside.",
          },
          {
            heading: "Inverses",
            body: "Swap $x$ and $y$ and solve for $y$. For even-powered functions like $x^2$, a domain restriction is needed to make the function one-to-one.",
          },
        ],
        keyFormulas: [
          {
            name: "Inverse check",
            statement: "$f(f^{-1}(x))=x$ and $f^{-1}(f(x))=x$ on the appropriate domains.",
          },
        ],
        workedExample: {
          problem: "Find $f^{-1}$ for $f(x)=\\frac{2x+3}{x-1}$.",
          solution: "$x=\\frac{2y+3}{y-1} \\Rightarrow y(x-2)=x+3 \\Rightarrow f^{-1}(x)=\\frac{x+3}{x-2}$.",
        },
      },
      questions: c2,
    },
    {
      id: "bank-u12-function-models",
      title: "Modelling with functions",
      skill:
        "Identify linear, quadratic, exponential and rational models from tables using first differences, second differences, products and ratios, and reason about domains and ranges.",
      lesson: {
        sections: [
          {
            heading: "Pattern recognition",
            body: "Constant first differences $\\Rightarrow$ linear; constant second differences $\\Rightarrow$ quadratic; constant ratio $\\Rightarrow$ exponential; constant product $xy=k$ $\\Rightarrow$ rational (inverse proportion).",
          },
          {
            heading: "Domains and ranges",
            body: "Domains exclude values that break the function (division by zero, negative radicands); ranges are found from the function's minimum/maximum behaviour.",
          },
        ],
        keyFormulas: [
          {
            name: "Inverse proportion",
            statement: "$xy=k \\Rightarrow y=\\frac{k}{x}$ — constant product signals a rational model.",
          },
        ],
        workedExample: {
          problem: "Identify the model for $(2,18),(3,12),(6,6),(9,4)$.",
          solution: "$xy=36$ for every point — rational (inverse proportion), $y=\\frac{36}{x}$.",
        },
      },
      questions: c3,
    },
  ],
};
