import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pst } from "./problib.ts";
import { normQ } from "./probq.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);

/* ================= T15 set 1-2: notation, probabilities, quantiles ================= */

const t15a: Question[] = [
  ansQ({
    id: "bank-u9-norm-s1-q01",
    difficulty: "foundation",
    stem: "A random variable $X$ follows a normal distribution with mean $60$ and standard deviation $8$. Write the distribution of $X$ in the form $X\\sim N(\\mu,\\sigma^2)$.",
    lines: [
      { reasoning: "$N(\\mu,\\sigma^2)$ takes the variance, so $\\sigma^2=8^2=64$.", working: "$X\\sim N(60,64)$", markCode: "M" },
      { reasoning: "State answer.", working: "$X\\sim N(60,64)$", markCode: "A" },
    ],
    finalAnswer: "$X\\sim N(60,64)$",
  }),
  ansQ({
    id: "bank-u9-norm-s1-q02",
    difficulty: "foundation",
    stem: "Let $X\\sim N(75,10^2)$. Find the mean, variance and standard deviation of $X$.",
    lines: [
      { reasoning: "$\\mu=75$, $\\sigma^2=10^2=100$, $\\sigma=10$.", working: "75;\\ 100;\\ 10", markCode: "M" },
      { reasoning: "State answers.", working: "75,\\ 100,\\ 10", markCode: "A" },
    ],
    finalAnswer: "$\\mu=75$, $\\operatorname{Var}=100$, $\\sigma=10$",
  }),
  normQ({
    id: "bank-u9-norm-s1-q03",
    difficulty: "foundation",
    mu: 170,
    sigma: 6,
    stemPrefix: "The heights of a population of students are normally distributed with mean $170\\text{ cm}$ and standard deviation $6\\text{ cm}$.",
    parts: [{ prompt: "the probability that a randomly selected student has a height below $175\\text{ cm}$", le: 175 }],
    finalAnswer: "$P=0.7977$",
  }),
  normQ({
    id: "bank-u9-norm-s1-q04",
    difficulty: "foundation",
    mu: 68,
    sigma: 12,
    stemPrefix: "The examination scores of students follow $X\\sim N(68,12^2)$.",
    parts: [{ prompt: "$P(X>80)$", gt: 80 }],
    finalAnswer: "$P=0.1587$",
  }),
  normQ({
    id: "bank-u9-norm-s1-q05",
    difficulty: "foundation",
    mu: 25,
    sigma: 0.4,
    stemPrefix: "A machine produces components whose lengths are normally distributed with mean $25\\text{ cm}$ and standard deviation $0.4\\text{ cm}$.",
    parts: [{ prompt: "the probability that a randomly selected component has a length between $24.5\\text{ cm}$ and $25.5\\text{ cm}$", lo: 24.5, hi: 25.5 }],
    finalAnswer: "$P=0.7887$",
  }),
  normQ({
    id: "bank-u9-norm-s1-q06",
    difficulty: "foundation",
    mu: 150,
    sigma: 18,
    stemPrefix: "The weights of apples are normally distributed with mean $150\\text{ g}$ and standard deviation $18\\text{ g}$.",
    parts: [{ prompt: "the probability that an apple weighs less than $135\\text{ g}$", lt: 135 }],
    finalAnswer: "$P=0.2023$",
  }),
  ansQ({
    id: "bank-u9-norm-s1-q07",
    difficulty: "foundation",
    stem: "Let $X\\sim N(100,15^2)$. Calculate the $z$-score corresponding to $X=130$.",
    lines: [
      { reasoning: "$z=\\dfrac{x-\\mu}{\\sigma}=\\dfrac{130-100}{15}=2$.", working: "$z=2$", markCode: "M" },
      { reasoning: "State answer.", working: "$z=2$", markCode: "A" },
    ],
    finalAnswer: "$z=2$",
  }),
  normQ({
    id: "bank-u9-norm-s1-q08",
    difficulty: "foundation",
    mu: 90,
    sigma: 12,
    stemPrefix: "The time taken by students to complete an examination is normally distributed with mean $90$ minutes and standard deviation $12$ minutes.",
    parts: [{ prompt: "the probability that a student takes more than $105$ minutes", gt: 105 }],
    finalAnswer: "$P=0.1056$",
  }),
  normQ({
    id: "bank-u9-norm-s1-q09",
    difficulty: "foundation",
    mu: 8,
    sigma: 0.2,
    stemPrefix: "The diameters of ball bearings follow $X\\sim N(8,0.2^2)$, where measurements are in millimetres.",
    parts: [{ prompt: "the probability that a bearing has a diameter between $7.8\\text{ mm}$ and $8.1\\text{ mm}$", lo: 7.8, hi: 8.1 }],
    finalAnswer: "$P=0.5328$",
  }),
  normQ({
    id: "bank-u9-norm-s1-q10",
    difficulty: "foundation",
    mu: 50,
    sigma: 5,
    stemPrefix: "A population has normally distributed values with mean $50$ and standard deviation $5$.",
    parts: [{ prompt: "the value $x$ such that $P(X<x)=0.5$", quantile: 0.5 }],
    finalAnswer: "$x=50$",
  }),
  normQ({
    id: "bank-u9-norm-s2-q11",
    difficulty: "core",
    mu: 175,
    sigma: 7,
    stemPrefix: "The heights of adult men in a certain population are normally distributed with mean $175\\text{ cm}$ and standard deviation $7\\text{ cm}$.",
    parts: [{ prompt: "the probability that a randomly selected man is taller than $182\\text{ cm}$", gt: 182 }],
    finalAnswer: "$P=0.1587$",
  }),
  normQ({
    id: "bank-u9-norm-s2-q12",
    difficulty: "core",
    mu: 72,
    sigma: 9,
    stemPrefix: "Examination marks follow $X\\sim N(72,9^2)$.",
    parts: [{ prompt: "the probability that a randomly selected student scores between $60$ and $85$", lo: 60, hi: 85 }],
    finalAnswer: "$P=0.8345$",
  }),
  normQ({
    id: "bank-u9-norm-s2-q13",
    difficulty: "core",
    mu: 40,
    sigma: 5,
    stemPrefix: "The lifetimes of a particular type of battery are normally distributed with mean $40$ hours and standard deviation $5$ hours.",
    parts: [{ prompt: "the probability that a battery lasts at least $45$ hours", ge: 45 }],
    finalAnswer: "$P=0.1587$",
  }),
  normQ({
    id: "bank-u9-norm-s2-q14",
    difficulty: "core",
    mu: 2.02,
    sigma: 0.03,
    stemPrefix: "The masses of packets of rice are normally distributed with mean $2.02\\text{ kg}$ and standard deviation $0.03\\text{ kg}$.",
    parts: [{ prompt: "the probability that a randomly selected packet has a mass below $1.97\\text{ kg}$", lt: 1.97 }],
    finalAnswer: "$P=0.0478$",
  }),
  normQ({
    id: "bank-u9-norm-s2-q15",
    difficulty: "core",
    mu: 120,
    sigma: 16,
    stemPrefix: "Let $X\\sim N(120,16^2)$.",
    parts: [{ prompt: "the value of $x$ such that $P(X<x)=0.90$", quantile: 0.9 }],
    finalAnswer: "$x\\approx140.50$",
  }),
  normQ({
    id: "bank-u9-norm-s2-q16",
    difficulty: "core",
    mu: 65,
    sigma: 11,
    stemPrefix: "The scores in a mathematics examination are normally distributed with mean $65$ and standard deviation $11$.",
    parts: [{ prompt: "the minimum mark required to be in the top $10\\%$ of candidates", quantile: 0.9 }],
    finalAnswer: "$x\\approx79.10$",
  }),
  normQ({
    id: "bank-u9-norm-s2-q17",
    difficulty: "core",
    mu: 500,
    sigma: 60,
    stemPrefix: "The daily demand for a product is normally distributed with mean $500$ units and standard deviation $60$ units.",
    parts: [{ prompt: "the probability that daily demand exceeds $600$ units", gt: 600 }],
    finalAnswer: "$P=0.0478$",
  }),
  ansQ({
    id: "bank-u9-norm-s2-q18",
    difficulty: "core",
    stem: "The lengths of metal rods are normally distributed with mean $80\\text{ cm}$ and standard deviation $1.5\\text{ cm}$. Find the interval containing the middle $95\\%$ of rod lengths.",
    lines: [
      { reasoning: "Middle $95\\%$ means $2.5\\%$ in each tail: $z=1.9600$; bounds $80\\pm1.96\\times1.5$.", working: "$77.06\\text{ cm}\\le L\\le82.94\\text{ cm}$", markCode: "M" },
      { reasoning: "State answer.", working: "$[77.06,\\,82.94]\\text{ cm}$", markCode: "A" },
    ],
    finalAnswer: "$77.06\\text{ cm}\\le L\\le82.94\\text{ cm}$",
  }),
  ansQ({
    id: "bank-u9-norm-s2-q19",
    difficulty: "core",
    stem: "A variable $X$ follows a normal distribution with mean $\\mu$ and standard deviation $8$. Given that $P(X<56)=0.8413$, determine $\\mu$.",
    lines: [
      { reasoning: "$P(X<56)=0.8413\\Rightarrow z=1.00$; $56=\\mu+8(1)$.", working: "$\\mu=48$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\mu=48$", markCode: "A" },
    ],
    finalAnswer: "$\\mu=48$",
  }),
  ansQ({
    id: "bank-u9-norm-s2-q20",
    difficulty: "core",
    stem: "The masses of manufactured products are normally distributed with mean $250\\text{ g}$ and standard deviation $\\sigma$. Given that $P(X<260)=0.8413$, find $\\sigma$.",
    lines: [
      { reasoning: "$z=1.00$; $260=250+\\sigma\\Rightarrow\\sigma=10$.", working: "$\\sigma=10\\text{ g}$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\sigma=10$", markCode: "A" },
    ],
    finalAnswer: "$\\sigma=10\\text{ g}$",
  }),
];

