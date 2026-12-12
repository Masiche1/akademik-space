import type { Lesson } from "../../../types.ts";
import { manualQ } from "./qlib.ts";

export const lesson: Lesson = {
  id: "bank-u10-idx-eq",
  unitId: "unit-10",
  title: "Equations with Indices",
  description: "Solve equations where the unknown appears in an index, including quadratics in disguise via substitution.",
  questions: [
    manualQ({
      id: "bank-u10-idx-eq-q01",
      difficulty: "core",
      stem: "Solve for $x$. $$ 8^{3x-3}=4096 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$8^{3x-3}=8^{4}$ (since $4096=8^{4}$). Equate indices: $3x-3=4$, so $x=\\frac{7}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{7}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q02",
      difficulty: "core",
      stem: "Solve for $x$. $$ 2^{x-1}=4 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$2^{x-1}=2^{2}$ (since $4=2^{2}$). Equate indices: $x-1=2$, so $x=3$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q03",
      difficulty: "core",
      stem: "Solve for $x$. $$ 27^{2x+2}=531441 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$27^{2x+2}=27^{4}$ (since $531441=27^{4}$). Equate indices: $2x+2=4$, so $x=1$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q04",
      difficulty: "core",
      stem: "Solve for $x$. $$ 8^{2x+4}=4096 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$8^{2x+4}=8^{4}$ (since $4096=8^{4}$). Equate indices: $2x+4=4$, so $x=0$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q05",
      difficulty: "core",
      stem: "Solve for $x$. $$ 3^{3x-1}=3 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$3^{3x-1}=3^{1}$ (since $3=3^{1}$). Equate indices: $3x-1=1$, so $x=\\frac{2}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q06",
      difficulty: "core",
      stem: "Solve for $x$. $$ 25^{2x-3}=390625 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$25^{2x-3}=25^{4}$ (since $390625=25^{4}$). Equate indices: $2x-3=4$, so $x=\\frac{7}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{7}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q07",
      difficulty: "core",
      stem: "Solve for $x$. $$ 3^{2x+3}=27 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$3^{2x+3}=3^{3}$ (since $27=3^{3}$). Equate indices: $2x+3=3$, so $x=0$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q08",
      difficulty: "core",
      stem: "Solve for $x$. $$ 3^{3x+1}=729 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$3^{3x+1}=3^{6}$ (since $729=3^{6}$). Equate indices: $3x+1=6$, so $x=\\frac{5}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{5}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q09",
      difficulty: "core",
      stem: "Solve for $x$. $$ 4^{3x-2}=4096 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$4^{3x-2}=4^{6}$ (since $4096=4^{6}$). Equate indices: $3x-2=6$, so $x=\\frac{8}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{8}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q10",
      difficulty: "core",
      stem: "Solve for $x$. $$ 9^{2x+3}=531441 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$9^{2x+3}=9^{6}$ (since $531441=9^{6}$). Equate indices: $2x+3=6$, so $x=\\frac{3}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q11",
      difficulty: "core",
      stem: "Solve for $x$. $$ 9^{3x+1}=6561 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$9^{3x+1}=9^{4}$ (since $6561=9^{4}$). Equate indices: $3x+1=4$, so $x=1$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q12",
      difficulty: "core",
      stem: "Solve for $x$. $$ 4^{x}=16 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$4^{x}=4^{2}$ (since $16=4^{2}$). Equate indices: $x=2$, so $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q13",
      difficulty: "core",
      stem: "Solve for $x$. $$ 7^{2x+2}=117649 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$7^{2x+2}=7^{6}$ (since $117649=7^{6}$). Equate indices: $2x+2=6$, so $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q14",
      difficulty: "core",
      stem: "Solve for $x$. $$ 25^{x+4}=15625 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$25^{x+4}=25^{3}$ (since $15625=25^{3}$). Equate indices: $x+4=3$, so $x=-1$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-1"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q15",
      difficulty: "core",
      stem: "Solve for $x$. $$ 9^{2x}=729 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$9^{2x}=9^{3}$ (since $729=9^{3}$). Equate indices: $2x=3$, so $x=\\frac{3}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q16",
      difficulty: "core",
      stem: "Solve for $x$. $$ 5^{x+2}=25 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$5^{x+2}=5^{2}$ (since $25=5^{2}$). Equate indices: $x+2=2$, so $x=0$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q17",
      difficulty: "core",
      stem: "Solve for $x$. $$ 25^{3x}=625 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$25^{3x}=25^{2}$ (since $625=25^{2}$). Equate indices: $3x=2$, so $x=\\frac{2}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q18",
      difficulty: "core",
      stem: "Solve for $x$. $$ 4^{x-2}=64 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$4^{x-2}=4^{3}$ (since $64=4^{3}$). Equate indices: $x-2=3$, so $x=5$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q19",
      difficulty: "core",
      stem: "Solve for $x$. $$ 27^{3x-1}=531441 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$27^{3x-1}=27^{4}$ (since $531441=27^{4}$). Equate indices: $3x-1=4$, so $x=\\frac{5}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{5}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q20",
      difficulty: "core",
      stem: "Solve for $x$. $$ 2^{3x-2}=32 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$2^{3x-2}=2^{5}$ (since $32=2^{5}$). Equate indices: $3x-2=5$, so $x=\\frac{7}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{7}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q21",
      difficulty: "core",
      stem: "Solve for $x$. $$ 8^{2x-3}=262144 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$8^{2x-3}=8^{6}$ (since $262144=8^{6}$). Equate indices: $2x-3=6$, so $x=\\frac{9}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{9}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q22",
      difficulty: "core",
      stem: "Solve for $x$. $$ 27^{3x+4}=729 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$27^{3x+4}=27^{2}$ (since $729=27^{2}$). Equate indices: $3x+4=2$, so $x=\\frac{-2}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{-2}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q23",
      difficulty: "core",
      stem: "Solve for $x$. $$ 5^{x+2}=125 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$5^{x+2}=5^{3}$ (since $125=5^{3}$). Equate indices: $x+2=3$, so $x=1$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q24",
      difficulty: "core",
      stem: "Solve for $x$. $$ 8^{x+1}=8 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$8^{x+1}=8^{1}$ (since $8=8^{1}$). Equate indices: $x+1=1$, so $x=0$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q25",
      difficulty: "core",
      stem: "Solve for $x$. $$ 2^{3x}=64 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$2^{3x}=2^{6}$ (since $64=2^{6}$). Equate indices: $3x=6$, so $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q26",
      difficulty: "core",
      stem: "Solve for $x$. $$ 3^{x}=81 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$3^{x}=3^{4}$ (since $81=3^{4}$). Equate indices: $x=4$, so $x=4$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q27",
      difficulty: "core",
      stem: "Solve for $x$. $$ 5^{x+2}=25 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$5^{x+2}=5^{2}$ (since $25=5^{2}$). Equate indices: $x+2=2$, so $x=0$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q28",
      difficulty: "core",
      stem: "Solve for $x$. $$ 2^{2x-1}=16 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$2^{2x-1}=2^{4}$ (since $16=2^{4}$). Equate indices: $2x-1=4$, so $x=\\frac{5}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{5}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q29",
      difficulty: "core",
      stem: "Solve for $x$. $$ 25^{x}=625 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$25^{x}=25^{2}$ (since $625=25^{2}$). Equate indices: $x=2$, so $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q30",
      difficulty: "core",
      stem: "Solve for $x$. $$ 5^{3x-2}=3125 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$5^{3x-2}=5^{5}$ (since $3125=5^{5}$). Equate indices: $3x-2=5$, so $x=\\frac{7}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{7}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q31",
      difficulty: "core",
      stem: "Solve for $x$. $$ 7^{x-2}=343 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$7^{x-2}=7^{3}$ (since $343=7^{3}$). Equate indices: $x-2=3$, so $x=5$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q32",
      difficulty: "core",
      stem: "Solve for $x$. $$ 2^{2x-3}=4 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$2^{2x-3}=2^{2}$ (since $4=2^{2}$). Equate indices: $2x-3=2$, so $x=\\frac{5}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{5}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q33",
      difficulty: "core",
      stem: "Solve for $x$. $$ 16^{3x+2}=4096 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$16^{3x+2}=16^{3}$ (since $4096=16^{3}$). Equate indices: $3x+2=3$, so $x=\\frac{1}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q34",
      difficulty: "core",
      stem: "Solve for $x$. $$ 7^{2x+4}=16807 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$7^{2x+4}=7^{5}$ (since $16807=7^{5}$). Equate indices: $2x+4=5$, so $x=\\frac{1}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q35",
      difficulty: "core",
      stem: "Solve for $x$. $$ 2^{x-3}=64 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$2^{x-3}=2^{6}$ (since $64=2^{6}$). Equate indices: $x-3=6$, so $x=9$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q36",
      difficulty: "core",
      stem: "Solve for $x$. $$ 8^{3x-1}=32768 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$8^{3x-1}=8^{5}$ (since $32768=8^{5}$). Equate indices: $3x-1=5$, so $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q37",
      difficulty: "core",
      stem: "Solve for $x$. $$ 3^{x-1}=81 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$3^{x-1}=3^{4}$ (since $81=3^{4}$). Equate indices: $x-1=4$, so $x=5$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q38",
      difficulty: "core",
      stem: "Solve for $x$. $$ 8^{3x-3}=512 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$8^{3x-3}=8^{3}$ (since $512=8^{3}$). Equate indices: $3x-3=3$, so $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q39",
      difficulty: "core",
      stem: "Solve for $x$. $$ 2^{x-3}=4 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$2^{x-3}=2^{2}$ (since $4=2^{2}$). Equate indices: $x-3=2$, so $x=5$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q40",
      difficulty: "core",
      stem: "Solve for $x$. $$ 16^{x-1}=4096 $$",
      steps: [
      { reasoning: "Express the right side as a power of the same base, then equate indices.", working: "$16^{x-1}=16^{3}$ (since $4096=16^{3}$). Equate indices: $x-1=3$, so $x=4$.", marks: 1, markCode: "M" },
      { reasoning: "Solve the linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q41",
      difficulty: "core",
      stem: "Solve for $x$. $$ 25^x=5 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $5$: $25=5^{2}$, $5=5^{1}$, so $5^{2x}=5^{1}$. Equate: $2x=1$, $x=\\frac{1}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q42",
      difficulty: "core",
      stem: "Solve for $x$. $$ 25^x=125 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $5$: $25=5^{2}$, $125=5^{3}$, so $5^{2x}=5^{3}$. Equate: $2x=3$, $x=\\frac{3}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q43",
      difficulty: "core",
      stem: "Solve for $x$. $$ 25^x=5 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $5$: $25=5^{2}$, $5=5^{1}$, so $5^{2x}=5^{1}$. Equate: $2x=1$, $x=\\frac{1}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q44",
      difficulty: "core",
      stem: "Solve for $x$. $$ 25^x=5 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $5$: $25=5^{2}$, $5=5^{1}$, so $5^{2x}=5^{1}$. Equate: $2x=1$, $x=\\frac{1}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q45",
      difficulty: "core",
      stem: "Solve for $x$. $$ 4^x=8 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $2$: $4=2^{2}$, $8=2^{3}$, so $2^{2x}=2^{3}$. Equate: $2x=3$, $x=\\frac{3}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q46",
      difficulty: "core",
      stem: "Solve for $x$. $$ 3^x=9 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $3$: $3=3^{1}$, $9=3^{2}$, so $3^{1x}=3^{2}$. Equate: $1x=2$, $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q47",
      difficulty: "core",
      stem: "Solve for $x$. $$ 5^x=25 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $5$: $5=5^{1}$, $25=5^{2}$, so $5^{1x}=5^{2}$. Equate: $1x=2$, $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q48",
      difficulty: "core",
      stem: "Solve for $x$. $$ 3^x=9 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $3$: $3=3^{1}$, $9=3^{2}$, so $3^{1x}=3^{2}$. Equate: $1x=2$, $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q49",
      difficulty: "core",
      stem: "Solve for $x$. $$ 5^x=125 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $5$: $5=5^{1}$, $125=5^{3}$, so $5^{1x}=5^{3}$. Equate: $1x=3$, $x=3$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q50",
      difficulty: "core",
      stem: "Solve for $x$. $$ 3^x=9 $$",
      steps: [
      { reasoning: "Rewrite both sides with the same prime base and equate indices.", working: "Write with base $3$: $3=3^{1}$, $9=3^{2}$, so $3^{1x}=3^{2}$. Equate: $1x=2$, $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q51",
      difficulty: "challenge",
      stem: "Solve for $x$. $$ 3^x + 3^{x+1} + 3^{x+2}=1053 $$",
      steps: [
      { reasoning: "Factor out the common power $b^x$ and simplify the bracket.", working: "Factor out $3^x$: $3^x(1+3+3+9)=1053$, i.e. $3^x\\cdot13=1053$, so $3^x=81=3^{4}$. Equate indices: $x=4$.", marks: 1, markCode: "M" },
      { reasoning: "Equate indices to solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q52",
      difficulty: "challenge",
      stem: "Solve for $x$. $$ 2^x + 2^{x+1} + 2^{x+2}=112 $$",
      steps: [
      { reasoning: "Factor out the common power $b^x$ and simplify the bracket.", working: "Factor out $2^x$: $2^x(1+2+2+4)=112$, i.e. $2^x\\cdot7=112$, so $2^x=16=2^{4}$. Equate indices: $x=4$.", marks: 1, markCode: "M" },
      { reasoning: "Equate indices to solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q53",
      difficulty: "challenge",
      stem: "Solve for $x$. $$ 3^x + 3^{x+1}=324 $$",
      steps: [
      { reasoning: "Factor out the common power $b^x$ and simplify the bracket.", working: "Factor out $3^x$: $3^x(1+3+3)=324$, i.e. $3^x\\cdot4=324$, so $3^x=81=3^{4}$. Equate indices: $x=4$.", marks: 1, markCode: "M" },
      { reasoning: "Equate indices to solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q54",
      difficulty: "challenge",
      stem: "Solve for $x$. $$ 2^x + 2^{x+1}=12 $$",
      steps: [
      { reasoning: "Factor out the common power $b^x$ and simplify the bracket.", working: "Factor out $2^x$: $2^x(1+2+2)=12$, i.e. $2^x\\cdot3=12$, so $2^x=4=2^{2}$. Equate indices: $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Equate indices to solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q55",
      difficulty: "challenge",
      stem: "Solve for $x$. $$ 5^x + 5^{x+1}=150 $$",
      steps: [
      { reasoning: "Factor out the common power $b^x$ and simplify the bracket.", working: "Factor out $5^x$: $5^x(1+5+5)=150$, i.e. $5^x\\cdot6=150$, so $5^x=25=5^{2}$. Equate indices: $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Equate indices to solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-idx-eq-q56",
      difficulty: "challenge",
      stem: "Solve for $x$. $$ 3^x + 3^{x+1}=36 $$",
      steps: [
      { reasoning: "Factor out the common power $b^x$ and simplify the bracket.", working: "Factor out $3^x$: $3^x(1+3+3)=36$, i.e. $3^x\\cdot4=36$, so $3^x=9=3^{2}$. Equate indices: $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Equate indices to solve for $x$.", marks: 1, markCode: "A" },
      { reasoning: "State the value of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
  ],
};
