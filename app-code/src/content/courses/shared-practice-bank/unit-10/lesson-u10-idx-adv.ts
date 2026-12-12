import type { Lesson } from "../../../types.ts";
import { manualQ } from "./qlib.ts";

export const lesson: Lesson = {
  id: "bank-u10-idx-adv",
  unitId: "unit-10",
  title: "Advanced Indices",
  description: "IB-style index problems: substitution into given powers, reciprocal pairs, simultaneous equations and proofs.",
  questions: [
    manualQ({
      id: "bank-u10-idx-adv-q01",
      difficulty: "foundation",
      stem: "Given that $2^x=5$, express $2^{3x+2}$ in terms of 5.",
      steps: [
      { reasoning: "Split the index: $2^{3x+2}=(2^x)^3\\times 2^2$.", working: "$2^{3x+2}=(2^x)^3\\times 2^2=5^3\\times 4$", marks: 1, markCode: "M" },
      { reasoning: "Since $5^3=125$, the expression equals $4\\times 125=500=4\\times 5^3$.", marks: 1, markCode: "A" },
      { reasoning: "State the expression in terms of 5.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4\\times 5^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q02",
      difficulty: "foundation",
      stem: "Given that $3^a=7$ and $3^b=11$, express $3^{2a-b}$ as a fraction.",
      steps: [
      { reasoning: "Use index laws: $3^{2a-b}=\\frac{(3^a)^2}{3^b}$.", working: "$3^{2a-b}=\\frac{(3^a)^2}{3^b}=\\frac{7^2}{11}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate: $\\frac{49}{11}$.", marks: 1, markCode: "A" },
      { reasoning: "State the fraction.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{49}{11}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q03",
      difficulty: "foundation",
      stem: "Given that $a^x=4$, express $a^{2x+3}$ in terms of $a$.",
      steps: [
      { reasoning: "Split: $a^{2x+3}=(a^x)^2\\times a^3=4^2\\times a^3$.", working: "$a^{2x+3}=(a^x)^2 a^3=16a^3$", marks: 1, markCode: "M" },
      { reasoning: "State the expression.", marks: 1, markCode: "A" },
      { reasoning: "Give the answer in terms of $a$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "16a^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q04",
      difficulty: "core",
      stem: "Given $x^a=16$ and $x^b=8$, find $x^{2a-3b}$.",
      steps: [
      { reasoning: "Write $x^{2a-3b}=\\frac{(x^a)^2}{(x^b)^3}=\\frac{16^2}{8^3}$.", working: "$=\\frac{256}{512}$", marks: 1, markCode: "M" },
      { reasoning: "Simplify: $\\frac{256}{512}=\\frac{1}{2}$.", marks: 1, markCode: "A" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q05",
      difficulty: "challenge",
      stem: "If $2^x+2^{-x}=5$, find $2^{2x}+2^{-2x}$.",
      steps: [
      { reasoning: "Let $u=2^x$, so $2^{-x}=\\frac{1}{u}$ and $u+\\frac{1}{u}=5$.", working: "Squaring: $\\left(u+\\frac{1}{u}\\right)^2=u^2+2+\\frac{1}{u^2}=25$", marks: 1, markCode: "M" },
      { reasoning: "So $u^2+\\frac{1}{u^2}=23$, i.e. $2^{2x}+2^{-2x}=23$.", marks: 1, markCode: "A" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "23"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q06",
      difficulty: "challenge",
      stem: "Simplify fully: $$\\frac{(x^{2/3}y^{-1/2})^6}{(x^{-1/3}y^{2/3})^3}$$",
      steps: [
      { reasoning: "For a quotient, subtract the denominator indices from the numerator indices for each variable and divide the coefficients.", working: "$x^{4--1} \\times y^{-3-2}=\\frac{x^{5}}{y^{5}}$", marks: 1, markCode: "M" },
      { reasoning: "Check that every index is positive and the coefficient is simplified.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{x^{5}}{y^{5}}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q07",
      difficulty: "challenge",
      stem: "Simplify: $$\\left(\\frac{16x^{-4}y^6}{81x^2y^{-3}}\\right)^{-1/2}$$",
      steps: [
      { reasoning: "Apply the laws of indices fully: collect exponents of like bases, use $a^{-n}=\\frac{1}{a^n}$ and express the answer with positive indices.", working: "$\\text{Simplify using the index laws}=\\frac{9x^{3}}{4y^{4}\\sqrt{y}}$", marks: 1, markCode: "M" },
      { reasoning: "Check that every index is positive and the coefficient is simplified.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{9x^{3}}{4y^{4}\\sqrt{y}}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q08",
      difficulty: "challenge",
      stem: "Solve: $$4^x+4^{-x}=\\frac{17}{4}$$",
      steps: [
      { reasoning: "Let $u=4^x$; then $4^{-x}=\\frac{1}{u}$, so $u+\\frac{1}{u}=\\frac{17}{4}$.", working: "Multiply by $4u$: $4u^2-17u+4=0$", marks: 1, markCode: "M" },
      { reasoning: "Factorise: $(4u-1)(u-4)=0$, so $u=4$ or $u=\\frac{1}{4}$.", working: "$4^x=4 \\Rightarrow x=1$; $4^x=\\frac{1}{4} \\Rightarrow x=-1$.", marks: 1, markCode: "A" },
      { reasoning: "State both values.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=1 \\text{ and } x=-1"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q09",
      difficulty: "challenge",
      stem: "Solve: $$9^x-4(3^x)-45=0$$",
      steps: [
      { reasoning: "Let $u=3^x$; then $9^x=u^2$, giving $u^2-4u-45=0$.", working: "$(u-9)(u+5)=0$, so $u=9$ or $u=-5$.", marks: 1, markCode: "M" },
      { reasoning: "$u=-5$ is rejected since $3^x>0$; $3^x=9 \\Rightarrow x=2$.", marks: 1, markCode: "A" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=2"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q10",
      difficulty: "challenge",
      stem: "Prove that $2^{2n}-1$ is divisible by 3 for every positive integer $n$.",
      steps: [
      { reasoning: "Write $2^{2n}-1=4^n-1=(3+1)^n-1$ and expand by the binomial theorem, or note $4^n-1=(4-1)(4^{n-1}+4^{n-2}+\\cdots+1)=3(\\cdots)$.", working: "$4^n-1=(4-1)\\sum_{k=0}^{n-1}4^k=3\\sum_{k=0}^{n-1}4^k$", marks: 1, markCode: "M" },
      { reasoning: "Since the sum is an integer, $2^{2n}-1$ is a multiple of 3 for all positive integers $n$.", marks: 1, markCode: "A" },
      { reasoning: "State the conclusion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2^{2n}-1 \\text{ is divisible by } 3"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q11",
      difficulty: "core",
      stem: "If $a^m=b$, prove that $a^{2m+3}=a^3b^2$.",
      steps: [
      { reasoning: "Split the index: $a^{2m+3}=a^{2m}\\times a^3=(a^m)^2\\times a^3$.", working: "$a^{2m+3}=(a^m)^2 a^3$", marks: 1, markCode: "M" },
      { reasoning: "Substitute $a^m=b$: $(a^m)^2=b^2$, so $a^{2m+3}=a^3b^2$, as required.", marks: 1, markCode: "A" },
      { reasoning: "State the result.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "a^{2m+3}=a^3b^2"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q12",
      difficulty: "core",
      stem: "Solve: $$2^x+2^{x+1}+2^{x+2}=112$$",
      steps: [
      { reasoning: "Factor out $2^x$: $2^x(1+2+4)=7\\cdot 2^x=112$.", working: "$2^x=16=2^4$", marks: 1, markCode: "M" },
      { reasoning: "Equate indices: $x=4$.", marks: 1, markCode: "A" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=4"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q13",
      difficulty: "challenge",
      stem: "Solve: $$3^{2x}-10(3^x)+9=0$$",
      steps: [
      { reasoning: "Let $u=3^x$; then $3^{2x}=u^2$, giving $u^2-10u+9=0$.", working: "$(u-1)(u-9)=0$, so $u=1$ or $u=9$.", marks: 1, markCode: "M" },
      { reasoning: "$3^x=1 \\Rightarrow x=0$; $3^x=9 \\Rightarrow x=2$.", marks: 1, markCode: "A" },
      { reasoning: "State both values.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=0 \\text{ and } x=2"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q14",
      difficulty: "challenge",
      stem: "Solve: $$4^x-5(2^x)+4=0$$",
      steps: [
      { reasoning: "Let $u=2^x$; then $4^x=u^2$, giving $u^2-5u+4=0$.", working: "$(u-1)(u-4)=0$, so $u=1$ or $u=4$.", marks: 1, markCode: "M" },
      { reasoning: "$2^x=1 \\Rightarrow x=0$; $2^x=4 \\Rightarrow x=2$.", marks: 1, markCode: "A" },
      { reasoning: "State both values.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=0 \\text{ and } x=2"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q15",
      difficulty: "challenge",
      stem: "Solve: $$2^{x+1}=3^{x-1}$$",
      steps: [
      { reasoning: "Take natural logarithms: $(x+1)\\ln 2=(x-1)\\ln 3$.", working: "$x\\ln 2+\\ln 2=x\\ln 3-\\ln 3$", marks: 1, markCode: "M" },
      { reasoning: "Collect $x$ terms: $x(\\ln 3-\\ln 2)=\\ln 2+\\ln 3=\\ln 6$, so $x=\\frac{\\ln 6}{\\ln(3/2)}\\approx 4.42$.", marks: 1, markCode: "A" },
      { reasoning: "State the approximate value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x\\approx 4.42"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q16",
      difficulty: "core",
      stem: "Given that $3^x=7$, express $3^{2x-2}$ in terms of $7$ and $3$.",
      steps: [
      { reasoning: "Split the index: $3^{2x-2}=(3^x)^{2}\\times3^{-2}$ (divide when the constant index is negative).", working: "$3^{2x-2}=(3^x)^{2}\\div3^{2}=\\frac{7^{2}}{3^{2}}=\\frac{49}{9}$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{7^{2}}{3^{2}}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q17",
      difficulty: "core",
      stem: "Given that $5^x=9$, express $5^{x+3}$ in terms of $9$ and $5$.",
      steps: [
      { reasoning: "Split the index: $5^{x+3}=(5^x)^{1}\\times5^{3}$ (divide when the constant index is negative).", working: "$5^{x+3}=(5^x)^{1}\\times5^{3}=9\\times5^{3}=1125$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9\\times5^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q18",
      difficulty: "core",
      stem: "Given that $5^x=7$, express $5^{3x-1}$ in terms of $7$ and $5$.",
      steps: [
      { reasoning: "Split the index: $5^{3x-1}=(5^x)^{3}\\times5^{-1}$ (divide when the constant index is negative).", working: "$5^{3x-1}=(5^x)^{3}\\div5=\\frac{7^{3}}{5}=\\frac{343}{5}$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{7^{3}}{5}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q19",
      difficulty: "core",
      stem: "Given that $7^x=8$, express $7^{3x}$ in terms of $8$ and $7$.",
      steps: [
      { reasoning: "Split the index: $7^{3x}=(7^x)^{3}\\times7^{0}$ (divide when the constant index is negative).", working: "$7^{3x}=(7^x)^{3}\\times7^{0}=8^{3}\\times7^{0}=512$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "8^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q20",
      difficulty: "core",
      stem: "Given that $2^x=5$, express $2^{2x+1}$ in terms of $5$ and $2$.",
      steps: [
      { reasoning: "Split the index: $2^{2x+1}=(2^x)^{2}\\times2^{1}$ (divide when the constant index is negative).", working: "$2^{2x+1}=(2^x)^{2}\\times2=5^{2}\\times2=50$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5^{2}\\times2"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q21",
      difficulty: "core",
      stem: "Given that $2^x=5$, express $2^{2x+1}$ in terms of $5$ and $2$.",
      steps: [
      { reasoning: "Split the index: $2^{2x+1}=(2^x)^{2}\\times2^{1}$ (divide when the constant index is negative).", working: "$2^{2x+1}=(2^x)^{2}\\times2=5^{2}\\times2=50$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5^{2}\\times2"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q22",
      difficulty: "core",
      stem: "Given that $3^x=5$, express $3^{x+1}$ in terms of $5$ and $3$.",
      steps: [
      { reasoning: "Split the index: $3^{x+1}=(3^x)^{1}\\times3^{1}$ (divide when the constant index is negative).", working: "$3^{x+1}=(3^x)^{1}\\times3=5\\times3=15$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5\\times3"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q23",
      difficulty: "core",
      stem: "Given that $7^x=5$, express $7^{2x}$ in terms of $5$ and $7$.",
      steps: [
      { reasoning: "Split the index: $7^{2x}=(7^x)^{2}\\times7^{0}$ (divide when the constant index is negative).", working: "$7^{2x}=(7^x)^{2}\\times7^{0}=5^{2}\\times7^{0}=25$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q24",
      difficulty: "core",
      stem: "Given that $5^x=6$, express $5^{x-2}$ in terms of $6$ and $5$.",
      steps: [
      { reasoning: "Split the index: $5^{x-2}=(5^x)^{1}\\times5^{-2}$ (divide when the constant index is negative).", working: "$5^{x-2}=(5^x)^{1}\\div5^{2}=\\frac{6}{5^{2}}=\\frac{6}{25}$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{6}{5^{2}}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q25",
      difficulty: "core",
      stem: "Given that $3^x=8$, express $3^{x}$ in terms of $8$ and $3$.",
      steps: [
      { reasoning: "Split the index: $3^{x}=(3^x)^{1}\\times3^{0}$ (divide when the constant index is negative).", working: "$3^{x}=(3^x)^{1}\\times3^{0}=8\\times3^{0}=8$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "8"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q26",
      difficulty: "core",
      stem: "Given that $2^x=4$, express $2^{2x+3}$ in terms of $4$ and $2$.",
      steps: [
      { reasoning: "Split the index: $2^{2x+3}=(2^x)^{2}\\times2^{3}$ (divide when the constant index is negative).", working: "$2^{2x+3}=(2^x)^{2}\\times2^{3}=4^{2}\\times2^{3}=128$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4^{2}\\times2^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q27",
      difficulty: "core",
      stem: "Given that $3^x=4$, express $3^{2x+2}$ in terms of $4$ and $3$.",
      steps: [
      { reasoning: "Split the index: $3^{2x+2}=(3^x)^{2}\\times3^{2}$ (divide when the constant index is negative).", working: "$3^{2x+2}=(3^x)^{2}\\times3^{2}=4^{2}\\times3^{2}=144$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4^{2}\\times3^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q28",
      difficulty: "core",
      stem: "Given that $2^x=6$, express $2^{x+3}$ in terms of $6$ and $2$.",
      steps: [
      { reasoning: "Split the index: $2^{x+3}=(2^x)^{1}\\times2^{3}$ (divide when the constant index is negative).", working: "$2^{x+3}=(2^x)^{1}\\times2^{3}=6\\times2^{3}=48$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6\\times2^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q29",
      difficulty: "core",
      stem: "Given that $3^x=9$, express $3^{x+3}$ in terms of $9$ and $3$.",
      steps: [
      { reasoning: "Split the index: $3^{x+3}=(3^x)^{1}\\times3^{3}$ (divide when the constant index is negative).", working: "$3^{x+3}=(3^x)^{1}\\times3^{3}=9\\times3^{3}=243$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9\\times3^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q30",
      difficulty: "core",
      stem: "Given that $3^x=6$, express $3^{3x+1}$ in terms of $6$ and $3$.",
      steps: [
      { reasoning: "Split the index: $3^{3x+1}=(3^x)^{3}\\times3^{1}$ (divide when the constant index is negative).", working: "$3^{3x+1}=(3^x)^{3}\\times3=6^{3}\\times3=648$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6^{3}\\times3"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q31",
      difficulty: "core",
      stem: "Given that $5^x=5$, express $5^{2x+2}$ in terms of $5$ and $5$.",
      steps: [
      { reasoning: "Split the index: $5^{2x+2}=(5^x)^{2}\\times5^{2}$ (divide when the constant index is negative).", working: "$5^{2x+2}=(5^x)^{2}\\times5^{2}=5^{2}\\times5^{2}=625$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5^{2}\\times5^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q32",
      difficulty: "core",
      stem: "Given that $7^x=8$, express $7^{3x+3}$ in terms of $8$ and $7$.",
      steps: [
      { reasoning: "Split the index: $7^{3x+3}=(7^x)^{3}\\times7^{3}$ (divide when the constant index is negative).", working: "$7^{3x+3}=(7^x)^{3}\\times7^{3}=8^{3}\\times7^{3}=175616$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "8^{3}\\times7^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-adv-q33",
      difficulty: "core",
      stem: "Given that $2^x=4$, express $2^{3x+3}$ in terms of $4$ and $2$.",
      steps: [
      { reasoning: "Split the index: $2^{3x+3}=(2^x)^{3}\\times2^{3}$ (divide when the constant index is negative).", working: "$2^{3x+3}=(2^x)^{3}\\times2^{3}=4^{3}\\times2^{3}=512$", marks: 1, markCode: "M" },
      { reasoning: "Substitute the given value and evaluate.", marks: 1, markCode: "A" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4^{3}\\times2^{3}"
    }),
  ],
};