/* ================= T15 set 3-4: applications ================= */

const t15b: Question[] = [
  normQ({
    id: "bank-u9-norm-s3-q21",
    difficulty: "core",
    mu: 70,
    sigma: 12,
    stemPrefix: "The marks obtained by students in an examination follow $X\\sim N(70,12^2)$. A student passes if they score at least $55$.",
    parts: [{ prompt: "the probability that a randomly selected student fails", le: 55 }],
    finalAnswer: "$P=0.1056$",
  }),
  normQ({
    id: "bank-u9-norm-s3-q22",
    difficulty: "core",
    mu: 168,
    sigma: 5.5,
    stemPrefix: "The heights of a population are normally distributed with mean $168\\text{ cm}$ and standard deviation $5.5\\text{ cm}$.",
    parts: [{ prompt: "the height exceeded by only $5\\%$ of the population", quantile: 0.95 }],
    finalAnswer: "$h\\approx177.05\\text{ cm}$",
  }),
  ansQ({
    id: "bank-u9-norm-s3-q23",
    difficulty: "core",
    stem: "The lifetime of a particular electronic component follows a normal distribution with mean $\\mu$ and standard deviation $120$ hours. Given that $P(X<900)=0.1587$, determine $\\mu$.",
    lines: [
      { reasoning: "$z=-1.00$; $900=\\mu-120\\Rightarrow\\mu=1020$ hours.", working: "$\\mu=1020$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\mu=1020\\text{ h}$", markCode: "A" },
    ],
    finalAnswer: "$\\mu=1020\\text{ hours}$",
  }),
  ansQ({
    id: "bank-u9-norm-s3-q24",
    difficulty: "core",
    stem: "The weights of bags of flour are normally distributed with mean $50\\text{ kg}$ and standard deviation $\\sigma$. It is known that $P(X>52)=0.0228$. Find $\\sigma$.",
    lines: [
      { reasoning: "$z=2.00$; $52=50+2\\sigma\\Rightarrow\\sigma=1$.", working: "$\\sigma=1\\text{ kg}$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\sigma=1$", markCode: "A" },
    ],
    finalAnswer: "$\\sigma=1\\text{ kg}$",
  }),
  normQ({
    id: "bank-u9-norm-s3-q25",
    difficulty: "core",
    mu: 72,
    sigma: 10,
    stemPrefix: "A university admits students whose entrance examination scores are normally distributed with mean $72$ and standard deviation $10$. The university admits the top $15\\%$ of candidates.",
    parts: [{ prompt: "the minimum admission score", quantile: 0.85 }],
    finalAnswer: "$x\\approx82.36$",
  }),
  normQ({
    id: "bank-u9-norm-s3-q26",
    difficulty: "core",
    mu: 12,
    sigma: 0.15,
    stemPrefix: "The diameters of manufactured screws are normally distributed with mean $12\\text{ mm}$ and standard deviation $0.15\\text{ mm}$. A screw is rejected if its diameter is outside the interval $11.7\\text{ mm}$ to $12.3\\text{ mm}$.",
    parts: [{ prompt: "the probability that a randomly selected screw is rejected", prob: 0.0455, probTex: "1-P(11.7\\le X\\le12.3)" }],
    finalAnswer: "$P=0.0455$",
  }),
  normQ({
    id: "bank-u9-norm-s3-q27",
    difficulty: "core",
    mu: 45,
    sigma: 8,
    stemPrefix: "The time taken to complete a task follows $X\\sim N(45,8^2)$, measured in minutes.",
    parts: [{ prompt: "the probability that the time taken is within $10\\%$ of the mean", lo: 40.5, hi: 49.5 }],
    finalAnswer: "$P=0.4262$",
  }),
  ansQ({
    id: "bank-u9-norm-s3-q28",
    difficulty: "core",
    stem: "The examination scores of students in two schools are normally distributed as follows: School A: $X\\sim N(68,8^2)$; School B: $Y\\sim N(72,12^2)$. A student is randomly selected from each school. Determine which student is more likely to score above $85$.",
    lines: [
      { reasoning: "$P(X>85)=1-\\Phi\\left(\\tfrac{85-68}{8}\\right)=1-\\Phi(2.125)=0.0168$; $P(Y>85)=1-\\Phi\\left(\\tfrac{85-72}{12}\\right)=1-\\Phi(1.083)=0.1393$.", working: "0.0168;\\ 0.1393", markCode: "M" },
      { reasoning: "Since $0.1393>0.0168$, the School B student is more likely to score above 85.", working: "School B", markCode: "A" },
    ],
    finalAnswer: "School B student ($0.1393$ vs $0.0168$)",
  }),
  ansQ({
    id: "bank-u9-norm-s3-q29",
    difficulty: "core",
    stem: "The masses of a particular fruit are normally distributed with mean $180\\text{ g}$ and standard deviation $15\\text{ g}$. Find the probability that, among five independently selected fruits, at least one weighs more than $200\\text{ g}$.",
    lines: [
      { reasoning: "$P(X>200)=1-\\Phi\\left(\\tfrac{200-180}{15}\\right)=1-\\Phi(1.333)=0.0912$; then $1-(1-0.0912)^5$.", working: "$1-(0.9088)^5=0.3801$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.3801$", markCode: "A" },
    ],
    finalAnswer: "$P=0.3801$",
  }),
  normQ({
    id: "bank-u9-norm-s3-q30",
    difficulty: "core",
    mu: 65,
    sigma: 10,
    stemPrefix: "The examination scores of a group of students follow $X\\sim N(65,10^2)$. The highest-scoring $20\\%$ receive distinction.",
    parts: [{ prompt: "the minimum score required for distinction", quantile: 0.8 }],
    finalAnswer: "$x\\approx73.42$",
  }),
  ansQ({
    id: "bank-u9-norm-s4-q31",
    difficulty: "challenge",
    stem: "The heights of adult women in a population are normally distributed with mean $\\mu$ and standard deviation $6\\text{ cm}$. It is known that $P(X>170)=0.1587$. Find the mean height.",
    lines: [
      { reasoning: "$z=1.00$; $170=\\mu+6\\Rightarrow\\mu=164\\text{ cm}$.", working: "$\\mu=164\\text{ cm}$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\mu=164$", markCode: "A" },
    ],
    finalAnswer: "$\\mu=164\\text{ cm}$",
  }),
  ansQ({
    id: "bank-u9-norm-s4-q32",
    difficulty: "challenge",
    stem: "The lifetimes of a particular type of lamp are normally distributed with mean $1200$ hours and unknown standard deviation $\\sigma$. Given that $P(X<1100)=0.0228$, calculate $\\sigma$.",
    lines: [
      { reasoning: "$z=-2.00$; $1100=1200-2\\sigma\\Rightarrow\\sigma=50$ hours.", working: "$\\sigma=50\\text{ h}$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\sigma=50$", markCode: "A" },
    ],
    finalAnswer: "$\\sigma=50\\text{ hours}$",
  }),
  normQ({
    id: "bank-u9-norm-s4-q33",
    difficulty: "challenge",
    mu: 100,
    sigma: 0.8,
    stemPrefix: "A factory manufactures metal rods whose lengths are normally distributed with mean $100\\text{ cm}$ and standard deviation $0.8\\text{ cm}$. Rods are considered acceptable if their lengths lie between $98.5\\text{ cm}$ and $101.5\\text{ cm}$.",
    parts: [{ prompt: "the percentage of rods that are acceptable", lo: 98.5, hi: 101.5 }],
    finalAnswer: "$93.92\\%$ acceptable",
  }),
  normQ({
    id: "bank-u9-norm-s4-q34",
    difficulty: "challenge",
    mu: 70,
    sigma: 9,
    stemPrefix: "The scores of students in an examination are normally distributed with mean $70$ and standard deviation $9$. The school awards certificates to the top $12\\%$ of candidates.",
    parts: [{ prompt: "the minimum score required to receive a certificate", quantile: 0.88 }],
    finalAnswer: "$x\\approx80.57$",
  }),
  ansQ({
    id: "bank-u9-norm-s4-q35",
    difficulty: "challenge",
    stem: "The weights of packages are normally distributed with mean $5\\text{ kg}$ and standard deviation $0.25\\text{ kg}$. A delivery company selects 200 packages at random. Estimate the expected number of packages weighing more than $5.4\\text{ kg}$.",
    lines: [
      { reasoning: "$P(X>5.4)=1-\\Phi(1.6)=0.0548$; expected number $=200\\times0.0548=10.96\\approx11$.", working: "$\\approx10.96$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\approx11\\text{ packages}$", markCode: "A" },
    ],
    finalAnswer: "$\\approx11$ packages (10.96)",
  }),
  normQ({
    id: "bank-u9-norm-s4-q36",
    difficulty: "challenge",
    mu: 32,
    sigma: 4,
    stemPrefix: "The lengths of a particular species of fish are normally distributed with mean $32\\text{ cm}$ and standard deviation $4\\text{ cm}$. Fish longer than $38\\text{ cm}$ are classified as large.",
    parts: [{ prompt: "the probability that a randomly selected fish is classified as large", gt: 38 }],
    finalAnswer: "$P=0.0668$",
  }),
    ansQ({
    id: "bank-u9-norm-s4-q37",
    difficulty: "challenge",
    stem: "A company produces batteries with lifetimes that follow $X\\sim N(\\mu,\\sigma^2)$. It is known that $P(X<500)=0.1587$ and $P(X>700)=0.0228$. Determine $\\mu$ and $\\sigma$.",
    lines: [
      { reasoning: "$z=-1$: $500=\\mu-\\sigma$; $z=2$: $700=\\mu+2\\sigma$; solving gives $\\mu=600$, $\\sigma=100$.", working: "$\\mu=600$, $\\sigma=100$", markCode: "M" },
      { reasoning: "State answers.", working: "600;\\ 100", markCode: "A" },
    ],
    finalAnswer: "$\\mu=600$, $\\sigma=100$",
  }),
  normQ({
    id: "bank-u9-norm-s4-q38",
    difficulty: "challenge",
    mu: 75,
    sigma: 9,
    stemPrefix: "The marks in an examination follow a normal distribution with mean $75$ and standard deviation $8$. Students scoring below $60$ receive additional tuition, while students scoring above $90$ receive an award.",
    parts: [{ prompt: "the probability that a randomly selected student receives neither additional tuition nor an award", lo: 60, hi: 90 }],
    finalAnswer: "$P=0.9044$",
  }),
  ansQ({
    id: "bank-u9-norm-s4-q39",
    difficulty: "challenge",
    stem: "Two independent random variables follow the distributions $X\\sim N(50,6^2)$ and $Y\\sim N(55,8^2)$. Calculate $P(X>Y)$.",
    lines: [
      { reasoning: "$D=X-Y\\sim N(-5,6^2+8^2)=N(-5,100)$; $P(D>0)=P\\left(Z>\\tfrac{0-(-5)}{10}\\right)=P(Z>0.5)=0.3085$.", working: "$P=0.3085$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.3085$", markCode: "A" },
    ],
    finalAnswer: "$P=0.3085$",
  }),
  ansQ({
    id: "bank-u9-norm-s4-q40",
    difficulty: "challenge",
    stem: "The masses of manufactured containers follow a normal distribution with mean $500\\text{ g}$ and standard deviation $12\\text{ g}$. A container is classified as underweight if its mass is below $480\\text{ g}$. In a batch of 500 containers, estimate the number classified as underweight.",
    lines: [
      { reasoning: "$P(X<480)=\\Phi\\left(\\tfrac{480-500}{12}\\right)=\\Phi(-1.667)=0.0478$; expected number $=500\\times0.0478=23.9\\approx24$.", working: "$\\approx23.90$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\approx24$ containers", markCode: "A" },
    ],
    finalAnswer: "$\\approx24$ containers (23.90)",
  }),
];

