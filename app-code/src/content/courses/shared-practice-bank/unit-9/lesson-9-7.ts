import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pst } from "./problib.ts";
import { binQ } from "./probq.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);

/* ================= T12 set 1-2: binomial probabilities ================= */

const t12a: Question[] = [
  binQ({
    id: "bank-u9-bin-s1-q01",
    difficulty: "foundation",
    n: 5,
    p: 0.5,
    stemPrefix: "A fair coin is tossed 5 times.",
    parts: [{ prompt: "exactly 3 heads", k: 3 }],
    finalAnswer: "$P=0.3125$",
  }),
  binQ({
    id: "bank-u9-bin-s1-q02",
    difficulty: "foundation",
    n: 6,
    p: 1 / 6,
    stemPrefix: "A fair die is rolled 6 times.",
    parts: [{ prompt: "exactly two sixes appear", k: 2 }],
    finalAnswer: "$P\\approx0.2009$",
  }),
  binQ({
    id: "bank-u9-bin-s1-q03",
    difficulty: "foundation",
    n: 5,
    p: 0.7,
    stemPrefix: "A basketball player scores a free throw with probability 0.7 and takes 5 independent shots.",
    parts: [{ prompt: "scores exactly 4 times", k: 4 }],
    finalAnswer: "$P=0.3601$",
  }),
  binQ({
    id: "bank-u9-bin-s1-q04",
    difficulty: "foundation",
    n: 6,
    p: 0.25,
    stemPrefix: "A multiple-choice question has 4 options, only one correct. A student guesses the answers to 6 questions.",
    parts: [{ prompt: "gets exactly 2 correct", k: 2 }],
    finalAnswer: "$P=0.2966$",
  }),
  binQ({
    id: "bank-u9-bin-s1-q05",
    difficulty: "foundation",
    n: 8,
    p: 0.05,
    stemPrefix: "A machine produces defective items with probability 0.05 and 8 items are selected independently.",
    parts: [{ prompt: "none is defective", k: 0 }],
    finalAnswer: "$P=0.6634$",
  }),
  binQ({
    id: "bank-u9-bin-s1-q06",
    difficulty: "core",
    n: 10,
    p: 0.8,
    stemPrefix: "A student has probability 0.8 of passing an examination and 10 students take it independently.",
    parts: [{ prompt: "exactly 7 pass", k: 7 }],
    finalAnswer: "$P=0.2013$",
  }),
  binQ({
    id: "bank-u9-bin-s1-q07",
    difficulty: "core",
    n: 8,
    p: 0.5,
    stemPrefix: "A fair coin is tossed 8 times.",
    parts: [
      { prompt: "exactly 5 heads", k: 5 },
      { prompt: "at least 1 head", lo: 1 },
      { prompt: "no more than 2 heads", hi: 2 },
    ],
    finalAnswer: "(a) 0.2188; (b) 0.9961; (c) 0.1445",
  }),
  binQ({
    id: "bank-u9-bin-s1-q08",
    difficulty: "core",
    n: 6,
    p: 0.1,
    stemPrefix: "A factory produces items with a 10% defect rate and 6 items are selected independently.",
    parts: [{ prompt: "exactly one is defective", k: 1 }],
    finalAnswer: "$P=0.3543$",
  }),
  binQ({
    id: "bank-u9-bin-s1-q09",
    difficulty: "core",
    n: 4,
    p: 0.85,
    stemPrefix: "A football player scores a penalty with probability 0.85 and takes 4 penalties.",
    parts: [{ prompt: "scores all 4", k: 4 }],
    finalAnswer: "$P=0.5220$",
  }),
  binQ({
    id: "bank-u9-bin-s1-q10",
    difficulty: "core",
    n: 5,
    p: 0.75,
    stemPrefix: "A seed has probability 0.75 of germinating and 5 seeds are planted independently.",
    parts: [{ prompt: "exactly 3 germinate", k: 3 }],
    finalAnswer: "$P=0.2637$",
  }),
  binQ({
    id: "bank-u9-bin-s2-q11",
    difficulty: "core",
    n: 10,
    p: 0.3,
    parts: [
      { prompt: "$P(X=2)$", k: 2 },
      { prompt: "$P(X=5)$", k: 5 },
      { prompt: "$P(X=0)$", k: 0 },
    ],
    finalAnswer: "(a) 0.2335; (b) 0.1029; (c) 0.0282",
  }),
  binQ({
    id: "bank-u9-bin-s2-q12",
    difficulty: "core",
    n: 12,
    p: 0.4,
    parts: [
      { prompt: "$P(X\\le3)$", hi: 3 },
      { prompt: "$P(X\\ge8)$", lo: 8 },
      { prompt: "$P(2\\le X\\le6)$", lo: 2, hi: 6 },
    ],
    finalAnswer: "(a) 0.2253; (b) 0.0573; (c) 0.8222",
  }),
  binQ({
    id: "bank-u9-bin-s2-q13",
    difficulty: "core",
    n: 15,
    p: 0.08,
    stemPrefix: "A manufacturer finds that 8% of its products are defective and a sample of 15 products is selected independently.",
    parts: [
      { prompt: "exactly 2 are defective", k: 2 },
      { prompt: "at most 2 are defective", hi: 2 },
      { prompt: "at least 1 is defective", lo: 1 },
    ],
    finalAnswer: "(a) 0.2273; (b) 0.8870; (c) 0.7137",
  }),
  binQ({
    id: "bank-u9-bin-s2-q14",
    difficulty: "core",
    n: 10,
    p: 0.5,
    stemPrefix: "A student answers each of 10 true-or-false questions by guessing.",
    parts: [{ prompt: "at least 7 correct answers", lo: 7 }],
    finalAnswer: "$P=0.1719$",
  }),
  binQ({
    id: "bank-u9-bin-s2-q15",
    difficulty: "core",
    n: 12,
    p: 0.6,
    stemPrefix: "A basketball player makes 60% of attempted shots and attempts 12 shots.",
    parts: [
      { prompt: "exactly 8 shots", k: 8 },
      { prompt: "at least 8 shots", lo: 8 },
      { prompt: "fewer than 5 shots", hi: 4 },
    ],
    finalAnswer: "(a) 0.2128; (b) 0.4382; (c) 0.0573",
  }),
  binQ({
    id: "bank-u9-bin-s2-q16",
    difficulty: "core",
    n: 20,
    p: 0.25,
    stemPrefix: "A call centre receives a successful customer response with probability 0.25 on each independent call and 20 calls are made.",
    parts: [{ prompt: "between 4 and 7 successful responses inclusive", lo: 4, hi: 7 }],
    finalAnswer: "$P=0.6730$",
  }),
  binQ({
    id: "bank-u9-bin-s2-q17",
    difficulty: "core",
    n: 12,
    p: 1 / 6,
    stemPrefix: "A fair die is rolled 12 times and $X$ is the number of times a 6 appears.",
    parts: [
      { prompt: "$P(X=3)$", k: 3 },
      { prompt: "$P(X\\le2)$", hi: 2 },
      { prompt: "$P(X\\ge1)$", lo: 1 },
    ],
    finalAnswer: "(a) 0.1974; (b) 0.6774; (c) 0.8878",
  }),
  binQ({
    id: "bank-u9-bin-s2-q18",
    difficulty: "core",
    n: 15,
    p: 0.65,
    stemPrefix: "A student has probability 0.65 of answering a question correctly and answers 15 independent questions.",
    parts: [{ prompt: "answering at least 10 correctly", lo: 10 }],
    finalAnswer: "$P=0.5643$",
  }),
  binQ({
    id: "bank-u9-bin-s2-q19",
    difficulty: "core",
    n: 20,
    p: 0.03,
    stemPrefix: "A factory produces components with a 3% defect rate and a random sample of 20 components is selected.",
    parts: [{ prompt: "no more than one component is defective", hi: 1 }],
    finalAnswer: "$P=0.8802$",
  }),
  binQ({
    id: "bank-u9-bin-s2-q20",
    difficulty: "core",
    n: 10,
    p: 0.55,
    stemPrefix: "A football team wins each match with probability 0.55 and match results are independent.",
    parts: [{ prompt: "wins at least 6 of its next 10 matches", lo: 6 }],
    finalAnswer: "$P=0.5044$",
  }),
];

