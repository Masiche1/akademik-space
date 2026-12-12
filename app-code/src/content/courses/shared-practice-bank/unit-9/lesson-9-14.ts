import type { Lesson, Question } from "../../../types.ts";
import { ansQ } from "./problib.ts";

/* ================= T19: Expected value and variance ================= */

const t19a: Question[] = [
  ansQ({
    id: "bank-u9-ev-s1-q1",
    difficulty: "easy",
    stem: "A discrete random variable $X$ has distribution $P(X=1)=0.1$, $P(X=2)=0.2$, $P(X=3)=0.4$, $P(X=4)=0.3$. Calculate $E(X)$, $E(X^2)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X)=1(0.1)+2(0.2)+3(0.4)+4(0.3)=2.9$; $E(X^2)=1(0.1)+4(0.2)+9(0.4)+16(0.3)=9.3$.", working: "$E=2.9$, $E(X^2)=9.3$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(X)=E(X^2)-[E(X)]^2=9.3-8.41=0.89$.", working: "$\\operatorname{Var}=0.89$", markCode: "A" },
    ],
    finalAnswer: "$E(X)=2.9$, $E(X^2)=9.3$, $\\operatorname{Var}(X)=0.89$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q2",
    difficulty: "easy",
    stem: "A random variable $X$ takes values $0,1,2,3$ with probabilities $0.2,0.3,0.3,0.2$. Find the expected value and variance of $X$.",
    lines: [
      { reasoning: "$E(X)=0(0.2)+1(0.3)+2(0.3)+3(0.2)=1.5$; $E(X^2)=0+0.3+1.2+1.8=3.3$.", working: "$E=1.5$, $E(X^2)=3.3$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(X)=3.3-1.5^2=1.05$.", working: "$\\operatorname{Var}=1.05$", markCode: "A" },
    ],
    finalAnswer: "$E(X)=1.5$, $\\operatorname{Var}(X)=1.05$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q3",
    difficulty: "easy",
    stem: "A fair six-sided die is rolled once and $X$ is the number obtained. Find $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X)=\\frac{1+2+3+4+5+6}{6}=3.5$; $E(X^2)=\\frac{1+4+9+16+25+36}{6}=\\frac{91}{6}$.", working: "$E=3.5$, $E(X^2)=\\frac{91}{6}$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=\\frac{91}{6}-12.25=\\frac{35}{12}\\approx2.9167$.", working: "$\\frac{35}{12}\\approx2.9167$", markCode: "A" },
    ],
    finalAnswer: "$E(X)=3.5$, $\\operatorname{Var}(X)=\\frac{35}{12}\\approx2.9167$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q4",
    difficulty: "easy",
    stem: "A coin is tossed three times and $X$ is the number of heads. Write down the probability distribution of $X$, and find $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$X\\sim B(3,0.5)$: $P=\\frac18,\\frac38,\\frac38,\\frac18$ for $x=0,1,2,3$; $E(X)=1.5$, $E(X^2)=3$.", working: "Bin(3,0.5); $E=1.5$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(X)=3-2.25=0.75$.", working: "$\\operatorname{Var}=0.75$", markCode: "A" },
    ],
    finalAnswer: "$P=\\frac18,\\frac38,\\frac38,\\frac18$; $E(X)=1.5$; $\\operatorname{Var}(X)=0.75$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q5",
    difficulty: "easy",
    stem: "If $X\\sim B(20,0.3)$, find $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X)=np=20(0.3)=6$; $\\operatorname{Var}(X)=np(1-p)=20(0.3)(0.7)=4.2$.", working: "$E=6$, var $=4.2$", markCode: "M" },
      { reasoning: "State answers.", working: "6,\\ 4.2", markCode: "A" },
    ],
    finalAnswer: "$E(X)=6$, $\\operatorname{Var}(X)=4.2$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q6",
    difficulty: "easy",
    stem: "If $X$ follows a Poisson distribution with parameter $\\lambda=5$, state $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "For Poisson, $E(X)=\\operatorname{Var}(X)=\\lambda=5$.", working: "$E=\\operatorname{Var}=5$", markCode: "M" },
      { reasoning: "State answer.", working: "5,\\ 5", markCode: "A" },
    ],
    finalAnswer: "$E(X)=5$, $\\operatorname{Var}(X)=5$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q7",
    difficulty: "easy",
    stem: "If $X\\sim N(40,7^2)$, state its expected value and variance.",
    lines: [
      { reasoning: "For $N(\\mu,\\sigma^2)$, $E(X)=\\mu=40$ and $\\operatorname{Var}(X)=\\sigma^2=49$.", working: "$E=40$, var $=49$", markCode: "M" },
      { reasoning: "State answers.", working: "40,\\ 49", markCode: "A" },
    ],
    finalAnswer: "$E(X)=40$, $\\operatorname{Var}(X)=49$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q8",
    difficulty: "easy",
    stem: "A random variable $X$ has $E(X)=12$ and $\\operatorname{Var}(X)=9$. Find $E(3X+5)$ and $\\operatorname{Var}(3X+5)$.",
    lines: [
      { reasoning: "$E(3X+5)=3E(X)+5=41$; constants do not affect variance.", working: "$E=41$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(3X+5)=9\\operatorname{Var}(X)=81$.", working: "var $=81$", markCode: "A" },
    ],
    finalAnswer: "$E(3X+5)=41$, $\\operatorname{Var}(3X+5)=81$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q9",
    difficulty: "medium",
    stem: "A random variable $X$ has distribution $P(X=x)=0.15,0.20,0.30,0.25,0.10$ for $x=0,1,2,3,4$. Calculate $E(X)$, $E(X^2)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X)=0+0.2+0.6+0.75+0.4=1.95$; $E(X^2)=0+0.2+1.2+2.25+1.6=5.25$.", working: "$E=1.95$, $E(X^2)=5.25$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=5.25-3.8025=1.4475$.", working: "$\\operatorname{Var}=1.4475$", markCode: "A" },
    ],
    finalAnswer: "$E(X)=1.95$, $E(X^2)=5.25$, $\\operatorname{Var}(X)=1.4475$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q10",
    difficulty: "medium",
    stem: "A random variable $X$ has $P(X=x)=kx$ for $x=1,2,3,4$. Find $k$ and hence $E(X)$.",
    lines: [
      { reasoning: "$k(1+2+3+4)=10k=1\\Rightarrow k=0.1$.", working: "$k=0.1$", markCode: "M" },
      { reasoning: "$E(X)=0.1(1+4+9+16)=3$.", working: "$E=3$", markCode: "A" },
    ],
    finalAnswer: "$k=0.1$; $E(X)=3$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q11",
    difficulty: "medium",
    stem: "A random variable $X$ takes values $1,2,3$ with probabilities $k,2k,3k$. Determine $k$, $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$6k=1\\Rightarrow k=\\frac16$; $E(X)=\\frac16(1+4+9)=\\frac73\\approx2.333$; $E(X^2)=\\frac16(1+8+27)=6$.", working: "$k=\\frac16$, $E=\\frac73$, $E(X^2)=6$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=6-\\frac{49}{9}=\\frac59\\approx0.5556$.", working: "$\\frac59\\approx0.5556$", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac16$; $E(X)=\\frac73\\approx2.333$; $\\operatorname{Var}(X)=\\frac59\\approx0.5556$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q12",
    difficulty: "medium",
    stem: "A random variable $X$ has $E(X)=8$ and $\\operatorname{Var}(X)=16$. Find (a) $E(2X-3)$, (b) $\\operatorname{Var}(2X-3)$, (c) $E((2X-3)^2)$.",
    parts: [
      { label: "a", prompt: "$E(2X-3)$", marks: 1 },
      { label: "b", prompt: "$\\operatorname{Var}(2X-3)$", marks: 1 },
      { label: "c", prompt: "$E((2X-3)^2)$", marks: 2 },
    ],
    lines: [
      { reasoning: "$E(2X-3)=2(8)-3=13$.", working: "$13$", markCode: "M", part: "a" },
      { reasoning: "Constants do not change variance; scaling squares the factor: $\\operatorname{Var}(2X-3)=4\\operatorname{Var}(X)=64$.", working: "$64$", markCode: "A", part: "b" },
      { reasoning: "$E(Y^2)=\\operatorname{Var}(Y)+[E(Y)]^2=64+169=233$ for $Y=2X-3$.", working: "$233$", markCode: "M", part: "c" },
      { reasoning: "State answer.", working: "$233$", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) $13$; (b) $64$; (c) $233$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q13",
    difficulty: "medium",
    stem: "Customers arrive at a shop at a rate of 6 per hour (Poisson). Find the expected number and variance of customers arriving in three independent hours.",
    lines: [
      { reasoning: "Sum of three independent Poisson(6) variables is Poisson(18): $E=\\operatorname{Var}=18$.", working: "$E=\\operatorname{Var}=18$", markCode: "M" },
      { reasoning: "State answers.", working: "18,\\ 18", markCode: "A" },
    ],
    finalAnswer: "$E=18$, $\\operatorname{Var}=18$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q14",
    difficulty: "medium",
    stem: "If $X\\sim B(50,0.4)$ and $Y=3X+2$, find $E(Y)$ and $\\operatorname{Var}(Y)$.",
    lines: [
      { reasoning: "$E(X)=20$, $\\operatorname{Var}(X)=12$; $E(Y)=3(20)+2=62$.", working: "$E(Y)=62$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(Y)=9\\operatorname{Var}(X)=108$.", working: "$108$", markCode: "A" },
    ],
    finalAnswer: "$E(Y)=62$, $\\operatorname{Var}(Y)=108$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q15",
    difficulty: "medium",
    stem: "A fair die is rolled twice and $X$ is the sum of the outcomes. Find $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X)=2(3.5)=7$; variance adds for independent rolls: $\\operatorname{Var}=2\\cdot\\frac{35}{12}=\\frac{35}{6}$.", working: "$E=7$, var $=\\frac{35}{6}$", markCode: "M" },
      { reasoning: "$\\frac{35}{6}\\approx5.8333$.", working: "$\\approx5.8333$", markCode: "A" },
    ],
    finalAnswer: "$E(X)=7$, $\\operatorname{Var}(X)=\\frac{35}{6}\\approx5.8333$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q16",
    difficulty: "medium",
    stem: "In a game a fair die is rolled: win Ksh 100 on a 6, lose Ksh 20 on a 1, nothing otherwise. Find the expected gain per game.",
    lines: [
      { reasoning: "$E=\\frac16(100)+\\frac16(-20)+\\frac46(0)=\\frac{100-20}{6}=\\frac{40}{3}$.", working: "$\\frac{40}{3}$", markCode: "M" },
      { reasoning: "$\\approx13.33$ Ksh.", working: "$\\approx13.33$", markCode: "A" },
    ],
    finalAnswer: "Expected gain $=\\frac{40}{3}\\approx$ Ksh 13.33",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q17",
    difficulty: "medium",
    stem: "A random variable $X$ has mean $15$ and variance $25$, and $Y=\\frac{X-15}{5}$. Find $E(Y)$ and $\\operatorname{Var}(Y)$.",
    lines: [
      { reasoning: "$E(Y)=\\frac{15-15}{5}=0$; scaling by $\\frac15$ squares the variance factor.", working: "$E(Y)=0$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(Y)=\\frac{1}{25}\\cdot25=1$.", working: "$1$", markCode: "A" },
    ],
    finalAnswer: "$E(Y)=0$, $\\operatorname{Var}(Y)=1$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q18",
    difficulty: "medium",
    stem: "Independent $X,Y$ have $E(X)=5$, $E(Y)=8$, $\\operatorname{Var}(X)=4$, $\\operatorname{Var}(Y)=9$. Find $E(2X+3Y)$ and $\\operatorname{Var}(2X+3Y)$.",
    lines: [
      { reasoning: "$E(2X+3Y)=2(5)+3(8)=34$; for independent variables variances add.", working: "$E=34$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=4(4)+9(9)=16+81=97$.", working: "$97$", markCode: "A" },
    ],
    finalAnswer: "$E=34$, $\\operatorname{Var}=97$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q19",
    difficulty: "medium",
    stem: "A random variable $X$ has distribution $P(X=x)=0.1,0.2,0.4,0.2,0.1$ for $x=-2,-1,0,1,2$. Find $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X)=0$ by symmetry; $E(X^2)=0.1(4)+0.2(1)+0+0.2(1)+0.1(4)=1.2$.", working: "$E=0$, $E(X^2)=1.2$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=1.2-0=1.2$.", working: "$1.2$", markCode: "A" },
    ],
    finalAnswer: "$E(X)=0$, $\\operatorname{Var}(X)=1.2$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q20",
    difficulty: "medium",
    stem: "A game pays $-100$ with probability $0.2$, $0$ with $0.3$, $200$ with $0.4$ and $500$ with $0.1$. Find the expected gain and its variance.",
    lines: [
      { reasoning: "$E=0.2(-100)+0.3(0)+0.4(200)+0.1(500)=-20+80+50=110$; $E(X^2)=2000+0+16000+25000=43000$.", working: "$E=110$, $E(X^2)=43000$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=43000-12100=30900$.", working: "$30900$", markCode: "A" },
    ],
    finalAnswer: "$E=110$, $\\operatorname{Var}=30900$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q21",
    difficulty: "hard",
    stem: "A random variable $X$ has $P(X=x)=k(x+1)$ for $x=0,1,2,3,4$. Find $k$, $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "Weights $1,2,3,4,5$ sum to $15$, so $k=\\frac1{15}$; $E(X)=\\frac1{15}(0+2+6+12+20)=\\frac{40}{15}=\\frac83$; $E(X^2)=\\frac1{15}(0+2+12+36+80)=\\frac{130}{15}=\\frac{26}{3}$.", working: "$k=\\frac1{15}$, $E=\\frac83$, $E(X^2)=\\frac{26}{3}$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=\\frac{26}{3}-\\frac{64}{9}=\\frac{78-64}{9}=\\frac{14}{9}\\approx1.5556$.", working: "$\\frac{14}{9}\\approx1.5556$", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac1{15}$; $E(X)=\\frac83\\approx2.667$; $\\operatorname{Var}(X)=\\frac{14}{9}\\approx1.556$",
  }),
  ansQ({
    id: "bank-u9-ev-s1-q22",
    difficulty: "hard",
    stem: "A random variable $X$ has $P(X=x)=k(2x+1)$ for $x=0,1,2,3$. Find $k$, $E(X)$ and $\\operatorname{Var}(X)$, and hence $E(Y)$ and $\\operatorname{Var}(Y)$ for $Y=5-3X$.",
    lines: [
      { reasoning: "Weights $1,3,5,7$ sum to $16$, so $k=\\frac1{16}$; $E(X)=\\frac1{16}(0+3+10+21)=\\frac{34}{16}=\\frac{17}{8}=2.125$; $E(X^2)=\\frac1{16}(0+3+20+63)=\\frac{86}{16}=\\frac{43}{8}=5.375$.", working: "$k=\\frac1{16}$, $E=\\frac{17}{8}$, $E(X^2)=\\frac{43}{8}$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(X)=\\frac{43}{8}-\\frac{289}{64}=\\frac{55}{64}\\approx0.8594$; $E(Y)=5-3(2.125)=-1.375$; $\\operatorname{Var}(Y)=9\\cdot\\frac{55}{64}=\\frac{495}{64}\\approx7.734$.", working: "$\\frac{55}{64}$; $-1.375$; $\\frac{495}{64}$", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac1{16}$; $E(X)=2.125$; $\\operatorname{Var}(X)=\\frac{55}{64}\\approx0.859$; $E(Y)=-1.375$; $\\operatorname{Var}(Y)=\\frac{495}{64}\\approx7.734$",
  }),
];

const t19b: Question[] = [
  ansQ({
    id: "bank-u9-ev-cont-q1",
    difficulty: "medium",
    stem: "A continuous random variable $X$ has pdf $f(x)=kx$, $0<x<2$. Find $k$, $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$1=k\\int_0^2x\\,dx=2k\\Rightarrow k=0.5$; $E(X)=0.5\\int_0^2x^2dx=0.5\\cdot\\frac83=\\frac43\\approx1.333$; $E(X^2)=0.5\\int_0^2x^3dx=2$.", working: "$k=0.5$, $E=\\frac43$, $E(X^2)=2$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=2-\\frac{16}{9}=\\frac29\\approx0.2222$.", working: "$\\frac29\\approx0.2222$", markCode: "A" },
    ],
    finalAnswer: "$k=0.5$; $E(X)=\\frac43\\approx1.333$; $\\operatorname{Var}(X)=\\frac29\\approx0.2222$",
  }),
  ansQ({
    id: "bank-u9-ev-cont-q2",
    difficulty: "medium",
    stem: "A continuous random variable $X$ has pdf $f(x)=k(1-x)$, $0<x<1$. Find $k$, $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$1=k\\int_0^1(1-x)dx=\\frac{k}{2}\\Rightarrow k=2$; $E(X)=2\\int_0^1x(1-x)dx=\\frac13\\approx0.3333$; $E(X^2)=2\\int_0^1x^2(1-x)dx=\\frac16\\approx0.1667$.", working: "$k=2$, $E=\\frac13$, $E(X^2)=\\frac16$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=\\frac16-\\frac19=\\frac1{18}\\approx0.0556$.", working: "$\\frac1{18}\\approx0.0556$", markCode: "A" },
    ],
    finalAnswer: "$k=2$; $E(X)=\\frac13\\approx0.3333$; $\\operatorname{Var}(X)=\\frac1{18}\\approx0.0556$",
  }),
  ansQ({
    id: "bank-u9-ev-cont-q3",
    difficulty: "medium",
    stem: "A continuous random variable $X$ has pdf $f(x)=3x^2$, $0<x<1$. Calculate $E(X)$, $E(X^2)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X)=3\\int_0^1x^3dx=\\frac34$; $E(X^2)=3\\int_0^1x^4dx=\\frac35$.", working: "$E=0.75$, $E(X^2)=0.6$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=0.6-0.5625=0.0375$.", working: "$0.0375$", markCode: "A" },
    ],
    finalAnswer: "$E(X)=0.75$, $E(X^2)=0.6$, $\\operatorname{Var}(X)=0.0375$",
  }),
  ansQ({
    id: "bank-u9-ev-cont-q4",
    difficulty: "hard",
    stem: "A continuous random variable $X$ has pdf $f(x)=kx^2$, $0<x<3$. Determine $k$, the mean and the variance.",
    lines: [
      { reasoning: "$1=k\\int_0^3x^2dx=9k\\Rightarrow k=\\frac19$; $E(X)=\\frac19\\int_0^3x^3dx=\\frac19\\cdot\\frac{81}{4}=\\frac94=2.25$; $E(X^2)=\\frac19\\int_0^3x^4dx=\\frac{27}{5}=5.4$.", working: "$k=\\frac19$, $E=2.25$, $E(X^2)=5.4$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=5.4-5.0625=0.3375$.", working: "$0.3375$", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac19$; $E(X)=2.25$; $\\operatorname{Var}(X)=0.3375$",
  }),
  ansQ({
    id: "bank-u9-ev-cont-q5",
    difficulty: "hard",
    stem: "The pdf of $X$ is $f(x)=k(4-x^2)$, $0<x<2$. Find $k$, $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$\\int_0^2(4-x^2)dx=\\frac{16}{3}\\Rightarrow k=\\frac3{16}$; $E(X)=\\frac3{16}\\int_0^2x(4-x^2)dx=\\frac3{16}\\cdot4=\\frac34$; $E(X^2)=\\frac3{16}\\int_0^2x^2(4-x^2)dx=\\frac3{16}\\cdot\\frac{64}{15}=\\frac45$.", working: "$k=\\frac3{16}$, $E=0.75$, $E(X^2)=0.8$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=0.8-0.5625=0.2375$.", working: "$0.2375$", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac3{16}$; $E(X)=0.75$; $\\operatorname{Var}(X)=0.2375$",
  }),
  ansQ({
    id: "bank-u9-ev-cont-q6",
    difficulty: "challenge",
    stem: "A continuous random variable $X$ has pdf $f(x)=kx(2-x)$, $0<x<2$. Find $k$, $E(X)$, $E(X^2)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$\\int_0^2(2x-x^2)dx=\\frac43\\Rightarrow k=\\frac34$; $E(X)=\\frac34\\int_0^2x^2(2-x)dx=\\frac34\\cdot\\frac43=1$; $E(X^2)=\\frac34\\int_0^2x^3(2-x)dx=\\frac34\\cdot\\frac85=\\frac65$.", working: "$k=\\frac34$, $E=1$, $E(X^2)=\\frac65$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=\\frac65-1=\\frac15=0.2$.", working: "$0.2$", markCode: "A" },
    ],
    finalAnswer: "$k=\\frac34$; $E(X)=1$; $E(X^2)=\\frac65$; $\\operatorname{Var}(X)=\\frac15=0.2$",
  }),
  ansQ({
    id: "bank-u9-ev-cont-q7",
    difficulty: "challenge",
    stem: "A continuous random variable $X$ has pdf $f(x)=ke^{-2x}$, $x>0$. Find $k$, $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$1=k\\int_0^\\infty e^{-2x}dx=\\frac{k}{2}\\Rightarrow k=2$; this is exponential with rate $2$: $E(X)=\\frac12$.", working: "$k=2$, $E=0.5$", markCode: "M" },
      { reasoning: "$E(X^2)=2\\int_0^\\infty x^2e^{-2x}dx=\\frac12$; $\\operatorname{Var}=\\frac12-\\frac14=\\frac14$.", working: "$\\operatorname{Var}=\\frac14$", markCode: "A" },
    ],
    finalAnswer: "$k=2$; $E(X)=0.5$; $\\operatorname{Var}(X)=0.25$",
  }),
];

