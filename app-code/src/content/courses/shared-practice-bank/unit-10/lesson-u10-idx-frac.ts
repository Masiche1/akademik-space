import type { Lesson } from "../../../types.ts";
import { manualQ } from "./qlib.ts";

export const lesson: Lesson = {
  id: "bank-u10-idx-frac",
  unitId: "unit-10",
  title: "Fractional & Complex Indices",
  description: "Evaluate fractional indices and simplify complex expressions with positive and negative indices.",
  questions: [
    manualQ({
      id: "bank-u10-idx-frac-q01",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 243^{\\frac{2}{5}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^5=243$, $\\sqrt[5]{243}=3$.", working: "$243^{\\frac{2}{5}}=3^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{2}=9$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q02",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 125^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^3=125$, $\\sqrt[3]{125}=5$.", working: "$125^{\\frac{2}{3}}=5^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{2}=25$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "25"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q03",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 16^{\\frac{2}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $2^4=16$, $\\sqrt[4]{16}=2$.", working: "$16^{\\frac{2}{4}}=2^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$2^{2}=4$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q04",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 27^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^3=27$, $\\sqrt[3]{27}=3$.", working: "$27^{\\frac{2}{3}}=3^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{2}=9$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q05",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 3125^{\\frac{3}{5}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^5=3125$, $\\sqrt[5]{3125}=5$.", working: "$3125^{\\frac{3}{5}}=5^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{3}=125$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "125"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q06",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 81^{\\frac{3}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^4=81$, $\\sqrt[4]{81}=3$.", working: "$81^{\\frac{3}{4}}=3^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{3}=27$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "27"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q07",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 625^{\\frac{3}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^4=625$, $\\sqrt[4]{625}=5$.", working: "$625^{\\frac{3}{4}}=5^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{3}=125$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "125"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q08",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 27^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^3=27$, $\\sqrt[3]{27}=3$.", working: "$27^{\\frac{2}{3}}=3^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{2}=9$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q09",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 216^{\\frac{1}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $6^3=216$, $\\sqrt[3]{216}=6$.", working: "$216^{\\frac{1}{3}}=6^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$6^{1}=6$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q10",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 9^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^2=9$, $\\sqrt[2]{9}=3$.", working: "$9^{\\frac{1}{2}}=3^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{1}=3$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q11",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 1296^{\\frac{2}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $6^4=1296$, $\\sqrt[4]{1296}=6$.", working: "$1296^{\\frac{2}{4}}=6^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$6^{2}=36$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "36"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q12",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 125^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^3=125$, $\\sqrt[3]{125}=5$.", working: "$125^{\\frac{2}{3}}=5^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{2}=25$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "25"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q13",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 216^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $6^3=216$, $\\sqrt[3]{216}=6$.", working: "$216^{\\frac{2}{3}}=6^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$6^{2}=36$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "36"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q14",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 243^{\\frac{2}{5}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^5=243$, $\\sqrt[5]{243}=3$.", working: "$243^{\\frac{2}{5}}=3^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{2}=9$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q15",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 625^{\\frac{2}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^4=625$, $\\sqrt[4]{625}=5$.", working: "$625^{\\frac{2}{4}}=5^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{2}=25$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "25"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q16",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 625^{\\frac{1}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^4=625$, $\\sqrt[4]{625}=5$.", working: "$625^{\\frac{1}{4}}=5^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{1}=5$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q17",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 625^{\\frac{3}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^4=625$, $\\sqrt[4]{625}=5$.", working: "$625^{\\frac{3}{4}}=5^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{3}=125$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "125"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q18",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 3125^{\\frac{1}{5}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^5=3125$, $\\sqrt[5]{3125}=5$.", working: "$3125^{\\frac{1}{5}}=5^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{1}=5$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q19",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 3125^{\\frac{1}{5}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^5=3125$, $\\sqrt[5]{3125}=5$.", working: "$3125^{\\frac{1}{5}}=5^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{1}=5$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q20",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 36^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $6^2=36$, $\\sqrt[2]{36}=6$.", working: "$36^{\\frac{1}{2}}=6^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$6^{1}=6$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q21",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 7776^{\\frac{2}{5}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $6^5=7776$, $\\sqrt[5]{7776}=6$.", working: "$7776^{\\frac{2}{5}}=6^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$6^{2}=36$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "36"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q22",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 25^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^2=25$, $\\sqrt[2]{25}=5$.", working: "$25^{\\frac{1}{2}}=5^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{1}=5$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q23",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 64^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $4^3=64$, $\\sqrt[3]{64}=4$.", working: "$64^{\\frac{2}{3}}=4^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$4^{2}=16$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "16"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q24",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 27^{\\frac{1}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^3=27$, $\\sqrt[3]{27}=3$.", working: "$27^{\\frac{1}{3}}=3^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{1}=3$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q25",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 36^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $6^2=36$, $\\sqrt[2]{36}=6$.", working: "$36^{\\frac{1}{2}}=6^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$6^{1}=6$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q26",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 36^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $6^2=36$, $\\sqrt[2]{36}=6$.", working: "$36^{\\frac{1}{2}}=6^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$6^{1}=6$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q27",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 1296^{\\frac{1}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $6^4=1296$, $\\sqrt[4]{1296}=6$.", working: "$1296^{\\frac{1}{4}}=6^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$6^{1}=6$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q28",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 27^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^3=27$, $\\sqrt[3]{27}=3$.", working: "$27^{\\frac{2}{3}}=3^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{2}=9$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q29",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 625^{\\frac{3}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^4=625$, $\\sqrt[4]{625}=5$.", working: "$625^{\\frac{3}{4}}=5^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{3}=125$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "125"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q30",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 1024^{\\frac{3}{5}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $4^5=1024$, $\\sqrt[5]{1024}=4$.", working: "$1024^{\\frac{3}{5}}=4^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$4^{3}=64$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "64"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q31",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 81^{\\frac{2}{4}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^4=81$, $\\sqrt[4]{81}=3$.", working: "$81^{\\frac{2}{4}}=3^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{2}=9$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q32",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 125^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^3=125$, $\\sqrt[3]{125}=5$.", working: "$125^{\\frac{2}{3}}=5^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{2}=25$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "25"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q33",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 27^{\\frac{1}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $3^3=27$, $\\sqrt[3]{27}=3$.", working: "$27^{\\frac{1}{3}}=3^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{1}=3$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q34",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 125^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^3=125$, $\\sqrt[3]{125}=5$.", working: "$125^{\\frac{2}{3}}=5^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{2}=25$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "25"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q35",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 16^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $4^2=16$, $\\sqrt[2]{16}=4$.", working: "$16^{\\frac{1}{2}}=4^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$4^{1}=4$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q36",
      difficulty: "core",
      stem: "Evaluate, giving your answer as an integer. $$ 25^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. Since $5^2=25$, $\\sqrt[2]{25}=5$.", working: "$25^{\\frac{1}{2}}=5^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{1}=5$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q37",
      difficulty: "core",
      stem: "Simplify. $$ x^{\\frac{1}{2}}\\timesx^{1} $$",
      steps: [
      { reasoning: "Add the fractional indices (same base).", working: "$x^{\\frac{1}{2}+1}=x^{1}\\sqrt{x}$", marks: 1, markCode: "M" },
      { reasoning: "Simplify.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x^{1}\\sqrt{x}"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q38",
      difficulty: "core",
      stem: "Simplify. $$ y^{\\frac{3}{2}}\\timesy^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Add the fractional indices (same base).", working: "$y^{\\frac{3}{2}+\\frac{1}{2}}=y^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Simplify.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "y^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q39",
      difficulty: "core",
      stem: "Simplify. $$ x^{1}\\timesx^{\\frac{3}{2}} $$",
      steps: [
      { reasoning: "Add the fractional indices (same base).", working: "$x^{1+\\frac{3}{2}}=x^{2}\\sqrt{x}$", marks: 1, markCode: "M" },
      { reasoning: "Simplify.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x^{2}\\sqrt{x}"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q40",
      difficulty: "core",
      stem: "Simplify. $$ x^{1}\\timesx^{\\frac{1}{2}} $$",
      steps: [
      { reasoning: "Add the fractional indices (same base).", working: "$x^{1+\\frac{1}{2}}=x^{1}\\sqrt{x}$", marks: 1, markCode: "M" },
      { reasoning: "Simplify.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x^{1}\\sqrt{x}"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q41",
      difficulty: "core",
      stem: "Simplify. $$ a^{\\frac{3}{2}}\\timesa^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Add the fractional indices (same base).", working: "$a^{\\frac{3}{2}+\\frac{2}{3}}=a^{\\frac{13}{6}}$", marks: 1, markCode: "M" },
      { reasoning: "Simplify.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "a^{\\frac{13}{6}}"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q42",
      difficulty: "core",
      stem: "Simplify. $$ y^{\\frac{1}{2}}\\timesy^{\\frac{3}{2}} $$",
      steps: [
      { reasoning: "Add the fractional indices (same base).", working: "$y^{\\frac{1}{2}+\\frac{3}{2}}=y^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Simplify.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "y^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q43",
      difficulty: "core",
      stem: "Simplify. $$ x^{1}\\timesx^{\\frac{2}{3}} $$",
      steps: [
      { reasoning: "Add the fractional indices (same base).", working: "$x^{1+\\frac{2}{3}}=x^{1}\\sqrt[3]{x}^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Simplify.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x^{1}\\sqrt[3]{x}^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-frac-q44",
      difficulty: "core",
      stem: "Simplify. $$ x^{\\frac{2}{3}}\\timesx^{\\frac{1}{3}} $$",
      steps: [
      { reasoning: "Add the fractional indices (same base).", working: "$x^{\\frac{2}{3}+\\frac{1}{3}}=x$", marks: 1, markCode: "M" },
      { reasoning: "Simplify.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x"
    }),
  ],
};
