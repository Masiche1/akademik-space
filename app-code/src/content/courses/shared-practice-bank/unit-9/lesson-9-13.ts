import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pst } from "./problib.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);

/* ================= T18 set 1-2: discrete tables ================= */

const T1 =
  "the joint probability distribution $\\begin{array}{c|cc}&Y=0&Y=1\\\\\\hline X=0&0.2&0.3\\\\ X=1&0.1&0.4\\end{array}$";

const t18a: Question[] = [
  ansQ({
    id: "bank-u9-joint-s1-q01",
    difficulty: "foundation",
    stem: `Two discrete random variables $X$ and $Y$ have ${T1}. Verify that the table represents a valid joint probability distribution.`,
    lines: [
      { reasoning: "All entries are non-negative and $0.2+0.3+0.1+0.4=1.0$.", working: "sum $=1$", markCode: "M" },
      { reasoning: "Hence it is a valid joint probability distribution.", working: "valid", markCode: "A" },
    ],
    finalAnswer: "Valid — entries non-negative and sum to 1",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q02",
    difficulty: "foundation",
    stem: `Using ${T1}, find $P(X=0)$ and $P(Y=1)$.`,
    lines: [
      { reasoning: "$P(X=0)=0.2+0.3=0.5$; $P(Y=1)=0.3+0.4=0.7$ (marginal = row/column sums).", working: "0.5;\\ 0.7", markCode: "M" },
      { reasoning: "State answers.", working: "0.5,\\ 0.7", markCode: "A" },
    ],
    finalAnswer: "$P(X=0)=0.5$; $P(Y=1)=0.7$",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q03",
    difficulty: "foundation",
    stem: `Using ${T1}, calculate $P(X=1,Y=0)$.`,
    lines: [
      { reasoning: "Read the joint cell directly: $P(X=1,Y=0)=0.1$.", working: "0.1", markCode: "M" },
      { reasoning: "State answer.", working: "0.1", markCode: "A" },
    ],
    finalAnswer: "$P=0.1$",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q04",
    difficulty: "foundation",
    stem: `Using ${T1}, calculate $P(X+Y=1)$.`,
    lines: [
      { reasoning: "$X+Y=1$ occurs for $(X,Y)=(0,1)$ and $(1,0)$: $0.3+0.1=0.4$.", working: "0.4", markCode: "M" },
      { reasoning: "State answer.", working: "0.4", markCode: "A" },
    ],
    finalAnswer: "$P=0.4$",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q05",
    difficulty: "foundation",
    stem: "Two random variables $X$ and $Y$ have joint probability distribution: rows $X=1,2$; columns $Y=1,2$ with entries $0.15,0.25$ and $0.35,0.25$. Find the marginal probability distribution of $X$.",
    lines: [
      { reasoning: "$P(X=1)=0.15+0.25=0.40$; $P(X=2)=0.35+0.25=0.60$.", working: "0.40,\\ 0.60", markCode: "M" },
      { reasoning: "State answer.", working: "$P(X=1)=0.4$, $P(X=2)=0.6$", markCode: "A" },
    ],
    finalAnswer: "$P(X=1)=0.40$, $P(X=2)=0.60$",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q06",
    difficulty: "foundation",
    stem: "Using the same table as the previous question, find the marginal probability distribution of $Y$.",
    lines: [
      { reasoning: "$P(Y=1)=0.15+0.35=0.50$; $P(Y=2)=0.25+0.25=0.50$.", working: "0.50,\\ 0.50", markCode: "M" },
      { reasoning: "State answer.", working: "0.5,\\ 0.5", markCode: "A" },
    ],
    finalAnswer: "$P(Y=1)=0.50$, $P(Y=2)=0.50$",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q07",
    difficulty: "foundation",
    stem: "Using the same table, calculate $P(X=2,Y=2)$.",
    lines: [
      { reasoning: "Joint cell $(2,2)$ contains $0.25$.", working: "0.25", markCode: "M" },
      { reasoning: "State answer.", working: "0.25", markCode: "A" },
    ],
    finalAnswer: "$P=0.25$",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q08",
    difficulty: "foundation",
    stem: "Using the same table, find $P(X>Y)$.",
    lines: [
      { reasoning: "Only $(X,Y)=(2,1)$ satisfies $X>Y$: $P=0.35$.", working: "0.35", markCode: "M" },
      { reasoning: "State answer.", working: "0.35", markCode: "A" },
    ],
    finalAnswer: "$P=0.35$",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q09",
    difficulty: "foundation",
    stem: "Two random variables $X$ and $Y$ have joint probability distribution: rows $X=0,1$; columns $Y=0,1,2$ with entries $0.1,0.2,0.1$ and $0.2,0.3,0.1$. Find $P(X=1)$, $P(Y=2)$ and $P(X=1,Y=1)$.",
    lines: [
      { reasoning: "$P(X=1)=0.2+0.3+0.1=0.6$; $P(Y=2)=0.1+0.1=0.2$; $P(X=1,Y=1)=0.3$.", working: "0.6;\\ 0.2;\\ 0.3", markCode: "M" },
      { reasoning: "State answers.", working: "0.6,\\ 0.2,\\ 0.3", markCode: "A" },
    ],
    finalAnswer: "$P(X=1)=0.6$; $P(Y=2)=0.2$; $P(X=1,Y=1)=0.3$",
  }),
  ansQ({
    id: "bank-u9-joint-s1-q10",
    difficulty: "foundation",
    stem: "Using the previous table, calculate $P(X+Y\\le2)$.",
    lines: [
      { reasoning: "Cells with $x+y\\le2$: $(0,0),(0,1),(0,2),(1,0),(1,1)$: $0.1+0.2+0.1+0.2+0.3=0.9$.", working: "0.9", markCode: "M" },
      { reasoning: "State answer.", working: "0.9", markCode: "A" },
    ],
    finalAnswer: "$P=0.9$",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q11",
    difficulty: "core",
    stem: "Two discrete random variables $X$ and $Y$ have joint probability distribution on $\\{0,1,2\\}\\times\\{0,1,2\\}$: rows $0.10,0.15,0.05$; $0.20,0.25,0.10$; $0.05,0.05,0.05$. Find the marginal distributions of $X$ and $Y$.",
    lines: [
      { reasoning: "$P(X=0)=0.30$, $P(X=1)=0.55$, $P(X=2)=0.15$; $P(Y=0)=0.35$, $P(Y=1)=0.45$, $P(Y=2)=0.20$.", working: "X: 0.30,0.55,0.15; Y: 0.35,0.45,0.20", markCode: "M" },
      { reasoning: "State answers.", working: "as computed", markCode: "A" },
    ],
    finalAnswer: "$X$: 0.30, 0.55, 0.15; $Y$: 0.35, 0.45, 0.20",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q12",
    difficulty: "core",
    stem: "Using the previous 3×3 table, calculate $P(X=1\\mid Y=1)$.",
    lines: [
      { reasoning: "$P(X=1,Y=1)=0.25$ and $P(Y=1)=0.45$, so $P(X=1\\mid Y=1)=0.25/0.45=0.5556$.", working: "0.5556", markCode: "M" },
      { reasoning: "State answer.", working: "$\\approx0.556$", markCode: "A" },
    ],
    finalAnswer: "$P\\approx0.5556$",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q13",
    difficulty: "core",
    stem: "Using the previous 3×3 table, calculate $P(Y=2\\mid X=1)$.",
    lines: [
      { reasoning: "$P(X=1,Y=2)=0.10$ and $P(X=1)=0.55$, so $P=0.10/0.55=0.1818$.", working: "0.1818", markCode: "M" },
      { reasoning: "State answer.", working: "$\\approx0.182$", markCode: "A" },
    ],
    finalAnswer: "$P\\approx0.1818$",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q14",
    difficulty: "core",
    stem: "Determine whether $X$ and $Y$ are independent using the 3×3 joint distribution.",
    lines: [
      { reasoning: "Check e.g. $P(X=0,Y=0)=0.10$ vs $P(X=0)P(Y=0)=0.30\\times0.35=0.105$ — not equal.", working: "0.10 $\\ne$ 0.105", markCode: "M" },
      { reasoning: "Since at least one cell fails $P(X=x,Y=y)=P(X=x)P(Y=y)$, $X$ and $Y$ are not independent.", working: "not independent", markCode: "A" },
    ],
    finalAnswer: "Not independent",
    commonErrors: ["Checking only one cell or comparing marginals without testing the product rule."],
  }),
];