/* ================= T12 set 3-5: mean, variance, modelling ================= */

const t12b: Question[] = [
  ansQ({
    id: "bank-u9-bin-s3-q21",
    difficulty: "core",
    stem: "A random variable $X\\sim B(20,0.35)$. Find: (a) $E(X)$; (b) $\\operatorname{Var}(X)$; (c) $\\sigma_X$.",
    lines: [
      { reasoning: "$E(X)=np=20(0.35)$.", working: "E(X)=7", markCode: "M", part: "a" },
      { reasoning: "$\\operatorname{Var}(X)=np(1-p)=20(0.35)(0.65)$.", working: "\\operatorname{Var}(X)=4.55", markCode: "M", part: "b" },
      { reasoning: "$\\sigma_X=\\sqrt{4.55}$.", working: "\\sigma_X\\approx2.13", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 7; (b) 4.55; (c) ≈2.13",
    parts: [
      { label: "a", prompt: "E(X)", marks: 1 },
      { label: "b", prompt: "Var(X)", marks: 1 },
      { label: "c", prompt: "standard deviation", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-bin-s3-q22",
    difficulty: "core",
    stem: "A machine produces defective products with probability 0.04. A sample of 50 products is selected independently. Find the expected number and standard deviation of defective products.",
    lines: [
      { reasoning: "$E=np=50(0.04)=2$; $\\operatorname{Var}=50(0.04)(0.96)=1.92$; $\\sigma=\\sqrt{1.92}$.", working: "2;\\ \\sqrt{1.92}\\approx1.39", markCode: "M" },
      { reasoning: "State answer.", working: "2\\ \\text{and}\\ \\approx1.39", markCode: "A" },
    ],
    finalAnswer: "$E=2$; $\\sigma\\approx1.39$",
  }),
  ansQ({
    id: "bank-u9-bin-s3-q23",
    difficulty: "challenge",
    stem: "A basketball player has a shooting success rate of 0.75 and takes 16 independent shots. Find the probability that the number of successful shots differs from its expected value by no more than 2.",
    lines: [
      { reasoning: "$E(X)=16(0.75)=12$; $|X-12|\\le2$ means $10\\le X\\le14$.", working: "P(10\\le X\\le14)=0.8570", markCode: "M" },
      { reasoning: "State answer.", working: "0.8570", markCode: "A" },
    ],
    finalAnswer: "$P=0.8570$",
  }),
  ansQ({
    id: "bank-u9-bin-s3-q24",
    difficulty: "core",
    stem: "Let $X\\sim B(n,0.2)$. Given that $E(X)=6$, find: (a) the value of $n$; (b) $\\operatorname{Var}(X)$; (c) $P(X=4)$.",
    lines: [
      { reasoning: "$n=E(X)/p=6/0.2$.", working: "n=30", markCode: "M", part: "a" },
      { reasoning: "$\\operatorname{Var}(X)=np(1-p)=30(0.2)(0.8)$.", working: "\\operatorname{Var}(X)=4.8", markCode: "M", part: "b" },
      { reasoning: "$P(X=4)=\\binom{30}{4}(0.2)^4(0.8)^{26}$.", working: "P(X=4)=0.1325", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 30; (b) 4.8; (c) 0.1325",
    parts: [
      { label: "a", prompt: "value of n", marks: 1 },
      { label: "b", prompt: "Var(X)", marks: 1 },
      { label: "c", prompt: "P(X=4)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-bin-s3-q25",
    difficulty: "core",
    stem: "A random variable $X\\sim B(30,p)$ has mean 12. Find: (a) the value of $p$; (b) the variance; (c) the probability that $X=10$.",
    lines: [
      { reasoning: "$p=12/30$.", working: "p=0.4", markCode: "M", part: "a" },
      { reasoning: "$\\operatorname{Var}(X)=30(0.4)(0.6)$.", working: "\\operatorname{Var}(X)=7.2", markCode: "M", part: "b" },
      { reasoning: "$P(X=10)=\\binom{30}{10}(0.4)^{10}(0.6)^{20}$.", working: "P(X=10)=0.1152", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.4; (b) 7.2; (c) 0.1152",
    parts: [
      { label: "a", prompt: "value of p", marks: 1 },
      { label: "b", prompt: "variance", marks: 1 },
      { label: "c", prompt: "P(X=10)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-bin-s3-q26",
    difficulty: "challenge",
    stem: "A seed has probability 0.8 of germinating. A farmer plants 25 seeds independently. Find the probability that the number of seeds that germinate is within one standard deviation of its mean.",
    lines: [
      { reasoning: "$E=25(0.8)=20$; $\\sigma=\\sqrt{25(0.8)(0.2)}=2$; within 1 sd means $18\\le X\\le22$.", working: "P(18\\le X\\le22)=0.7927", markCode: "M" },
      { reasoning: "State answer.", working: "0.7927", markCode: "A" },
    ],
    finalAnswer: "$P=0.7927$",
  }),
  ansQ({
    id: "bank-u9-bin-s3-q27",
    difficulty: "core",
    stem: "A random variable $X\\sim B(n,0.4)$ has variance 4.8. Find: (a) the value of $n$; (b) the mean; (c) $P(X=5)$.",
    lines: [
      { reasoning: "$\\operatorname{Var}=n(0.4)(0.6)=4.8\\Rightarrow n=4.8/0.24$.", working: "n=20", markCode: "M", part: "a" },
      { reasoning: "$E(X)=np=20(0.4)$.", working: "E(X)=8", markCode: "M", part: "b" },
      { reasoning: "$P(X=5)=\\binom{20}{5}(0.4)^5(0.6)^{15}$.", working: "P(X=5)=0.0746", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 20; (b) 8; (c) 0.0746",
    parts: [
      { label: "a", prompt: "value of n", marks: 1 },
      { label: "b", prompt: "mean", marks: 1 },
      { label: "c", prompt: "P(X=5)", marks: 1 },
    ],
  }),
  binQ({
    id: "bank-u9-bin-s3-q28",
    difficulty: "core",
    n: 40,
    p: 0.15,
    stemPrefix: "A company estimates that 15% of customers will purchase an additional product and 40 customers are approached independently.",
    parts: [
      { prompt: "exactly 6 customers purchase", k: 6 },
      { prompt: "at least 6 customers purchase", lo: 6 },
      { prompt: "between 4 and 8 inclusive purchase", lo: 4, hi: 8 },
    ],
    finalAnswer: "(a) 0.1742; (b) 0.5675; (c) 0.7344",
  }),
  ansQ({
    id: "bank-u9-bin-s3-q29",
    difficulty: "challenge",
    stem: "A random variable $X\\sim B(25,0.6)$. Find the smallest integer $k$ such that $P(X\\le k)>0.9$.",
    lines: [
      { reasoning: "From the cumulative binomial table/GDC, $P(X\\le17)=0.8464$ and $P(X\\le18)=0.9264$.", working: "k=18", markCode: "M" },
      { reasoning: "State answer.", working: "18", markCode: "A" },
    ],
    finalAnswer: "$k=18$",
    commonErrors: ["Reading the table for $P(X<k)$ instead of $P(X\\le k)$, or choosing the largest $k$ rather than the smallest."],
  }),
  ansQ({
    id: "bank-u9-bin-s3-q30",
    difficulty: "core",
    stem: "A factory produces items with probability 0.02 of being defective. A batch contains 100 independently produced items. Find: (a) the expected number of defective items; (b) the variance; (c) the probability that there are fewer than 3 defective items.",
    lines: [
      { reasoning: "$E(X)=np=100(0.02)$.", working: "E(X)=2", markCode: "M", part: "a" },
      { reasoning: "$\\operatorname{Var}(X)=np(1-p)=100(0.02)(0.98)$.", working: "\\operatorname{Var}(X)=1.96", markCode: "M", part: "b" },
      { reasoning: "$P(X<3)=P(X\\le2)$ for $B(100,0.02)$.", working: "P=0.6767", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 2; (b) 1.96; (c) 0.6767",
    parts: [
      { label: "a", prompt: "expected number", marks: 1 },
      { label: "b", prompt: "variance", marks: 1 },
      { label: "c", prompt: "fewer than 3 defective", marks: 1 },
    ],
  }),
  binQ({
    id: "bank-u9-bin-s4-q31",
    difficulty: "challenge",
    n: 20,
    p: 0.2,
    stemPrefix: "A multiple-choice examination contains 20 questions, each with 5 possible answers. A student guesses every answer.",
    parts: [{ prompt: "obtains at least 8 correct answers", lo: 8 }],
    finalAnswer: "$P=0.0321$",
  }),
  binQ({
    id: "bank-u9-bin-s4-q32",
    difficulty: "challenge",
    n: 15,
    p: 0.9,
    stemPrefix: "A company claims that 90% of its products meet quality standards and an inspector randomly selects 15 products.",
    parts: [
      { prompt: "all 15 meet the standards", k: 15 },
      { prompt: "at least 13 meet the standards", lo: 13 },
      { prompt: "fewer than 12 meet the standards", hi: 11 },
    ],
    finalAnswer: "(a) 0.2059; (b) 0.8159; (c) 0.0556",
  }),
  binQ({
    id: "bank-u9-bin-s4-q33",
    difficulty: "challenge",
    n: 12,
    p: 0.8,
    stemPrefix: "A basketball player scores a free throw with probability $p=0.8$ and takes 12 attempts.",
    parts: [
      { prompt: "scores exactly 9 times", k: 9 },
      { prompt: "scores at least 9 times", lo: 9 },
    ],
    finalAnswer: "(a) 0.2362; (b) 0.7946",
  }),
  ansQ({
    id: "bank-u9-bin-s4-q34",
    difficulty: "challenge",
    stem: "A random variable $X\\sim B(n,p)$ has mean 8 and variance 4.8. Find: (a) the values of $n$ and $p$; (b) $P(X=6)$; (c) $P(X\\ge8)$.",
    lines: [
      { reasoning: "$np=8$ and $np(1-p)=4.8\\Rightarrow1-p=0.6\\Rightarrow p=0.4$, $n=20$.", working: "n=20,\\ p=0.4", markCode: "M", part: "a" },
      { reasoning: "$P(X=6)=\\binom{20}{6}(0.4)^6(0.6)^{14}$.", working: "P(X=6)=0.1244", markCode: "M", part: "b" },
      { reasoning: "$P(X\\ge8)=1-P(X\\le7)$ for $B(20,0.4)$.", working: "P(X\\ge8)=0.5841", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) n=20, p=0.4; (b) 0.1244; (c) 0.5841",
    parts: [
      { label: "a", prompt: "n and p", marks: 1 },
      { label: "b", prompt: "P(X=6)", marks: 1 },
      { label: "c", prompt: "P(X≥8)", marks: 1 },
    ],
  }),
  binQ({
    id: "bank-u9-bin-s4-q35",
    difficulty: "challenge",
    n: 30,
    p: 0.06,
    stemPrefix: "A factory produces electronic components, 6% of which are defective, and an inspector tests 30 components independently.",
    parts: [
      { prompt: "exactly 3 are defective", k: 3 },
      { prompt: "at most 3 are defective", hi: 3 },
      { prompt: "at least 2 are defective", lo: 2 },
    ],
    finalAnswer: "(a) 0.1650; (b) 0.8974; (c) 0.5445",
  }),
  ansQ({
    id: "bank-u9-bin-s4-q36",
    difficulty: "core",
    stem: "A football player scores with probability 0.4 in each penalty shootout attempt and takes 10 independent attempts. Find the probability that the number of goals scored is: (a) greater than the mean; (b) less than the mean; (c) equal to the mean.",
    lines: [
      { reasoning: "$E(X)=10(0.4)=4$; greater than mean means $X\\ge5$.", working: "P(X\\ge5)=0.6177", markCode: "M", part: "a" },
      { reasoning: "Less than mean means $X\\le3$.", working: "P(X\\le3)=0.3823", markCode: "M", part: "b" },
      { reasoning: "Equal to mean means $X=4$.", working: "P(X=4)=0.2508", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.6177; (b) 0.3823; (c) 0.2508",
    parts: [
      { label: "a", prompt: "greater than the mean", marks: 1 },
      { label: "b", prompt: "less than the mean", marks: 1 },
      { label: "c", prompt: "equal to the mean", marks: 1 },
    ],
  }),
  binQ({
    id: "bank-u9-bin-s4-q37",
    difficulty: "challenge",
    n: 200,
    p: 0.12,
    stemPrefix: "A company sends promotional emails to 200 customers and each customer independently has probability 0.12 of making a purchase.",
    parts: [{ prompt: "more than 30 customers make a purchase", lo: 31 }],
    finalAnswer: "$P=0.1176$",
  }),
  ansQ({
    id: "bank-u9-bin-s4-q38",
    difficulty: "challenge",
    stem: "A random variable $X\\sim B(40,0.25)$. Find the probability that: (a) $X$ lies within two standard deviations of its mean; (b) $X$ is more than two standard deviations above its mean; (c) $X$ is less than one standard deviation below its mean.",
    lines: [
      { reasoning: "$E=10$, $\\sigma=\\sqrt{7.5}\\approx2.74$; two sd gives $5\\le X\\le15$.", working: "P(5\\le X\\le15)=0.9577", markCode: "M", part: "a" },
      { reasoning: "More than two sd above: $X>10+5.48=15.48$ → $X\\ge16$.", working: "P(X\\ge16)=0.0262", markCode: "M", part: "b" },
      { reasoning: "Less than one sd below: $X<10-2.74=7.26$ → $X\\le7$.", working: "P(X\\le7)=0.1820", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.9577; (b) 0.0262; (c) 0.1820",
    parts: [
      { label: "a", prompt: "within two standard deviations", marks: 1 },
      { label: "b", prompt: "more than two sd above mean", marks: 1 },
      { label: "c", prompt: "less than one sd below mean", marks: 1 },
    ],
  }),
  binQ({
    id: "bank-u9-bin-s4-q39",
    difficulty: "challenge",
    n: 25,
    p: 0.7,
    stemPrefix: "A school estimates that 70% of students complete their homework on time and a sample of 25 students is selected independently.",
    parts: [{ prompt: "the sample proportion completing homework on time is at least 0.8", lo: 20 }],
    finalAnswer: "$P=0.1935$",
  }),
  ansQ({
    id: "bank-u9-bin-s4-q40",
    difficulty: "challenge",
    stem: "A machine produces items with a defect probability of 0.03. An inspector tests items independently until the first defective item is found. Calculate the probability that the first defective item is found: (a) on the fifth test; (b) within the first five tests.",
    lines: [
      { reasoning: "(a) Four good items then a defect: $(0.97)^4(0.03)=0.02656$; (b) $1-(0.97)^5=0.1413$.", working: "0.02656;\\ 0.1413", markCode: "M", part: "a" },
      { reasoning: "State answers.", working: "0.02656;\\ 0.1413", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.02656; (b) 0.1413",
    parts: [
      { label: "a", prompt: "on the fifth test", marks: 1 },
      { label: "b", prompt: "within the first five tests", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-bin-s5-q41",
    difficulty: "challenge",
    stem: "A random variable $X\\sim B(n,p)$ has $E(X)=10$ and $\\operatorname{Var}(X)=6$. Find: (a) $n$ and $p$; (b) $P(X=8)$; (c) $P(X\\ge10)$.",
    lines: [
      { reasoning: "$np=10$, $np(1-p)=6\\Rightarrow 1-p=0.6\\Rightarrow p=0.4$, $n=25$.", working: "n=25,\\ p=0.4", markCode: "M", part: "a" },
      { reasoning: "$P(X=8)=\\binom{25}{8}(0.4)^8(0.6)^{17}$.", working: "P(X=8)=0.1200", markCode: "M", part: "b" },
      { reasoning: "$P(X\\ge10)=1-P(X\\le9)$ for $B(25,0.4)$.", working: "P(X\\ge10)=0.5754", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) n=25, p=0.4; (b) 0.1200; (c) 0.5754",
    parts: [
      { label: "a", prompt: "n and p", marks: 1 },
      { label: "b", prompt: "P(X=8)", marks: 1 },
      { label: "c", prompt: "P(X≥10)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-bin-s5-q42",
    difficulty: "challenge",
    stem: "A manufacturer claims that the probability of a product being defective is 0.04. An inspector tests 50 products independently. Find the probability that the number of defective products is at most 2. Hence determine whether observing 6 defective products would be an unusual result under the manufacturer's claim.",
    lines: [
      { reasoning: "$X\\sim B(50,0.04)$; $P(X\\le2)=0.6767$. Observing 6: $P(X\\ge6)=1-P(X\\le5)$.", working: "P(X\\le2)=0.6767;\\ P(X\\ge6)\\approx0.0077", markCode: "M" },
      { reasoning: "Since $P(X\\ge6)<0.01$, six defectives is unusual — evidence against the claim.", working: "unusual", markCode: "A" },
    ],
    finalAnswer: "$P(X\\le2)=0.6767$; 6 defectives is unusual",
    commonErrors: ["Comparing 6 to the mean without computing the tail probability."],
  }),
  ansQ({
    id: "bank-u9-bin-s5-q43",
    difficulty: "challenge",
    stem: "A random variable $X\\sim B(20,p)$ satisfies $P(X=0)=0.011529$. Determine $p$, then calculate $P(X\\ge5)$.",
    lines: [
      { reasoning: "$(1-p)^{20}=0.011529\\Rightarrow 1-p=0.8\\Rightarrow p=0.2$; then $P(X\\ge5)=1-P(X\\le4)=0.3704$ for $B(20,0.2)$.", working: "p=0.2;\\ P(X\\ge5)=0.3704", markCode: "M" },
      { reasoning: "State answers.", working: "0.2;\\ 0.3704", markCode: "A" },
    ],
    finalAnswer: "$p=0.2$; $P(X\\ge5)=0.3704$",
  }),
  ansQ({
    id: "bank-u9-bin-s5-q44",
    difficulty: "challenge",
    stem: "A basketball player has a shooting success probability of 0.7 and takes $n$ independent shots. Find the smallest value of $n$ such that the probability of scoring at least one successful shot is greater than 0.999.",
    lines: [
      { reasoning: "$P(\\text{at least one})=1-(0.3)^n>0.999\\Rightarrow(0.3)^n<0.001\\Rightarrow n>\\frac{\\ln0.001}{\\ln0.3}\\approx5.86$.", working: "n=6", markCode: "M" },
      { reasoning: "State answer.", working: "6", markCode: "A" },
    ],
    finalAnswer: "$n=6$",
  }),
  binQ({
    id: "bank-u9-bin-s5-q45",
    difficulty: "challenge",
    n: 25,
    p: 0.8,
    stemPrefix: "A company claims that 80% of its customers are satisfied and a survey of 25 customers is conducted.",
    parts: [
      { prompt: "at least 20 customers are satisfied", lo: 20 },
      { prompt: "at most 15 customers are satisfied", hi: 15 },
      { prompt: "between 18 and 23 customers are satisfied inclusive", lo: 18, hi: 23 },
    ],
    finalAnswer: "(a) 0.6167; (b) 0.0173; (c) 0.8635",
  }),
  ansQ({
    id: "bank-u9-bin-s5-q46",
    difficulty: "challenge",
    stem: "A random variable $X\\sim B(n,0.3)$ satisfies $P(X=0)=0.0282475$. Find $n$, then calculate: (a) $E(X)$; (b) $\\operatorname{Var}(X)$; (c) $P(X\\ge4)$.",
    lines: [
      { reasoning: "$(0.7)^n=0.0282475\\Rightarrow n=10$.", working: "n=10", markCode: "M", part: "a" },
      { reasoning: "$E(X)=10(0.3)=3$; $\\operatorname{Var}(X)=10(0.3)(0.7)=2.1$.", working: "3;\\ 2.1", markCode: "M", part: "b" },
      { reasoning: "$P(X\\ge4)=1-P(X\\le3)$ for $B(10,0.3)$.", working: "P(X\\ge4)=0.3504", markCode: "M", part: "c" },
    ],
    finalAnswer: "n=10; (a) 3; (b) 2.1; (c) 0.3504",
    parts: [
      { label: "a", prompt: "E(X)", marks: 1 },
      { label: "b", prompt: "Var(X)", marks: 1 },
      { label: "c", prompt: "P(X≥4)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-bin-s5-q47",
    difficulty: "challenge",
    stem: "A company produces components with probability 0.02 of being defective. An inspector tests 100 components independently. Find the probability that the number of defective components is: (a) exactly 2; (b) at most 2; (c) between 1 and 4 inclusive. A second batch of 100 components is tested. Find the probability that both batches contain at most 2 defective components.",
    lines: [
      { reasoning: "$X\\sim B(100,0.02)$: $P(X=2)=\\binom{100}{2}(0.02)^2(0.98)^{98}$.", working: "P(X=2)=0.2734", markCode: "M", part: "a" },
      { reasoning: "$P(X\\le2)$ for $B(100,0.02)$.", working: "P(X\\le2)=0.6767", markCode: "M", part: "b" },
      { reasoning: "$P(1\\le X\\le4)=P(X\\le4)-P(X=0)=0.9491-0.1326=0.8165$; both batches: $(0.6767)^2=0.4579$.", working: "P(1\\le X\\le4)=0.8165;\\ \\text{both}\\=0.4579", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.2734; (b) 0.6767; (c) 0.8165; both batches 0.4579",
    parts: [
      { label: "a", prompt: "exactly 2", marks: 1 },
      { label: "b", prompt: "at most 2", marks: 1 },
      { label: "c", prompt: "1 to 4 inclusive and both batches", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-bin-s5-q48",
    difficulty: "challenge",
    stem: "A random variable $X$ follows a binomial distribution with mean 18 and standard deviation 3. Find: (a) $n$ and $p$; (b) $P(X=12)$; (c) $P(13\\le X\\le23)$.",
    lines: [
      { reasoning: "$np=18$ and $np(1-p)=9\\Rightarrow1-p=0.5\\Rightarrow p=0.5$, $n=36$.", working: "n=36,\\ p=0.5", markCode: "M", part: "a" },
      { reasoning: "$P(X=12)=\\binom{36}{12}(0.5)^{36}$.", working: "P(X=12)=0.0182", markCode: "M", part: "b" },
      { reasoning: "$P(13\\le X\\le23)=P(X\\le23)-P(X\\le12)$ for $B(36,0.5)$.", working: "P=0.9348", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) n=36, p=0.5; (b) 0.0182; (c) 0.9348",
    parts: [
      { label: "a", prompt: "n and p", marks: 1 },
      { label: "b", prompt: "P(X=12)", marks: 1 },
      { label: "c", prompt: "P(13≤X≤23)", marks: 1 },
    ],
  }),
  binQ({
    id: "bank-u9-bin-s5-q49",
    difficulty: "challenge",
    n: 40,
    p: 0.95,
    stemPrefix: "A pharmaceutical company claims that 95% of patients respond positively to a treatment and a clinical trial involves 40 independent patients.",
    parts: [
      { prompt: "at least 38 respond positively", lo: 38 },
      { prompt: "fewer than 35 respond positively", hi: 34 },
      { prompt: "exactly 36 respond positively", k: 36 },
    ],
    finalAnswer: "(a) 0.6767; (b) 0.0139; (c) 0.0901",
    examinerNote:
      "If only 32 respond positively, P(X≤32) is very small — evidence against the 95% claim.",
  }),
  ansQ({
    id: "bank-u9-bin-s5-q50",
    difficulty: "challenge",
    stem: "A random variable $X\\sim B(n,p)$ satisfies $E(X)=np=12$ with $n=20$. Determine $p$, then calculate for $B(20,0.6)$: (a) $P(X=12)$; (b) $P(X\\le8)$; (c) $P(X>15)$; (d) the probability that at least 12 successes occur in two independent experiments, each of 20 trials.",
    lines: [
      { reasoning: "$p=12/20=0.6$; $P(X=12)=\\binom{20}{12}(0.6)^{12}(0.4)^8$.", working: "p=0.6;\\ P(X=12)=0.1797", markCode: "M", part: "a" },
      { reasoning: "$P(X\\le8)$ for $B(20,0.6)$.", working: "P(X\\le8)=0.0565", markCode: "M", part: "b" },
      { reasoning: "$P(X>15)=P(X\\ge16)=1-P(X\\le15)$.", working: "P(X>15)=0.1256", markCode: "M", part: "c" },
      { reasoning: "At least 12 in both = $1-P(X\\le11)^2=1-(0.4044)^2$.", working: "P=0.8365", markCode: "M", part: "d" },
    ],
    finalAnswer: "p=0.6; (a) 0.1797; (b) 0.0565; (c) 0.1256; (d) 0.8365",
    parts: [
      { label: "a", prompt: "p and P(X=12)", marks: 1 },
      { label: "b", prompt: "P(X≤8)", marks: 1 },
      { label: "c", prompt: "P(X>15)", marks: 1 },
      { label: "d", prompt: "at least 12 in both experiments", marks: 1 },
    ],
  }),
];

export const lesson97: Lesson = {
  id: "bank-u9-binomial",
  code: "9-7",
  title: "The Binomial Distribution",
  goal: "I CAN model repeated independent trials with X ~ B(n,p), compute binomial probabilities, and use mean and variance.",
  standards: ["AI.AHL.4.12", "AA.AHL.4.12"],
  vocabulary: [
    {
      term: "Binomial distribution",
      definition: "$X\\sim B(n,p)$ counts successes in $n$ independent trials with success probability $p$.",
    },
    {
      term: "Binomial mean and variance",
      definition: "$E(X)=np$ and $\\operatorname{Var}(X)=np(1-p)$.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-bin-prob",
      title: "Binomial probabilities",
      skill:
        "Identify when a scenario is binomial and evaluate $P(X=k)$, cumulative and tail probabilities with the formula or GDC.",
      lesson: {
        sections: [
          {
            heading: "When is it binomial?",
            body: "Fixed number $n$ of independent trials, each with the same success probability $p$ and only two outcomes (success/failure).",
          },
          {
            heading: "Evaluating probabilities",
            body: "$P(X=k)=\\binom nk p^k(1-p)^{n-k}$. Cumulative probabilities $P(X\\le k)$ come from the GDC or by summing pmf values. Watch the boundary: 'at least $k$' = $P(X\\ge k)$, 'fewer than $k$' = $P(X\\le k-1)$.",
          },
        ],
        keyFormulas: [
          {
            name: "Binomial pmf",
            statement: "$P(X=k)=\\binom nk p^k(1-p)^{n-k}$.",
          },
          {
            name: "Mean and variance",
            statement: "$E(X)=np$, $\\operatorname{Var}(X)=np(1-p)$.",
          },
        ],
        workedExample: {
          problem: "Coin tossed 5 times. P(exactly 3 heads)?",
          solution: "$\\binom53(0.5)^5=10\\times0.03125=0.3125$.",
        },
      },
      questions: t12a,
    },
    {
      id: "bank-u9-bin-params",
      title: "Mean, variance and inverse problems",
      skill:
        "Recover $n$ and $p$ from the mean/variance or $P(X=0)$, and answer 'unusual result' questions.",
      lesson: {
        sections: [
          {
            heading: "From moments to parameters",
            body: "Given $np$ and $np(1-p)$, divide variance by mean to get $1-p$, hence $p$ and $n$. Given $P(X=0)=(1-p)^n$, take logs or spot perfect powers.",
          },
          {
            heading: "Unusual results",
            body: "An observed count far in the tail (e.g. $P(X\\ge \\text{observed})<0.05$) is evidence against the claimed $p$.",
          },
        ],
        keyFormulas: [
          {
            name: "Inverse relations",
            statement: "$\\dfrac{\\operatorname{Var}(X)}{E(X)}=1-p$; $\\quad P(X=0)=(1-p)^n$.",
          },
        ],
        workedExample: {
          problem: "$X\\sim B(n,p)$ has mean 8 and variance 4.8. Find $n$ and $p$.",
          solution: "$1-p=4.8/8=0.6\\Rightarrow p=0.4$, $n=8/0.4=20$.",
        },
      },
      questions: t12b,
    },
  ],
};