/* ================= T15 set 5: IB challenge ================= */

const t15c: Question[] = [
  ansQ({
    id: "bank-u9-norm-s5-q41",
    difficulty: "challenge",
    stem: "A random variable $X$ follows a normal distribution with unknown mean $\\mu$ and standard deviation $\\sigma$. Given that $P(X<40)=0.1587$ and $P(X>70)=0.0228$, determine the values of $\\mu$ and $\\sigma$.",
    lines: [
      { reasoning: "$z=-1$: $40=\\mu-\\sigma$; $z=2$: $70=\\mu+2\\sigma$; solving gives $\\mu=50$, $\\sigma=10$.", working: "$\\mu=50$, $\\sigma=10$", markCode: "M" },
      { reasoning: "State answers.", working: "50;\\ 10", markCode: "A" },
    ],
    finalAnswer: "$\\mu=50$, $\\sigma=10$",
  }),
  ansQ({
    id: "bank-u9-norm-s5-q42",
    difficulty: "challenge",
    stem: "The examination scores of students are normally distributed with mean $72$ and standard deviation $s$. It is known that $10\\%$ of students score above $85$. Find $s$.",
    lines: [
      { reasoning: "Top $10\\%$: $z=1.2816$; $85=72+1.2816s\\Rightarrow s=\\tfrac{13}{1.2816}=10.14$.", working: "$s\\approx10.14$", markCode: "M" },
      { reasoning: "State answer.", working: "$s\\approx10.14$", markCode: "A" },
    ],
    finalAnswer: "$s\\approx10.14$",
  }),
  ansQ({
    id: "bank-u9-norm-s5-q43",
    difficulty: "challenge",
    stem: "A manufacturer produces cylindrical containers whose diameters are normally distributed with mean $10\\text{ cm}$ and standard deviation $0.04\\text{ cm}$. A container is rejected if its diameter differs from the mean by more than $0.08\\text{ cm}$. Calculate the probability that a randomly selected container is rejected. Hence, estimate the number rejected in a production run of 2,500 containers.",
    lines: [
      { reasoning: "Reject if $X<9.92$ or $X>10.08$: $P=2\\Phi(-2)=0.0455$.", working: "$P=0.0455$", markCode: "M" },
      { reasoning: "Expected rejections $=2500\\times0.0455=113.75\\approx114$.", working: "$\\approx114$", markCode: "A" },
    ],
    finalAnswer: "$P=0.0455$; $\\approx114$ rejected",
  }),
  normQ({
    id: "bank-u9-norm-s5-q44",
    difficulty: "challenge",
    mu: 165,
    sigma: 7,
    stemPrefix: "The heights of students in a school are normally distributed with mean $165\\text{ cm}$ and standard deviation $7\\text{ cm}$. Students in the tallest $2.5\\%$ are selected for a sports programme.",
    parts: [{ prompt: "the minimum height required for selection", quantile: 0.975 }],
    finalAnswer: "$h\\approx178.72\\text{ cm}$",
  }),
  ansQ({
    id: "bank-u9-norm-s5-q45",
    difficulty: "challenge",
    stem: "Two examination boards use different grading systems. Scores from Board A follow $X\\sim N(68,10^2)$, while scores from Board B follow $Y\\sim N(72,8^2)$. A distinction is awarded to the top $15\\%$ of candidates in each board. Determine the distinction cutoff for each board and compare the cutoffs.",
    lines: [
      { reasoning: "$z=1.0364$: Board A cutoff $=68+10(1.0364)=78.36$; Board B cutoff $=72+8(1.0364)=80.29$.", working: "78.36;\\ 80.29", markCode: "M" },
      { reasoning: "Board B's cutoff is higher by about 1.93 marks.", working: "B higher", markCode: "A" },
    ],
    finalAnswer: "A: $78.36$; B: $80.29$ (B higher)",
  }),
  ansQ({
    id: "bank-u9-norm-s5-q46",
    difficulty: "challenge",
    stem: "The lifetime $X$, in hours, of an electronic device follows a normal distribution with mean $1200$ and standard deviation $150$. A company offers a replacement guarantee for devices that fail within the first $900$ hours. If 1,000 devices are sold, estimate the number expected to require replacement. Assume independent lifetimes.",
    lines: [
      { reasoning: "$P(X<900)=\\Phi\\left(\\tfrac{900-1200}{150}\\right)=\\Phi(-2)=0.0228$; expected replacements $=1000\\times0.0228=22.8\\approx23$.", working: "$\\approx22.80$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\approx23$ devices", markCode: "A" },
    ],
    finalAnswer: "$\\approx23$ devices (22.80)",
  }),
  ansQ({
    id: "bank-u9-norm-s5-q47",
    difficulty: "challenge",
    stem: "The masses of cereal packets are normally distributed with mean $\\mu$ and standard deviation $\\sigma$. It is known that $P(X<490)=0.0668$ and $P(X>530)=0.0228$. Determine $\\mu$ and $\\sigma$.",
    lines: [
      { reasoning: "$z=-1.5$: $490=\\mu-1.5\\sigma$; $z=2$: $530=\\mu+2\\sigma$; solving gives $\\mu=506$, $\\sigma=16$.", working: "$\\mu=506$, $\\sigma=16$", markCode: "M" },
      { reasoning: "State answers.", working: "506;\\ 16", markCode: "A" },
    ],
    finalAnswer: "$\\mu=506\\text{ g}$, $\\sigma=16\\text{ g}$",
  }),
  ansQ({
    id: "bank-u9-norm-s5-q48",
    difficulty: "challenge",
    stem: "Two independent variables $X$ and $Y$ are normally distributed such that $X\\sim N(100,15^2)$ and $Y\\sim N(90,12^2)$. Find the probability that $X$ exceeds $Y$ by at least $20$.",
    lines: [
      { reasoning: "$D=X-Y\\sim N(10,225+144)=N(10,369)$; $P(D\\ge20)=P\\left(Z\\ge\\tfrac{20-10}{\\sqrt{369}}\\right)=P(Z\\ge0.521)=0.3013$.", working: "$P\\approx0.3013$", markCode: "M" },
      { reasoning: "State answer.", working: "$P\\approx0.3013$", markCode: "A" },
    ],
    finalAnswer: "$P\\approx0.3013$",
  }),
  ansQ({
    id: "bank-u9-norm-s5-q49",
    difficulty: "challenge",
    stem: "The examination scores of a group of students follow $X\\sim N(70,9^2)$. A teacher selects the top $25\\%$ for an advanced mathematics programme. From the selected students, the top $10\\%$ are awarded scholarships. Determine the minimum original examination score required for a scholarship.",
    lines: [
      { reasoning: "Top $25\\%$: $z=0.6745$, cutoff $=70+9(0.6745)=76.07$; top $10\\%$ of that group is the overall top $2.5\\%$: $z=1.9600$, cutoff $=70+9(1.96)=87.64$.", working: "76.07;\\ 87.64", markCode: "M" },
      { reasoning: "State answer.", working: "$\\ge87.64$", markCode: "A" },
    ],
    finalAnswer: "$x\\ge87.64$ (programme entry $\\ge76.07$)",
  }),
  ansQ({
    id: "bank-u9-norm-s5-q50",
    difficulty: "challenge",
    stem: "The lifetimes of two types of batteries are normally distributed: $X\\sim N(800,100^2)$ and $Y\\sim N(850,80^2)$. A customer purchases one battery of each type independently. Determine the probability that the battery of type Y lasts longer than the battery of type X.",
    lines: [
      { reasoning: "$D=Y-X\\sim N(50,80^2+100^2)=N(50,16400)$; $P(D>0)=\\Phi\\left(\\tfrac{50}{\\sqrt{16400}}\\right)=\\Phi(0.3904)=0.6518$.", working: "$P=0.6518$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.6518$", markCode: "A" },
    ],
    finalAnswer: "$P=0.6518$",
  }),
];

