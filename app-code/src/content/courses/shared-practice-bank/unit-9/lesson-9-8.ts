import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pst } from "./problib.ts";
import { geoQ } from "./probq.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);

/* ================= T13 set 1-2: geometric probabilities ================= */

const t13a: Question[] = [
  geoQ({
    id: "bank-u9-geo-s1-q01",
    difficulty: "foundation",
    p: 0.5,
    stemPrefix: "A fair coin is tossed repeatedly until a head appears.",
    parts: [
      { prompt: "the first head occurs on the first toss", k: 1 },
      { prompt: "the first head occurs on the second toss", k: 2 },
      { prompt: "the first head occurs on the fourth toss", k: 4 },
    ],
    finalAnswer: "(a) 0.5; (b) 0.25; (c) 0.0625",
  }),
  geoQ({
    id: "bank-u9-geo-s1-q02",
    difficulty: "foundation",
    p: 0.7,
    stemPrefix: "A basketball player scores a free throw with probability 0.7 and shoots until the first success.",
    parts: [{ prompt: "the first success occurs on the third attempt", k: 3 }],
    finalAnswer: "$P=0.0630$",
  }),
  geoQ({
    id: "bank-u9-geo-s1-q03",
    difficulty: "foundation",
    p: 0.05,
    stemPrefix: "A machine produces defective items with probability 0.05 and items are inspected until the first defective item is found.",
    parts: [
      { prompt: "the first defective item is the second item", k: 2 },
      { prompt: "the first defective item is the fifth item", k: 5 },
      { prompt: "the first defective item is the seventh item", k: 7 },
    ],
    finalAnswer: "(a) 0.0475; (b) 0.0407; (c) 0.0368",
  }),
  geoQ({
    id: "bank-u9-geo-s1-q04",
    difficulty: "foundation",
    p: 0.2,
    stemPrefix: "A student answers a question correctly with probability 0.8 and attempts questions until the first incorrect answer.",
    parts: [{ prompt: "the first incorrect answer occurs on the fourth question", k: 4 }],
    finalAnswer: "$P=0.1024$",
    commonErrors: ["Using p=0.8 (correct) instead of p=0.2 (incorrect = the 'success' being waited for)."],
  }),
  geoQ({
    id: "bank-u9-geo-s1-q05",
    difficulty: "foundation",
    p: 1 / 6,
    stemPrefix: "A fair die is rolled repeatedly until a 6 appears.",
    parts: [{ prompt: "the first 6 occurs on the fifth roll", k: 5 }],
    finalAnswer: "$P=0.0804$",
  }),
  geoQ({
    id: "bank-u9-geo-s1-q06",
    difficulty: "foundation",
    p: 0.15,
    stemPrefix: "A football player scores a penalty with probability 0.85 and attempts penalties until the first miss.",
    parts: [{ prompt: "the first missed penalty occurs on the third attempt", k: 3 }],
    finalAnswer: "$P=0.1084$",
  }),
  geoQ({
    id: "bank-u9-geo-s1-q07",
    difficulty: "foundation",
    p: 0.25,
    stemPrefix: "A customer makes a purchase with probability 0.25 on each visit and visits are independent.",
    parts: [{ prompt: "the first purchase occurs on the fourth visit", k: 4 }],
    finalAnswer: "$P=0.1055$",
  }),
  geoQ({
    id: "bank-u9-geo-s1-q08",
    difficulty: "foundation",
    p: 0.25,
    stemPrefix: "A seed germinates with probability 0.75 and seeds are planted until the first seed fails to germinate.",
    parts: [{ prompt: "the first failure occurs on the second seed", k: 2 }],
    finalAnswer: "$P=0.1875$",
  }),
  geoQ({
    id: "bank-u9-geo-s1-q09",
    difficulty: "foundation",
    p: 0.5,
    stemPrefix: "A fair coin is tossed until the first tail appears.",
    parts: [{ prompt: "at least four tosses are required", gt: 3 }],
    finalAnswer: "$P=(0.5)^3=0.125$",
  }),
  geoQ({
    id: "bank-u9-geo-s1-q10",
    difficulty: "core",
    p: 0.1,
    stemPrefix: "A machine successfully completes a production cycle with probability 0.9 and cycles are independent.",
    parts: [{ prompt: "the first unsuccessful cycle occurs after the first five successful cycles", k: 6 }],
    finalAnswer: "$P=(0.9)^5(0.1)=0.0590$",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q11",
    difficulty: "core",
    p: 0.3,
    parts: [
      { prompt: "$P(X=1)$", k: 1 },
      { prompt: "$P(X=4)$", k: 4 },
      { prompt: "$P(X=6)$", k: 6 },
    ],
    finalAnswer: "(a) 0.3; (b) 0.1029; (c) 0.0504",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q12",
    difficulty: "core",
    p: 0.4,
    parts: [
      { prompt: "$P(X\\le3)$", le: 3 },
      { prompt: "$P(X>5)$", gt: 5 },
      { prompt: "$P(3\\le X\\le7)$", lo: 3, hi: 7 },
    ],
    finalAnswer: "(a) 0.7840; (b) 0.0778; (c) 0.3320",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q13",
    difficulty: "core",
    p: 0.65,
    stemPrefix: "A student has probability 0.65 of answering a question correctly and attempts questions independently.",
    parts: [
      { prompt: "the first correct answer occurs within the first three attempts", le: 3 },
      { prompt: "the first correct answer occurs after the fifth attempt", gt: 5 },
      { prompt: "the first correct answer occurs between the second and sixth attempts inclusive", lo: 2, hi: 6 },
    ],
    finalAnswer: "(a) 0.9571; (b) 0.0053; (c) 0.3482",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q14",
    difficulty: "core",
    p: 0.02,
    stemPrefix: "A factory produces components with defect probability 0.02 and components are inspected until the first defective component is found.",
    parts: [{ prompt: "at least 20 components must be inspected", ge: 20 }],
    finalAnswer: "$P=(0.98)^{19}=0.6812$",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q15",
    difficulty: "core",
    p: 0.8,
    stemPrefix: "A basketball player scores each free throw with probability 0.8.",
    parts: [{ prompt: "the player scores the first successful shot within the first four attempts", le: 4 }],
    finalAnswer: "$P=0.9984$",
  }),
  ansQ({
    id: "bank-u9-geo-s2-q16",
    difficulty: "challenge",
    stem: "Let $X\\sim\\mathrm{Geo}(0.15)$. Find the smallest integer $n$ such that $P(X\\le n)>0.9$.",
    lines: [
      { reasoning: "$P(X\\le n)=1-(0.85)^n>0.9\\Rightarrow(0.85)^n<0.1$; GDC/table gives $P(X\\le14)=0.8972$ and $P(X\\le15)=0.9126$.", working: "n=15", markCode: "M" },
      { reasoning: "State answer.", working: "15", markCode: "A" },
    ],
    finalAnswer: "$n=15$",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q17",
    difficulty: "core",
    p: 0.5,
    stemPrefix: "A fair die is rolled repeatedly until an even number appears ($p=0.5$).",
    parts: [
      { prompt: "the first even number occurs on an odd-numbered roll", k: 1, prob: 2 / 3, probTex: "\\sum_{k\\text{ odd}}(0.5)^k=\\frac23" },
      { prompt: "the first even number occurs after the third roll", gt: 3 },
      { prompt: "the first even number occurs within the first five rolls", le: 5 },
    ],
    finalAnswer: "(a) 2/3; (b) 0.125; (c) 0.9688",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q18",
    difficulty: "core",
    p: 0.2,
    stemPrefix: "A salesperson makes a sale with probability 0.2 on each independent customer interaction.",
    parts: [{ prompt: "the first sale occurs between the fifth and tenth interactions inclusive", lo: 5, hi: 10 }],
    finalAnswer: "$P=0.3022$",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q19",
    difficulty: "core",
    p: 0.25,
    parts: [
      { prompt: "$P(X=8)$", k: 8 },
      { prompt: "$P(X\\ge8)$", ge: 8 },
      { prompt: "$P(X>8)$", gt: 8 },
    ],
    finalAnswer: "(a) 0.0334; (b) 0.1335; (c) 0.1001",
  }),
  geoQ({
    id: "bank-u9-geo-s2-q20",
    difficulty: "challenge",
    p: 0.04,
    stemPrefix: "A machine has probability 0.96 of producing a non-defective item and items are inspected independently.",
    parts: [{ prompt: "the first defective item occurs after at least 15 non-defective items", gt: 15 }],
    finalAnswer: "$P=(0.96)^{15}=0.5421$",
    commonErrors: ["Using $X\\ge15$ instead of $X>15$ — 'after at least 15 non-defective items' means 15+ non-defectives first, i.e. $X\\ge16$."],
  }),
];