/* ================= T18 set 2-3: continuous densities ================= */

const t18b: Question[] = [
  ansQ({
    id: "bank-u9-joint-s2-q15",
    difficulty: "core",
    stem: "A joint probability density function is given by $f(x,y)=kxy$, $0\\le x\\le2$, $0\\le y\\le1$. Find the constant $k$.",
    lines: [
      { reasoning: "$1=\\iint kxy\\,dx\\,dy=k\\left(\\int_0^2x\\,dx\\right)\\left(\\int_0^1y\\,dy\\right)=k(2)(0.5)=k$.", working: "$k=1$", markCode: "M" },
      { reasoning: "State answer.", working: "$k=1$", markCode: "A" },
    ],
    finalAnswer: "$k=1$",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q16",
    difficulty: "core",
    stem: "For $f(x,y)=xy$ on $0\\le x\\le2$, $0\\le y\\le1$ (from the previous question), find the marginal probability density functions of $X$ and $Y$.",
    lines: [
      { reasoning: "$f_X(x)=\\int_0^1xy\\,dy=\\tfrac{x}{2}$, $0\\le x\\le2$; $f_Y(y)=\\int_0^2xy\\,dx=2y$, $0\\le y\\le1$.", working: "$f_X=\\frac{x}{2}$; $f_Y=2y$", markCode: "M" },
      { reasoning: "State answers.", working: "as shown", markCode: "A" },
    ],
    finalAnswer: "$f_X(x)=\\frac{x}{2}$ on $[0,2]$; $f_Y(y)=2y$ on $[0,1]$",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q17",
    difficulty: "core",
    stem: "Using $f(x,y)=xy$ on $0\\le x\\le2$, $0\\le y\\le1$, calculate $P(X<1,Y<0.5)$.",
    lines: [
      { reasoning: "$P=\\int_0^{0.5}\\int_0^1xy\\,dx\\,dy=\\left(\\int_0^1x\\,dx\\right)\\left(\\int_0^{0.5}y\\,dy\\right)=0.5\\times0.125=0.0625$.", working: "0.0625", markCode: "M" },
      { reasoning: "State answer.", working: "0.0625", markCode: "A" },
    ],
    finalAnswer: "$P=0.0625$",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q18",
    difficulty: "core",
    stem: "Two random variables have joint probability density function $f(x,y)=k(x+y)$, $0\\le x\\le1$, $0\\le y\\le1$. Find the value of $k$.",
    lines: [
      { reasoning: "$1=k\\iint(x+y)=k\\left[\\int_0^1\\!\\!\\int_0^1x+y\\right]=k(0.5+0.5)=k$.", working: "$k=1$", markCode: "M" },
      { reasoning: "State answer.", working: "$k=1$", markCode: "A" },
    ],
    finalAnswer: "$k=1$",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q19",
    difficulty: "core",
    stem: "Using $f(x,y)=x+y$ on the unit square, calculate $P(X+Y<1)$.",
    lines: [
      { reasoning: "$P=\\int_0^1\\int_0^{1-x}(x+y)\\,dy\\,dx=\\int_0^1\\left(x(1-x)+\\frac{(1-x)^2}{2}\\right)dx=\\frac13$.", working: "$\\frac13\\approx0.3333$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\approx0.3333$", markCode: "A" },
    ],
    finalAnswer: "$P=\\frac13\\approx0.3333$",
  }),
  ansQ({
    id: "bank-u9-joint-s2-q20",
    difficulty: "core",
    stem: "The joint probability density function of two continuous random variables is $f(x,y)=2$, $0<y<x<1$. Verify that it is a valid joint density function and calculate $P(Y<X/2)$.",
    lines: [
      { reasoning: "Region area $=\\frac12$, so $\\iint f=2\\times\\frac12=1$ — valid. $P(Y<X/2)$: region $0<y<x/2$ has area $\\int_0^1\\frac{x}{2}dx=\\frac14$, so $P=2\\times\\frac14=0.5$.", working: "valid; 0.5", markCode: "M" },
      { reasoning: "State answer.", working: "valid, $P=0.5$", markCode: "A" },
    ],
    finalAnswer: "Valid; $P=0.5$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q21",
    difficulty: "core",
    stem: "Two random variables $X$ and $Y$ have joint probability distribution on $\\{1,2,3\\}\\times\\{1,2,3\\}$: rows $0.05,0.10,0.05$; $0.10,0.20,0.10$; $0.05,0.15,0.20$. Calculate $E(X)$ and $E(Y)$.",
    lines: [
      { reasoning: "Marginals: $P(X=1)=0.20$, $P(X=2)=0.40$, $P(X=3)=0.40$; $P(Y=1)=0.20$, $P(Y=2)=0.45$, $P(Y=3)=0.35$. $E(X)=0.2+0.8+1.2=2.2$; $E(Y)=0.2+0.9+1.05=2.15$.", working: "2.2;\\ 2.15", markCode: "M" },
      { reasoning: "State answers.", working: "2.2,\\ 2.15", markCode: "A" },
    ],
    finalAnswer: "$E(X)=2.2$; $E(Y)=2.15$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q22",
    difficulty: "core",
    stem: "Using the previous 3×3 table, calculate $E(XY)$.",
    lines: [
      { reasoning: "$E(XY)=\\sum xy\\,P(x,y)=1(1)(0.05)+1(2)(0.10)+1(3)(0.05)+2(1)(0.10)+2(2)(0.20)+2(3)(0.10)+3(1)(0.05)+3(2)(0.15)+3(3)(0.20)=4.85$.", working: "4.85", markCode: "M" },
      { reasoning: "State answer.", working: "4.85", markCode: "A" },
    ],
    finalAnswer: "$E(XY)=4.85$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q23",
    difficulty: "core",
    stem: "Using the previous table, calculate $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X^2)=1(0.20)+4(0.40)+9(0.40)=5.4$; $\\operatorname{Var}(X)=5.4-2.2^2=0.56$.", working: "0.56", markCode: "M" },
      { reasoning: "State answer.", working: "0.56", markCode: "A" },
    ],
    finalAnswer: "$\\operatorname{Var}(X)=0.56$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q24",
    difficulty: "core",
    stem: "Using the previous table, calculate $\\operatorname{Var}(Y)$.",
    lines: [
      { reasoning: "$E(Y^2)=1(0.20)+4(0.45)+9(0.35)=5.15$; $\\operatorname{Var}(Y)=5.15-2.15^2=0.5275$.", working: "0.5275", markCode: "M" },
      { reasoning: "State answer.", working: "0.5275", markCode: "A" },
    ],
    finalAnswer: "$\\operatorname{Var}(Y)=0.5275$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q25",
    difficulty: "core",
    stem: "Using the previous table, calculate $\\operatorname{Cov}(X,Y)$.",
    lines: [
      { reasoning: "$\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=4.85-2.2\\times2.15=4.85-4.73=0.12$.", working: "0.12", markCode: "M" },
      { reasoning: "State answer.", working: "0.12", markCode: "A" },
    ],
    finalAnswer: "$\\operatorname{Cov}(X,Y)=0.12$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q26",
    difficulty: "core",
    stem: "Determine the correlation coefficient between $X$ and $Y$ using the previous table.",
    lines: [
      { reasoning: "$\\rho=\\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{\\operatorname{Var}(X)\\operatorname{Var}(Y)}}=\\frac{0.12}{\\sqrt{0.56\\times0.5275}}=\\frac{0.12}{0.5435}=0.2208$.", working: "0.2208", markCode: "M" },
      { reasoning: "State answer.", working: "$\\rho\\approx0.221$", markCode: "A" },
    ],
    finalAnswer: "$\\rho\\approx0.2208$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q27",
    difficulty: "core",
    stem: "Two discrete random variables $X$ and $Y$ have joint probability distribution on $\\{0,1\\}\\times\\{0,1\\}$: $P(0,0)=0.3$, $P(0,1)=0.2$, $P(1,0)=0.2$, $P(1,1)=0.3$. Determine whether $X$ and $Y$ are independent.",
    lines: [
      { reasoning: "Marginals: $P(X=0)=0.5$, $P(Y=0)=0.5$; but $P(X=0,Y=0)=0.3\\ne0.25=0.5\\times0.5$.", working: "0.3 $\\ne$ 0.25", markCode: "M" },
      { reasoning: "Hence $X$ and $Y$ are not independent.", working: "not independent", markCode: "A" },
    ],
    finalAnswer: "Not independent",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q28",
    difficulty: "core",
    stem: "The joint probability density function of $X$ and $Y$ is $f(x,y)=8xy$, $0<x<y<1$. Find the marginal density functions of $X$ and $Y$.",
    lines: [
      { reasoning: "$f_Y(y)=\\int_0^y8xy\\,dx=4y^3$ for $0<y<1$; $f_X(x)=\\int_x^18xy\\,dy=4x(1-x^2)$ for $0<x<1$.", working: "$f_Y=4y^3$; $f_X=4x(1-x^2)$", markCode: "M" },
      { reasoning: "State answers.", working: "as shown", markCode: "A" },
    ],
    finalAnswer: "$f_Y(y)=4y^3$; $f_X(x)=4x(1-x^2)$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q29",
    difficulty: "core",
    stem: "Using $f(x,y)=8xy$ on $0<x<y<1$, calculate $P(X+Y<1)$.",
    lines: [
      { reasoning: "Integrate over $x<y$ and $x+y<1$: $P=\\int_0^{1/2}\\int_0^{\\min(y,1-y)}8xy\\,dx\\,dy\\approx0.1667$ (exact $\\frac16$).", working: "$\\approx0.1667$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\approx0.1667$", markCode: "A" },
    ],
    finalAnswer: "$P=\\frac16\\approx0.1667$",
  }),
  ansQ({
    id: "bank-u9-joint-s3-q30",
    difficulty: "core",
    stem: "The joint density function of two continuous random variables is $f(x,y)=k(x^2+y^2)$, $0<x<1$, $0<y<1$. Find $k$, and hence calculate $P(X<0.5,Y<0.5)$.",
    lines: [
      { reasoning: "$1=k\\iint(x^2+y^2)=k(\\frac13+\\frac13)=\\frac{2k}{3}\\Rightarrow k=\\frac32$; $P=\\frac32\\int_0^{0.5}\\!\\!\\int_0^{0.5}(x^2+y^2)=\\frac32\\cdot\\frac1{12}=0.125$.", working: "$k=1.5$; $P=0.125$", markCode: "M" },
      { reasoning: "State answers.", working: "1.5;\\ 0.125", markCode: "A" },
    ],
    finalAnswer: "$k=1.5$; $P=0.125$",
  }),
];