export const lesson910: Lesson = {
  id: "bank-u9-normal",
  code: "9-10",
  title: "The Normal Distribution",
  goal: "I CAN work with X ~ N(μ, σ²): standardize to z-scores, evaluate probabilities and quantiles, and recover μ or σ from tail probabilities.",
  standards: ["AI.AHL.4.15", "AA.AHL.4.15"],
  vocabulary: [
    {
      term: "Normal distribution",
      definition: "$X\\sim N(\\mu,\\sigma^2)$ is the bell-shaped continuous distribution with mean $\\mu$ and variance $\\sigma^2$ (the second parameter is the variance, not the standard deviation).",
    },
    {
      term: "Standardization",
      definition: "$Z=\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$; probabilities are found from $\\Phi(z)$ tables or GDC.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-norm-basics",
      title: "Notation, probabilities and quantiles",
      skill:
        "Interpret N(μ,σ²) parameters, standardize values to z-scores, and compute P(a<X<b) and inverse quantiles.",
      lesson: {
        sections: [
          {
            heading: "Parameters",
            body: "$N(\\mu,\\sigma^2)$ — the second entry is the **variance**. Mean $\\mu$, standard deviation $\\sigma=\\sqrt{\\sigma^2}$.",
          },
          {
            heading: "Standardizing",
            body: "$z=\\frac{x-\\mu}{\\sigma}$ converts any normal value to the standard normal $Z\\sim N(0,1)$. $P(X<x)=\\Phi(z)$.",
          },
        ],
        keyFormulas: [
          {
            name: "Standardization",
            statement: "$Z=\\dfrac{X-\\mu}{\\sigma}$; $\\quad x=\\mu+\\sigma z$ for inverse problems.",
          },
        ],
        workedExample: {
          problem: "$X\\sim N(170,6^2)$. Find $P(X<175)$.",
          solution: "$z=\\frac{175-170}{6}=0.833$; $P=\\Phi(0.833)=0.7977$.",
        },
      },
      questions: t15a,
    },
    {
      id: "bank-u9-norm-app",
      title: "Applications and inverse problems",
      skill:
        "Find quantiles (top p%, middle 95%), recover μ or σ from a single tail probability, and compare two normal populations.",
      lesson: {
        sections: [
          {
            heading: "Quantiles",
            body: "For 'top p%' read $z$ at $1-p$ and compute $x=\\mu+\\sigma z$. Middle 95% uses $z=\\pm1.96$.",
          },
          {
            heading: "Recovering parameters",
            body: "A single tail probability gives one z-value; combine with the known x to solve for the unknown μ or σ. Two tail probabilities determine both.",
          },
        ],
        keyFormulas: [
          {
            name: "Inverse",
            statement: "$x=\\mu+\\sigma\\,\\Phi^{-1}(p)$; e.g. $P(X<x)=0.90\\Rightarrow x=\\mu+1.2816\\sigma$.",
          },
        ],
        workedExample: {
          problem: "$X\\sim N(\\mu,8^2)$, $P(X<56)=0.8413$. Find $\\mu$.",
          solution: "$z=1.00$, so $56=\\mu+8\\Rightarrow\\mu=48$.",
        },
      },
      questions: t15b,
    },
    {
      id: "bank-u9-norm-challenge",
      title: "Two-parameter recovery and comparisons",
      skill:
        "Solve for both μ and σ from two tail probabilities, and compare probabilities across different normal distributions.",
      lesson: {
        sections: [
          {
            heading: "Two equations",
            body: "Each tail probability supplies one linear equation in μ and σ; solve the pair simultaneously.",
          },
          {
            heading: "Expected counts",
            body: "Multiply a normal tail probability by the sample size to estimate expected counts.",
          },
        ],
        keyFormulas: [
          {
            name: "Two-tail system",
            statement: "$x_i=\\mu+\\sigma z_i$ for two known $(x_i,p_i)$ pairs; solve for $\\mu,\\sigma$.",
          },
        ],
        workedExample: {
          problem: "$P(X<500)=0.1587$, $P(X>700)=0.0228$. Find $\\mu,\\sigma$.",
          solution: "$z=-1,2$: $500=\\mu-\\sigma$, $700=\\mu+2\\sigma\\Rightarrow\\mu=600,\\sigma=100$.",
        },
      },
      questions: t15c,
    },
  ],
};
