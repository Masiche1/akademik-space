import type { Lesson } from "../../../types.ts";
import { manualQ } from "./qlib.ts";

export const lesson: Lesson = {
  id: "bank-u10-log-expand",
  unitId: "unit-10",
  title: "Expanding & Condensing Logarithms",
  description: "Expand logarithms of products, quotients and powers, and condense sums and differences into a single logarithm.",
  questions: [
    manualQ({
      id: "bank-u10-log-expand-q01",
      difficulty: "core",
      stem: "Expand fully. $$\\log_2(4x)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{2}(4x)=2 + \\log_{2}x$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2 + \\log_{2}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q02",
      difficulty: "core",
      stem: "Expand fully. $$\\log_3(9x)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{3}(9x)=2 + \\log_{3}x$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2 + \\log_{3}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q03",
      difficulty: "core",
      stem: "Expand fully. $$\\log_5(x^3)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{5}(x^3)=3\\log_{5}x$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3\\log_{5}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q04",
      difficulty: "core",
      stem: "Expand fully. $$\\log_2(8x^2)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{2}(8x^2)=3 + 2\\log_{2}x$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3 + 2\\log_{2}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q05",
      difficulty: "core",
      stem: "Expand fully. $$\\log_3(27xy)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{3}(27xy)=3 + \\log_{3}x + \\log_{3}y$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3 + \\log_{3}x + \\log_{3}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q06",
      difficulty: "core",
      stem: "Expand fully. $$\\log_5\\left(\\frac{x}{y}\\right)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{5}(\\left(\\frac{x}{y}\\right))=\\log_{5}x -\\log_{5}y$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}x -\\log_{5}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q07",
      difficulty: "core",
      stem: "Expand fully. $$\\log_2(x^3y^2)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{2}(x^3y^2)=3\\log_{2}x + 2\\log_{2}y$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3\\log_{2}x + 2\\log_{2}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q08",
      difficulty: "core",
      stem: "Expand fully. $$\\log_4\\left(\\frac{x^2}{y^3}\\right)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{4}(\\left(\\frac{x^2}{y^3}\\right))=2\\log_{4}x -3\\log_{4}y$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2\\log_{4}x -3\\log_{4}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q09",
      difficulty: "core",
      stem: "Expand fully. $$\\log_3\\left(\\frac{9x^4y^2}{z^3}\\right)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{3}(\\left(\\frac{9x^4y^2}{z^3}\\right))=2 + 4\\log_{3}x + 2\\log_{3}y -3\\log_{3}z$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2 + 4\\log_{3}x + 2\\log_{3}y -3\\log_{3}z"
    }),
    manualQ({
      id: "bank-u10-log-expand-q10",
      difficulty: "core",
      stem: "Expand fully. $$\\log_5\\left(\\frac{25a^3b^2}{c^4}\\right)$$",
      steps: [
      { reasoning: "Apply the laws: $\\log_b(MN)=\\log_b M+\\log_b N$, $\\log_b(M/N)=\\log_b M-\\log_b N$, $\\log_b(M^k)=k\\log_b M$.", working: "$\\log_{5}(\\left(\\frac{25a^3b^2}{c^4}\\right))=2 + 3\\log_{5}a + 2\\log_{5}b -4\\log_{5}c$", marks: 1, markCode: "M" },
      { reasoning: "Expand fully, one logarithm per factor.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2 + 3\\log_{5}a + 2\\log_{5}b -4\\log_{5}c"
    }),
    manualQ({
      id: "bank-u10-log-expand-q11",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_2 x+\\log_2 4$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{2}}\\left(x \\cdot 4\\right)=\\log_{2}(4x)$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}(4x)"
    }),
    manualQ({
      id: "bank-u10-log-expand-q12",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_3 x+\\log_3 y$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{3}}\\left(x \\cdot y\\right)=\\log_{3}(xy)$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}(xy)"
    }),
    manualQ({
      id: "bank-u10-log-expand-q13",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_5 a-\\log_5 b$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{5}}\\left(a \\cdot b^{-1}\\right)=\\log_{5}(\\frac{a}{b})$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(\\frac{a}{b})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q14",
      difficulty: "core",
      stem: "Write as a single logarithm. $$2\\log_2 x$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{2}}\\left(x^{2}\\right)=\\log_{2}(x^{2})$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}(x^{2})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q15",
      difficulty: "core",
      stem: "Write as a single logarithm. $$3\\log_3 y$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{3}}\\left(y^{3}\\right)=\\log_{3}(y^{3})$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}(y^{3})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q16",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_4 x+\\log_4 y-\\log_4 z$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{4}}\\left(x \\cdot y \\cdot z^{-1}\\right)=\\log_{4}(\\frac{xy}{z})$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{4}(\\frac{xy}{z})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q17",
      difficulty: "core",
      stem: "Write as a single logarithm. $$2\\log_5 a+3\\log_5 b$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{5}}\\left(a^{2} \\cdot b^{3}\\right)=\\log_{5}(a^{2}b^{3})$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(a^{2}b^{3})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q18",
      difficulty: "core",
      stem: "Write as a single logarithm. $$3\\log_2 x-2\\log_2 y$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{2}}\\left(x^{3} \\cdot y^{-2}\\right)=\\log_{2}(\\frac{x^{3}}{y^{2}})$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}(\\frac{x^{3}}{y^{2}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q19",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_3 a+2\\log_3 b-\\log_3 c$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{3}}\\left(a \\cdot b^{2} \\cdot c^{-1}\\right)=\\log_{3}(\\frac{ab^{2}}{c})$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}(\\frac{ab^{2}}{c})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q20",
      difficulty: "core",
      stem: "Write as a single logarithm. $$2\\log_4 x+3\\log_4 y-\\frac12\\log_4 z$$",
      steps: [
      { reasoning: "Use $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$ and $k\\log_b M=\\log_b(M^k)$ in reverse.", working: "$\\log_{{4}}\\left(x^{2} \\cdot y^{3} \\cdot z^{-1/2}\\right)=\\log_{4}(\\frac{x^{2}y^{3}}{z^{\\frac{1}{2}}})$", marks: 1, markCode: "M" },
      { reasoning: "Combine the arguments into one expression.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{4}(\\frac{x^{2}y^{3}}{z^{\\frac{1}{2}}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q21",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{3}(\\frac{3x}{b^{2}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{3}(\\frac{3x}{b^{2}})=1 -2\\log_{3}b + \\log_{3}x$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1 -2\\log_{3}b + \\log_{3}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q22",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{2}(\\frac{\\frac{1}{4}}{x^{2}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{2}(\\frac{\\frac{1}{4}}{x^{2}})=-2 -2\\log_{2}x$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-2 -2\\log_{2}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q23",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{3}(\\frac{27}{a})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{3}(\\frac{27}{a})=3 -\\log_{3}a$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3 -\\log_{3}a"
    }),
    manualQ({
      id: "bank-u10-log-expand-q24",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{5}(\\frac{125b^{2}}{a})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{5}(\\frac{125b^{2}}{a})=3 -\\log_{5}a + 2\\log_{5}b$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3 -\\log_{5}a + 2\\log_{5}b"
    }),
    manualQ({
      id: "bank-u10-log-expand-q25",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{7}(\\frac{1}{a})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{7}(\\frac{1}{a})=-\\log_{7}a$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-\\log_{7}a"
    }),
    manualQ({
      id: "bank-u10-log-expand-q26",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{7}(\\frac{\\frac{1}{7}}{a^{3}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{7}(\\frac{\\frac{1}{7}}{a^{3}})=-1 -3\\log_{7}a$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-1 -3\\log_{7}a"
    }),
    manualQ({
      id: "bank-u10-log-expand-q27",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{7}(343a^{3}b^{3})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{7}(343a^{3}b^{3})=3 + 3\\log_{7}a + 3\\log_{7}b$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3 + 3\\log_{7}a + 3\\log_{7}b"
    }),
    manualQ({
      id: "bank-u10-log-expand-q28",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{7}(\\frac{49}{y^{2}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{7}(\\frac{49}{y^{2}})=2 -2\\log_{7}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2 -2\\log_{7}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q29",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{3}(3)$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{3}(3)=1$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-expand-q30",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{3}(\\frac{1}{9}y^{2})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{3}(\\frac{1}{9}y^{2})=-2 + 2\\log_{3}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-2 + 2\\log_{3}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q31",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{2}(\\frac{\\frac{1}{2}y}{b^{2}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{2}(\\frac{\\frac{1}{2}y}{b^{2}})=-1 -2\\log_{2}b + \\log_{2}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-1 -2\\log_{2}b + \\log_{2}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q32",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{5}(5y^{3})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{5}(5y^{3})=1 + 3\\log_{5}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1 + 3\\log_{5}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q33",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{7}(\\frac{1}{7}x^{2})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{7}(\\frac{1}{7}x^{2})=-1 + 2\\log_{7}x$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-1 + 2\\log_{7}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q34",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{2}(\\frac{\\frac{1}{8}b}{y^{2}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{2}(\\frac{\\frac{1}{8}b}{y^{2}})=-3 + \\log_{2}b -2\\log_{2}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-3 + \\log_{2}b -2\\log_{2}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q35",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{5}(\\frac{5a^{4}}{b})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{5}(\\frac{5a^{4}}{b})=1 + 4\\log_{5}a -\\log_{5}b$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1 + 4\\log_{5}a -\\log_{5}b"
    }),
    manualQ({
      id: "bank-u10-log-expand-q36",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{2}(y^{3})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{2}(y^{3})=3\\log_{2}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3\\log_{2}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q37",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{5}(\\frac{5}{bx^{3}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{5}(\\frac{5}{bx^{3}})=1 -\\log_{5}b -3\\log_{5}x$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1 -\\log_{5}b -3\\log_{5}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q38",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{3}(\\frac{1}{9}b^{3})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{3}(\\frac{1}{9}b^{3})=-2 + 3\\log_{3}b$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-2 + 3\\log_{3}b"
    }),
    manualQ({
      id: "bank-u10-log-expand-q39",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{2}(\\frac{\\frac{1}{8}x^{3}}{a^{2}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{2}(\\frac{\\frac{1}{8}x^{3}}{a^{2}})=-3 -2\\log_{2}a + 3\\log_{2}x$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-3 -2\\log_{2}a + 3\\log_{2}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q40",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{5}(\\frac{\\frac{1}{5}}{x^{2}y})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{5}(\\frac{\\frac{1}{5}}{x^{2}y})=-1 -2\\log_{5}x -\\log_{5}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-1 -2\\log_{5}x -\\log_{5}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q41",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{2}(\\frac{8b^{3}}{a^{3}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{2}(\\frac{8b^{3}}{a^{3}})=3 -3\\log_{2}a + 3\\log_{2}b$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3 -3\\log_{2}a + 3\\log_{2}b"
    }),
    manualQ({
      id: "bank-u10-log-expand-q42",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{5}(\\frac{\\frac{1}{5}}{a^{3}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{5}(\\frac{\\frac{1}{5}}{a^{3}})=-1 -3\\log_{5}a$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-1 -3\\log_{5}a"
    }),
    manualQ({
      id: "bank-u10-log-expand-q43",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{5}(\\frac{1}{y^{2}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{5}(\\frac{1}{y^{2}})=-2\\log_{5}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-2\\log_{5}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q44",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{7}(\\frac{\\frac{1}{343}}{y^{3}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{7}(\\frac{\\frac{1}{343}}{y^{3}})=-3 -3\\log_{7}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-3 -3\\log_{7}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q45",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{7}(343b^{4}y^{3})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{7}(343b^{4}y^{3})=3 + 4\\log_{7}b + 3\\log_{7}y$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3 + 4\\log_{7}b + 3\\log_{7}y"
    }),
    manualQ({
      id: "bank-u10-log-expand-q46",
      difficulty: "core",
      stem: "Expand fully. $$\\log_{2}(\\frac{1}{x^{2}})$$",
      steps: [
      { reasoning: "Apply the logarithm laws to split the argument into factors.", working: "$\\log_{2}(\\frac{1}{x^{2}})=-2\\log_{2}x$", marks: 1, markCode: "M" },
      { reasoning: "Write each factor as its own logarithm term.", marks: 1, markCode: "A" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-2\\log_{2}x"
    }),
    manualQ({
      id: "bank-u10-log-expand-q47",
      difficulty: "core",
      stem: "Write as a single logarithm. $$3\\log_{5}x^{3} - \\log_{5}y$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$3\\log_{5}x^{3} - \\log_{5}y=\\log_{5}(\\frac{x^{9}}{y})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(\\frac{x^{9}}{y})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q48",
      difficulty: "core",
      stem: "Write as a single logarithm. $$3\\log_{2}y^{3} + \\log_{2}b^{2} - \\log_{2}x^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$3\\log_{2}y^{3} + \\log_{2}b^{2} - \\log_{2}x^{3}=\\log_{2}(\\frac{b^{2}y^{9}}{x^{3}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}(\\frac{b^{2}y^{9}}{x^{3}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q49",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{7}x^{2} - \\log_{7}x$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{7}x^{2} - \\log_{7}x=\\log_{7}(x)$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}(x)"
    }),
    manualQ({
      id: "bank-u10-log-expand-q50",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-\\log_{5}a - \\log_{5}a^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-\\log_{5}a - \\log_{5}a^{3}=\\log_{5}(\\frac{1}{a^{4}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(\\frac{1}{a^{4}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q51",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{7}y^{3} + 2\\log_{7}y^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{7}y^{3} + 2\\log_{7}y^{3}=\\log_{7}(y^{9})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}(y^{9})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q52",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-2\\log_{2}a^{2} - \\log_{2}a^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-2\\log_{2}a^{2} - \\log_{2}a^{3}=\\log_{2}(\\frac{1}{a^{7}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}(\\frac{1}{a^{7}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q53",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-3\\log_{5}x + \\log_{5}y^{2}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-3\\log_{5}x + \\log_{5}y^{2}=\\log_{5}(\\frac{y^{2}}{x^{3}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(\\frac{y^{2}}{x^{3}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q54",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{7}b - \\log_{7}y^{2}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{7}b - \\log_{7}y^{2}=\\log_{7}(\\frac{b}{y^{2}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}(\\frac{b}{y^{2}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q55",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-3\\log_{5}b - \\log_{5}a^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-3\\log_{5}b - \\log_{5}a^{3}=\\log_{5}(\\frac{1}{a^{3}b^{3}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(\\frac{1}{a^{3}b^{3}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q56",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{5}a^{2} + \\log_{5}m$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{5}a^{2} + \\log_{5}m=\\log_{5}(a^{2}m)$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(a^{2}m)"
    }),
    manualQ({
      id: "bank-u10-log-expand-q57",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-2\\log_{7}x^{2} + 3\\log_{7}a^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-2\\log_{7}x^{2} + 3\\log_{7}a^{3}=\\log_{7}(\\frac{a^{9}}{x^{4}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}(\\frac{a^{9}}{x^{4}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q58",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-\\log_{7}a^{3} + 3\\log_{7}m$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-\\log_{7}a^{3} + 3\\log_{7}m=\\log_{7}(\\frac{m^{3}}{a^{3}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}(\\frac{m^{3}}{a^{3}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q59",
      difficulty: "core",
      stem: "Write as a single logarithm. $$2\\log_{7}b^{3} + \\log_{7}y^{3} + \\log_{7}x$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$2\\log_{7}b^{3} + \\log_{7}y^{3} + \\log_{7}x=\\log_{7}(b^{6}xy^{3})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}(b^{6}xy^{3})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q60",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-3\\log_{2}a + 2\\log_{2}y - \\log_{2}a^{2}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-3\\log_{2}a + 2\\log_{2}y - \\log_{2}a^{2}=\\log_{2}(\\frac{y^{2}}{a^{5}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}(\\frac{y^{2}}{a^{5}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q61",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{2}y^{2} + 2\\log_{2}b$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{2}y^{2} + 2\\log_{2}b=\\log_{2}(b^{2}y^{2})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}(b^{2}y^{2})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q62",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{3}x^{2} + \\log_{3}b^{3} + \\log_{3}x$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{3}x^{2} + \\log_{3}b^{3} + \\log_{3}x=\\log_{3}(b^{3}x^{3})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}(b^{3}x^{3})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q63",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{5}b^{3} + \\log_{5}m^{2}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{5}b^{3} + \\log_{5}m^{2}=\\log_{5}(b^{3}m^{2})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(b^{3}m^{2})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q64",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-3\\log_{7}x^{2} + 2\\log_{7}a^{2}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-3\\log_{7}x^{2} + 2\\log_{7}a^{2}=\\log_{7}(\\frac{a^{4}}{x^{6}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}(\\frac{a^{4}}{x^{6}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q65",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{2}b^{2} + 3\\log_{2}y^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{2}b^{2} + 3\\log_{2}y^{3}=\\log_{2}(b^{2}y^{9})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}(b^{2}y^{9})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q66",
      difficulty: "core",
      stem: "Write as a single logarithm. $$\\log_{3}y + \\log_{3}x^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$\\log_{3}y + \\log_{3}x^{3}=\\log_{3}(x^{3}y)$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}(x^{3}y)"
    }),
    manualQ({
      id: "bank-u10-log-expand-q67",
      difficulty: "core",
      stem: "Write as a single logarithm. $$2\\log_{7}y^{3} + 3\\log_{7}x^{3} - 2\\log_{7}y^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$2\\log_{7}y^{3} + 3\\log_{7}x^{3} - 2\\log_{7}y^{3}=\\log_{7}(x^{9})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}(x^{9})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q68",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-\\log_{5}y + 3\\log_{5}b^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-\\log_{5}y + 3\\log_{5}b^{3}=\\log_{5}(\\frac{b^{9}}{y})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(\\frac{b^{9}}{y})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q69",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-2\\log_{5}y^{3} + \\log_{5}b$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-2\\log_{5}y^{3} + \\log_{5}b=\\log_{5}(\\frac{b}{y^{6}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}(\\frac{b}{y^{6}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q70",
      difficulty: "core",
      stem: "Write as a single logarithm. $$3\\log_{3}a + \\log_{3}m^{2}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$3\\log_{3}a + \\log_{3}m^{2}=\\log_{3}(a^{3}m^{2})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}(a^{3}m^{2})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q71",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-\\log_{3}a^{2} + \\log_{3}x$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-\\log_{3}a^{2} + \\log_{3}x=\\log_{3}(\\frac{x}{a^{2}})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}(\\frac{x}{a^{2}})"
    }),
    manualQ({
      id: "bank-u10-log-expand-q72",
      difficulty: "core",
      stem: "Write as a single logarithm. $$-\\log_{3}x + 3\\log_{3}a^{3}$$",
      steps: [
      { reasoning: "Reverse the logarithm laws: $k\\log_b M=\\log_b(M^k)$, $\\log_b M+\\log_b N=\\log_b(MN)$, $\\log_b M-\\log_b N=\\log_b\\frac{M}{N}$.", working: "$-\\log_{3}x + 3\\log_{3}a^{3}=\\log_{3}(\\frac{a^{9}}{x})$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}(\\frac{a^{9}}{x})"
    }),
  ],
};
