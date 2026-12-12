import type { Lesson, Question } from "../../../types.ts";
import { mcqQ, tfQ, numQ, openQ } from "./mixlib.ts";

/* ===== Concept 1: Polynomial roots, synthetic division and complex numbers ===== */

const c1: Question[] = [
  mcqQ({
    id: "bank-u12-roots-s1-q1",
    difficulty: "core",
    stem: "Given that $x=1$ is a root of $x^3-x^2+x-1=0$, use synthetic division to find the remaining roots.",
    choices: [
      "$x=1$ and $x=-1$",
      "$x=i$ only",
      "$x=1+i$ and $x=1-i$",
      "$x=i$ and $x=-i$",
    ],
    correct: 3,
    steps: [
      { reasoning: "Divide by $(x-1)$ using synthetic division with root 1.", working: "$\\begin{array}{r|rrrr}1&1&-1&1&-1\\\\ & &1&0&1\\\\ \\hline &1&0&1&0\\end{array}$", markCode: "M" },
      { reasoning: "The quotient is $x^2+1=0$, so $x^2=-1$ and $x=\\pm i$.", working: "$x=\\pm\\sqrt{-1}=\\pm i$", markCode: "A" },
    ],
    finalAnswer: "$x=i$ and $x=-i$",
    commonErrors: ["Forgetting that $x=1$ is already a root and listing it again.", "Taking $\\sqrt{-1}$ as a real number."],
  }),
  tfQ({
    id: "bank-u12-roots-s1-q2",
    difficulty: "foundation",
    stem: "A nonzero remainder in synthetic division confirms that the tested value is a root.",
    answer: false,
    steps: [
      { reasoning: "By the Remainder Theorem, $f(a)$ equals the remainder; a root requires remainder $0$. A nonzero remainder means the value is not a root.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-roots-s1-q3",
    difficulty: "foundation",
    stem: "How many roots does a degree-5 polynomial have, counting complex roots and multiplicity?",
    choices: ["4", "5", "It depends on the polynomial", "10"],
    correct: 1,
    steps: [
      { reasoning: "By the Fundamental Theorem of Algebra, a degree-$n$ polynomial has exactly $n$ complex roots counting multiplicity.", working: "$n=5 \\Rightarrow 5$ roots", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-roots-s1-q4",
    difficulty: "foundation",
    stem: "Which number system is needed to solve $4x=3$?",
    choices: ["Rational numbers", "Real numbers", "Integers", "Complex numbers"],
    correct: 0,
    steps: [
      { reasoning: "$x=\\frac{3}{4}$, a ratio of integers, so $x\\in\\mathbb{Q}$.", working: "$4x=3 \\Rightarrow x=\\frac{3}{4}$", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-roots-s1-q5",
    difficulty: "core",
    stem: "A polynomial with real coefficients can have exactly one complex root, with the rest of its roots real.",
    answer: false,
    steps: [
      { reasoning: "Non-real roots of a real-coefficient polynomial occur in conjugate pairs, so a single complex root is impossible.", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-roots-s1-q6",
    difficulty: "foundation",
    stem: "Multiplying a complex number by its conjugate always gives a real number.",
    answer: true,
    steps: [
      { reasoning: "For $z=a+bi$, $z\\bar z=a^2+b^2\\ge 0$ — always real and non-negative.", working: "$(3+2i)(3-2i)=9+4=13$", markCode: "A" },
    ],
  }),
  numQ({
    id: "bank-u12-roots-s1-q7",
    difficulty: "foundation",
    stem: "Find the modulus of $6+8i$.",
    answers: [{ answer: 10 }],
    steps: [
      { reasoning: "Modulus is $|z|=\\sqrt{a^2+b^2}$.", working: "$|6+8i|=\\sqrt{36+64}=\\sqrt{100}=10$", markCode: "M" },
      { reasoning: "Correct value.", markCode: "A" },
    ],
    finalAnswer: "$10$",
    commonErrors: ["Computing $6+8=14$ instead of $\\sqrt{6^2+8^2}."],
  }),
  mcqQ({
    id: "bank-u12-roots-s1-q8",
    difficulty: "core",
    stem: "Simplify $\\dfrac{1+i}{1-i}$.",
    choices: ["$1$", "$i$", "$-i$", "$2i$"],
    correct: 1,
    steps: [
      { reasoning: "Multiply top and bottom by the conjugate $1+i$ of the denominator.", working: "$\\frac{(1+i)^2}{(1-i)(1+i)}=\\frac{2i}{2}=i$", markCode: "M" },
      { reasoning: "Result is $i$.", markCode: "A" },
    ],
    finalAnswer: "$i$",
  }),
  mcqQ({
    id: "bank-u12-roots-s1-q9",
    difficulty: "core",
    stem: "Solve $x^3-4x^2+9x-36=0$ by factoring.",
    choices: [
      "$x=4,\\ x=9i,\\ x=-9i$",
      "$x=4,\\ x=3i,\\ x=-3i$",
      "$x=-4,\\ x=3i,\\ x=-3i$",
      "$x=4,\\ x=3,\\ x=-3$",
    ],
    correct: 1,
    steps: [
      { reasoning: "Factor by grouping.", working: "$x^2(x-4)+9(x-4)=(x-4)(x^2+9)=0$", markCode: "M" },
      { reasoning: "$x=4$ or $x^2=-9$, so $x=\\pm 3i$.", working: "$x=\\pm\\sqrt{-9}=\\pm 3i$", markCode: "A" },
    ],
    finalAnswer: "$x=4,\\ x=3i,\\ x=-3i$",
    commonErrors: ["Writing the roots of $x^2+9=0$ as real $\\pm 3$ instead of $\\pm 3i$."],
  }),
  mcqQ({
    id: "bank-u12-roots-s2-q1",
    difficulty: "core",
    stem: "Given that $x=1$ is a root of $x^3-6x^2+11x-6=0$, what are the remaining roots?",
    choices: ["$x=2$ and $x=3$", "$x=-2$ and $x=-3$", "$x=2$ and $x=-3$", "$x=6$ and $x=1$"],
    correct: 0,
    steps: [
      { reasoning: "Synthetic division by $(x-1)$ gives quotient $x^2-5x+6=(x-2)(x-3)$.", working: "$x^3-6x^2+11x-6=(x-1)(x-2)(x-3)$", markCode: "M" },
      { reasoning: "Remaining roots are $2$ and $3$.", markCode: "A" },
    ],
    finalAnswer: "$x=2$ and $x=3$",
  }),
  mcqQ({
    id: "bank-u12-roots-s2-q2",
    difficulty: "core",
    stem: "For $f(x)=x^3-4x+1$, what is the remainder when $f(x)$ is divided by $(x-2)$?",
    choices: ["$-1$", "$1$", "$9$", "$0$"],
    correct: 1,
    steps: [
      { reasoning: "By the Remainder Theorem, evaluate $f(2)$.", working: "$f(2)=8-8+1=1$", markCode: "M" },
      { reasoning: "The remainder is $1$.", markCode: "A" },
    ],
    finalAnswer: "$1$",
    commonErrors: ["Evaluating $f(-2)$ instead of $f(2)$ for divisor $(x-2)$."],
  }),
  mcqQ({
    id: "bank-u12-roots-s2-q3",
    difficulty: "foundation",
    stem: "What are the roots of $x^2+1=0$?",
    choices: ["$x=\\pm 1$", "$x=\\pm i$", "$x=1$ only", "No real or complex roots"],
    correct: 1,
    steps: [
      { reasoning: "$x^2=-1$, so $x=\\pm\\sqrt{-1}=\\pm i$.", working: "$x=\\pm i$", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-roots-s2-q4",
    difficulty: "foundation",
    stem: "What is the conjugate of $3-4i$?",
    choices: ["$-3+4i$", "$3+4i$", "$3-4i$", "$-3-4i$"],
    correct: 1,
    steps: [
      { reasoning: "The conjugate changes the sign of the imaginary part only.", working: "$\\overline{3-4i}=3+4i$", markCode: "A" },
    ],
    finalAnswer: "$3+4i$",
  }),
  mcqQ({
    id: "bank-u12-roots-s2-q5",
    difficulty: "core",
    stem: "Simplify $i^{10}$.",
    choices: ["$1$", "$i$", "$-1$", "$-i$"],
    correct: 2,
    steps: [
      { reasoning: "Powers of $i$ cycle every 4: $i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$.", working: "$i^{10}=i^{8}\\cdot i^2=1\\cdot(-1)=-1$", markCode: "M" },
      { reasoning: "Result is $-1$.", markCode: "A" },
    ],
    finalAnswer: "$-1$",
    commonErrors: ["Reducing the exponent mod 4 incorrectly: $10 = 4\\times 2 + 2$ gives $i^2 = -1$."],
  }),
  numQ({
    id: "bank-u12-roots-s2-q6",
    difficulty: "foundation",
    stem: "Evaluate $(2+i)(2-i)$.",
    answers: [{ answer: 5 }],
    steps: [
      { reasoning: "Use the difference of squares: $(a+bi)(a-bi)=a^2+b^2$.", working: "$(2+i)(2-i)=4-i^2=4+1=5$", markCode: "M" },
      { reasoning: "Result is $5$.", markCode: "A" },
    ],
    finalAnswer: "$5$",
  }),
  numQ({
    id: "bank-u12-roots-s2-q7",
    difficulty: "foundation",
    stem: "Find the modulus of $3-4i$.",
    answers: [{ answer: 5 }],
    steps: [
      { reasoning: "$|z|=\\sqrt{a^2+b^2}$.", working: "$|3-4i|=\\sqrt{9+16}=\\sqrt{25}=5$", markCode: "M" },
      { reasoning: "Result is $5$.", markCode: "A" },
    ],
    finalAnswer: "$5$",
  }),
  mcqQ({
    id: "bank-u12-roots-s2-q8",
    difficulty: "foundation",
    stem: "Simplify $(3+2i)+(1-5i)$.",
    choices: ["$4-3i$", "$4+7i$", "$2-7i$", "$4-7i$"],
    correct: 0,
    steps: [
      { reasoning: "Add real parts and imaginary parts separately.", working: "$(3+1)+(2-5)i=4-3i$", markCode: "A" },
    ],
    finalAnswer: "$4-3i$",
  }),
  mcqQ({
    id: "bank-u12-roots-s2-q9",
    difficulty: "core",
    stem: "A polynomial with real coefficients has $2+i$ as a root. Which other number must also be a root?",
    choices: ["$2-i$", "$-2+i$", "$-2-i$", "$1-2i$"],
    correct: 0,
    steps: [
      { reasoning: "Non-real roots of a real-coefficient polynomial occur in conjugate pairs.", working: "$\\overline{2+i}=2-i$", markCode: "A" },
    ],
    finalAnswer: "$2-i$",
  }),
  tfQ({
    id: "bank-u12-roots-s2-q10",
    difficulty: "core",
    stem: "The non-real roots of a polynomial with real coefficients always occur in conjugate pairs.",
    answer: true,
    steps: [
      { reasoning: "If $a+bi$ is a root then $a-bi$ is also a root, since complex roots of real polynomials come in conjugate pairs.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-roots-s2-q11",
    difficulty: "challenge",
    stem: "What are all the roots of $x^4-16=0$?",
    choices: [
      "$x=\\pm 2$ only",
      "$x=\\pm 2,\\ \\pm 2i$",
      "$x=\\pm 4$",
      "$x=2,\\ -2,\\ 4i,\\ -4i$",
    ],
    correct: 1,
    steps: [
      { reasoning: "$x^4=16$ gives $x^2=\\pm 4$. The case $x^2=-4$ yields imaginary roots.", working: "$x^2=4 \\Rightarrow x=\\pm2$; $x^2=-4 \\Rightarrow x=\\pm2i$", markCode: "M" },
      { reasoning: "All four roots: $\\pm2,\\ \\pm2i$.", markCode: "A" },
    ],
    finalAnswer: "$x=\\pm 2,\\ \\pm 2i$",
    commonErrors: ["Stopping at $x=\\pm 2$ and missing the complex roots $\\pm 2i$."],
  }),
  mcqQ({
    id: "bank-u12-roots-s3-q1",
    difficulty: "core",
    stem: "Given that $x=1$ is a root of $x^3-x^2-4x+4=0$, what are the remaining roots?",
    choices: ["$x=2$ and $x=-2$", "$x=2$ and $x=4$", "$x=-2$ and $x=-4$", "$x=1$ and $x=-1$"],
    correct: 0,
    steps: [
      { reasoning: "Synthetic division by $(x-1)$ gives quotient $x^2-4$.", working: "$x^3-x^2-4x+4=(x-1)(x-2)(x+2)$", markCode: "M" },
      { reasoning: "Remaining roots: $x=\\pm 2$.", markCode: "A" },
    ],
    finalAnswer: "$x=2$ and $x=-2$",
  }),
  mcqQ({
    id: "bank-u12-roots-s3-q2",
    difficulty: "core",
    stem: "Simplify $(1+i)^2$.",
    choices: ["$2$", "$2i$", "$1+i$", "$-2i$"],
    correct: 1,
    steps: [
      { reasoning: "Expand and use $i^2=-1$.", working: "$(1+i)^2=1+2i+i^2=2i$", markCode: "M" },
      { reasoning: "Result is $2i$.", markCode: "A" },
    ],
    finalAnswer: "$2i$",
  }),
  mcqQ({
    id: "bank-u12-roots-s3-q3",
    difficulty: "core",
    stem: "Simplify $(2-3i)(1+i)$.",
    choices: ["$5-i$", "$-1-5i$", "$5+5i$", "$-1+i$"],
    correct: 0,
    steps: [
      { reasoning: "Expand and collect real and imaginary parts.", working: "$2+2i-3i-3i^2=2-i+3=5-i$", markCode: "M" },
      { reasoning: "Result is $5-i$.", markCode: "A" },
    ],
    finalAnswer: "$5-i$",
    commonErrors: ["Forgetting $i^2=-1$, which turns $-3i^2$ into $+3$."],
  }),
];

/* ===== Concept 2: Matrices ===== */

const c2: Question[] = [
  tfQ({
    id: "bank-u12-mat-s1-q1",
    difficulty: "foundation",
    stem: "Multiplying any matrix by the identity matrix leaves it unchanged, when the dimensions are compatible.",
    answer: true,
    steps: [
      { reasoning: "The identity matrix acts like the number 1: $AI=A$ and $IA=A$ for compatible dimensions.", working: "$A\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}=A$", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-mat-s1-q2",
    difficulty: "foundation",
    stem: "Can a $3\\times 2$ matrix be multiplied by a $4\\times 2$ matrix?",
    choices: [
      "Yes, resulting in a $3\\times 2$ matrix",
      "No",
      "Yes, resulting in a $4\\times 2$ matrix",
      "Yes, resulting in a $3\\times 4$ matrix",
    ],
    correct: 1,
    steps: [
      { reasoning: "Matrix multiplication needs the inner dimensions to match: columns of the first must equal rows of the second. Here $2\\neq 4$.", working: "$(3\\times2)(4\\times2)$: $2 \\neq 4$, undefined", markCode: "M" },
      { reasoning: "The product is not defined.", markCode: "A" },
    ],
    finalAnswer: "No",
    commonErrors: ["Matching the outer dimensions instead of the inner ones."],
  }),
  mcqQ({
    id: "bank-u12-mat-s1-q3",
    difficulty: "foundation",
    stem: "Given $C=\\begin{pmatrix}1&-3\\\\4&2\\end{pmatrix}$, find $3C$.",
    choices: [
      "$\\begin{pmatrix}4&0\\\\7&5\\end{pmatrix}$",
      "$\\begin{pmatrix}1&-3\\\\4&2\\end{pmatrix}$",
      "$\\begin{pmatrix}3&-9\\\\12&6\\end{pmatrix}$",
      "$\\begin{pmatrix}3&-9\\\\12&5\\end{pmatrix}$",
    ],
    correct: 2,
    steps: [
      { reasoning: "Scalar multiplication multiplies every entry by 3.", working: "$3C=\\begin{pmatrix}3&-9\\\\12&6\\end{pmatrix}$", markCode: "A" },
    ],
    finalAnswer: "$\\begin{pmatrix}3&-9\\\\12&6\\end{pmatrix}$",
  }),
  numQ({
    id: "bank-u12-mat-s1-q4",
    difficulty: "core",
    stem: "A company's cost is $C(x)=0.5x^2+10x+200$ and revenue is $R(x)=50x$. Find the lower break-even point (in units).",
    answers: [{ answer: 5.36, tolerance: 0.01 }],
    steps: [
      { reasoning: "Break-even occurs when $R(x)=C(x)$.", working: "$50x=0.5x^2+10x+200 \\Rightarrow x^2-80x+400=0$", markCode: "M" },
      { reasoning: "Apply the quadratic formula.", working: "$x=\\frac{80\\pm\\sqrt{4800}}{2}=\\frac{80\\pm69.28}{2}$", markCode: "M" },
      { reasoning: "The lower root is $\\approx 5.36$ (the higher is $\\approx 74.64$).", markCode: "A" },
    ],
    finalAnswer: "$x\\approx 5.36$",
    commonErrors: ["Reporting the larger root; 'lower' means the smaller $x$-value."],
  }),
  tfQ({
    id: "bank-u12-mat-s1-q5",
    difficulty: "foundation",
    stem: "The identity matrix has 1s everywhere and 0s on the main diagonal.",
    answer: false,
    steps: [
      { reasoning: "The identity matrix has 1s on the main diagonal and 0s everywhere else.", working: "$I_2=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-mat-s1-q6",
    difficulty: "core",
    stem: "Given inputs $x=[2\\ \\ 3]$ and weights $W=\\begin{pmatrix}1&4\\\\2&-1\\end{pmatrix}$, find $xW$.",
    choices: ["$[8\\ \\ 5]$", "$[5\\ \\ 8]$", "$[2\\ \\ 3]$", "$[10\\ \\ 5]$"],
    correct: 0,
    steps: [
      { reasoning: "Multiply the row vector by each column of $W$ (dot products).", working: "$(2)(1)+(3)(2)=8$; $(2)(4)+(3)(-1)=5$", markCode: "M" },
      { reasoning: "$xW=[8\\ \\ 5]$.", markCode: "A" },
    ],
    finalAnswer: "$[8\\ \\ 5]$",
    commonErrors: ["Multiplying element-wise instead of using dot products with columns."],
  }),
  openQ({
    id: "bank-u12-mat-s1-q7",
    difficulty: "foundation",
    stem: "Match each term to its definition: **Dimensions**, **Matrix**, **Scalar**, **Entry** — with definitions: (i) a single regular number, not a matrix; (ii) a single number inside a matrix; (iii) a matrix's size, written as rows $\\times$ columns; (iv) a rectangular arrangement of numbers organized into rows and columns.",
    steps: [
      { reasoning: "Dimensions = rows $\\times$ columns; a matrix is the rectangular array; a scalar is a single number outside a matrix; an entry is one number inside it.", working: "Dimensions$\\to$(iii); Matrix$\\to$(iv); Scalar$\\to$(i); Entry$\\to$(ii)", markCode: "A" },
    ],
    finalAnswer: "Dimensions = size (rows $\\times$ columns); Matrix = rectangular array; Scalar = single number; Entry = single number inside a matrix",
  }),
  mcqQ({
    id: "bank-u12-mat-s1-q8",
    difficulty: "foundation",
    stem: "For $M=\\begin{pmatrix}3&7\\\\1&-2\\\\0&5\\end{pmatrix}$, what are its dimensions?",
    choices: ["$2\\times 3$", "$6\\times 1$", "$3\\times 3$", "$3\\times 2$"],
    correct: 3,
    steps: [
      { reasoning: "Dimensions are rows $\\times$ columns: 3 rows and 2 columns.", working: "$3\\times 2$", markCode: "A" },
    ],
    finalAnswer: "$3\\times 2$",
    commonErrors: ["Writing columns $\\times$ rows instead of rows $\\times$ columns."],
  }),
  mcqQ({
    id: "bank-u12-mat-s1-q9",
    difficulty: "core",
    stem: "A neural network layer has inputs $x=[1\\ \\ 2]$ and weights $W=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ (the identity matrix). What is $xW$?",
    choices: ["$[2\\ \\ 1]$", "$[1\\ \\ 1]$", "$[0\\ \\ 0]$", "$[1\\ \\ 2]$"],
    correct: 3,
    steps: [
      { reasoning: "Multiplying by the identity leaves the vector unchanged.", working: "$xW=[1\\ \\ 2]$", markCode: "M" },
      { reasoning: "Result is $[1\\ \\ 2]$.", markCode: "A" },
    ],
    finalAnswer: "$[1\\ \\ 2]$",
  }),
  mcqQ({
    id: "bank-u12-mat-s2-q1",
    difficulty: "foundation",
    stem: "Given $A=\\begin{pmatrix}2&4\\\\-1&3\\end{pmatrix}$ and $B=\\begin{pmatrix}5&-2\\\\0&6\\end{pmatrix}$, find $A+B$.",
    choices: [
      "$\\begin{pmatrix}7&-6\\\\-1&9\\end{pmatrix}$",
      "$\\begin{pmatrix}7&2\\\\1&9\\end{pmatrix}$",
      "$\\begin{pmatrix}7&2\\\\-1&9\\end{pmatrix}$",
      "$\\begin{pmatrix}-3&6\\\\-1&-3\\end{pmatrix}$",
    ],
    correct: 2,
    steps: [
      { reasoning: "Add corresponding entries.", working: "$A+B=\\begin{pmatrix}2+5&4-2\\\\-1+0&3+6\\end{pmatrix}=\\begin{pmatrix}7&2\\\\-1&9\\end{pmatrix}$", markCode: "M" },
      { reasoning: "Correct sum.", markCode: "A" },
    ],
    finalAnswer: "$\\begin{pmatrix}7&2\\\\-1&9\\end{pmatrix}$",
    commonErrors: ["Adding entries that are not in the same position."],
  }),
  mcqQ({
    id: "bank-u12-mat-s2-q2",
    difficulty: "core",
    stem: "Given $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ and $B=\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}$, find $AB$.",
    choices: [
      "$\\begin{pmatrix}19&22\\\\43&50\\end{pmatrix}$",
      "$\\begin{pmatrix}17&22\\\\39&50\\end{pmatrix}$",
      "$\\begin{pmatrix}19&26\\\\43&58\\end{pmatrix}$",
      "$\\begin{pmatrix}12&16\\\\27&36\\end{pmatrix}$",
    ],
    correct: 0,
    steps: [
      { reasoning: "Row-by-column dot products.", working: "$(1)(5)+(2)(7)=19$, $(1)(6)+(2)(8)=22$, $(3)(5)+(4)(7)=43$, $(3)(6)+(4)(8)=50$", markCode: "M" },
      { reasoning: "$AB=\\begin{pmatrix}19&22\\\\43&50\\end{pmatrix}$.", markCode: "A" },
    ],
    finalAnswer: "$\\begin{pmatrix}19&22\\\\43&50\\end{pmatrix}$",
  }),
  numQ({
    id: "bank-u12-mat-s2-q3",
    difficulty: "core",
    stem: "Find the determinant of $\\begin{pmatrix}3&1\\\\2&5\\end{pmatrix}$.",
    answers: [{ answer: 13 }],
    steps: [
      { reasoning: "For $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, $\\det = ad-bc$.", working: "$\\det=3(5)-1(2)=15-2=13$", markCode: "M" },
      { reasoning: "Determinant is $13$.", markCode: "A" },
    ],
    finalAnswer: "$13$",
  }),
  mcqQ({
    id: "bank-u12-mat-s2-q4",
    difficulty: "foundation",
    stem: "What are the dimensions of the transpose of a $2\\times 3$ matrix?",
    choices: ["$2\\times 3$", "$3\\times 2$", "$6\\times 1$", "$3\\times 3$"],
    correct: 1,
    steps: [
      { reasoning: "Transposing swaps rows and columns.", working: "$2\\times3 \\to 3\\times2$", markCode: "A" },
    ],
    finalAnswer: "$3\\times 2$",
  }),
  mcqQ({
    id: "bank-u12-mat-s2-q5",
    difficulty: "foundation",
    stem: "Given $D=\\begin{pmatrix}4&-1\\\\2&3\\end{pmatrix}$, find $-2D$.",
    choices: [
      "$\\begin{pmatrix}-8&2\\\\-4&-6\\end{pmatrix}$",
      "$\\begin{pmatrix}8&-2\\\\4&6\\end{pmatrix}$",
      "$\\begin{pmatrix}-8&-1\\\\2&-6\\end{pmatrix}$",
      "$\\begin{pmatrix}2&-1\\\\2&3\\end{pmatrix}$",
    ],
    correct: 0,
    steps: [
      { reasoning: "Multiply every entry by $-2$.", working: "$-2D=\\begin{pmatrix}-8&2\\\\-4&-6\\end{pmatrix}$", markCode: "A" },
    ],
    finalAnswer: "$\\begin{pmatrix}-8&2\\\\-4&-6\\end{pmatrix}$",
  }),
  mcqQ({
    id: "bank-u12-mat-s2-q6",
    difficulty: "core",
    stem: "Which of the following is the $3\\times 3$ identity matrix?",
    choices: [
      "$\\begin{pmatrix}1&1&1\\\\0&1&0\\\\0&0&1\\end{pmatrix}$",
      "$\\begin{pmatrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}$",
      "$\\begin{pmatrix}0&0&0\\\\0&0&0\\\\0&0&0\\end{pmatrix}$",
      "$\\begin{pmatrix}3&0&0\\\\0&3&0\\\\0&0&3\\end{pmatrix}$",
    ],
    correct: 1,
    steps: [
      { reasoning: "The identity matrix has 1s on the main diagonal and 0s elsewhere.", working: "$I_3=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}$", markCode: "A" },
    ],
    finalAnswer: "$I_3$",
  }),
  tfQ({
    id: "bank-u12-mat-s2-q7",
    difficulty: "challenge",
    stem: "For square matrices, matrix multiplication is always commutative: $AB=BA$.",
    answer: false,
    steps: [
      { reasoning: "Matrix multiplication is generally not commutative; $AB$ and $BA$ often differ (and may not both be defined).", working: "E.g. $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}\\neq$ reversed product", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-mat-s2-q8",
    difficulty: "core",
    stem: "Matrix addition requires the two matrices to have the same dimensions.",
    answer: true,
    steps: [
      { reasoning: "Only matrices of identical size can be added entry-by-entry.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-mat-s3-q1",
    difficulty: "foundation",
    stem: "Which product is defined, and what is its size?",
    choices: [
      "$\\begin{pmatrix}2\\times3\\end{pmatrix}\\times\\begin{pmatrix}3\\times4\\end{pmatrix} \\to 2\\times4$",
      "$\\begin{pmatrix}2\\times3\\end{pmatrix}\\times\\begin{pmatrix}4\\times3\\end{pmatrix} \\to 2\\times3$",
      "$\\begin{pmatrix}3\\times2\\end{pmatrix}\\times\\begin{pmatrix}3\\times4\\end{pmatrix} \\to 3\\times4$",
      "None of these products is defined",
    ],
    correct: 0,
    steps: [
      { reasoning: "Inner dimensions must match ($3=3$); outer dimensions give the result.", working: "$(2\\times3)(3\\times4)\\to 2\\times4$", markCode: "M" },
      { reasoning: "Correct option.", markCode: "A" },
    ],
    finalAnswer: "$2\\times4$",
  }),
  mcqQ({
    id: "bank-u12-mat-s3-q2",
    difficulty: "core",
    stem: "The determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$ is $0$. What does this tell you about the matrix?",
    choices: [
      "It has no inverse (it is singular)",
      "It is the identity matrix",
      "Its transpose equals itself",
      "It must be a zero matrix",
    ],
    correct: 0,
    steps: [
      { reasoning: "$\\det=ad-bc=1(4)-2(2)=0$; a zero determinant means the matrix is not invertible.", working: "$\\det=4-4=0$", markCode: "M" },
      { reasoning: "A zero determinant implies no inverse exists.", markCode: "A" },
    ],
    finalAnswer: "Singular — no inverse",
  }),
];

/* ===== Concept 3: Systems with quadratics and break-even modelling ===== */

const c3: Question[] = [
  mcqQ({
    id: "bank-u12-sys-s1-q1",
    difficulty: "core",
    stem: "Solve the system $y=x^2+1$ and $y=x+3$. Which point is a solution?",
    choices: ["$(2,3)$", "$(-1,-2)$", "$(2,5)$", "$(1,4)$"],
    correct: 2,
    steps: [
      { reasoning: "Set the equations equal and solve the resulting quadratic.", working: "$x^2+1=x+3 \\Rightarrow x^2-x-2=0 \\Rightarrow (x-2)(x+1)=0$", markCode: "M" },
      { reasoning: "$x=2$ gives $y=2^2+1=5$; the point $(2,5)$ is listed (the other intersection $(-1,2)$ is not offered).", markCode: "A" },
    ],
    finalAnswer: "$(2,5)$",
    commonErrors: ["Substituting into $y=x+3$ and getting a different $y$; check both equations."],
  }),
  tfQ({
    id: "bank-u12-sys-s1-q2",
    difficulty: "core",
    stem: "Two parabolas of the form $y=ax^2+bx+c$ can never have more than 2 solutions (intersection points).",
    answer: true,
    steps: [
      { reasoning: "Setting two quadratics equal produces a quadratic equation, which has at most 2 real roots — so at most 2 intersection points.", working: "$a_1x^2+b_1x+c_1=a_2x^2+b_2x+c_2 \\Rightarrow Ax^2+Bx+C=0$", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-sys-s1-q3",
    difficulty: "foundation",
    stem: "Solve the system $y=x^2-4$ and $y=0$.",
    choices: ["$x=2$ and $x=-2$", "$x=2$ only", "No solution", "$x=4$ and $x=-4$"],
    correct: 0,
    steps: [
      { reasoning: "Intersections with $y=0$ need $x^2-4=0$.", working: "$x^2=4 \\Rightarrow x=\\pm 2$", markCode: "M" },
      { reasoning: "Points are $(2,0)$ and $(-2,0)$.", markCode: "A" },
    ],
    finalAnswer: "$x=\\pm 2$",
  }),
  mcqQ({
    id: "bank-u12-sys-s2-q1",
    difficulty: "core",
    stem: "Find the intersection points of $y=x^2$ and $y=2x+3$.",
    choices: [
      "$(3,9)$ and $(-1,1)$",
      "$(3,9)$ only",
      "$(1,5)$ and $(-3,3)$",
      "No intersection",
    ],
    correct: 0,
    steps: [
      { reasoning: "Set equal: $x^2=2x+3 \\Rightarrow x^2-2x-3=0 \\Rightarrow (x-3)(x+1)=0$.", working: "$x=3$ or $x=-1$", markCode: "M" },
      { reasoning: "For $x=3$: $y=9$; for $x=-1$: $y=1$. Points $(3,9)$ and $(-1,1)$.", markCode: "A" },
    ],
    finalAnswer: "$(3,9)$ and $(-1,1)$",
  }),
  mcqQ({
    id: "bank-u12-sys-s2-q2",
    difficulty: "core",
    stem: "A company's cost is $C(x)=100+10x$ and revenue is $R(x)=25x$. For what $x$ does it break even?",
    choices: ["$x=4$", "$x=6.67$", "$x=10$", "$x=15$"],
    correct: 1,
    steps: [
      { reasoning: "Set $R(x)=C(x)$.", working: "$25x=100+10x \\Rightarrow 15x=100 \\Rightarrow x=\\frac{20}{3}\\approx 6.67$", markCode: "M" },
      { reasoning: "Break-even at $x\\approx 6.67$ units.", markCode: "A" },
    ],
    finalAnswer: "$x=\\frac{20}{3}\\approx 6.67$",
  }),
  mcqQ({
    id: "bank-u12-sys-s2-q3",
    difficulty: "foundation",
    stem: "Find the point of intersection of $y=3x-2$ and $y=x+4$.",
    choices: ["$(3,7)$", "$(2,4)$", "$(1,1)$", "$(4,10)$"],
    correct: 0,
    steps: [
      { reasoning: "Set equal and solve.", working: "$3x-2=x+4 \\Rightarrow 2x=6 \\Rightarrow x=3$, $y=3(3)-2=7$", markCode: "M" },
      { reasoning: "Intersection at $(3,7)$.", markCode: "A" },
    ],
    finalAnswer: "$(3,7)$",
  }),
  tfQ({
    id: "bank-u12-sys-s2-q4",
    difficulty: "core",
    stem: "A line and a parabola can intersect in at most 2 points unless the line coincides with part of the parabola.",
    answer: true,
    steps: [
      { reasoning: "Substituting a line into a quadratic gives a quadratic equation — at most 2 real solutions, unless the equations are identical (infinitely many).", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-sys-s3-q1",
    difficulty: "challenge",
    stem: "How many real solutions does the system $y=x^2+2x+5$ and $y=0$ have?",
    choices: ["2", "1", "0", "Infinitely many"],
    correct: 2,
    steps: [
      { reasoning: "Need $x^2+2x+5=0$; check the discriminant.", working: "$\\Delta = 2^2-4(1)(5)=4-20=-16<0$", markCode: "M" },
      { reasoning: "Negative discriminant means no real roots, so no intersection points.", markCode: "A" },
    ],
    finalAnswer: "0 solutions",
    commonErrors: ["Ignoring the discriminant and assuming every quadratic meets $y=0$ twice."],
  }),
];

export const lesson121: Lesson = {
  id: "bank-u12-roots-matrices",
  code: "12-1",
  title: "Polynomial Roots, Complex Numbers & Matrices",
  goal: "I CAN use synthetic division and the Remainder Theorem to find polynomial roots, perform arithmetic with complex numbers, and carry out basic matrix operations including dimensions, scalar multiplication, addition, multiplication and determinants.",
  standards: ["IB.AA.2.9", "IB.AA.2.10", "IB.AI.SL.1.10"],
  vocabulary: [
    {
      term: "Synthetic division",
      definition: "A shortcut for dividing a polynomial by $(x-a)$; a zero remainder confirms $a$ is a root.",
    },
    {
      term: "Conjugate pair",
      definition: "For real-coefficient polynomials, non-real roots appear as $a+bi$ and $a-bi$.",
    },
    {
      term: "Matrix dimensions",
      definition: "Written rows $\\times$ columns; multiplication requires inner dimensions to match.",
    },
  ],
  concepts: [
    {
      id: "bank-u12-roots-complex",
      title: "Polynomial roots and complex numbers",
      skill:
        "Apply synthetic division, the Remainder Theorem and the Fundamental Theorem of Algebra; perform arithmetic with complex numbers including conjugates, modulus and powers of $i$.",
      lesson: {
        sections: [
          {
            heading: "Roots of polynomials",
            body: "A degree-$n$ polynomial has exactly $n$ complex roots counting multiplicity (Fundamental Theorem of Algebra). Synthetic division by $(x-a)$ gives a quotient whose roots, together with $a$, are all the roots. For real coefficients, non-real roots come in conjugate pairs.",
          },
          {
            heading: "Complex arithmetic",
            body: "Add real and imaginary parts separately. Multiplying by the conjugate clears denominators: $\\frac{z}{w}=\\frac{z\\bar w}{|w|^2}$. Powers of $i$ cycle with period 4: $i, -1, -i, 1$.",
          },
        ],
        keyFormulas: [
          {
            name: "Modulus",
            statement: "$|a+bi|=\\sqrt{a^2+b^2}$",
          },
          {
            name: "Conjugate product",
            statement: "$(a+bi)(a-bi)=a^2+b^2$",
          },
        ],
        workedExample: {
          problem: "Find the remaining roots of $x^3-x^2+x-1=0$ given $x=1$ is a root.",
          solution: "Synthetic division gives quotient $x^2+1=0$, so $x=\\pm i$.",
        },
      },
      questions: c1,
    },
    {
      id: "bank-u12-matrices",
      title: "Matrix operations",
      skill:
        "Identify matrix dimensions, add and scalar-multiply matrices, multiply matrices and row vectors, and compute $2\\times2$ determinants.",
      lesson: {
        sections: [
          {
            heading: "Dimensions and compatibility",
            body: "Dimensions are rows $\\times$ columns. $A+B$ needs equal dimensions; $AB$ needs columns of $A$ = rows of $B$, and the result has A's rows and B's columns.",
          },
          {
            heading: "Multiplication and determinants",
            body: "Each entry of $AB$ is the dot product of a row of $A$ with a column of $B$. For $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, $\\det=ad-bc$; a zero determinant means no inverse exists.",
          },
        ],
        keyFormulas: [
          {
            name: "Determinant",
            statement: "$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$",
          },
        ],
        workedExample: {
          problem: "Find $AB$ for $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $B=\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}$.",
          solution: "$AB=\\begin{pmatrix}19&22\\\\43&50\\end{pmatrix}$.",
        },
      },
      questions: c2,
    },
    {
      id: "bank-u12-systems-be",
      title: "Quadratic systems and break-even analysis",
      skill:
        "Solve systems combining linear and quadratic equations, count intersection points, and find break-even points from cost and revenue functions.",
      lesson: {
        sections: [
          {
            heading: "Line–parabola intersections",
            body: "Setting $y=x^2+bx+c$ equal to a line gives a quadratic, so there are 0, 1 or 2 intersection points. Two parabolas likewise intersect in at most 2 points.",
          },
          {
            heading: "Break-even points",
            body: "Break-even solves $R(x)=C(x)$. With quadratic cost this gives a quadratic with typically two break-even points — the lower and upper limits of profitability.",
          },
        ],
        keyFormulas: [
          {
            name: "Break-even condition",
            statement: "$R(x)=C(x)$",
          },
        ],
        workedExample: {
          problem: "Cost $C(x)=0.5x^2+10x+200$, revenue $R(x)=50x$. Find break-even points.",
          solution: "$x^2-80x+400=0 \\Rightarrow x\\approx 5.36$ or $74.64$.",
        },
      },
      questions: c3,
    },
  ],
};