const t19c: Question[] = [
  ansQ({
    id: "bank-u9-ev-trans-q1",
    difficulty: "easy",
    stem: "The number of customers per hour is Poisson with mean $6$. Find $E(X)$ and $\\operatorname{Var}(X)$ for the count in one hour.",
    lines: [
      { reasoning: "For a Poisson distribution, mean equals variance equals $\\lambda$.", working: "$E=\\operatorname{Var}=6$", markCode: "M" },
      { reasoning: "State answers.", working: "6,\\ 6", markCode: "A" },
    ],
    finalAnswer: "$E(X)=6$, $\\operatorname{Var}(X)=6$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q2",
    difficulty: "medium",
    stem: "$X$ has $E(X)=10$, $\\operatorname{Var}(X)=16$ and $Y=4-2X$. Find $E(Y)$, $\\operatorname{Var}(Y)$ and $E(Y^2)$.",
    lines: [
      { reasoning: "$E(Y)=4-2(10)=-16$; $\\operatorname{Var}(Y)=4\\cdot16=64$.", working: "$E(Y)=-16$, var $=64$", markCode: "M" },
      { reasoning: "$E(Y^2)=\\operatorname{Var}(Y)+[E(Y)]^2=64+256=320$.", working: "$320$", markCode: "A" },
    ],
    finalAnswer: "$E(Y)=-16$, $\\operatorname{Var}(Y)=64$, $E(Y^2)=320$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q3",
    difficulty: "medium",
    stem: "Independent $X,Y$ have $E(X)=4$, $E(Y)=7$, $\\operatorname{Var}(X)=9$, $\\operatorname{Var}(Y)=16$. Find $E$ and $\\operatorname{Var}$ of $3X-2Y$.",
    lines: [
      { reasoning: "$E(3X-2Y)=12-14=-2$; independent variances add with squared coefficients.", working: "$E=-2$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}=9(9)+4(16)=81+64=145$.", working: "$145$", markCode: "A" },
    ],
    finalAnswer: "$E(3X-2Y)=-2$, $\\operatorname{Var}(3X-2Y)=145$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q4",
    difficulty: "medium",
    stem: "A shop's daily revenue from product A has mean Ksh 4,000 and SD Ksh 500; product B has mean Ksh 6,000 and SD Ksh 800 (independent). Find the expected total revenue and its standard deviation.",
    lines: [
      { reasoning: "$E=4000+6000=10000$; $\\operatorname{Var}=500^2+800^2=890000$.", working: "$E=10000$, var $=890000$", markCode: "M" },
      { reasoning: "$\\text{SD}=\\sqrt{890000}\\approx943.4$ Ksh.", working: "$\\approx943.4$", markCode: "A" },
    ],
    finalAnswer: "Expected revenue Ksh 10,000; SD $\\approx$ Ksh 943.4",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q5",
    difficulty: "medium",
    stem: "If $X\\sim B(n,p)$ with $E(X)=12$ and $\\operatorname{Var}(X)=7.2$, find $n$ and $p$.",
    lines: [
      { reasoning: "$np=12$ and $np(1-p)=7.2\\Rightarrow 1-p=0.6\\Rightarrow p=0.4$.", working: "$p=0.4$", markCode: "M" },
      { reasoning: "$n=12/0.4=30$.", working: "$n=30$", markCode: "A" },
    ],
    finalAnswer: "$n=30$, $p=0.4$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q6",
    difficulty: "medium",
    stem: "A Poisson variable $X$ has $E(X^2)=42$ and $\\operatorname{Var}(X)=6$. Find $\\lambda$.",
    lines: [
      { reasoning: "For Poisson, $\\operatorname{Var}=\\lambda$, so $\\lambda=6$ (then $E(X^2)=\\lambda^2+\\lambda=42$ ✓).", working: "$\\lambda=6$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\lambda=6$", markCode: "A" },
    ],
    finalAnswer: "$\\lambda=6$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q7",
    difficulty: "hard",
    stem: "$X$ has mean $20$ and variance $25$, and $Y=aX+b$ satisfies $E(Y)=50$ and $\\operatorname{Var}(Y)=100$. Find the possible values of $a$ and $b$.",
    lines: [
      { reasoning: "$a^2\\cdot25=100\\Rightarrow a=\\pm2$; $E(Y)=20a+b=50$.", working: "$a=\\pm2$", markCode: "M" },
      { reasoning: "$a=2\\Rightarrow b=10$; $a=-2\\Rightarrow b=90$.", working: "$(2,10)$ or $(-2,90)$", markCode: "A" },
    ],
    finalAnswer: "$(a,b)=(2,10)$ or $(-2,90)$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q8",
    difficulty: "hard",
    stem: "Independent $X,Y$ have $E(X)=10$, $E(Y)=15$, $\\operatorname{Var}(X)=4$, $\\operatorname{Var}(Y)=9$. Find the mean and variance of $Z=5X-2Y+7$.",
    lines: [
      { reasoning: "$E(Z)=50-30+7=27$; independent variances add.", working: "$E(Z)=27$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(Z)=25(4)+4(9)=100+36=136$.", working: "$136$", markCode: "A" },
    ],
    finalAnswer: "$E(Z)=27$, $\\operatorname{Var}(Z)=136$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q9",
    difficulty: "hard",
    stem: "$X,Y$ have $E(X)=6$, $E(Y)=8$, $\\operatorname{Var}(X)=16$, $\\operatorname{Var}(Y)=25$, $\\operatorname{Cov}(X,Y)=10$. Calculate $\\operatorname{Var}(3X-2Y)$.",
    lines: [
      { reasoning: "$\\operatorname{Var}(aX+bY)=a^2\\operatorname{Var}X+b^2\\operatorname{Var}Y+2ab\\operatorname{Cov}$; here $a=3$, $b=-2$.", working: "formula", markCode: "M" },
      { reasoning: "$=9(16)+4(25)+2(3)(-2)(10)=144+100-120=124$.", working: "$124$", markCode: "A" },
    ],
    finalAnswer: "$\\operatorname{Var}(3X-2Y)=124$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q10",
    difficulty: "hard",
    stem: "$X,Y$ have standard deviations $4$ and $6$ and correlation coefficient $0.5$. Calculate $\\operatorname{Var}(2X+3Y)$.",
    lines: [
      { reasoning: "$\\operatorname{Cov}=0.5(4)(6)=12$; $\\operatorname{Var}(2X+3Y)=4(16)+9(36)+2(2)(3)(12)$.", working: "cov $=12$; setup", markCode: "M" },
      { reasoning: "$=64+324+144=532$.", working: "$532$", markCode: "A" },
    ],
    finalAnswer: "$\\operatorname{Var}(2X+3Y)=532$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q11",
    difficulty: "hard",
    stem: "A machine produces 100 independent components, each defective with probability $0.03$. For the number $X$ of defectives, find $E(X)$, $\\operatorname{Var}(X)$ and the standard deviation.",
    lines: [
      { reasoning: "$X\\sim B(100,0.03)$: $E=3$; $\\operatorname{Var}=100(0.03)(0.97)=2.91$.", working: "$E=3$, var $=2.91$", markCode: "M" },
      { reasoning: "$\\text{SD}=\\sqrt{2.91}\\approx1.706$.", working: "$\\approx1.706$", markCode: "A" },
    ],
    finalAnswer: "$E(X)=3$, $\\operatorname{Var}(X)=2.91$, SD $\\approx1.706$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q12",
    difficulty: "hard",
    stem: "$X$ has mean $12$ and variance $9$, and $Y=2X^3-3X$. Explain why $E(Y)$ cannot be determined from this information, and state what additional information is required.",
    lines: [
      { reasoning: "$E(Y)=2E(X^3)-3E(X)$; mean and variance determine $E(X)$ and $E(X^2)$ but NOT $E(X^3)$.", working: "needs $E(X^3)$", markCode: "M" },
      { reasoning: "The third moment $E(X^3)$ (or equivalently the full distribution of $X$) is required.", working: "$E(X^3)$ needed", markCode: "A" },
    ],
    finalAnswer: "Insufficient — $E(X^3)$ is needed in addition to the mean and variance",
    commonErrors: ["Assuming mean and variance determine all moments of $g(X)$ for any function $g$."],
  }),
  ansQ({
    id: "bank-u9-ev-trans-q13",
    difficulty: "challenge",
    stem: "$X,Y$ have $E(X)=5$, $E(Y)=10$, $\\operatorname{Var}(X)=16$, $\\operatorname{Var}(Y)=25$, $\\operatorname{Cov}(X,Y)=-8$. Find mean and variance of $Z=4X+3Y-12$.",
    lines: [
      { reasoning: "$E(Z)=20+30-12=38$; $\\operatorname{Var}=16(16)+9(25)+2(4)(3)(-8)$.", working: "$E(Z)=38$", markCode: "M" },
      { reasoning: "$=256+225-192=289$; SD $=17$.", working: "$289$", markCode: "A" },
    ],
    finalAnswer: "$E(Z)=38$, $\\operatorname{Var}(Z)=289$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q14",
    difficulty: "hard",
    stem: "Independent $X\\sim B(40,0.3)$ and $Y\\sim B(60,0.2)$. Find $E(X+Y)$, $\\operatorname{Var}(X+Y)$ and the standard deviation.",
    lines: [
      { reasoning: "$E(X+Y)=12+12=24$; $\\operatorname{Var}(X+Y)=40(0.3)(0.7)+60(0.2)(0.8)=8.4+9.6=18$.", working: "$E=24$, var $=18$", markCode: "M" },
      { reasoning: "$\\text{SD}=\\sqrt{18}\\approx4.243$.", working: "$\\approx4.243$", markCode: "A" },
    ],
    finalAnswer: "$E(X+Y)=24$, $\\operatorname{Var}(X+Y)=18$, SD $\\approx4.243$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q15",
    difficulty: "hard",
    stem: "A Poisson variable $X$ has $E(X^2)=42$. Find $\\lambda$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "$E(X^2)=\\lambda+\\lambda^2=42\\Rightarrow\\lambda^2+\\lambda-42=0\\Rightarrow\\lambda=6$ (positive root).", working: "$\\lambda=6$", markCode: "M" },
      { reasoning: "$\\operatorname{Var}(X)=\\lambda=6$.", working: "$6$", markCode: "A" },
    ],
    finalAnswer: "$\\lambda=6$, $\\operatorname{Var}(X)=6$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q16",
    difficulty: "hard",
    stem: "Two independent machines produce daily outputs with means 500 and 700 units and variances 64 and 100. Each unit sells for Ksh 50. Find expected daily revenue and its standard deviation.",
    lines: [
      { reasoning: "Revenue $=50(A+B)$: $E=50(1200)=60000$; $\\operatorname{Var}=2500(64+100)=410000$.", working: "$E=60000$, var $=410000$", markCode: "M" },
      { reasoning: "$\\text{SD}=\\sqrt{410000}\\approx640.3$ Ksh.", working: "$\\approx640.3$", markCode: "A" },
    ],
    finalAnswer: "Expected revenue Ksh 60,000; SD $\\approx$ Ksh 640.3",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q17",
    difficulty: "hard",
    stem: "A transformed variable $Y=3X+4$ has $E(Y)=25$ and $\\operatorname{Var}(Y)=81$. Find $\\mu=E(X)$ and $\\sigma=\\operatorname{SD}(X)$.",
    lines: [
      { reasoning: "$3\\mu+4=25\\Rightarrow\\mu=7$; $9\\sigma^2=81\\Rightarrow\\sigma^2=9$.", working: "$\\mu=7$, $\\sigma^2=9$", markCode: "M" },
      { reasoning: "$\\sigma=3$.", working: "$\\sigma=3$", markCode: "A" },
    ],
    finalAnswer: "$\\mu=7$, $\\sigma=3$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q18",
    difficulty: "hard",
    stem: "$X,Y$ have equal variances $\\operatorname{Var}(X)=\\operatorname{Var}(Y)=16$ and correlation $0.25$. Find $\\operatorname{Var}(X+Y)$ and compare with $\\operatorname{Var}(X-Y)$.",
    lines: [
      { reasoning: "$\\operatorname{Var}(X+Y)=16+16+2(0.25)(16)=40$; $\\operatorname{Var}(X-Y)=16+16-8=24$.", working: "$40$ vs $24$", markCode: "M" },
      { reasoning: "Positive correlation makes the sum MORE variable than the difference.", working: "comment", markCode: "A" },
    ],
    finalAnswer: "$\\operatorname{Var}(X+Y)=40$, $\\operatorname{Var}(X-Y)=24$ — sum is larger due to positive correlation",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q19",
    difficulty: "challenge",
    stem: "Independent investment returns: $E(X)=80$, $E(Y)=120$, $\\operatorname{Var}(X)=400$, $\\operatorname{Var}(Y)=900$ (thousands). The portfolio return is $R=0.6X+0.4Y$. Find $E(R)$, $\\operatorname{Var}(R)$ and the SD.",
    lines: [
      { reasoning: "$E(R)=0.6(80)+0.4(120)=48+48=96$; $\\operatorname{Var}(R)=0.36(400)+0.16(900)=144+144=288$.", working: "$E=96$, var $=288$", markCode: "M" },
      { reasoning: "$\\text{SD}=\\sqrt{288}\\approx16.97$ thousand Ksh.", working: "$\\approx16.97$", markCode: "A" },
    ],
    finalAnswer: "$E(R)=96$ thousand; $\\operatorname{Var}(R)=288$; SD $\\approx16.97$ thousand Ksh",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q20",
    difficulty: "easy",
    stem: "If $X$ follows a Poisson distribution with parameter $\\lambda=5$, state $E(X)$ and $\\operatorname{Var}(X)$.",
    lines: [
      { reasoning: "For Poisson, $E(X)=\\operatorname{Var}(X)=\\lambda$.", working: "$E=\\operatorname{Var}=5$", markCode: "M" },
      { reasoning: "State answers.", working: "5,\\ 5", markCode: "A" },
    ],
    finalAnswer: "$E(X)=5$, $\\operatorname{Var}(X)=5$",
  }),
  ansQ({
    id: "bank-u9-ev-trans-q21",
    difficulty: "hard",
    stem: "Product weights have mean $500$ g and SD $12$ g. For a random sample of 25 independent products with total weight $S$, find $E(S)$ and $\\operatorname{Var}(S)$.",
    lines: [
      { reasoning: "$E(S)=25(500)=12500$; $\\operatorname{Var}(S)=25(144)=3600$.", working: "$E=12500$, var $=3600$", markCode: "M" },
      { reasoning: "SD of $S$ is $60$ g.", working: "SD $=60$", markCode: "A" },
    ],
    finalAnswer: "$E(S)=12500$ g, $\\operatorname{Var}(S)=3600$ g$^2$ (SD $=60$ g)",
  }),
];

