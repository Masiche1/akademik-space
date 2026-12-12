import type { Lesson } from "../../../types.ts";
import { manualQ } from "./qlib.ts";

export const lesson: Lesson = {
  id: "bank-u10-log-basics",
  unitId: "unit-10",
  title: "Logarithms: Basics & Laws",
  description: "Convert between exponential and logarithmic forms, evaluate logarithms exactly, and apply the basic laws of logarithms.",
  questions: [
    manualQ({
      id: "bank-u10-log-basics-q01",
      difficulty: "foundation",
      stem: "Express in logarithmic form.",
      steps: [
      { reasoning: "By definition, $\\log_b v=e$ means $b^e=v$.", working: "$\\log_{2}8=3$", marks: 1, markCode: "M" },
      { reasoning: "Check: the base is the base of the power, the argument is the result.", marks: 1, markCode: "A" },
      { reasoning: "State the logarithmic form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{2}8=3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q02",
      difficulty: "foundation",
      stem: "Express in logarithmic form.",
      steps: [
      { reasoning: "By definition, $\\log_b v=e$ means $b^e=v$.", working: "$\\log_{3}81=4$", marks: 1, markCode: "M" },
      { reasoning: "Check: the base is the base of the power, the argument is the result.", marks: 1, markCode: "A" },
      { reasoning: "State the logarithmic form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{3}81=4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q03",
      difficulty: "foundation",
      stem: "Express in logarithmic form.",
      steps: [
      { reasoning: "By definition, $\\log_b v=e$ means $b^e=v$.", working: "$\\log_{5}25=2$", marks: 1, markCode: "M" },
      { reasoning: "Check: the base is the base of the power, the argument is the result.", marks: 1, markCode: "A" },
      { reasoning: "State the logarithmic form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{5}25=2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q04",
      difficulty: "foundation",
      stem: "Express in logarithmic form.",
      steps: [
      { reasoning: "By definition, $\\log_b v=e$ means $b^e=v$.", working: "$\\log_{10}1000=3$", marks: 1, markCode: "M" },
      { reasoning: "Check: the base is the base of the power, the argument is the result.", marks: 1, markCode: "A" },
      { reasoning: "State the logarithmic form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{10}1000=3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q05",
      difficulty: "foundation",
      stem: "Express in exponential form.",
      steps: [
      { reasoning: "Convert to exponential form: $\\log_b v=e \\iff b^e=v$.", working: "$2^{4}=16$", marks: 1, markCode: "M" },
      { reasoning: "State the exponential form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2^{4}=16"
    }),
    manualQ({
      id: "bank-u10-log-basics-q06",
      difficulty: "foundation",
      stem: "Express in exponential form.",
      steps: [
      { reasoning: "Convert to exponential form: $\\log_b v=e \\iff b^e=v$.", working: "$3^{3}=27$", marks: 1, markCode: "M" },
      { reasoning: "State the exponential form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3^{3}=27"
    }),
    manualQ({
      id: "bank-u10-log-basics-q07",
      difficulty: "foundation",
      stem: "Express in exponential form.",
      steps: [
      { reasoning: "Convert to exponential form: $\\log_b v=e \\iff b^e=v$.", working: "$5^{3}=125$", marks: 1, markCode: "M" },
      { reasoning: "State the exponential form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5^{3}=125"
    }),
    manualQ({
      id: "bank-u10-log-basics-q08",
      difficulty: "foundation",
      stem: "Express in exponential form.",
      steps: [
      { reasoning: "Convert to exponential form: $\\log_b v=e \\iff b^e=v$.", working: "$10^{4}=10000$", marks: 1, markCode: "M" },
      { reasoning: "State the exponential form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "10^{4}=10000"
    }),
    manualQ({
      id: "bank-u10-log-basics-q09",
      difficulty: "foundation",
      stem: "Express in logarithmic form.",
      steps: [
      { reasoning: "By definition, $\\log_b v=e$ means $b^e=v$.", working: "$\\log_{7}1=0$", marks: 1, markCode: "M" },
      { reasoning: "Check: the base is the base of the power, the argument is the result.", marks: 1, markCode: "A" },
      { reasoning: "State the logarithmic form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{7}1=0"
    }),
    manualQ({
      id: "bank-u10-log-basics-q10",
      difficulty: "foundation",
      stem: "Express in logarithmic form.",
      steps: [
      { reasoning: "By definition, $\\log_b v=e$ means $b^e=v$.", working: "$\\log_{4}\\frac{1}{16}=-2$", marks: 1, markCode: "M" },
      { reasoning: "Check: the base is the base of the power, the argument is the result.", marks: 1, markCode: "A" },
      { reasoning: "State the logarithmic form.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_{4}\\frac{1}{16}=-2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q11",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_2 8$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{2}8=3=3$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q12",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_3 81$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{3}81=4=4$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q13",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_5 625$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{5}625=4=4$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q14",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_4 64$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{4}64=3=3$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q15",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_7 49$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{7}49=2=2$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q16",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_{10}100$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{10}100=2=2$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q17",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_2 1$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{2}1=0=0$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0"
    }),
    manualQ({
      id: "bank-u10-log-basics-q18",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_5 \\frac{1}{25}$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{5}\\frac{1}{25}=-2=-2$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q19",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_3 \\frac{1}{27}$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{3}\\frac{1}{27}=-3=-3$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q20",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_4 \\sqrt{4}$$",
      steps: [
      { reasoning: "Find the power of $4$ equal to the argument.", working: "$2=4^{\\frac{1}{2}}$ because $4^{1}=2^{2}$ (check: $2^{2}=4^{1}$), so $\\log_{4}2=\\frac{1}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value of the logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q21",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_9 3$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{9}3=\\frac{1}{2}=\\frac{1}{2}$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q22",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_{27}9$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{27}9=\\frac{2}{3}=\\frac{2}{3}$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{3}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q23",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_{16}8$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{16}8=\\frac{3}{4}=\\frac{3}{4}$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3}{4}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q24",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_{25}5$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{25}5=\\frac{1}{2}=\\frac{1}{2}$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q25",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_8 2$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{8}2=\\frac{1}{3}=\\frac{1}{3}$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{3}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q26",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_2 4+\\log_2 8$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{2}4=2 + \\log_{2}8=3=5$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-log-basics-q27",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_3 81-\\log_3 9$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{3}81=4 - (\\log_{3}9=2)=2$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q28",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_2 16+\\log_2 2$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{2}16=4 + \\log_{2}2=1=5$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-log-basics-q29",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_7 49-\\log_7 7$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{7}49=2 - (\\log_{7}7=1)=1$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q30",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_5 25+\\log_5 125$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{5}25=2 + \\log_{5}125=3=5$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-log-basics-q31",
      difficulty: "foundation",
      stem: "Evaluate. $$\\log_2 32-\\log_2 4$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{2}32=5 - (\\log_{2}4=2)=3$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q32",
      difficulty: "foundation",
      stem: "Evaluate. $$3\\log_2 2$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$3(\\log_{2}2=1)=3$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q33",
      difficulty: "foundation",
      stem: "Evaluate. $$\\frac{1}{2}\\log_4 16$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$1/2(\\log_{4}16=2)=1$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q34",
      difficulty: "core",
      stem: "Evaluate. $$\\log_2 4+\\log_2 8$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{2}4=2 + \\log_{2}8=3=5$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-log-basics-q35",
      difficulty: "core",
      stem: "Evaluate. $$\\log_3 27-\\log_3 3$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{3}27=3 - (\\log_{3}3=1)=2$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q36",
      difficulty: "core",
      stem: "Evaluate. $$2\\log_5 25$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$2(\\log_{5}25=2)=4$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q37",
      difficulty: "core",
      stem: "Evaluate. $$\\log_2 32+\\log_2 4-\\log_2 8$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{2}32=5 + \\log_{2}4=2 - (\\log_{2}8=3)=4$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q38",
      difficulty: "core",
      stem: "Evaluate. $$3\\log_2 4$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$3(\\log_{2}4=2)=6$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "6"
    }),
    manualQ({
      id: "bank-u10-log-basics-q39",
      difficulty: "core",
      stem: "Evaluate. $$\\log_4 16+\\log_4 64$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{4}16=2 + \\log_{4}64=3=5$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-log-basics-q40",
      difficulty: "core",
      stem: "Evaluate. $$2\\log_3 9-\\log_3 27$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$2(\\log_{3}9=2) - (\\log_{3}27=3)=1$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q41",
      difficulty: "core",
      stem: "Evaluate. $$\\log_5 125+\\log_5 25-\\log_5 5$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$\\log_{5}125=3 + \\log_{5}25=2 - (\\log_{5}5=1)=4$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q42",
      difficulty: "core",
      stem: "Evaluate. $$\\frac12\\log_2 64$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$1/2(\\log_{2}64=6)=3$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q43",
      difficulty: "core",
      stem: "Evaluate. $$2\\log_4 8+\\log_4 2$$",
      steps: [
      { reasoning: "Evaluate each logarithm using $\\log_b(b^k)=k$, then combine.", working: "$2(\\log_{4}8=\\frac{1}{2}) + \\log_{4}2=\\frac{1}{2}=\\frac{3}{2}$", marks: 1, markCode: "M" },
      { reasoning: "Sum the values.", marks: 1, markCode: "A" },
      { reasoning: "State the answer.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3}{2}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q44",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2 x=3$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{2}(x)=3 \\Rightarrow x=2^{3}=8$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "8"
    }),
    manualQ({
      id: "bank-u10-log-basics-q45",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_3 x=4$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{3}(x)=4 \\Rightarrow x=3^{4}=81$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "81"
    }),
    manualQ({
      id: "bank-u10-log-basics-q46",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_5 x=2$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{5}(x)=2 \\Rightarrow x=5^{2}=25$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "25"
    }),
    manualQ({
      id: "bank-u10-log-basics-q47",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_4 x=3$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{4}(x)=3 \\Rightarrow x=4^{3}=64$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "64"
    }),
    manualQ({
      id: "bank-u10-log-basics-q48",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_{10}x=2$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{10}(x)=2 \\Rightarrow x=10^{2}=100$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "100"
    }),
    manualQ({
      id: "bank-u10-log-basics-q49",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2(x+1)=4$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{2}(x+1)=4 \\Rightarrow x+1=2^{4}=16$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "15"
    }),
    manualQ({
      id: "bank-u10-log-basics-q50",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_3(x-2)=2$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{3}(x-2)=2 \\Rightarrow x-2=3^{2}=9$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "11"
    }),
    manualQ({
      id: "bank-u10-log-basics-q51",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_5(2x)=2$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{5}(2x)=2 \\Rightarrow 2x=5^{2}=25$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{25}{2}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q52",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_4(x+3)=2$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{4}(x+3)=2 \\Rightarrow x+3=4^{2}=16$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "13"
    }),
    manualQ({
      id: "bank-u10-log-basics-q53",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2(3x-1)=3$$",
      steps: [
      { reasoning: "Isolate the logarithm, then convert to exponential form: $\\log_b(\\cdot)=t \\iff (\\cdot)=b^t$.", working: "$\\log_{2}(3x-1)=3 \\Rightarrow 3x-1=2^{3}=8$", marks: 1, markCode: "M" },
      { reasoning: "Solve the resulting linear equation for $x$.", marks: 1, markCode: "A" },
      { reasoning: "Check the argument is positive.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q54",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{25}25$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $25^{1}=25$, $\\log_{25}25=1$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q55",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{8}4$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$4=8^{\\frac{2}{3}}$ because $8^{2}=4^{3}$ (check: $4^{3}=8^{2}$), so $\\log_{8}4=\\frac{2}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{3}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q56",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{27}19683$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $27^{3}=19683$, $\\log_{27}19683=3$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q57",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{27}\\frac{1}{19683}$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $27^{-3}=1/19683$, $\\log_{27}1/19683=-3$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q58",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{9}9$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $9^{1}=9$, $\\log_{9}9=1$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q59",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{25}625$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $25^{2}=625$, $\\log_{25}625=2$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q60",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{8}8$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $8^{1}=8$, $\\log_{8}8=1$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q61",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{9}3$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$3=9^{\\frac{1}{2}}$ because $9^{1}=3^{2}$ (check: $3^{2}=9^{1}$), so $\\log_{9}3=\\frac{1}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q62",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{2}4$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $2^{2}=4$, $\\log_{2}4=2$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q63",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{4}2$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$2=4^{\\frac{1}{2}}$ because $4^{1}=2^{2}$ (check: $2^{2}=4^{1}$), so $\\log_{4}2=\\frac{1}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{2}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q64",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{9}9$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $9^{1}=9$, $\\log_{9}9=1$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q65",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{64}16$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$16=64^{\\frac{2}{3}}$ because $64^{2}=16^{3}$ (check: $16^{3}=64^{2}$), so $\\log_{64}16=\\frac{2}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{3}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q66",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{16}4096$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $16^{3}=4096$, $\\log_{16}4096=3$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3"
    }),
    manualQ({
      id: "bank-u10-log-basics-q67",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{27}9$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$9=27^{\\frac{2}{3}}$ because $27^{2}=9^{3}$ (check: $9^{3}=27^{2}$), so $\\log_{27}9=\\frac{2}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{3}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q68",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{16}16$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $16^{1}=16$, $\\log_{16}16=1$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q69",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{4}16$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $4^{2}=16$, $\\log_{4}16=2$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q70",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{27}9$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$9=27^{\\frac{2}{3}}$ because $27^{2}=9^{3}$ (check: $9^{3}=27^{2}$), so $\\log_{27}9=\\frac{2}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{2}{3}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q71",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{9}6561$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $9^{4}=6561$, $\\log_{9}6561=4$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q72",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{27}3$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$3=27^{\\frac{1}{3}}$ because $27^{1}=3^{3}$ (check: $3^{3}=27^{1}$), so $\\log_{27}3=\\frac{1}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{3}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q73",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{4}16$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $4^{2}=16$, $\\log_{4}16=2$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q74",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{3}3$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $3^{1}=3$, $\\log_{3}3=1$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q75",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{9}6561$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $9^{4}=6561$, $\\log_{9}6561=4$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q76",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{8}64$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $8^{2}=64$, $\\log_{8}64=2$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q77",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{125}5$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$5=125^{\\frac{1}{3}}$ because $125^{1}=5^{3}$ (check: $5^{3}=125^{1}$), so $\\log_{125}5=\\frac{1}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{1}{3}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q78",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{4}16$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $4^{2}=16$, $\\log_{4}16=2$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q79",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{8}8$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $8^{1}=8$, $\\log_{8}8=1$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1"
    }),
    manualQ({
      id: "bank-u10-log-basics-q80",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{16}256$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $16^{2}=256$, $\\log_{16}256=2$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-basics-q81",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{9}27$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "$27=9^{\\frac{3}{2}}$ because $9^{3}=27^{2}$ (check: $27^{2}=9^{3}$), so $\\log_{9}27=\\frac{3}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3}{2}"
    }),
    manualQ({
      id: "bank-u10-log-basics-q82",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{7}2401$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $7^{4}=2401$, $\\log_{7}2401=4$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4"
    }),
    manualQ({
      id: "bank-u10-log-basics-q83",
      difficulty: "foundation",
      stem: "Evaluate exactly. $$\\log_{7}\\frac{1}{343}$$",
      steps: [
      { reasoning: "Write the argument as a power of the base, then read off the index.", working: "Since $7^{-3}=1/343$, $\\log_{7}1/343=-3$.", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-3"
    }),
  ],
};
