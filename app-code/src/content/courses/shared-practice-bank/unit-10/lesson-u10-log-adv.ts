import type { Lesson } from "../../../types.ts";
import { manualQ } from "./qlib.ts";

export const lesson: Lesson = {
  id: "bank-u10-log-adv",
  unitId: "unit-10",
  title: "Advanced Logarithms",
  description: "Change of base, natural logarithms, logarithmic modelling, inequalities and IB-style proofs.",
  questions: [
    manualQ({
      id: "bank-u10-log-adv-q01",
      difficulty: "challenge",
      stem: "Evaluate .",
      steps: [
      { reasoning: "$\\ln(e^k)=k$ since $\\ln$ and $e^x$ are inverse functions.", working: "$\\ln(e^{5})=5$", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "5"
    }),
    manualQ({
      id: "bank-u10-log-adv-q02",
      difficulty: "challenge",
      stem: "Simplify .",
      steps: [
      { reasoning: "$\\ln(e^k)=k$ since $\\ln$ and $e^x$ are inverse functions.", working: "$\\ln(e^{-3})=-3$", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "-3"
    }),
    manualQ({
      id: "bank-u10-log-adv-q03",
      difficulty: "challenge",
      stem: "Expand .",
      steps: [
      { reasoning: "Apply $\\ln(MN)=\\ln M+\\ln N$ and $\\ln(M^k)=k\\ln M$.", working: "$\\ln(x^2y^3)=2\\lnx + 3\\lny$", marks: 1, markCode: "M" },
      { reasoning: "State the expansion.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2\\lnx + 3\\lny"
    }),
    manualQ({
      id: "bank-u10-log-adv-q04",
      difficulty: "challenge",
      stem: "Condense into one logarithm.",
      steps: [
      { reasoning: "Reverse the laws: $k\\ln M=\\ln(M^k)$, $\\ln M+\\ln N=\\ln(MN)$, $\\ln M-\\ln N=\\ln\\frac{M}{N}$.", working: "$$2ln x-3ln y=\\ln(\\frac{x^{2}}{y^{3}})$$", marks: 1, markCode: "M" },
      { reasoning: "Collect the powers of each variable.", marks: 1, markCode: "A" },
      { reasoning: "State the single logarithm.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\ln(\\frac{x^{2}}{y^{3}})"
    }),
    manualQ({
      id: "bank-u10-log-adv-q05",
      difficulty: "challenge",
      stem: "Solve .",
      steps: [
      { reasoning: "Convert $\\ln(\\cdot)=k$ to exponential form $(\\cdot)=e^k$, then solve the linear equation.", working: "$\\ln(x)=4.0 \\Rightarrow x=e^{4.0}=54.6$, so $1x=54.6$ and $x=54.598$.", marks: 1, markCode: "M" },
      { reasoning: "State the solution.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "54.598"
    }),
    manualQ({
      id: "bank-u10-log-adv-q06",
      difficulty: "challenge",
      stem: "Solve .",
      steps: [
      { reasoning: "Convert $\\ln(\\cdot)=k$ to exponential form $(\\cdot)=e^k$, then solve the linear equation.", working: "$\\ln(x+2)=3.0 \\Rightarrow x+2=e^{3.0}=20.09$, so $1x2=20.09$ and $x=18.086$.", marks: 1, markCode: "M" },
      { reasoning: "State the solution.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "18.086"
    }),
    manualQ({
      id: "bank-u10-log-adv-q07",
      difficulty: "challenge",
      stem: "Solve .",
      steps: [
      { reasoning: "For $e^{ax+b}=k$, take natural logarithms of both sides and solve the linear equation.", working: "Take natural logs: $2x+1=\\ln20.0$, so $x=\\frac{\\ln20.0-1}{2}\\approx0.998$.", marks: 1, markCode: "M" },
      { reasoning: "State the solution.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0.998"
    }),
    manualQ({
      id: "bank-u10-log-adv-q08",
      difficulty: "challenge",
      stem: "Solve .",
      steps: [
      { reasoning: "Convert $\\ln(\\cdot)=k$ to exponential form $(\\cdot)=e^k$, then solve the linear equation.", working: "$\\ln(3x-1)=2.0 \\Rightarrow 3x-1=e^{2.0}=7.389$, so $3x-1=7.389$ and $x=2.796$.", marks: 1, markCode: "M" },
      { reasoning: "State the solution.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2.796"
    }),
    manualQ({
      id: "bank-u10-log-adv-q09",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2(x+1)+\\log_2(x-1)=3$$",
      steps: [
      { reasoning: "Combine the logarithms into one, equate the argument to $b^k$ (times any constant factor), and solve the resulting quadratic — rejecting roots that make an argument non-positive.", working: "Combine into one logarithm: the product of the arguments equals $8$. This gives $(x+1)(x-1)=8$, a quadratic in $x$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=3"
    }),
    manualQ({
      id: "bank-u10-log-adv-q10",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_3(x+2)+\\log_3(x-2)=2$$",
      steps: [
      { reasoning: "Combine the logarithms into one, equate the argument to $b^k$ (times any constant factor), and solve the resulting quadratic — rejecting roots that make an argument non-positive.", working: "Combine into one logarithm: the product of the arguments equals $9$. This gives $(x+2)(x-2)=9$, a quadratic in $x$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=\\pm\\frac{2\\sqrt{13}}{2}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q11",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2(x^2-4)=3$$",
      steps: [
      { reasoning: "Convert to exponential form and take both square roots, checking the domain.", working: "$x^2=2^{3}+4=12$, so $x^2=12$; taking square roots (and checking $x^2-4>0$) gives $x=\\pm\\frac{4\\sqrt{3}}{2} \\text{ or } -\\frac{4\\sqrt{3}}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=\\pm\\frac{4\\sqrt{3}}{2}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q12",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_5(x+4)=2\\log_5 x$$",
      steps: [
      { reasoning: "Use $c\\log_b M=\\log_b(M^c)$, then equate arguments (log is one-to-one) and solve, checking domain.", working: "$\\log_{5}((x+4))=2\\log_{5}(x)=\\log_{5}(x^2)$, so $(x+4)=x^2$. Solving the quadratic gives $x=\\frac{1+\\sqrt{17}}{2} \\text{ or } \\frac{1-\\sqrt{17}}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=\\frac{1+\\sqrt{17}}{2} \\text{ and } x=\\frac{1-\\sqrt{17}}{2}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q13",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2(x+3)=\\log_2(2x-1)+1$$",
      steps: [
      { reasoning: "Move the constant term across using $\\log_b M+k=\\log_b(b^k M)$, then equate arguments.", working: "$\\log_{2}(x+3)=\\log_{2}(2x-1)+1$ means $x+3=2^{1}(2x-1)=2(2x-1)$. Solving the linear equation gives $x=\\frac{5}{3}$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{5}{3}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q14",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_3(x^2)-\\log_3 x=2$$",
      steps: [
      { reasoning: "Combine the quotient first: $\\log_b x^2-\\log_b x=\\log_b x$ for $x>0$.", working: "$\\log_{3}(x^2)-\\log_{3}x=\\log_{3}\\frac{x^2}{x}=\\log_{3}x=2$ (valid for $x>0$), so $x=3^{2}=9$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9"
    }),
    manualQ({
      id: "bank-u10-log-adv-q15",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2 x+\\log_4 x+\\log_8 x=11$$",
      steps: [
      { reasoning: "Convert every logarithm to a common base using $\\log_{b^e}x=\\frac{1}{e}\\log_b x$, solve for $\\log_b x$, then exponentiate.", working: "Change all logs to base $2$: each $\\log_{b_i}x=\\frac{\\log_{2}x}{e_i}$. The equation becomes $\\frac{11}{6}\\log_{2}x=11$, so $\\log_{2}x=6$ and $x=2^{6}\\approx64.0$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "64.0"
    }),
    manualQ({
      id: "bank-u10-log-adv-q16",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_x 16=4$$",
      steps: [
      { reasoning: "Convert $\\log_x A=k$ to exponential form $x^k=A$ and solve for the base.", working: "$\\log_x 16=4$ means $x^{4}=16$, so $x=2$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-adv-q17",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2(\\log_3 x)=2$$",
      steps: [
      { reasoning: "Peel the logarithms from the outside in: each layer becomes an exponential equation.", working: "$\\log_{3}x=2^{2}=4$, then $x=3^{4}=81$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "81"
    }),
    manualQ({
      id: "bank-u10-log-adv-q18",
      difficulty: "challenge",
      stem: "Solve for $x$. $$\\log_2 x+\\log_x 2=\\frac52$$",
      steps: [
      { reasoning: "Substitute $t=\\log_b x$ and use $\\log_x c=\\frac{\\log_b c}{\\log_b x}$ to get a quadratic in $t$.", working: "Let $t=\\log_{2}x$, so $\\log_x 2=\\frac{\\log_{2}2}{t}=\\frac{1}{t}$. The equation becomes $t+\\frac{1}{t}=\\frac{5}{2}$, a quadratic in $t$ giving $t=2 \\text{ or } \\frac{1}{2}$, hence $x=4 \\text{ and } 1.4142$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=4 \\text{ and } x=1.4142"
    }),
    manualQ({
      id: "bank-u10-log-adv-q19",
      difficulty: "challenge",
      stem: "Solve: \\log_2(x+1)=3-\\log_2(x-1)",
      steps: [
      { reasoning: "Combine the logarithms into one, equate the argument to $b^k$ (times any constant factor), and solve the resulting quadratic — rejecting roots that make an argument non-positive.", working: "Combine into one logarithm: the product of the arguments equals $8$. This gives $(x+1)(x-1)=8$, a quadratic in $x$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=3"
    }),
    manualQ({
      id: "bank-u10-log-adv-q20",
      difficulty: "challenge",
      stem: "Solve: \\log_3(x+1)=\\log_9(4x+5)",
      steps: [
      { reasoning: "Convert the different base using $\\log_{b^e}Y=\\frac{1}{e}\\log_b Y$, then equate arguments and solve.", working: "$\\log_{9}(4x+5)=\\frac{1}{2}\\log_{3}(4x+5)$, so $(x+1)^{2}=4x+5$, i.e. $(x+1)^2=4x+5$. Solving and checking the domain gives $x=\\frac{2+2\\sqrt{5}}{2}$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=\\frac{2+2\\sqrt{5}}{2}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q21",
      difficulty: "challenge",
      stem: "Solve: \\log_2 x+\\log_4 x+\\log_8 x=6",
      steps: [
      { reasoning: "Convert every logarithm to a common base using $\\log_{b^e}x=\\frac{1}{e}\\log_b x$, solve for $\\log_b x$, then exponentiate.", working: "Change all logs to base $2$: each $\\log_{b_i}x=\\frac{\\log_{2}x}{e_i}$. The equation becomes $\\frac{11}{6}\\log_{2}x=6$, so $\\log_{2}x=3.273$ and $x=2^{3.273}\\approx9.6647$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "9.6647"
    }),
    manualQ({
      id: "bank-u10-log-adv-q22",
      difficulty: "challenge",
      stem: "Find all real values of : \\log_x 9=\\log_3 x",
      steps: [
      { reasoning: "Substitute $t=\\log_b x$ and use the change-of-base relationship to reduce to an equation in $t$.", working: "Let $t=\\log_{3}x$. Then $\\log_x 9=\\frac{\\log_{3}9}{t}=\\frac{2}{t}$, so $\\frac{2}{t}=t$, $t^2=2$, $t=1.414$, and $x=3^{1.414}\\approx4.7288$.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "4.7288"
    }),
    manualQ({
      id: "bank-u10-log-adv-q23",
      difficulty: "challenge",
      stem: "Find the values of satisfying: \\log_2(x+2)+\\log_2(x-2)=\\log_2(3x+4)",
      steps: [
      { reasoning: "Combine the left side with the product law, equate arguments (log is one-to-one), solve the quadratic and check the domain.", working: "Combine both sides: $\\log_{2}((x+2)(x-2))=\\log_{2}(3x+4)$, so $(x+2)(x-2)=3x+4$. This gives a quadratic with $x=\\frac{3+\\sqrt{41}}{2}$ after checking all arguments are positive.", marks: 1, markCode: "M" },
      { reasoning: "Reject any solution that makes a logarithm argument non-positive.", marks: 1, markCode: "A" },
      { reasoning: "State the value(s) of $x$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=\\frac{3+\\sqrt{41}}{2}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q24",
      difficulty: "core",
      stem: "Evaluate $\\log_2 7$ using common logarithms (change of base).",
      steps: [
      { reasoning: "Change of base: $\\log_2 7=\\frac{\\log_{10}7}{\\log_{10}2}=\\frac{0.8451}{0.3010}$.", working: "$\\approx 2.81$", marks: 1, markCode: "M" },
      { reasoning: "State the value to 3 s.f.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2.81"
    }),
    manualQ({
      id: "bank-u10-log-adv-q25",
      difficulty: "foundation",
      stem: "Simplify $\\frac{\\log_2 8}{\\log_2 4}$.",
      steps: [
      { reasoning: "$\\log_2 8=3$ and $\\log_2 4=2$.", marks: 1, markCode: "M" },
      { reasoning: "$\\frac{3}{2}$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\frac{3}{2}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q26",
      difficulty: "foundation",
      stem: "Simplify $\\frac{\\log_3 81}{\\log_3 9}$.",
      steps: [
      { reasoning: "$\\log_3 81=4$ and $\\log_3 9=2$.", marks: 1, markCode: "M" },
      { reasoning: "$\\frac{4}{2}=2$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "2"
    }),
    manualQ({
      id: "bank-u10-log-adv-q27",
      difficulty: "challenge",
      stem: "Prove that $\\log_a b=\\frac{1}{\\log_b a}$.",
      steps: [
      { reasoning: "Let $\\log_a b=x$, so $b=a^x$. Then $\\log_b a=\\frac{1}{x}$ since $a=b^{1/x}$. Hence $\\log_a b=x=\\frac{1}{\\log_b a}$.", working: "$\\log_b a=\\log_{a^x}a=\\frac{1}{x}$", marks: 1, markCode: "M" },
      { reasoning: "State the result.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_a b=\\frac{1}{\\log_b a}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q28",
      difficulty: "challenge",
      stem: "Prove that $\\log_a b+\\log_a c=\\log_a(bc)$.",
      steps: [
      { reasoning: "Let $\\log_a b=m$, $\\log_a c=n$, so $b=a^m$, $c=a^n$ and $bc=a^{m+n}$.", working: "$bc=a^m\\cdot a^n=a^{m+n}$", marks: 1, markCode: "M" },
      { reasoning: "Then $\\log_a(bc)=m+n=\\log_a b+\\log_a c$.", marks: 1, markCode: "A" },
      { reasoning: "State the result.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_a(bc)=\\log_a b+\\log_a c"
    }),
    manualQ({
      id: "bank-u10-log-adv-q29",
      difficulty: "core",
      stem: "A population grows according to $P=500e^{0.04t}$. Find the population after 10 years.",
      steps: [
      { reasoning: "Substitute $t=10$: $P=500e^{0.4}$.", working: "$P=500\\times 1.4918=745.9$", marks: 1, markCode: "M" },
      { reasoning: "Round appropriately: $P\\approx 746$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "746"
    }),
    manualQ({
      id: "bank-u10-log-adv-q30",
      difficulty: "challenge",
      stem: "A radioactive substance decays as $M=200e^{-0.03t}$. Find the time for the mass to fall to 100 g.",
      steps: [
      { reasoning: "Set $200e^{-0.03t}=100$, so $e^{-0.03t}=0.5$.", working: "$-0.03t=\\ln 0.5=-0.6931$", marks: 1, markCode: "M" },
      { reasoning: "$t=\\frac{0.6931}{0.03}\\approx 23.1$ years.", marks: 1, markCode: "A" },
      { reasoning: "State the time.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "t\\approx 23.1 \\text{ years}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q31",
      difficulty: "challenge",
      stem: "Solve $\\ln(x^2-1)=\\ln(3x+1)$.",
      steps: [
      { reasoning: "Since $\\ln$ is one-to-one, $x^2-1=3x+1$, giving $x^2-3x-2=0$.", working: "$x=\\frac{3\\pm\\sqrt{17}}{2}$", marks: 1, markCode: "M" },
      { reasoning: "Check domain: $\\ln(x^2-1)$ needs $x^2>1$ and $\\ln(3x+1)$ needs $x>-\\frac13$. $x=\\frac{3-\\sqrt{17}}{2}\\approx-0.56$ gives $3x+1<0$ — rejected. $x=\\frac{3+\\sqrt{17}}{2}\\approx3.56$ is valid.", marks: 1, markCode: "A" },
      { reasoning: "State the solution.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=\\frac{3+\\sqrt{17}}{2}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q32",
      difficulty: "core",
      stem: "Given $\\log_a x=2$ and $\\log_a y=3$, express $\\log_a\\left(\\frac{x^3}{y^2}\\right)$.",
      steps: [
      { reasoning: "$\\log_a\\frac{x^3}{y^2}=3\\log_a x-2\\log_a y=3(2)-2(3)=0$.", working: "$=6-6=0$", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0"
    }),
    manualQ({
      id: "bank-u10-log-adv-q33",
      difficulty: "core",
      stem: "If $\\log_2 x=a$ and $\\log_2 y=b$, express $\\log_2\\left(\\frac{8x^2}{y^3}\\right)$ in terms of $a$ and $b$.",
      steps: [
      { reasoning: "$\\log_2\\frac{8x^2}{y^3}=\\log_2 8+2\\log_2 x-3\\log_2 y=3+2a-3b$.", working: "$=3+2a-3b$", marks: 1, markCode: "M" },
      { reasoning: "State the expression.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "3+2a-3b"
    }),
    manualQ({
      id: "bank-u10-log-adv-q34",
      difficulty: "core",
      stem: "Solve $\\log_2 x>3$.",
      steps: [
      { reasoning: "$\\log_2 x>3 \\iff x>2^3=8$ (log is increasing).", working: "$x>8$", marks: 1, markCode: "M" },
      { reasoning: "State the inequality with the domain $x>0$ implied.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x>8"
    }),
    manualQ({
      id: "bank-u10-log-adv-q35",
      difficulty: "core",
      stem: "Solve $\\log_3(x-1)\\leq 2$.",
      steps: [
      { reasoning: "$x-1\\leq 3^2=9$ and $x-1>0$, so $0<x-1\\leq 9$.", working: "$1<x\\leq 10$", marks: 1, markCode: "M" },
      { reasoning: "State the solution set.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "1<x\\leq 10"
    }),
    manualQ({
      id: "bank-u10-log-adv-q36",
      difficulty: "core",
      stem: "Solve $\\log_5(2x+1)>1$.",
      steps: [
      { reasoning: "$2x+1>5^1=5$ and $2x+1>0$; the binding constraint is $2x+1>5$.", working: "$x>2$", marks: 1, markCode: "M" },
      { reasoning: "State the solution.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x>2"
    }),
    manualQ({
      id: "bank-u10-log-adv-q37",
      difficulty: "challenge",
      stem: "Solve $\\log_2(x+1)+\\log_2(x-1)>3$.",
      steps: [
      { reasoning: "Combine: $\\log_2(x^2-1)>3 \\iff x^2-1>8 \\iff x^2>9$. With $x+1>0$ and $x-1>0$ (i.e. $x>1$), $x>3$.", working: "$x>3$", marks: 1, markCode: "M" },
      { reasoning: "State the solution.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x>3"
    }),
    manualQ({
      id: "bank-u10-log-adv-q38",
      difficulty: "challenge",
      stem: "Prove that $\\log_a b=\\frac{\\ln b}{\\ln a}$.",
      steps: [
      { reasoning: "Let $\\log_a b=x$, so $b=a^x$. Taking natural logs: $\\ln b=x\\ln a$, so $x=\\frac{\\ln b}{\\ln a}$. Hence $\\log_a b=\\frac{\\ln b}{\\ln a}$.", working: "$\\ln b=x\\ln a \\Rightarrow x=\\frac{\\ln b}{\\ln a}$", marks: 1, markCode: "M" },
      { reasoning: "State the result.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_a b=\\frac{\\ln b}{\\ln a}"
    }),
    manualQ({
      id: "bank-u10-log-adv-q39",
      difficulty: "challenge",
      stem: "Solve $\\log_2 x\\cdot\\log_x 16=4$ for $x>0$, $x\\neq1$.",
      steps: [
      { reasoning: "$\\log_x 16=\\frac{\\log_2 16}{\\log_2 x}=\\frac{4}{\\log_2 x}$, so the product is $\\log_2 x\\cdot\\frac{4}{\\log_2 x}=4$ — an identity, true for all valid $x$.", working: "$=4$ for all $x$", marks: 1, markCode: "M" },
      { reasoning: "$x>0$, $x\\neq1$.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x>0,\\ x\\neq1"
    }),
    manualQ({
      id: "bank-u10-log-adv-q40",
      difficulty: "challenge",
      stem: "Prove that $\\log_a 1=0$ for $a>0$, $a\\neq1$.",
      steps: [
      { reasoning: "$a^0=1$, and since $\\log_a$ is the inverse of $a^{(\\cdot)}$, $\\log_a 1=0$. Equivalently $\\log_a 1=\\frac{\\ln 1}{\\ln a}=\\frac{0}{\\ln a}=0$.", working: "$\\log_a 1=\\frac{\\ln 1}{\\ln a}=0$", marks: 1, markCode: "M" },
      { reasoning: "State the result.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_a 1=0"
    }),
    manualQ({
      id: "bank-u10-log-adv-q41",
      difficulty: "challenge",
      stem: "Prove that $\\log_a(a^x)=x$.",
      steps: [
      { reasoning: "$\\log_a(a^x)=\\frac{\\ln(a^x)}{\\ln a}=\\frac{x\\ln a}{\\ln a}=x$.", working: "$=x$", marks: 1, markCode: "M" },
      { reasoning: "State the result.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_a(a^x)=x"
    }),
    manualQ({
      id: "bank-u10-log-adv-q42",
      difficulty: "challenge",
      stem: "Prove that $\\log_a(MN)=\\log_a M+\\log_a N$.",
      steps: [
      { reasoning: "Let $\\log_a M=p$, $\\log_a N=q$, so $M=a^p$, $N=a^q$ and $MN=a^{p+q}$.", working: "$MN=a^p\\cdot a^q=a^{p+q}$", marks: 1, markCode: "M" },
      { reasoning: "Then $\\log_a(MN)=p+q=\\log_a M+\\log_a N$.", marks: 1, markCode: "A" },
      { reasoning: "State the result.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_a(MN)=\\log_a M+\\log_a N"
    }),
    manualQ({
      id: "bank-u10-log-adv-q43",
      difficulty: "challenge",
      stem: "Prove that $\\log_a(M^n)=n\\log_a M$.",
      steps: [
      { reasoning: "Let $\\log_a M=p$, so $M=a^p$ and $M^n=a^{pn}$.", working: "$M^n=(a^p)^n=a^{pn}$", marks: 1, markCode: "M" },
      { reasoning: "Then $\\log_a(M^n)=pn=n\\log_a M$.", marks: 1, markCode: "A" },
      { reasoning: "State the result.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "\\log_a(M^n)=n\\log_a M"
    }),
    manualQ({
      id: "bank-u10-log-adv-q44",
      difficulty: "core",
      stem: "Given that $\\log_a x=2$ and $\\log_a y=3$, express $\\log_a\\left(\\frac{x^3}{y^2}\\right)$.",
      steps: [
      { reasoning: "$\\log_a\\frac{x^3}{y^2}=3\\log_a x-2\\log_a y=3(2)-2(3)=0$.", working: "$=6-6=0$", marks: 1, markCode: "M" },
      { reasoning: "State the value.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "0"
    }),
    manualQ({
      id: "bank-u10-log-adv-q45",
      difficulty: "challenge",
      stem: "Solve $\\log_4 x=\\log_2(x-2)$.",
      steps: [
      { reasoning: "$\\log_4 x=\\frac{1}{2}\\log_2 x$, so $\\frac{1}{2}\\log_2 x=\\log_2(x-2)$, i.e. $\\log_2 x=2\\log_2(x-2)=\\log_2(x-2)^2$.", working: "$x=(x-2)^2$", marks: 1, markCode: "M" },
      { reasoning: "$x^2-5x+4=0$ gives $x=1$ or $x=4$; $x=1$ makes $x-2<0$, so $x=4$.", marks: 1, markCode: "A" },
      { reasoning: "State the solution.", marks: 1, markCode: "R" }
      ],
      finalAnswer: "x=4"
    }),
  ],
};