/* ================= T13 set 3-5: mean, variance, inverse ================= */

const t13b: Question[] = [
  ansQ({
    id: "bank-u9-geo-s3-q21",
    difficulty: "core",
    stem: "A random variable $X\\sim\\mathrm{Geo}(0.2)$. Find: (a) $E(X)$; (b) $\\operatorname{Var}(X)$; (c) $\\sigma_X$.",
    lines: [
      { reasoning: "$E(X)=1/p=1/0.2$.", working: "E(X)=5", markCode: "M", part: "a" },
      { reasoning: "$\\operatorname{Var}(X)=(1-p)/p^2=0.8/0.04$.", working: "\\operatorname{Var}(X)=20", markCode: "M", part: "b" },
      { reasoning: "$\\sigma_X=\\sqrt{20}$.", working: "\\sigma_X\\approx4.47", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 5; (b) 20; (c) ≈4.47",
    parts: [
      { label: "a", prompt: "E(X)", marks: 1 },
      { label: "b", prompt: "Var(X)", marks: 1 },
      { label: "c", prompt: "standard deviation", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s3-q22",
    difficulty: "core",
    stem: "A basketball player scores a free throw with probability 0.75. Let $X$ be the number of attempts required to score the first successful free throw. Find the mean and variance of $X$.",
    lines: [
      { reasoning: "$E(X)=1/0.75=4/3\\approx1.33$; $\\operatorname{Var}(X)=(1-0.75)/0.75^2=0.25/0.5625=4/9\\approx0.444$.", working: "\\frac43;\\ \\frac49", markCode: "M" },
      { reasoning: "State answers.", working: "\\approx1.33\\ \\text{and}\\ \\approx0.444", markCode: "A" },
    ],
    finalAnswer: "$E(X)=\\frac43\\approx1.33$; $\\operatorname{Var}(X)=\\frac49\\approx0.444$",
  }),
  ansQ({
    id: "bank-u9-geo-s3-q23",
    difficulty: "core",
    stem: "A machine produces defective products with probability 0.04. Let $X$ be the number of products inspected until the first defective product is found. Find: (a) the expected number of products inspected; (b) the variance; (c) the standard deviation.",
    lines: [
      { reasoning: "$E(X)=1/p=1/0.04$.", working: "E(X)=25", markCode: "M", part: "a" },
      { reasoning: "$\\operatorname{Var}(X)=(1-p)/p^2=0.96/0.0016$.", working: "\\operatorname{Var}(X)=600", markCode: "M", part: "b" },
      { reasoning: "$\\sigma_X=\\sqrt{600}$.", working: "\\sigma_X\\approx24.5", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 25; (b) 600; (c) ≈24.5",
    parts: [
      { label: "a", prompt: "expected number", marks: 1 },
      { label: "b", prompt: "variance", marks: 1 },
      { label: "c", prompt: "standard deviation", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s3-q24",
    difficulty: "core",
    stem: "A random variable $X$ follows a geometric distribution with $E(X)=5$. Find: (a) the value of $p$; (b) $\\operatorname{Var}(X)$; (c) $P(X=4)$.",
    lines: [
      { reasoning: "$p=1/E(X)=1/5$.", working: "p=0.2", markCode: "M", part: "a" },
      { reasoning: "$\\operatorname{Var}(X)=(1-p)/p^2=0.8/0.04$.", working: "\\operatorname{Var}(X)=20", markCode: "M", part: "b" },
      { reasoning: "$P(X=4)=(1-p)^3p=(0.8)^3(0.2)$.", working: "P(X=4)=0.1024", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.2; (b) 20; (c) 0.1024",
    parts: [
      { label: "a", prompt: "value of p", marks: 1 },
      { label: "b", prompt: "Var(X)", marks: 1 },
      { label: "c", prompt: "P(X=4)", marks: 1 },
    ],
  }),
  geoQ({
    id: "bank-u9-geo-s3-q25",
    difficulty: "core",
    p: 0.125,
    stemPrefix: "A random variable $X\\sim\\mathrm{Geo}(p)$ has mean 8, so $p=1/8$.",
    parts: [
      { prompt: "the first success occurs on the fifth trial", k: 5 },
      { prompt: "the first success occurs after the tenth trial", gt: 10 },
      { prompt: "the first success occurs within the first six trials", le: 6 },
    ],
    finalAnswer: "(a) 0.0733; (b) 0.2631; (c) 0.5512",
  }),
  ansQ({
    id: "bank-u9-geo-s3-q26",
    difficulty: "core",
    stem: "A student has probability 0.4 of answering a challenging question correctly. Find the expected number of attempts required to obtain the first correct answer and the probability that more than five attempts are required.",
    lines: [
      { reasoning: "$E(X)=1/0.4=2.5$; $P(X>5)=(0.6)^5=0.0778$.", working: "2.5;\\ 0.0778", markCode: "M" },
      { reasoning: "State answers.", working: "2.5\\ \\text{and}\\ 0.0778", markCode: "A" },
    ],
    finalAnswer: "$E(X)=2.5$; $P(X>5)=0.0778$",
  }),
  ansQ({
    id: "bank-u9-geo-s3-q27",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Geo}(p)$ has variance 20. Find the possible value of $p$ and calculate the expected value of $X$.",
    lines: [
      { reasoning: "$\\operatorname{Var}=(1-p)/p^2=20\\Rightarrow20p^2+p-1=0\\Rightarrow p=0.2$ (rejecting the negative root); $E(X)=1/p=5$.", working: "p=0.2;\\ E(X)=5", markCode: "M" },
      { reasoning: "State answers.", working: "0.2\\ \\text{and}\\ 5", markCode: "A" },
    ],
    finalAnswer: "$p=0.2$; $E(X)=5$",
    commonErrors: ["Solving the quadratic and keeping the negative root for $p$."],
  }),
  geoQ({
    id: "bank-u9-geo-s3-q28",
    difficulty: "core",
    p: 0.12,
    stemPrefix: "A customer visits a website and makes a purchase with probability 0.12 on each independent visit.",
    parts: [
      { prompt: "the expected number of visits until the first purchase", k: 1, prob: 1 / 0.12, probTex: "E(X)=\\frac1{0.12}\\approx8.33" },
      { prompt: "the first purchase occurs within 10 visits", le: 10 },
      { prompt: "more than 15 visits are required", gt: 15 },
    ],
    finalAnswer: "(a) ≈8.33; (b) 0.7215; (c) 0.1470",
  }),
  ansQ({
    id: "bank-u9-geo-s3-q29",
    difficulty: "challenge",
    stem: "A random variable $X$ follows a geometric distribution with parameter $p$. Given that $P(X>4)=0.4096$, determine $p$, then calculate $E(X)$.",
    lines: [
      { reasoning: "$P(X>4)=(1-p)^4=0.4096=0.8^4\\Rightarrow1-p=0.8\\Rightarrow p=0.2$; $E(X)=1/p=5$.", working: "p=0.2;\\ E(X)=5", markCode: "M" },
      { reasoning: "State answers.", working: "0.2;\\ 5", markCode: "A" },
    ],
    finalAnswer: "$p=0.2$; $E(X)=5$",
  }),
  ansQ({
    id: "bank-u9-geo-s3-q30",
    difficulty: "core",
    stem: "A football player scores a penalty with probability 0.85. Find the probability that the player needs at least 8 attempts to score the first successful penalty. Also calculate the expected number of attempts.",
    lines: [
      { reasoning: "At least 8 attempts means $X\\ge8$, i.e. $P(X>7)=(0.15)^7\\approx1.71\\times10^{-6}$; $E(X)=1/0.85\\approx1.18$.", working: "P\\approx1.71\\times10^{-6};\\ E\\approx1.18", markCode: "M" },
      { reasoning: "State answers.", working: "\\approx1.71\\times10^{-6}\\ \\text{and}\\ \\approx1.18", markCode: "A" },
    ],
    finalAnswer: "$P\\approx1.71\\times10^{-6}$; $E(X)\\approx1.18$",
  }),
  ansQ({
    id: "bank-u9-geo-s4-q31",
    difficulty: "challenge",
    stem: "A machine produces defective items with probability 0.03 and items are tested independently until the first defective item is found. Find the probability that: (a) more than 30 items are tested; (b) the first defective item occurs between the 10th and 20th items inclusive; (c) state whether the expected number of items tested exceeds 25.",
    lines: [
      { reasoning: "(a) $P(X>30)=(1-p)^{30}=(0.97)^{30}$.", working: "P(X>30)=0.4010", markCode: "M", part: "a" },
      { reasoning: "(b) $P(10\\le X\\le20)=P(X>9)-P(X>20)=(0.97)^9-(0.97)^{20}$.", working: "P=0.2164", markCode: "M", part: "b" },
      { reasoning: "(c) $E(X)=1/p=1/0.03\\approx33.3>25$.", working: "E(X)\\approx33.3>25", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.4010; (b) 0.2164; (c) yes, E(X)=33.3",
    parts: [
      { label: "a", prompt: "more than 30 tested", marks: 1 },
      { label: "b", prompt: "between 10th and 20th inclusive", marks: 1 },
      { label: "c", prompt: "expected number exceeds 25?", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s4-q32",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Geo}(p)$ satisfies $P(X=3)=0.128$. Determine $p$ and calculate: (a) $P(X\\le5)$; (b) $P(X>8)$; (c) $E(X)$.",
    lines: [
      { reasoning: "$(1-p)^2p=0.128=(0.8)^2(0.2)\\Rightarrow p=0.2$.", working: "p=0.2", markCode: "M", part: "a" },
      { reasoning: "$P(X\\le5)=1-(0.8)^5=0.6723$; $P(X>8)=(0.8)^8=0.1678$; $E(X)=5$.", working: "0.6723;\\ 0.1678;\\ 5", markCode: "M", part: "b" },
      { reasoning: "State answers.", working: "0.2,\\ 0.6723,\\ 0.1678,\\ 5", markCode: "A", part: "c" },
    ],
    finalAnswer: "p=0.2; (a) 0.6723; (b) 0.1678; (c) 5",
    parts: [
      { label: "a", prompt: "value of p", marks: 1 },
      { label: "b", prompt: "P(X≤5) and P(X>8)", marks: 1 },
      { label: "c", prompt: "E(X)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s4-q33",
    difficulty: "challenge",
    stem: "A basketball player has probability 0.6 of scoring a free throw and shoots until scoring for the first time. Find the probability that: (a) the first success occurs on an even-numbered attempt; (b) the first success occurs on an odd-numbered attempt; (c) the first success occurs on an attempt numbered greater than 5.",
    lines: [
      { reasoning: "(a) $P(\\text{even})=\\sum_{k\\text{ even}}(1-p)^{k-1}p=\\frac{1-p}{2-p}=\\frac{0.4}{1.4}$.", working: "P=\\frac27\\approx0.2857", markCode: "M", part: "a" },
      { reasoning: "(b) $P(\\text{odd})=\\frac{p}{2-p}=\\frac{0.6}{1.4}$.", working: "P=\\frac37\\approx0.7143", markCode: "M", part: "b" },
      { reasoning: "(c) $P(X>5)=(1-p)^5=(0.4)^5$.", working: "P=0.0102", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) ≈0.2857; (b) ≈0.7143; (c) 0.0102",
    parts: [
      { label: "a", prompt: "even-numbered attempt", marks: 1 },
      { label: "b", prompt: "odd-numbered attempt", marks: 1 },
      { label: "c", prompt: "attempt greater than 5", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s4-q34",
    difficulty: "challenge",
    stem: "A company receives a successful online order with probability 0.18 on each independent website visit. Find the smallest number of visits required so that the probability of receiving at least one order is greater than 0.95.",
    lines: [
      { reasoning: "$1-(0.82)^n>0.95\\Rightarrow(0.82)^n<0.05\\Rightarrow n>\\ln0.05/\\ln0.82\\approx14.03$.", working: "n=15", markCode: "M" },
      { reasoning: "State answer.", working: "15", markCode: "A" },
    ],
    finalAnswer: "$n=15$ visits",
  }),
  ansQ({
    id: "bank-u9-geo-s4-q35",
    difficulty: "challenge",
    stem: "A random variable $X$ follows a geometric distribution with mean 4. Find: (a) the probability parameter; (b) $P(X=6)$; (c) $P(X\\ge6)$; (d) the probability that $X$ is odd.",
    lines: [
      { reasoning: "(a) $p=1/E(X)=1/4=0.25$.", working: "p=0.25", markCode: "M", part: "a" },
      { reasoning: "(b) $P(X=6)=(0.75)^5(0.25)=0.0593$; (c) $P(X\\ge6)=P(X>5)=(0.75)^5=0.2373$.", working: "0.0593;\\ 0.2373", markCode: "M", part: "b" },
      { reasoning: "(d) $P(\\text{odd})=\\sum_k p(1-p)^{2k}=\\frac{p}{1-(1-p)^2}=\\frac{0.25}{0.4375}$.", working: "P=0.5714", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.25; (b) 0.0593; (c) 0.2373; (d) ≈0.5714",
    parts: [
      { label: "a", prompt: "probability parameter", marks: 1 },
      { label: "b", prompt: "P(X=6) and P(X≥6)", marks: 1 },
      { label: "c", prompt: "P(X odd)", marks: 1 },
    ],
  }),
  geoQ({
    id: "bank-u9-geo-s4-q36",
    difficulty: "challenge",
    p: 0.9,
    stemPrefix: "A test has probability 0.9 of correctly identifying a faulty component and components are tested until the first correct identification.",
    parts: [{ prompt: "at least 5 tests are required", ge: 5 }],
    finalAnswer: "$P=(0.1)^4=0.0001$",
  }),
  geoQ({
    id: "bank-u9-geo-s4-q37",
    difficulty: "challenge",
    p: 0.3,
    stemPrefix: "A salesperson has probability 0.3 of making a sale during each independent customer interaction.",
    parts: [
      { prompt: "receives the bonus within 4 interactions", le: 4 },
      { prompt: "requires more than 8 interactions", gt: 8 },
      { prompt: "requires between 3 and 7 interactions inclusive", lo: 3, hi: 7 },
    ],
    finalAnswer: "(a) 0.7599; (b) 0.0576; (c) 0.4076",
  }),
  ansQ({
    id: "bank-u9-geo-s4-q38",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Geo}(0.08)$. Determine the smallest integer $n$ such that $P(X\\le n)\\ge0.99$.",
    lines: [
      { reasoning: "$P(X\\le n)=1-(0.92)^n\\ge0.99\\Rightarrow(0.92)^n\\le0.01$; GDC gives $P(X\\le55)\\approx0.9897$ and $P(X\\le56)\\approx0.9906$.", working: "n=56", markCode: "M" },
      { reasoning: "State answer.", working: "56", markCode: "A" },
    ],
    finalAnswer: "$n=56$",
  }),
  ansQ({
    id: "bank-u9-geo-s4-q39",
    difficulty: "challenge",
    stem: "A machine produces a defective item with probability $p$. It is known that the probability of producing no defective items in the first 10 production cycles is 0.8171. Find $p$ and the expected number of cycles until the first defective item.",
    lines: [
      { reasoning: "$P(X>10)=(1-p)^{10}=0.8171\\Rightarrow1-p=0.8171^{0.1}\\approx0.98\\Rightarrow p\\approx0.02$; $E(X)=1/p\\approx50$.", working: "p\\approx0.02;\\ E(X)\\approx50", markCode: "M" },
      { reasoning: "State answers.", working: "\\approx0.02;\\ \\approx50", markCode: "A" },
    ],
    finalAnswer: "$p\\approx0.02$; $E(X)\\approx50$",
  }),
  ansQ({
    id: "bank-u9-geo-s4-q40",
    difficulty: "challenge",
    stem: "A student has probability 0.7 of passing each independent driving test attempt. Let $X$ be the number of attempts until the first pass. Find: (a) $P(X=1\\text{ or }X=3)$; (b) $P(X\\text{ is even})$; (c) $P(X>10)$.",
    lines: [
      { reasoning: "(a) $P(X=1)+P(X=3)=0.7+(0.3)^2(0.7)=0.7+0.063$.", working: "P=0.763", markCode: "M", part: "a" },
      { reasoning: "(b) $P(\\text{even})=\\frac{1-p}{2-p}=\\frac{0.3}{1.3}=\\frac3{13}$.", working: "P=0.2308", markCode: "M", part: "b" },
      { reasoning: "(c) $P(X>10)=(0.3)^{10}$.", working: "P\\approx5.9\\times10^{-6}", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.763; (b) ≈0.2308; (c) ≈5.9×10⁻⁶",
    parts: [
      { label: "a", prompt: "X=1 or X=3", marks: 1 },
      { label: "b", prompt: "X even", marks: 1 },
      { label: "c", prompt: "X>10", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s5-q41",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Geo}(p)$ satisfies $P(X>6)=0.262144$. Find: (a) the value of $p$; (b) $E(X)$; (c) $\\operatorname{Var}(X)$; (d) $P(X=5)$.",
    lines: [
      { reasoning: "$(1-p)^6=0.262144=0.8^6\\Rightarrow1-p=0.8\\Rightarrow p=0.2$.", working: "p=0.2", markCode: "M", part: "a" },
      { reasoning: "$E(X)=5$; $\\operatorname{Var}(X)=0.8/0.04=20$; $P(X=5)=(0.8)^4(0.2)=0.0819$.", working: "5;\\ 20;\\ 0.0819", markCode: "M", part: "b" },
      { reasoning: "State answers.", working: "0.2,\\ 5,\\ 20,\\ 0.0819", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 0.2; (b) E=5; (c) Var=20; (d) 0.0819",
    parts: [
      { label: "a", prompt: "value of p", marks: 1 },
      { label: "b", prompt: "E(X) and Var(X)", marks: 1 },
      { label: "c", prompt: "P(X=5)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s5-q42",
    difficulty: "challenge",
    stem: "A company claims that a particular machine successfully produces a component with probability 0.98. Production cycles are independent. Find the probability that the first unsuccessful cycle occurs: (a) after the 50th cycle; (b) between the 30th and 60th cycles inclusive; (c) within the first 100 cycles.",
    lines: [
      { reasoning: "Failure probability $q=0.02$, so $X\\sim\\mathrm{Geo}(0.02)$: (a) $P(X>50)=(0.98)^{50}=0.3642$.", working: "P(X>50)=0.3642", markCode: "M", part: "a" },
      { reasoning: "(b) $P(30\\le X\\le60)=P(X>29)-P(X>60)=(0.98)^{29}-(0.98)^{60}=0.4431-0.1840=0.2591$.", working: "P=0.2591", markCode: "M", part: "b" },
      { reasoning: "(c) $P(X\\le100)=1-(0.98)^{100}=0.8674$.", working: "P(X\\le100)=0.8674", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.3642; (b) 0.2591; (c) 0.8674",
    parts: [
      { label: "a", prompt: "after the 50th cycle", marks: 1 },
      { label: "b", prompt: "between 30th and 60th inclusive", marks: 1 },
      { label: "c", prompt: "within the first 100 cycles", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s5-q43",
    difficulty: "challenge",
    stem: "A random variable $X$ follows a geometric distribution with $P(X=2)=0.16$. Find the possible values of $p$. Hence calculate the corresponding expected values of $X$.",
    lines: [
      { reasoning: "$(1-p)p=0.16\\Rightarrow p^2-p+0.16=0\\Rightarrow p=0.8$ or $p=0.2$.", working: "p=0.8\\ \\text{or}\\ 0.2", markCode: "M" },
      { reasoning: "$E(X)=1/p$: for $p=0.8$, $E=1.25$; for $p=0.2$, $E=5$.", working: "1.25\\ \\text{or}\\ 5", markCode: "A" },
    ],
    finalAnswer: "$p=0.8$ or $0.2$; $E(X)=1.25$ or $5$",
  }),
  ansQ({
    id: "bank-u9-geo-s5-q44",
    difficulty: "challenge",
    stem: "A basketball player scores a free throw with probability $p$. The expected number of attempts until the first successful shot is 2.5. Find the probability that the player requires more than 5 attempts to score for the first time.",
    lines: [
      { reasoning: "$E(X)=1/p=2.5\\Rightarrow p=0.4$; $P(X>5)=(1-p)^5=(0.6)^5=0.0778$.", working: "p=0.4;\\ P=0.0778", markCode: "M" },
      { reasoning: "State answer.", working: "0.0778", markCode: "A" },
    ],
    finalAnswer: "$P=0.0778$",
  }),
  ansQ({
    id: "bank-u9-geo-s5-q45",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Geo}(p)$ satisfies $P(X>5)=3P(X=3)$. Determine the value of $p$ and calculate the expected value of $X$.",
    lines: [
      { reasoning: "$(1-p)^5=3(1-p)^2p\\Rightarrow(1-p)^3=3p$; solving numerically gives $p\\approx0.182$; $E(X)=1/p\\approx5.49$.", working: "p\\approx0.182;\\ E(X)\\approx5.49", markCode: "M" },
      { reasoning: "State answers.", working: "\\approx0.182;\\ \\approx5.49", markCode: "A" },
    ],
    finalAnswer: "$p\\approx0.182$; $E(X)\\approx5.49$",
    commonErrors: ["Cancelling $(1-p)^2$ incorrectly or failing to solve the cubic numerically."],
  }),
  geoQ({
    id: "bank-u9-geo-s5-q46",
    difficulty: "challenge",
    p: 0.05,
    stemPrefix: "A machine has probability 0.05 of producing a defective item and a quality inspector tests items until the first defective item is found.",
    parts: [{ prompt: "the number of non-defective items tested before the first defective item is greater than 20", gt: 21 }],
    finalAnswer: "$P=(0.95)^{21}=0.3406$",
    commonErrors: ["'Non-defective items before the first defective' equals $X-1$; greater than 20 means $X-1>20$, i.e. $X>21$."],
  }),
  ansQ({
    id: "bank-u9-geo-s5-q47",
    difficulty: "challenge",
    stem: "A random variable $X$ follows a geometric distribution with $P(X\\le4)=0.9375$. Find: (a) $p$; (b) $E(X)$; (c) $P(X>8)$; (d) the probability that $X$ is a multiple of 3.",
    lines: [
      { reasoning: "$1-(1-p)^4=0.9375\\Rightarrow(1-p)^4=0.0625=0.5^4\\Rightarrow p=0.5$.", working: "p=0.5", markCode: "M", part: "a" },
      { reasoning: "$E(X)=2$; $P(X>8)=(0.5)^8=0.0039$; $P(X\\in\\{3,6,9,\\dots\\})=\\sum(0.5)^{3k-1}(0.5)=\\frac{(0.5)^2}{1-(0.5)^3}=\\frac{0.25}{0.875}=\\frac17\\approx0.1429$.", working: "2;\\ 0.0039;\\ \\approx0.1429", markCode: "M", part: "b" },
      { reasoning: "State answers.", working: "0.5,\\ 2,\\ 0.0039,\\ \\approx0.1429", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 0.5; (b) E=2; (c) 0.0039; (d) ≈0.1429",
    parts: [
      { label: "a", prompt: "value of p", marks: 1 },
      { label: "b", prompt: "E(X) and P(X>8)", marks: 1 },
      { label: "c", prompt: "P(X multiple of 3)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-geo-s5-q48",
    difficulty: "challenge",
    stem: "A company receives a successful customer order with probability 0.15 during each independent customer interaction. The company has a target of receiving at least one order within $n$ interactions with probability at least 0.99. Find the minimum value of $n$.",
    lines: [
      { reasoning: "$1-(0.85)^n\\ge0.99\\Rightarrow(0.85)^n\\le0.01\\Rightarrow n\\ge\\ln0.01/\\ln0.85\\approx28.4$; check $n=29$: $P=0.9910\\ge0.99$.", working: "n=29", markCode: "M" },
      { reasoning: "State answer.", working: "29", markCode: "A" },
    ],
    finalAnswer: "$n=29$",
  }),
  ansQ({
    id: "bank-u9-geo-s5-q49",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Geo}(p)$ has $\\operatorname{Var}(X)=2E(X)$. Find the value of $p$, then calculate the probability that the first success occurs on the fourth trial.",
    lines: [
      { reasoning: "$\\operatorname{Var}=(1-p)/p^2=2/p\\Rightarrow(1-p)/p=2\\Rightarrow1-p=2p\\Rightarrow p=1/3$; $P(X=4)=(2/3)^3(1/3)=8/81\\approx0.0988$.", working: "p=\\frac13;\\ P=\\frac8{81}\\approx0.0988", markCode: "M" },
      { reasoning: "State answers.", working: "\\frac13;\\ \\approx0.0988", markCode: "A" },
    ],
    finalAnswer: "$p=\\frac13$; $P(X=4)=\\frac8{81}\\approx0.0988$",
  }),
  ansQ({
    id: "bank-u9-geo-s5-q50",
    difficulty: "challenge",
    stem: "A researcher conducts independent trials each having probability $p$ of success and $X$ is the number of trials until the first success. Given that $P(X>4)=0.4096$ and $P(X>8)=0.1678$, determine $p$ and find the smallest integer $n$ such that $P(X\\le n)\\ge0.95$.",
    lines: [
      { reasoning: "$(1-p)^4=0.4096=0.8^4\\Rightarrow1-p=0.8\\Rightarrow p=0.2$; check $(0.8)^8=0.1678$ ✓; smallest $n$ with $1-(0.8)^n\\ge0.95$: $(0.8)^n\\le0.05\\Rightarrow n\\ge13.4$, so $n=14$ ($P=0.9560$).", working: "p=0.2;\\ n=14", markCode: "M" },
      { reasoning: "State answers.", working: "0.2;\\ 14", markCode: "A" },
    ],
    finalAnswer: "$p=0.2$; $n=14$",
  }),
];

export const lesson98: Lesson = {
  id: "bank-u9-geometric",
  code: "9-8",
  title: "The Geometric Distribution",
  goal: "I CAN model 'trials until first success' with X ~ Geo(p), evaluate geometric probabilities, and use its mean and variance.",
  standards: ["AI.AHL.4.13", "AA.AHL.4.13"],
  vocabulary: [
    {
      term: "Geometric distribution",
      definition: "$X\\sim\\mathrm{Geo}(p)$ counts trials until the first success, $k=1,2,\\dots$",
    },
    {
      term: "Memoryless property",
      definition: "$P(X>m+n\\mid X>m)=P(X>n)$ — past failures do not change future odds.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-geo-prob",
      title: "Geometric probabilities",
      skill:
        "Identify 'until first success' scenarios and evaluate $P(X=k)$, cumulative and tail probabilities.",
      lesson: {
        sections: [
          {
            heading: "Setting up Geo(p)",
            body: "'Until the first success' → geometric. Careful: the 'success' may be a failure event (first defective, first miss) — use that event's probability as $p$.",
          },
          {
            heading: "Key probabilities",
            body: "$P(X=k)=(1-p)^{k-1}p$; $P(X\\le n)=1-(1-p)^n$; $P(X>n)=(1-p)^n$. 'At least $n$ trials' = $P(X\\ge n)=P(X>n-1)$.",
          },
        ],
        keyFormulas: [
          {
            name: "Geometric formulas",
            statement: "$P(X=k)=(1-p)^{k-1}p$; $P(X\\le n)=1-(1-p)^n$; $P(X>n)=(1-p)^n$.",
          },
        ],
        workedExample: {
          problem: "Free throw success p=0.7; P(first success on 3rd attempt)?",
          solution: "$(0.3)^2(0.7)=0.063$.",
        },
      },
      questions: t13a,
    },
    {
      id: "bank-u9-geo-params",
      title: "Mean, variance and inverse problems",
      skill:
        "Use $E(X)=1/p$ and $\\operatorname{Var}(X)=(1-p)/p^2$, and recover $p$ from probabilities like $P(X>n)$.",
      lesson: {
        sections: [
          {
            heading: "Moments",
            body: "$E(X)=1/p$ and $\\operatorname{Var}(X)=(1-p)/p^2$ — note the variance is always greater than the mean for geometric.",
          },
          {
            heading: "Inverse problems",
            body: "$P(X>n)=(1-p)^n$ is a pure power — take $n$-th roots to recover $p$. $P(X=k)=(1-p)^{k-1}p$ can give two valid $p$ values (quadratic).",
          },
        ],
        keyFormulas: [
          {
            name: "Geometric moments",
            statement: "$E(X)=\\dfrac1p$, $\\quad \\operatorname{Var}(X)=\\dfrac{1-p}{p^2}$.",
          },
        ],
        workedExample: {
          problem: "$P(X>4)=0.4096$. Find $p$ and $E(X)$.",
          solution: "$(1-p)^4=0.4096=0.8^4\\Rightarrow p=0.2$, $E(X)=5$.",
        },
      },
      questions: t13b,
    },
  ],
};