export const lesson914: Lesson = {
  id: "bank-u9-expected-value",
  code: "9-14",
  title: "Expected Value and Variance",
  goal: "I CAN compute E(X) and Var(X) from discrete and continuous distributions, apply linear transformation rules, and combine independent random variables.",
  standards: ["AI.AHL.4.14", "AA.AHL.4.14"],
  vocabulary: [
    {
      term: "Expected value",
      definition: "$E(X)=\\sum xP(X=x)$ or $\\int xf(x)\\,dx$ — the long-run mean.",
    },
    {
      term: "Variance",
      definition: "$\\operatorname{Var}(X)=E(X^2)-[E(X)]^2$ — spread around the mean; SD is its square root.",
    },
    {
      term: "Linear transformation",
      definition: "$E(aX+b)=aE(X)+b$; $\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}(X)$ — constants shift mean but not variance.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-ev-discrete",
      title: "Discrete distributions",
      skill:
        "Find E(X), E(X²) and Var(X) from probability tables, including weighted probabilities like P(X=x)=kx.",
      lesson: {
        sections: [
          {
            heading: "The variance shortcut",
            body: "$\\operatorname{Var}(X)=E(X^2)-[E(X)]^2$ avoids computing deviations one by one.",
          },
          {
            heading: "Normalizing constants",
            body: "When $P(X=x)=kx$ or $k(x+1)$, first solve $\\sum P=1$ for $k$.",
          },
        ],
        keyFormulas: [
          {
            name: "Mean and variance",
            statement: "$E(X)=\\sum xP(x)$; $\\operatorname{Var}(X)=E(X^2)-E(X)^2$.",
          },
        ],
        workedExample: {
          problem: "$P(X=1)=0.5$, $P(X=3)=0.5$. Find $E(X)$ and $\\operatorname{Var}(X)$.",
          solution: "$E=2$, $E(X^2)=5$, $\\operatorname{Var}=5-4=1$.",
        },
      },
      questions: t19a,
    },
    {
      id: "bank-u9-ev-continuous",
      title: "Continuous densities",
      skill:
        "Use $E(X)=\\int xf(x)dx$ and $E(X^2)=\\int x^2f(x)dx$ for continuous random variables after finding k.",
      lesson: {
        sections: [
          {
            heading: "Integration by parts not needed",
            body: "Just integrate $xf(x)$ and $x^2f(x)$ over the support — polynomial and exponential forms are standard IB integrals.",
          },
          {
            heading: "Exponential pdf",
            body: "$f(x)=\\lambda e^{-\\lambda x}$ has $E(X)=\\frac1\\lambda$ and $\\operatorname{Var}(X)=\\frac1{\\lambda^2}$.",
          },
        ],
        keyFormulas: [
          {
            name: "Continuous moments",
            statement: "$E(X)=\\int_{-\\infty}^{\\infty}xf(x)\\,dx$; $\\operatorname{Var}(X)=\\int x^2f(x)\\,dx-E(X)^2$.",
          },
        ],
        workedExample: {
          problem: "$f(x)=2x$, $0<x<1$. Find $E(X)$.",
          solution: "$\\int_0^12x^2dx=\\frac23$.",
        },
      },
      questions: t19b,
    },
    {
      id: "bank-u9-ev-transform",
      title: "Transformations and combinations",
      skill:
        "Apply E(aX+b)=aE(X)+b, Var(aX+b)=a²Var(X), and variance addition for sums/differences of independent variables.",
      lesson: {
        sections: [
          {
            heading: "Constants and scaling",
            body: "Adding a constant shifts the mean only; multiplying by $a$ scales both mean and SD by $|a|$ (variance by $a^2$).",
          },
          {
            heading: "Sums of independent variables",
            body: "$\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)$ when independent; with covariance, $\\operatorname{Var}(aX+bY)=a^2V_X+b^2V_Y+2ab\\operatorname{Cov}(X,Y)$.",
          },
        ],
        keyFormulas: [
          {
            name: "Combination variance",
            statement: "$\\operatorname{Var}(X+Y)=V_X+V_Y+2\\operatorname{Cov}(X,Y)$; independent $\\Rightarrow$ covariance term vanishes.",
          },
        ],
        workedExample: {
          problem: "$E(X)=4$, $V(X)=9$, $Y=2X-1$. Find $E(Y)$, $V(Y)$.",
          solution: "$E(Y)=7$, $V(Y)=36$.",
        },
      },
      questions: t19c,
    },
  ],
};
