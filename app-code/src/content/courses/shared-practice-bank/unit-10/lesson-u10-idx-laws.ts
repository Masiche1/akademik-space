import type { Lesson } from "../../../types.ts";
import { manualQ } from "./qlib.ts";

export const lesson: Lesson = {
  id: "bank-u10-idx-laws",
  unitId: "unit-10",
  title: "Laws of Indices",
  description: "Practice the laws of indices: products, quotients and powers of powers with numbers and algebraic bases.",
  questions: [
    manualQ({
      id: "bank-u10-idx-laws-q01",
      difficulty: "foundation",
      stem: "Evaluate, giving your answer as an integer. $$9^{\\frac{1}{2}}$$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. First find $\\sqrt[2]{9}=3$ since $3^2=9$.", working: "$\\sqrt[2]{9}=3$, so $9^{\\frac{1}{2}}=3^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{1}=3$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q02",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$(8^{3})^{1}$$",
      steps: [
      { reasoning: "Use $(a^m)^n=a^{mn}$.", working: "$(8^{3})^{1}=8^{3\\times1}=8^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$8^{3}=512$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "512"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q03",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$2^{5}\\times2^{5}$$",
      steps: [
      { reasoning: "Use $a^m\\times a^n=a^{m+n}$ (same base).", working: "$2^{5}\\times2^{5}=2^{5+5}=2^{10}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$2^{10}=1024$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1024"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q04",
      difficulty: "foundation",
      stem: "Evaluate. $$7^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$7^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q05",
      difficulty: "foundation",
      stem: "Evaluate. $$16^{-2}$$",
      steps: [
      { reasoning: "A negative index indicates a reciprocal: $a^{-n}=\\frac{1}{a^n}$.", working: "$16^{-2}=\\frac{1}{16^{2}}=\\frac{1}{256}$", marks: 1, markCode: "M" },
      { reasoning: "State the fraction.", marks: 1, markCode: "A" },
      { reasoning: "Give the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{256}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q06",
      difficulty: "foundation",
      stem: "Evaluate. $$7^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$7^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q07",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$9^{2}\\times9^{2}\\div9^{1}$$",
      steps: [
      { reasoning: "Combine indices: add for the product, subtract for the quotient.", working: "$9^{2+2-1}=9^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$9^{3}=729$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "729"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q08",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$5^{4}\\times5^{4}\\div5^{2}$$",
      steps: [
      { reasoning: "Combine indices: add for the product, subtract for the quotient.", working: "$5^{4+4-2}=5^{6}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$5^{6}=15625$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "15625"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q09",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$9^{9}\\div9^{3}$$",
      steps: [
      { reasoning: "Use $a^m\\div a^n=a^{m-n}$.", working: "$9^{9}\\div9^{3}=9^{9-3}=9^{6}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$9^{6}=531441$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "531441"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q10",
      difficulty: "foundation",
      stem: "Evaluate. $$11^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$11^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q11",
      difficulty: "foundation",
      stem: "Evaluate. $$3^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$3^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q12",
      difficulty: "foundation",
      stem: "Evaluate. $$3^{-2}$$",
      steps: [
      { reasoning: "A negative index indicates a reciprocal: $a^{-n}=\\frac{1}{a^n}$.", working: "$3^{-2}=\\frac{1}{3^{2}}=\\frac{1}{9}$", marks: 1, markCode: "M" },
      { reasoning: "State the fraction.", marks: 1, markCode: "A" },
      { reasoning: "Give the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{9}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q13",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$3^{2}\\times3^{3}$$",
      steps: [
      { reasoning: "Use $a^m\\times a^n=a^{m+n}$ (same base).", working: "$3^{2}\\times3^{3}=3^{2+3}=3^{5}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{5}=243$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "243"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q14",
      difficulty: "foundation",
      stem: "Evaluate. $$3^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$3^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q15",
      difficulty: "foundation",
      stem: "Evaluate. $$13^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$13^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q16",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$3^{9}\\div3^{1}$$",
      steps: [
      { reasoning: "Use $a^m\\div a^n=a^{m-n}$.", working: "$3^{9}\\div3^{1}=3^{9-1}=3^{8}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{8}=6561$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6561"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q17",
      difficulty: "foundation",
      stem: "Evaluate. $$13^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$13^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q18",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$4^{3}\\times4^{4}$$",
      steps: [
      { reasoning: "Use $a^m\\times a^n=a^{m+n}$ (same base).", working: "$4^{3}\\times4^{4}=4^{3+4}=4^{7}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$4^{7}=16384$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "16384"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q19",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$8^{2}\\times8^{1}\\div8^{1}$$",
      steps: [
      { reasoning: "Combine indices: add for the product, subtract for the quotient.", working: "$8^{2+1-1}=8^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$8^{2}=64$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "64"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q20",
      difficulty: "foundation",
      stem: "Evaluate. $$7^{-2}$$",
      steps: [
      { reasoning: "A negative index indicates a reciprocal: $a^{-n}=\\frac{1}{a^n}$.", working: "$7^{-2}=\\frac{1}{7^{2}}=\\frac{1}{49}$", marks: 1, markCode: "M" },
      { reasoning: "State the fraction.", marks: 1, markCode: "A" },
      { reasoning: "Give the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{49}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q21",
      difficulty: "foundation",
      stem: "Evaluate, giving your answer as an integer. $$9^{\\frac{1}{2}}$$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. First find $\\sqrt[2]{9}=3$ since $3^2=9$.", working: "$\\sqrt[2]{9}=3$, so $9^{\\frac{1}{2}}=3^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{1}=3$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q22",
      difficulty: "foundation",
      stem: "Evaluate. $$13^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$13^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q23",
      difficulty: "foundation",
      stem: "Evaluate, giving your answer as an integer. $$9^{\\frac{1}{2}}$$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. First find $\\sqrt[2]{9}=3$ since $3^2=9$.", working: "$\\sqrt[2]{9}=3$, so $9^{\\frac{1}{2}}=3^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{1}=3$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q24",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$3^{1}\\times3^{4}\\div3^{3}$$",
      steps: [
      { reasoning: "Combine indices: add for the product, subtract for the quotient.", working: "$3^{1+4-3}=3^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{2}=9$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q25",
      difficulty: "foundation",
      stem: "Evaluate, giving your answer as an integer. $$27^{\\frac{1}{3}}$$",
      steps: [
      { reasoning: "Use $a^{p/q}=\\sqrt[q]{a^p}$. First find $\\sqrt[3]{27}=3$ since $3^3=27$.", working: "$\\sqrt[3]{27}=3$, so $27^{\\frac{1}{3}}=3^{1}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$3^{1}=3$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q26",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$4^{8}\\div4^{1}$$",
      steps: [
      { reasoning: "Use $a^m\\div a^n=a^{m-n}$.", working: "$4^{8}\\div4^{1}=4^{8-1}=4^{7}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$4^{7}=16384$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "16384"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q27",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$9^{7}\\div9^{2}$$",
      steps: [
      { reasoning: "Use $a^m\\div a^n=a^{m-n}$.", working: "$9^{7}\\div9^{2}=9^{7-2}=9^{5}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$9^{5}=59049$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "59049"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q28",
      difficulty: "foundation",
      stem: "Evaluate. $$5^{-3}$$",
      steps: [
      { reasoning: "A negative index indicates a reciprocal: $a^{-n}=\\frac{1}{a^n}$.", working: "$5^{-3}=\\frac{1}{5^{3}}=\\frac{1}{125}$", marks: 1, markCode: "M" },
      { reasoning: "State the fraction.", marks: 1, markCode: "A" },
      { reasoning: "Give the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{125}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q29",
      difficulty: "foundation",
      stem: "Simplify, giving your answer as a single number. $$(16^{3})^{1}$$",
      steps: [
      { reasoning: "Use $(a^m)^n=a^{mn}$.", working: "$(16^{3})^{1}=16^{3\\times1}=16^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Evaluate.", working: "$16^{3}=4096$", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4096"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q30",
      difficulty: "foundation",
      stem: "Evaluate. $$11^0$$",
      steps: [
      { reasoning: "Any non-zero number raised to the power 0 equals 1.", working: "$11^0=1$", marks: 1, markCode: "M" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q31",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{x^{2}}{2}\\times2x^{5} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$x^{2+5}=x^{7}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x^{7}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q32",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{m^{6}}{a^{4}}\\div\\frac{m^{6}}{a} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$a^{-4-1}=\\frac{1}{a^{3}}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{a^{3}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q33",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ 2m^{3}y^{2}\\div\\frac{y^{2}}{2m^{2}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$4\\,m^{3-2}=4m^{5}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4m^{5}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q34",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{p^{5}}{a^{4}}\\times\\frac{a^{5}}{p} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$a^{-4+5} p^{5+1}=ap^{4}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "ap^{4}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q35",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ 3p\\divp $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$3\\,=3$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q36",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{2a^{4}}{3}\\div\\frac{1}{a^{4}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{2}{3}\\,a^{4-4}=\\frac{2a^{8}}{3}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2a^{8}}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q37",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ m\\times\\frac{m^{3}}{2} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{1}{2}\\,m^{1+3}=\\frac{m^{4}}{2}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{m^{4}}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q38",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{2}{3p^{4}}\\times\\frac{2}{3p^{4}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{4}{9}\\,p^{-4+4}=\\frac{4}{9p^{8}}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{4}{9p^{8}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q39",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{1}{2m^{3}}\\divm^{6} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{1}{2}\\,m^{-3-6}=\\frac{1}{2m^{9}}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2m^{9}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q40",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ a^{2}p^{5}\\div\\frac{a^{2}p^{4}}{2} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$2\\,p^{5-4}=2p$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2p"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q41",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ p^{3}y^{6}\\div\\frac{1}{p^{3}y^{3}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$p^{3-3} y^{6-3}=p^{6}y^{9}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "p^{6}y^{9}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q42",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{m}{a^{2}}\\div\\frac{m^{6}}{2a^{2}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$2\\,m^{1-6}=\\frac{2}{m^{5}}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{m^{5}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q43",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{p}{2}\\times2p^{5} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$p^{1+5}=p^{6}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "p^{6}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q44",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{2}{x^{4}}\\times3x^{3} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$6\\,x^{-4+3}=\\frac{6}{x}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{6}{x}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q45",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{3}{a}\\div\\frac{1}{a^{3}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$3\\,a^{-1-3}=3a^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3a^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q46",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{2}{m^{4}}\\div3m^{3} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{2}{3}\\,m^{-4-3}=\\frac{2}{3m^{7}}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{3m^{7}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q47",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ y^{2}\\div\\frac{2}{y} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{1}{2}\\,y^{2-1}=\\frac{y^{3}}{2}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{y^{3}}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q48",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ 2p\\div\\frac{p^{2}}{2} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$4\\,p^{1-2}=\\frac{4}{p}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{4}{p}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q49",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ p^{2}\\times\\frac{1}{p^{3}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$p^{2+3}=\\frac{1}{p}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{p}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q50",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ a^{6}\\div\\frac{a^{2}}{2} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$2\\,a^{6-2}=2a^{4}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2a^{4}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q51",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{a^{2}}{m^{3}}\\times\\frac{3a^{5}}{m^{4}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$3\\,a^{2+5} m^{-3+4}=\\frac{3a^{7}}{m^{7}}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3a^{7}}{m^{7}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q52",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ 3m^{5}\\times\\frac{1}{m^{3}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$3\\,m^{5+3}=3m^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3m^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q53",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ a^{3}\\times\\frac{1}{a} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$a^{3+1}=a^{2}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "a^{2}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q54",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{3a^{6}}{p}\\div\\frac{2p^{6}}{a^{4}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{3}{2}\\,a^{6-4} p^{-1-6}=\\frac{3a^{10}}{2p^{7}}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3a^{10}}{2p^{7}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q55",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{p^{5}x^{4}}{2}\\divp^{4}x^{5} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{1}{2}\\,p^{5-4} x^{4-5}=\\frac{p}{2x}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{p}{2x}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q56",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ a^{6}\\times3a^{6} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$3\\,a^{6+6}=3a^{12}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3a^{12}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q57",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{2m^{5}}{3}\\times\\frac{1}{m} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{2}{3}\\,m^{5+1}=\\frac{2m^{4}}{3}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2m^{4}}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q58",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{a^{2}}{p^{2}}\\div\\frac{2p^{5}}{a^{3}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{1}{2}\\,a^{2-3} p^{-2-5}=\\frac{a^{5}}{2p^{7}}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{a^{5}}{2p^{7}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q59",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ 3a^{5}\\div\\frac{1}{2a^{4}} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$6\\,a^{5-4}=6a^{9}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6a^{9}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q60",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ 3p^{6}x^{6}\\div\\frac{2p^{3}}{3} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{9}{2}\\,p^{6-3} x^{6-0}=\\frac{9p^{3}x^{6}}{2}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{9p^{3}x^{6}}{2}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q61",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ \\frac{2m^{5}y^{4}}{3}\\timesm^{2}y^{3} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{2}{3}\\,m^{5+2} y^{4+3}=\\frac{2m^{7}y^{7}}{3}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2m^{7}y^{7}}{3}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q62",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ m\\times\\frac{1}{2m^{3}x} $$",
      steps: [
      { reasoning: "Add the indices for like bases when multiplying, subtract when dividing; multiply or divide the coefficients.", working: "$\\frac{1}{2}\\,m^{1+3} x^{0+1}=\\frac{1}{2m^{2}x}$", marks: 1, markCode: "M" },
      { reasoning: "Give all indices as positive where possible.", marks: 1, markCode: "A" },
      { reasoning: "State the simplified expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2m^{2}x}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q63",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (x^{3})^{2} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(x^{3})^{2}=x^{3\\times2}=x^{6}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x^{6}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q64",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (3x^{3})^{4} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(3x^{3})^{4}=3^{4}x^{3\\times4}=81x^{12}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "81x^{12}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q65",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{x^{3}}{y})^{4} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{x^{3}}{y})^{4}=x^{3\\times4}y^{-1\\times4}=\\frac{x^{12}}{y^{4}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{x^{12}}{y^{4}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q66",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{2m^{3}}{x})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{2m^{3}}{x})^{3}=2^{3}m^{3\\times3}x^{-1\\times3}=\\frac{8m^{9}}{x^{3}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{8m^{9}}{x^{3}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q67",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{2y}{x^{2}})^{4} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{2y}{x^{2}})^{4}=2^{4}x^{-2\\times4}y^{1\\times4}=\\frac{16y^{4}}{x^{8}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{16y^{4}}{x^{8}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q68",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{m^{2}}{a^{2}})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{m^{2}}{a^{2}})^{3}=a^{-2\\times3}m^{2\\times3}=\\frac{m^{6}}{a^{6}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{m^{6}}{a^{6}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q69",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{1}{b^{3}})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{1}{b^{3}})^{3}=b^{-3\\times3}=\\frac{1}{b^{9}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{b^{9}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q70",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{a}{m})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{a}{m})^{3}=a^{1\\times3}m^{-1\\times3}=\\frac{a^{3}}{m^{3}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{a^{3}}{m^{3}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q71",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (x^{3})^{4} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(x^{3})^{4}=x^{3\\times4}=x^{12}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x^{12}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q72",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{3}{a^{2}})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{3}{a^{2}})^{3}=3^{3}a^{-2\\times3}=\\frac{27}{a^{6}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{27}{a^{6}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q73",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{1}{b^{3}})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{1}{b^{3}})^{3}=b^{-3\\times3}=\\frac{1}{b^{9}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{b^{9}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q74",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (b^{2}x^{3})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(b^{2}x^{3})^{3}=b^{2\\times3}x^{3\\times3}=b^{6}x^{9}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "b^{6}x^{9}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q75",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{1}{x^{2}})^{4} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{1}{x^{2}})^{4}=x^{-2\\times4}=\\frac{1}{x^{8}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{x^{8}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q76",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{3}{x})^{2} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{3}{x})^{2}=3^{2}x^{-1\\times2}=\\frac{9}{x^{2}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{9}{x^{2}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q77",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (3y^{3})^{4} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(3y^{3})^{4}=3^{4}y^{3\\times4}=81y^{12}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "81y^{12}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q78",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (3b)^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(3b)^{3}=3^{3}b^{1\\times3}=27b^{3}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "27b^{3}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q79",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (a^{3})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(a^{3})^{3}=a^{3\\times3}=a^{9}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "a^{9}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q80",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (y^{3})^{3} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(y^{3})^{3}=y^{3\\times3}=y^{9}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "y^{9}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q81",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (\\frac{1}{x^{2}})^{4} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(\\frac{1}{x^{2}})^{4}=x^{-2\\times4}=\\frac{1}{x^{8}}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{x^{8}}"
    }),
    manualQ({
      id: "bank-u10-idx-laws-q82",
      difficulty: "core",
      stem: "Simplify fully, expressing your answer with positive indices. $$ (a^{4})^{4} $$",
      steps: [
      { reasoning: "Raise every factor inside the bracket to the outer power: multiply each index by $k$ and raise the coefficient to the $k$-th power.", working: "$(a^{4})^{4}=a^{4\\times4}=a^{16}$", marks: 1, markCode: "M" },
      { reasoning: "Rewrite with positive indices.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "a^{16}"
    }),
  ],
};