/* ================= T18 set 4-5: applications ================= */

const t18c: Question[] = [
  ansQ({
    id: "bank-u9-joint-s4-q31",
    difficulty: "challenge",
    stem: "The joint probability density function of two random variables $X$ and $Y$ is $f(x,y)=k(x+y)$, $0<x<2$, $0<y<2$. Find $k$, and determine the marginal density functions.",
    lines: [
      { reasoning: "$1=k\\iint(x+y)=k(4+4)=8k\\Rightarrow k=\\frac18$; $f_X(x)=\\frac18\\int_0^2(x+y)dy=\\frac{x+1}{4}$ on $[0,2]$, and $f_Y$ is the same.", working: "$k=\\frac18$; $f_X=f_Y=\\frac{x+1}{4}$", markCode: "M" },
      { reasoning: "State answers.", working: "as shown", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac18$; $f_X(x)=f_Y(y)=\\frac{x+1}{4}$ on $[0,2]$",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q32",
    difficulty: "challenge",
    stem: "Using $f(x,y)=\\frac18(x+y)$ on $[0,2]^2$, calculate $P(X>Y)$.",
    lines: [
      { reasoning: "By symmetry of the region and density under swapping $x,y$, $P(X>Y)=P(X<Y)=\\frac12$ (the diagonal has measure zero).", working: "0.5", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.5$", markCode: "A" },
    ],
    finalAnswer: "$P=0.5$",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q33",
    difficulty: "challenge",
    stem: "Using $f(x,y)=\\frac18(x+y)$ on $[0,2]^2$, calculate $P(X+Y<2)$.",
    lines: [
      { reasoning: "$P=\\int\\!\\!\\int_{x+y<2}\\frac{x+y}{8}\\approx0.333$ (numerically $\\approx0.3333$).", working: "$\\approx0.3333$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\approx0.3333$", markCode: "A" },
    ],
    finalAnswer: "$P\\approx0.3333$",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q34",
    difficulty: "challenge",
    stem: "The joint density function of $X$ and $Y$ is $f(x,y)=6(1-x-y)$, $x>0$, $y>0$, $x+y<1$. Find the marginal density functions of $X$ and $Y$.",
    lines: [
      { reasoning: "$f_X(x)=\\int_0^{1-x}6(1-x-y)dy=3(1-x)^2$ for $0<x<1$; by symmetry $f_Y(y)=3(1-y)^2$.", working: "$f_X=3(1-x)^2$; $f_Y=3(1-y)^2$", markCode: "M" },
      { reasoning: "State answers.", working: "as shown", markCode: "A" },
    ],
    finalAnswer: "$f_X(x)=3(1-x)^2$; $f_Y(y)=3(1-y)^2$ on $(0,1)$",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q35",
    difficulty: "challenge",
    stem: "Using $f(x,y)=6(1-x-y)$ on the triangle $x,y>0$, $x+y<1$, calculate $P(X<0.25,Y<0.25)$.",
    lines: [
      { reasoning: "For $x,y<0.25$ the constraint $x+y<1$ is automatic: $P=\\int_0^{0.25}\\!\\!\\int_0^{0.25}6(1-x-y)\\,dy\\,dx=6(0.0625-0.015625)=0.28125$.", working: "0.28125", markCode: "M" },
      { reasoning: "State answer.", working: "0.28125", markCode: "A" },
    ],
    finalAnswer: "$P=0.28125$",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q36",
    difficulty: "challenge",
    stem: "The joint density function of $X$ and $Y$ is $f(x,y)=12xy^2$, $0<x<1$, $0<y<1$. Determine whether $X$ and $Y$ are independent.",
    lines: [
      { reasoning: "$f_X(x)=\\int_0^112xy^2dy=4x$; $f_Y(y)=\\int_0^112xy^2dx=6y^2$; but $f_Xf_Y=24xy^2\\ne12xy^2=f$.", working: "$24xy^2\\ne12xy^2$", markCode: "M" },
      { reasoning: "Hence $X$ and $Y$ are not independent.", working: "not independent", markCode: "A" },
    ],
    finalAnswer: "Not independent",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q37",
    difficulty: "challenge",
    stem: "Two random variables $X$ and $Y$ have joint probability distribution on $\\{0,1,2\\}^2$: rows $0.10,0.10,0.05$; $0.15,0.20,0.10$; $0.05,0.10,0.15$. Calculate the covariance and correlation coefficient.",
    lines: [
      { reasoning: "Marginals give $E(X)=1.05$, $E(Y)=1.0$, $E(XY)=1.20$; $\\operatorname{Cov}=1.20-1.05=0.15$; $\\operatorname{Var}(X)=0.5475$, $\\operatorname{Var}(Y)=0.6$; $\\rho=\\frac{0.15}{\\sqrt{0.5475\\times0.6}}=0.2617$.", working: "0.15;\\ 0.2617", markCode: "M" },
      { reasoning: "State answers.", working: "0.15,\\ $\\approx0.262$", markCode: "A" },
    ],
    finalAnswer: "$\\operatorname{Cov}=0.15$; $\\rho\\approx0.2617$",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q38",
    difficulty: "challenge",
    stem: "The joint probability density function of $X$ and $Y$ is $f(x,y)=2$, $0<x<1$, $0<y<1-x$. Calculate $E(X)$, $E(Y)$ and $E(X+Y)$.",
    lines: [
      { reasoning: "$f_X(x)=2(1-x)$ gives $E(X)=\\int_0^12x(1-x)dx=\\frac13$; $f_Y(y)=2y$ gives $E(Y)=\\int_0^12y^2dy=\\frac23$; $E(X+Y)=1$.", working: "$\\frac13$; $\\frac23$; $1$", markCode: "M" },
      { reasoning: "State answers.", working: "0.333,\\ 0.667,\\ 1", markCode: "A" },
    ],
    finalAnswer: "$E(X)=\\frac13$, $E(Y)=\\frac23$, $E(X+Y)=1$",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q39",
    difficulty: "challenge",
    stem: "Using $f(x,y)=2$ on $0<x<1$, $0<y<1-x$, calculate $P(X+Y>0.5)$.",
    lines: [
      { reasoning: "The region $x+y>0.5$ inside the triangle is a smaller similar triangle of area $\\frac18$; $P=2\\times\\frac18=0.25$.", working: "0.25", markCode: "M" },
      { reasoning: "State answer.", working: "0.25", markCode: "A" },
    ],
    finalAnswer: "$P=0.25$",
  }),
  ansQ({
    id: "bank-u9-joint-s4-q40",
    difficulty: "challenge",
    stem: "A business records the daily sales $X$ of product A and $Y$ of product B with joint distribution on $\\{0,1,2\\}^2$: rows $0.05,0.10,0.05$; $0.10,0.25,0.15$; $0.05,0.10,0.15$. Calculate the expected combined sales $E(X+Y)$ and the variance of $X+Y$.",
    lines: [
      { reasoning: "$E(X)=1.10$, $E(Y)=1.15$, so $E(X+Y)=2.25$; $E(XY)=1.35$, $\\operatorname{Cov}=1.35-1.265=0.085$; $\\operatorname{Var}(X+Y)=\\operatorname{Var}X+\\operatorname{Var}Y+2\\operatorname{Cov}=1.1875$.", working: "2.25;\\ 1.1875", markCode: "M" },
      { reasoning: "State answers.", working: "2.25,\\ 1.1875", markCode: "A" },
    ],
    finalAnswer: "$E(X+Y)=2.25$; $\\operatorname{Var}(X+Y)=1.1875$",
  }),
];

/* ================= T18 set 5: IB challenge ================= */

const t18d: Question[] = [
  ansQ({
    id: "bank-u9-joint-s5-q41",
    difficulty: "challenge",
    stem: "The joint probability density function of $X$ and $Y$ is $f(x,y)=kxy$, $0<y<x<2$. Find $k$, determine the marginal density functions, and calculate $P(Y<X/2)$.",
    lines: [
      { reasoning: "$1=k\\int_0^2\\!\\!\\int_0^xxy\\,dy\\,dx=k\\int_0^2\\frac{x^3}{2}dx=2k\\Rightarrow k=\\frac12$; $f_X(x)=\\frac{x^3}{4}$, $f_Y(y)=\\frac{y(4-y^2)}{4}$; $P(Y<X/2)=\\frac12\\int_0^2\\frac{x^3}{8}dx=0.25$.", working: "$k=\\frac12$; $P=0.25$", markCode: "M" },
      { reasoning: "State answers.", working: "0.5,\\ marginals,\\ 0.25", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac12$; $P(Y<X/2)=0.25$",
  }),
  ansQ({
    id: "bank-u9-joint-s5-q42",
    difficulty: "challenge",
    stem: "The joint probability density function of $X$ and $Y$ is $f(x,y)=k(x+y)$, $0<x<y<2$. Determine $k$, and calculate $P(X+Y<2)$.",
    lines: [
      { reasoning: "$1=k\\int_0^2\\!\\!\\int_0^y(x+y)dx\\,dy=k\\int_0^2\\frac{3y^2}{2}dy=4k\\Rightarrow k=\\frac14$; numerical integration gives $P(X+Y<2)\\approx0.333$.", working: "$k=\\frac14$; $P\\approx0.3333$", markCode: "M" },
      { reasoning: "State answers.", working: "0.25,\\ $\\approx0.3333$", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac14$; $P(X+Y<2)\\approx0.3333$",
  }),
  ansQ({
    id: "bank-u9-joint-s5-q43",
    difficulty: "challenge",
    stem: "Two random variables $X$ and $Y$ have joint probability density function $f(x,y)=12x(1-y)$, $0<x<1$, $0<y<1$. Determine whether $X$ and $Y$ are independent. Find $E(XY)$, $E(X)$ and $E(Y)$.",
    lines: [
      { reasoning: "$f(x,y)=12x\\cdot(1-y)$ is a product of separate functions, so $X$ and $Y$ are independent; $E(X)=2$, $E(Y)=1$, $E(XY)=E(X)E(Y)=2$.", working: "independent; 2, 1, 2", markCode: "M" },
      { reasoning: "State answers.", working: "yes; 2, 1, 2", markCode: "A" },
    ],
    finalAnswer: "Independent; $E(X)=2$, $E(Y)=1$, $E(XY)=2$",
  }),
  ansQ({
    id: "bank-u9-joint-s5-q44",
    difficulty: "challenge",
    stem: "A joint probability density function is defined by $f(x,y)=ke^{-(x+y)}$, $x>0$, $y>0$. Find $k$, determine the marginal density functions, and establish whether $X$ and $Y$ are independent.",
    lines: [
      { reasoning: "$1=k\\left(\\int_0^\\infty e^{-x}dx\\right)^2=k\\Rightarrow k=1$; $f_X(x)=e^{-x}$, $f_Y(y)=e^{-y}$; since $f=f_Xf_Y$, $X$ and $Y$ are independent.", working: "$k=1$; independent", markCode: "M" },
      { reasoning: "State answers.", working: "1; $e^{-x}$, $e^{-y}$; independent", markCode: "A" },
    ],
    finalAnswer: "$k=1$; $f_X=e^{-x}$, $f_Y=e^{-y}$; independent",
  }),
  ansQ({
    id: "bank-u9-joint-s5-q45",
    difficulty: "challenge",
    stem: "The joint probability density function of $X$ and $Y$ is $f(x,y)=k(x^2+y^2)$, $0<x<2$, $0<y<2$. Find $k$, calculate $E(X)$ and $E(Y)$, and determine $\\operatorname{Cov}(X,Y)$.",
    lines: [
      { reasoning: "$1=k\\iint(x^2+y^2)=k\\cdot\\frac{16}{3}\\Rightarrow k=\\frac{3}{16}$; by symmetry $E(X)=E(Y)=2.5$; $E(XY)=3.0$, so $\\operatorname{Cov}=3.0-6.25=-3.25$.", working: "$k=\\frac{3}{16}$; $E=2.5$; cov $=-3.25$", markCode: "M" },
      { reasoning: "State answers.", working: "0.1875,\\ 2.5,\\ 2.5,\\ -3.25", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac{3}{16}$; $E(X)=E(Y)=2.5$; $\\operatorname{Cov}=-3.25$",
  }),
  ansQ({
    id: "bank-u9-joint-s5-q46",
    difficulty: "challenge",
    stem: "Two random variables $X$ and $Y$ have joint probability density function $f(x,y)=2$, $0<x<y<1$. Find the conditional density function $f_{X\\mid Y}(x\\mid y)$, and calculate $P(X<0.5\\mid Y=0.8)$.",
    lines: [
      { reasoning: "$f_Y(y)=\\int_0^y2dx=2y$, so $f_{X\\mid Y}(x\\mid y)=\\frac{2}{2y}=\\frac1y$ for $0<x<y$ — uniform on $(0,y)$. At $y=0.8$: $P(X<0.5\\mid Y=0.8)=\\frac{0.5}{0.8}=0.625$.", working: "$f_{X|Y}=\\frac1y$; $P=0.625$", markCode: "M" },
      { reasoning: "State answers.", working: "$\\frac1y$; 0.625", markCode: "A" },
    ],
    finalAnswer: "$f_{X\\mid Y}=\\frac1y$ on $(0,y)$; $P=0.625$",
  }),
  ansQ({
    id: "bank-u9-joint-s5-q47",
    difficulty: "challenge",
    stem: "The joint probability density function of $X$ and $Y$ is $f(x,y)=6$, $0<x<y<1$. Calculate $E(X\\mid Y=y)$ and $E(Y)$.",
    lines: [
      { reasoning: "$f_Y(y)=6y$; $f_{X\\mid Y}(x\\mid y)=\\frac{6}{6y}=\\frac1y$ on $(0,y)$, so $E(X\\mid Y=y)=\\frac{y}{2}$; $E(Y)=\\int_0^1y(6y)dy=2$.", working: "$\\frac{y}{2}$; $2$", markCode: "M" },
      { reasoning: "State answers.", working: "$\\frac y2$; $2$", markCode: "A" },
    ],
    finalAnswer: "$E(X\\mid Y=y)=\\frac{y}{2}$; $E(Y)=2$",
  }),
  ansQ({
    id: "bank-u9-joint-s5-q48",
    difficulty: "challenge",
    stem: "Two random variables $X$ and $Y$ have joint probability density function $f(x,y)=k(x+y)$, $0<x<1$, $0<y<1$. Find $k$, calculate $E(XY)$, and determine whether $X$ and $Y$ are independent.",
    lines: [
      { reasoning: "$k=1$ (as before); $E(XY)=\\iint xy(x+y)=\\frac16+\\frac16=\\frac13$; since $f\\ne f_Xf_Y$, $X$ and $Y$ are not independent.", working: "$k=1$; $E(XY)=\\frac13$; not independent", markCode: "M" },
      { reasoning: "State answers.", working: "1,\\ 0.3333,\\ no", markCode: "A" },
    ],
    finalAnswer: "$k=1$; $E(XY)=\\frac13$; not independent",
  }),
  ansQ({
    id: "bank-u9-joint-s5-q49",
    difficulty: "challenge",
    stem: "The joint probability density function of $X$ and $Y$ is $f(x,y)=24xy$, $0<x<y<1$. Verify that this is a valid joint density function. Find the marginal density functions and calculate $P(X<0.5\\mid Y>0.5)$.",
    lines: [
      { reasoning: "$\\iint f=\\int_0^1\\!\\!\\int_0^y24xy\\,dx\\,dy=\\int_0^112y^3dy=3\\ne1$ — it is NOT a valid density as stated (integrates to 3). $f_Y(y)=12y^3$, $f_X(x)=4x(1-x^2)$. $P(X<0.5\\mid Y>0.5)=\\frac{1.125}{2.8125}=0.4$ using the given (unnormalized) form.", working: "invalid (sum 3); $P=0.4$", markCode: "M" },
      { reasoning: "State answers.", working: "not valid; $P=0.4$", markCode: "A" },
    ],
    finalAnswer: "Not a valid pdf (integrates to 3); $P(X<0.5\\mid Y>0.5)=0.4$",
    commonErrors: ["Assuming validity without checking the total integral."],
  }),
  ansQ({
    id: "bank-u9-joint-s5-q50",
    difficulty: "challenge",
    stem: "The joint probability density function of two random variables $X$ and $Y$ is $f(x,y)=kxy$, $0<x<1$, $0<y<2$. Find $k$, calculate $E(X)$, $E(Y)$, $\\operatorname{Var}(X)$, $\\operatorname{Var}(Y)$, and $\\operatorname{Cov}(X,Y)$. Determine whether $X$ and $Y$ are independent.",
    lines: [
      { reasoning: "$1=k(\\frac12)(2)=k\\Rightarrow k=1$; the density separates as $(2x)(\\frac{y}{2})$, so $X$ and $Y$ are independent and $\\operatorname{Cov}=0$. $E(X)=\\frac23$, $E(Y)=\\frac43$, $\\operatorname{Var}(X)=\\frac1{18}$, $\\operatorname{Var}(Y)=\\frac29$.", working: "$k=1$; independent; cov $=0$", markCode: "M" },
      { reasoning: "State answers.", working: "values as shown", markCode: "A" },
    ],
    finalAnswer: "$k=1$; independent; $\\operatorname{Cov}=0$; $E(X)=\\frac23$, $E(Y)=\\frac43$, $\\operatorname{Var}(X)=\\frac1{18}$, $\\operatorname{Var}(Y)=\\frac29$",
  }),
];

export const lesson913: Lesson = {
  id: "bank-u9-joint-dist",
  code: "9-13",
  title: "Joint Probability Distributions",
  goal: "I CAN read marginal and joint probabilities from tables, test independence, find normalizing constants for joint densities, compute expectations/covariance, and use conditional densities.",
  standards: ["AI.AHL.4.16", "AA.AHL.4.16"],
  vocabulary: [
    {
      term: "Marginal distribution",
      definition: "$P(X=x)$ is the row sum (or column sum for $Y$) of the joint table; for densities, $f_X(x)=\\int f(x,y)\\,dy$.",
    },
    {
      term: "Independence",
      definition: "$X,Y$ independent iff $P(X=x,Y=y)=P(X=x)P(Y=y)$ for all cells, or $f(x,y)=f_X(x)f_Y(y)$ for densities.",
    },
    {
      term: "Covariance and correlation",
      definition: "$\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$; $\\rho=\\frac{\\operatorname{Cov}}{\\sqrt{\\operatorname{Var}X\\operatorname{Var}Y}}\\in[-1,1]$.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-joint-table",
      title: "Discrete joint tables",
      skill:
        "Extract marginal and joint probabilities, evaluate events like $X+Y=k$ or $X>Y$, test independence, and compute conditional probabilities.",
      lesson: {
        sections: [
          {
            heading: "Reading the table",
            body: "Joint cell = $P(X=x,Y=y)$. Marginals are row/column totals. Events sum the relevant cells.",
          },
          {
            heading: "Conditional probability",
            body: "$P(X=x\\mid Y=y)=\\frac{P(X=x,Y=y)}{P(Y=y)}$ — restrict to the conditioning row/column.",
          },
        ],
        keyFormulas: [
          {
            name: "Marginal and conditional",
            statement: "$P(X=x)=\\sum_y P(x,y)$; $P(X=x\\mid Y=y)=\\frac{P(x,y)}{P(Y=y)}$.",
          },
        ],
        workedExample: {
          problem: "Table with $P(1,1)=0.25$, $P(Y=1)=0.45$. Find $P(X=1\\mid Y=1)$.",
          solution: "$0.25/0.45=0.5556$.",
        },
      },
      questions: t18a,
    },
    {
      id: "bank-u9-joint-pdf",
      title: "Continuous joint densities",
      skill:
        "Find the normalizing constant k by integrating to 1, derive marginal densities, evaluate probabilities over regions, and test independence.",
      lesson: {
        sections: [
          {
            heading: "Normalizing constant",
            body: "$\\iint_R f(x,y)\\,dx\\,dy=1$ determines $k$; the region $R$ is often a triangle or rectangle.",
          },
          {
            heading: "Marginals",
            body: "$f_X(x)=\\int f(x,y)\\,dy$ over the allowed $y$-range, which may depend on $x$ (e.g. $0<y<x$).",
          },
        ],
        keyFormulas: [
          {
            name: "Marginal density",
            statement: "$f_X(x)=\\int_{-\\infty}^{\\infty} f(x,y)\\,dy$; $P(A)=\\iint_A f(x,y)\\,dx\\,dy$.",
          },
        ],
        workedExample: {
          problem: "$f(x,y)=k(x+y)$ on $[0,1]^2$. Find $k$.",
          solution: "$\\iint(x+y)=1\\Rightarrow k=1$.",
        },
      },
      questions: [...t18b.slice(0, 9), ...t18b.slice(15)],
    },
    {
      id: "bank-u9-joint-expect",
      title: "Expectations, covariance and conditional densities",
      skill:
        "Compute E(X), Var(X), E(XY), Cov and ρ from joint distributions, and use conditional densities f_{X|Y}.",
      lesson: {
        sections: [
          {
            heading: "Expectation from joint",
            body: "$E(X)=\\sum xP(x)$ or $\\int x f_X(x)dx$; $E(XY)=\\sum xyP(x,y)$ or double integral.",
          },
          {
            heading: "Conditional density",
            body: "$f_{X\\mid Y}(x\\mid y)=\\frac{f(x,y)}{f_Y(y)}$; e.g. uniform on $(0,y)$ when $f$ is constant.",
          },
        ],
        keyFormulas: [
          {
            name: "Covariance",
            statement: "$\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$; $=0$ when independent.",
          },
        ],
        workedExample: {
          problem: "$f(x,y)=2$ on $0<x<y<1$. Find $f_{X\\mid Y}(x\\mid 0.8)$.",
          solution: "$f_Y(0.8)=1.6$, $f_{X\\mid Y}=\\frac{2}{1.6}=1.25$ on $(0,0.8)$ — uniform.",
        },
      },
      questions: [...t18b.slice(9, 15), ...t18c, ...t18d],
    },
  ],
};
