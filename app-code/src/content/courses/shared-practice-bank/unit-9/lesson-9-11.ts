import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pst } from "./problib.ts";
import { normQ } from "./probq.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);

/* ================= T16 set 1-2: standardization ================= */

const t16a: Question[] = [
  ansQ({
    id: "bank-u9-normt-s1-q01",
    difficulty: "foundation",
    stem: "A random variable $X$ follows $X\\sim N(50,8^2)$. Define a standardized variable $Z$ in terms of $X$.",
    lines: [
      { reasoning: "$Z=\\dfrac{X-\\mu}{\\sigma}=\\dfrac{X-50}{8}$.", working: "$Z=\\frac{X-50}{8}$", markCode: "M" },
      { reasoning: "State answer.", working: "$Z=(X-50)/8$", markCode: "A" },
    ],
    finalAnswer: "$Z=\\dfrac{X-50}{8}$",
  }),
  normQ({
    id: "bank-u9-normt-s1-q02",
    difficulty: "foundation",
    mu: 100,
    sigma: 15,
    stemPrefix: "Given $X\\sim N(100,15^2)$.",
    parts: [{ prompt: "the standardized value of $X=115$", prob: 1, probTex: "z=\\frac{115-100}{15}" }],
    finalAnswer: "$z=1$",
  }),
  normQ({
    id: "bank-u9-normt-s1-q03",
    difficulty: "foundation",
    mu: 40,
    sigma: 5,
    stemPrefix: "A variable $X$ follows a normal distribution with mean $40$ and standard deviation $5$.",
    parts: [{ prompt: "the value of $X$ corresponding to $Z=-1.5$", prob: 32.5, probTex: "x=40+5(-1.5)" }],
    finalAnswer: "$x=32.5$",
  }),
  ansQ({
    id: "bank-u9-normt-s1-q04",
    difficulty: "foundation",
    stem: "The heights of students follow $X\\sim N(170,6^2)$. Express the probability $P(164<X<176)$ in terms of the standard normal variable $Z$.",
    lines: [
      { reasoning: "$z_1=\\frac{164-170}{6}=-1$, $z_2=\\frac{176-170}{6}=1$.", working: "$P(-1<Z<1)$", markCode: "M" },
      { reasoning: "State answer.", working: "$P(-1<Z<1)$", markCode: "A" },
    ],
    finalAnswer: "$P(-1<Z<1)$",
  }),
  normQ({
    id: "bank-u9-normt-s1-q05",
    difficulty: "foundation",
    mu: 0,
    sigma: 1,
    paramTex: "0,1",
    stemPrefix: "Let $Z\\sim N(0,1)$.",
    parts: [{ prompt: "$P(-1<Z<1)$", lo: -1, hi: 1 }],
    finalAnswer: "$P=0.6827$",
  }),
  normQ({
    id: "bank-u9-normt-s1-q06",
    difficulty: "foundation",
    mu: 80,
    sigma: 10,
    stemPrefix: "A random variable $X$ follows $X\\sim N(80,10^2)$.",
    parts: [{ prompt: "the probability that $X$ is within two standard deviations of its mean", lo: 60, hi: 100 }],
    finalAnswer: "$P=0.9545$",
  }),
  normQ({
    id: "bank-u9-normt-s1-q07",
    difficulty: "foundation",
    mu: 500,
    sigma: 20,
    stemPrefix: "The masses of packets follow $X\\sim N(500,20^2)$.",
    parts: [{ prompt: "the mass corresponding to $Z=1.25$", prob: 525, probTex: "x=500+20(1.25)" }],
    finalAnswer: "$x=525$",
  }),
  normQ({
    id: "bank-u9-normt-s1-q08",
    difficulty: "foundation",
    mu: 65,
    sigma: 12,
    stemPrefix: "The examination scores of students follow $X\\sim N(65,12^2)$.",
    parts: [{ prompt: "the probability that a student scores between $53$ and $77$", lo: 53, hi: 77 }],
    finalAnswer: "$P=0.6827$",
  }),
  normQ({
    id: "bank-u9-normt-s1-q09",
    difficulty: "foundation",
    mu: 30,
    sigma: 4,
    stemPrefix: "Let $X\\sim N(30,4^2)$.",
    parts: [{ prompt: "the probability that $X$ differs from its mean by more than $8$", prob: 0.0455, probTex: "1-P(22\\le X\\le38)" }],
    finalAnswer: "$P=0.0455$",
  }),
  ansQ({
    id: "bank-u9-normt-s1-q10",
    difficulty: "foundation",
    stem: "A random variable $X$ follows a normal distribution with mean $100$ and standard deviation $15$. Find the interval symmetric about the mean that contains approximately $68\\%$ of observations.",
    lines: [
      { reasoning: "Central $68\\%$ uses $z=\\pm1$: bounds $100\\pm15$.", working: "$[85,\\,115]$", markCode: "M" },
      { reasoning: "State answer.", working: "$85\\le X\\le115$", markCode: "A" },
    ],
    finalAnswer: "$85\\le X\\le115$",
  }),
  normQ({
    id: "bank-u9-normt-s2-q11",
    difficulty: "core",
    mu: 175,
    sigma: 7,
    stemPrefix: "The heights of adult men follow $X\\sim N(175,7^2)$.",
    parts: [{ prompt: "the probability that a randomly selected man has a height within one standard deviation of the mean", lo: 168, hi: 182 }],
    finalAnswer: "$P=0.6827$",
  }),
  normQ({
    id: "bank-u9-normt-s2-q12",
    difficulty: "core",
    mu: 600,
    sigma: 80,
    stemPrefix: "The lifetimes of batteries follow $X\\sim N(600,80^2)$.",
    parts: [{ prompt: "the probability that a battery lasts between $520$ and $760$ hours", lo: 520, hi: 760 }],
    finalAnswer: "$P=0.8186$",
  }),
  ansQ({
    id: "bank-u9-normt-s2-q13",
    difficulty: "core",
    stem: "The scores of students follow $X\\sim N(72,9^2)$. Find the two values $a$ and $b$, symmetric about the mean, such that $P(a<X<b)=0.95$.",
    lines: [
      { reasoning: "$z=\\pm1.9600$: $a=72-1.96(9)=54.36$, $b=72+1.96(9)=89.64$.", working: "$a=54.36$, $b=89.64$", markCode: "M" },
      { reasoning: "State answers.", working: "54.36;\\ 89.64", markCode: "A" },
    ],
    finalAnswer: "$a=54.36$, $b=89.64$",
  }),
  normQ({
    id: "bank-u9-normt-s2-q14",
    difficulty: "core",
    mu: 100,
    sigma: 2,
    stemPrefix: "A manufacturer produces rods with lengths following $X\\sim N(100,2^2)$.",
    parts: [{ prompt: "the probability that a randomly selected rod differs from the mean length by more than $3\\text{ cm}$", prob: 0.1336, probTex: "1-P(97\\le X\\le103)" }],
    finalAnswer: "$P=0.1336$",
  }),
  normQ({
    id: "bank-u9-normt-s2-q15",
    difficulty: "core",
    mu: 3.4,
    sigma: 0.5,
    stemPrefix: "The weights of newborn babies follow $X\\sim N(3.4,0.5^2)$, measured in kilograms.",
    parts: [{ prompt: "the probability that a randomly selected baby weighs between $2.9$ and $4.4\\text{ kg}$", lo: 2.9, hi: 4.4 }],
    finalAnswer: "$P=0.8186$",
  }),
  ansQ({
    id: "bank-u9-normt-s2-q16",
    difficulty: "core",
    stem: "A variable $X$ follows $X\\sim N(\\mu,10^2)$. Given that $P(X>90)=0.8413$, determine $\\mu$.",
    lines: [
      { reasoning: "$P(X>90)=0.8413\\Rightarrow P(X<90)=0.1587$, $z=-1$; $90=\\mu-10$.", working: "$\\mu=100$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\mu=100$", markCode: "A" },
    ],
    finalAnswer: "$\\mu=100$",
  }),
  ansQ({
    id: "bank-u9-normt-s2-q17",
    difficulty: "core",
    stem: "The masses of manufactured products follow $X\\sim N(250,\\sigma^2)$. Given that $P(X<240)=0.3085$, find $\\sigma$.",
    lines: [
      { reasoning: "$z=-0.50$; $240=250-0.5\\sigma\\Rightarrow\\sigma=20$.", working: "$\\sigma=20\\text{ g}$", markCode: "M" },
      { reasoning: "State answer.", working: "$\\sigma=20$", markCode: "A" },
    ],
    finalAnswer: "$\\sigma=20\\text{ g}$",
  }),
  ansQ({
    id: "bank-u9-normt-s2-q18",
    difficulty: "core",
    stem: "Examination marks follow $X\\sim N(68,11^2)$. Find the interval containing the central $90\\%$ of examination scores.",
    lines: [
      { reasoning: "$z=\\pm1.6449$: $68\\pm1.6449(11)$ gives $49.91$ and $86.09$.", working: "$[49.91,\\,86.09]$", markCode: "M" },
      { reasoning: "State answer.", working: "$49.91\\le X\\le86.09$", markCode: "A" },
    ],
    finalAnswer: "$49.91\\le X\\le86.09$",
  }),
  normQ({
    id: "bank-u9-normt-s2-q19",
    difficulty: "core",
    mu: 1200,
    sigma: 150,
    stemPrefix: "The daily sales of a company follow $X\\sim N(1200,150^2)$.",
    parts: [{ prompt: "the probability that sales are within $100$ units of the mean", lo: 1100, hi: 1300 }],
    finalAnswer: "$P=0.4950$",
  }),
  normQ({
    id: "bank-u9-normt-s2-q20",
    difficulty: "core",
    mu: 35,
    sigma: 5,
    stemPrefix: "The lengths of fish in a lake follow $X\\sim N(35,5^2)$.",
    parts: [{ prompt: "the probability that the length of a randomly selected fish is more than $40\\text{ cm}$ or less than $25\\text{ cm}$", prob: 0.1814, probTex: "P(X>40)+P(X<25)" }],
    finalAnswer: "$P=0.1814$",
  }),
];

/* ================= T16 set 3-4: linear combinations ================= */

const t16b: Question[] = [
  ansQ({
    id: "bank-u9-normt-s3-q21",
    difficulty: "core",
    stem: "The examination scores of students follow $X\\sim N(70,8^2)$. A teacher selects students whose scores are within the central $80\\%$ of the distribution. Determine the lower and upper score boundaries.",
    lines: [
      { reasoning: "$z=\\pm1.2816$: bounds $70\\pm1.2816(8)=59.75$ and $80.25$.", working: "$[59.75,\\,80.25]$", markCode: "M" },
      { reasoning: "State answers.", working: "59.75;\\ 80.25", markCode: "A" },
    ],
    finalAnswer: "$59.75\\le X\\le80.25$",
  }),
  normQ({
    id: "bank-u9-normt-s3-q22",
    difficulty: "core",
    mu: 1000,
    sigma: 120,
    stemPrefix: "The lifetimes of a particular type of light bulb follow $X\\sim N(1000,120^2)$.",
    parts: [{ prompt: "the probability that a bulb lasts between $900$ and $1150$ hours", lo: 900, hi: 1150 }],
    finalAnswer: "$P=0.6920$",
  }),
  normQ({
    id: "bank-u9-normt-s3-q23",
    difficulty: "core",
    mu: 20,
    sigma: 0.15,
    stemPrefix: "A manufacturer produces components with diameters following $X\\sim N(20,0.15^2)$, measured in millimetres. Components are acceptable if their diameters are within $0.3\\text{ mm}$ of the mean.",
    parts: [{ prompt: "the percentage of acceptable components", lo: 19.7, hi: 20.3 }],
    finalAnswer: "$95.45\\%$ acceptable",
  }),
  ansQ({
    id: "bank-u9-normt-s3-q24",
    difficulty: "core",
    stem: "The heights of students follow $X\\sim N(168,6^2)$. Find the height interval that contains the central $99\\%$ of students.",
    lines: [
      { reasoning: "$z=\\pm2.5758$: $168\\pm2.5758(6)=152.55$ and $183.46$.", working: "$[152.55,\\,183.46]\\text{ cm}$", markCode: "M" },
      { reasoning: "State answers.", working: "152.55;\\ 183.46", markCode: "A" },
    ],
    finalAnswer: "$152.55\\le X\\le183.46\\text{ cm}$",
  }),
  ansQ({
    id: "bank-u9-normt-s3-q25",
    difficulty: "core",
    stem: "The marks in an examination follow $X\\sim N(75,10^2)$. Students scoring within the central $60\\%$ receive a particular award. Determine the minimum and maximum scores for the award.",
    lines: [
      { reasoning: "$z=\\pm0.8416$: $75\\pm0.8416(10)=66.58$ and $83.42$.", working: "$[66.58,\\,83.42]$", markCode: "M" },
      { reasoning: "State answers.", working: "66.58;\\ 83.42", markCode: "A" },
    ],
    finalAnswer: "$66.58\\le X\\le83.42$",
  }),
  ansQ({
    id: "bank-u9-normt-s3-q26",
    difficulty: "core",
    stem: "A random variable $X$ follows a normal distribution with mean $\\mu$ and standard deviation $\\sigma$. Given that $P(X<45)=0.0668$ and $P(X<65)=0.8413$, determine $\\mu$ and $\\sigma$.",
    lines: [
      { reasoning: "$z=-1.5$ and $z=1$: $45=\\mu-1.5\\sigma$, $65=\\mu+\\sigma$; subtracting gives $2.5\\sigma=20$, so $\\sigma=8$, $\\mu=57$.", working: "$\\mu=57$, $\\sigma=8$", markCode: "M" },
      { reasoning: "State answers.", working: "57;\\ 8", markCode: "A" },
    ],
    finalAnswer: "$\\mu=57$, $\\sigma=8$",
  }),
  normQ({
    id: "bank-u9-normt-s3-q27",
    difficulty: "core",
    mu: 1.02,
    sigma: 0.04,
    stemPrefix: "The masses of packets of sugar follow $X\\sim N(1.02,0.04^2)$, measured in kilograms. A packet is underweight if its mass is below $0.95\\text{ kg}$ and overweight if its mass exceeds $1.10\\text{ kg}$.",
    parts: [{ prompt: "the probability that a packet is outside the acceptable range", prob: 0.0628, probTex: "P(X<0.95)+P(X>1.10)" }],
    finalAnswer: "$P=0.0628$",
  }),
  ansQ({
    id: "bank-u9-normt-s3-q28",
    difficulty: "core",
    stem: "The examination scores of students in two independent classes follow $X\\sim N(65,9^2)$ and $Y\\sim N(72,7^2)$. Find the probability that a randomly selected student from class Y scores higher than a randomly selected student from class X.",
    lines: [
      { reasoning: "$D=Y-X\\sim N(7,9^2+7^2)=N(7,130)$; $P(D>0)=\\Phi\\left(\\tfrac{7}{\\sqrt{130}}\\right)=\\Phi(0.614)=0.7304$.", working: "$P=0.7304$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.7304$", markCode: "A" },
    ],
    finalAnswer: "$P=0.7304$",
  }),
  ansQ({
    id: "bank-u9-normt-s3-q29",
    difficulty: "core",
    stem: "The lifetimes of two independent machines follow $X\\sim N(5000,400^2)$ and $Y\\sim N(5200,350^2)$. Find the probability that machine Y lasts at least $500$ hours longer than machine X.",
    lines: [
      { reasoning: "$D=Y-X\\sim N(200,400^2+350^2)=N(200,282500)$; $P(D\\ge500)=1-\\Phi\\left(\\tfrac{300}{\\sqrt{282500}}\\right)=1-\\Phi(0.5645)=0.2862$.", working: "$P=0.2862$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.2862$", markCode: "A" },
    ],
    finalAnswer: "$P=0.2862$",
  }),
  ansQ({
    id: "bank-u9-normt-s3-q30",
    difficulty: "core",
    stem: "A random variable $X$ follows $X\\sim N(100,12^2)$. A new variable is defined by $Y=2X+15$. Determine the distribution of $Y$.",
    lines: [
      { reasoning: "$Y=2X+15\\sim N(2(100)+15,(2\\cdot12)^2)=N(215,24^2)$.", working: "$Y\\sim N(215,576)$", markCode: "M" },
      { reasoning: "State answer.", working: "$Y\\sim N(215,24^2)$", markCode: "A" },
    ],
    finalAnswer: "$Y\\sim N(215,24^2)$",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q31",
    difficulty: "challenge",
    stem: "A variable $X$ follows $X\\sim N(60,8^2)$. A transformation is defined by $Y=3X-20$. Find the mean, variance and standard deviation of $Y$.",
    lines: [
      { reasoning: "$Y=3X-20\\sim N(3(60)-20,(3\\cdot8)^2)=N(160,24^2)$.", working: "$E(Y)=160$, $\\operatorname{Var}(Y)=576$, $\\sigma_Y=24$", markCode: "M" },
      { reasoning: "State answers.", working: "160;\\ 576;\\ 24", markCode: "A" },
    ],
    finalAnswer: "$E(Y)=160$, $\\operatorname{Var}(Y)=576$, $\\sigma_Y=24$",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q32",
    difficulty: "challenge",
    stem: "The examination scores of students follow $X\\sim N(70,10^2)$. A school converts the scores using the transformation $Y=1.2X+5$. Determine the distribution of $Y$ and the probability that a student obtains a transformed score above $90$.",
    lines: [
      { reasoning: "$Y\\sim N(1.2(70)+5,(1.2\\cdot10)^2)=N(89,12^2)$; $P(Y>90)=1-\\Phi\\left(\\tfrac{90-89}{12}\\right)=1-\\Phi(0.0833)=0.4668$.", working: "$Y\\sim N(89,144)$; $P=0.4668$", markCode: "M" },
      { reasoning: "State answers.", working: "$N(89,12^2)$; $0.4668$", markCode: "A" },
    ],
    finalAnswer: "$Y\\sim N(89,12^2)$; $P(Y>90)=0.4668$",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q33",
    difficulty: "challenge",
    stem: "The weights of products follow $X\\sim N(500,15^2)$. Each product is subjected to a measurement process that adds a normally distributed error $E\\sim N(0,3^2)$, independently of $X$. If the recorded weight is $Y=X+E$, determine the distribution of $Y$.",
    lines: [
      { reasoning: "$Y=X+E\\sim N(500+0,15^2+3^2)=N(500,234)$, $\\sigma_Y=\\sqrt{234}\\approx15.30$.", working: "$Y\\sim N(500,234)$", markCode: "M" },
      { reasoning: "State answer.", working: "$Y\\sim N(500,\\sqrt{234}^{\\,2})$", markCode: "A" },
    ],
    finalAnswer: "$Y\\sim N(500,15.30^2)$ approximately",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q34",
    difficulty: "challenge",
    stem: "The lifetimes of two independent components follow $X\\sim N(1000,100^2)$ and $Y\\sim N(1200,150^2)$. Find the probability that the combined lifetime $X+Y$ exceeds $2400$ hours.",
    lines: [
      { reasoning: "$X+Y\\sim N(2200,100^2+150^2)=N(2200,32500)$; $P(X+Y>2400)=1-\\Phi\\left(\\tfrac{200}{\\sqrt{32500}}\\right)=1-\\Phi(1.109)=0.1336$.", working: "$P=0.1336$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.1336$", markCode: "A" },
    ],
    finalAnswer: "$P=0.1336$",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q35",
    difficulty: "challenge",
    stem: "Two independent random variables follow $X\\sim N(40,5^2)$ and $Y\\sim N(25,3^2)$. Find the distribution of $D=X-Y$, and calculate $P(D>20)$.",
    lines: [
      { reasoning: "$D\\sim N(40-25,5^2+3^2)=N(15,34)$; $P(D>20)=1-\\Phi\\left(\\tfrac{20-15}{\\sqrt{34}}\\right)=1-\\Phi(0.857)=0.1956$.", working: "$D\\sim N(15,34)$; $P=0.1956$", markCode: "M" },
      { reasoning: "State answers.", working: "$N(15,34)$; $0.1956$", markCode: "A" },
    ],
    finalAnswer: "$D\\sim N(15,34)$; $P(D>20)=0.1956$",
  }),
];

/* ================= T16 set 4-5: sums, differences, transformations ================= */

const t16c: Question[] = [
  ansQ({
    id: "bank-u9-normt-s4-q36",
    difficulty: "challenge",
    stem: "A factory produces components whose lengths follow $X\\sim N(50,0.5^2)$. A component is accepted if its length lies between $49.2\\text{ cm}$ and $50.8\\text{ cm}$. Find the probability that a component is accepted. Hence, estimate the number of acceptable components in a production batch of 4,000.",
    lines: [
      { reasoning: "$P(49.2<X<50.8)=\\Phi(1.6)-\\Phi(-1.6)=0.8904$; expected acceptable $=4000\\times0.8904=3561.6\\approx3562$.", working: "$P=0.8904$; $\\approx3562$", markCode: "M" },
      { reasoning: "State answers.", working: "0.8904;\\ $\\approx3562$", markCode: "A" },
    ],
    finalAnswer: "$P=0.8904$; $\\approx3562$ acceptable",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q37",
    difficulty: "challenge",
    stem: "The heights of adult men follow $X\\sim N(178,7^2)$, while the heights of adult women follow $Y\\sim N(165,6^2)$. A man and a woman are selected independently. Find the probability that the woman is taller than the man.",
    lines: [
      { reasoning: "$D=Y-X\\sim N(-13,6^2+7^2)=N(-13,85)$; $P(D>0)=\\Phi\\left(\\tfrac{13}{\\sqrt{85}}\\right)=\\Phi(1.410)=0.9207$.", working: "$P=0.9207$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.9207$", markCode: "A" },
    ],
    finalAnswer: "$P=0.9207$",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q38",
    difficulty: "challenge",
    stem: "The examination scores of two independent students follow $X\\sim N(80,8^2)$ and $Y\\sim N(75,10^2)$. Find the probability that the difference between their scores is greater than $10$ marks in favour of student X.",
    lines: [
      { reasoning: "$D=X-Y\\sim N(5,8^2+10^2)=N(5,164)$; $P(D>10)=1-\\Phi\\left(\\tfrac{10-5}{\\sqrt{164}}\\right)=1-\\Phi(0.391)=0.3481$.", working: "$P=0.3481$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.3481$", markCode: "A" },
    ],
    finalAnswer: "$P=0.3481$",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q39",
    difficulty: "challenge",
    stem: "A company manufactures bottles whose volumes follow $X\\sim N(750,12^2)$, measured in millilitres. Each bottle is filled with an additional $5\\text{ ml}$ of liquid. Determine the probability that the final volume exceeds $770\\text{ ml}$.",
    lines: [
      { reasoning: "Final volume $Y=X+5\\sim N(755,12^2)$; $P(Y>770)=1-\\Phi\\left(\\tfrac{15}{12}\\right)=1-\\Phi(1.25)=0.1056$.", working: "$P=0.1056$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.1056$", markCode: "A" },
    ],
    finalAnswer: "$P=0.1056$",
  }),
  ansQ({
    id: "bank-u9-normt-s4-q40",
    difficulty: "challenge",
    stem: "The lifetimes of two independent types of batteries follow $X\\sim N(900,100^2)$ and $Y\\sim N(950,80^2)$. A device uses both batteries in parallel, and the device continues operating as long as at least one battery functions. Assuming independent lifetimes, calculate the probability that the device operates for more than $1000$ hours.",
    lines: [
      { reasoning: "$P(X>1000)=1-\\Phi(1)=0.1587$, $P(Y>1000)=1-\\Phi(0.625)=0.2660$; $P(\\text{at least one})=1-(1-0.1587)(1-0.2660)=1-0.8413\\times0.7340=0.3824$.", working: "$P=0.3824$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.3824$", markCode: "A" },
    ],
    finalAnswer: "$P=0.3824$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q41",
    difficulty: "challenge",
    stem: "A random variable $X$ follows $X\\sim N(\\mu,\\sigma^2)$. Given that $P(X<30)=0.0228$ and $P(X>70)=0.1587$, determine the mean and standard deviation.",
    lines: [
      { reasoning: "$z=-2$ and $z=1$: $30=\\mu-2\\sigma$, $70=\\mu+\\sigma$; subtracting gives $3\\sigma=40$, so $\\sigma=13.33$, $\\mu=56.67$.", working: "$\\mu=56.67$, $\\sigma=13.33$", markCode: "M" },
      { reasoning: "State answers.", working: "56.67;\\ 13.33", markCode: "A" },
    ],
    finalAnswer: "$\\mu=56.67$, $\\sigma=13.33$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q42",
    difficulty: "challenge",
    stem: "Two independent normally distributed variables $X$ and $Y$ have means $60$ and $50$, respectively. Their standard deviations are $8$ and $6$, respectively. Find the probability that $2X-Y>80$.",
    lines: [
      { reasoning: "$W=2X-Y\\sim N(70,4\\cdot64+36)=N(70,292)$; $P(W>80)=1-\\Phi\\left(\\tfrac{10}{\\sqrt{292}}\\right)=1-\\Phi(0.585)=0.2792$.", working: "$P=0.2792$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.2792$", markCode: "A" },
    ],
    finalAnswer: "$P=0.2792$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q43",
    difficulty: "challenge",
    stem: "The masses of two independently selected packages follow $X\\sim N(2.5,0.15^2)$ and $Y\\sim N(3.0,0.2^2)$. Find the probability that their combined mass is greater than $5.8\\text{ kg}$.",
    lines: [
      { reasoning: "$X+Y\\sim N(5.5,0.15^2+0.2^2)=N(5.5,0.0625)$, $\\sigma=0.25$; $P(X+Y>5.8)=1-\\Phi\\left(\\tfrac{0.3}{0.25}\\right)=1-\\Phi(1.2)=0.1151$.", working: "$P=0.1151$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.1151$", markCode: "A" },
    ],
    finalAnswer: "$P=0.1151$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q44",
    difficulty: "challenge",
    stem: "The examination scores of students follow $X\\sim N(70,9^2)$. A new grading system transforms each score using $Y=aX+b$. Under this system, the mean score becomes $80$ and the standard deviation becomes $12$. Determine $a$ and $b$.",
    lines: [
      { reasoning: "$9a=12\\Rightarrow a=\\tfrac43$; $70a+b=80\\Rightarrow b=80-\\tfrac{280}{3}=-13.33$.", working: "$a=1.333$, $b=-13.33$", markCode: "M" },
      { reasoning: "State answers.", working: "1.333;\\ -13.33", markCode: "A" },
    ],
    finalAnswer: "$a=\\tfrac43$, $b=-\\tfrac{40}{3}$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q45",
    difficulty: "challenge",
    stem: "A manufacturer produces two independent components. Their lifetimes, in hours, are normally distributed as $X\\sim N(800,90^2)$ and $Y\\sim N(1000,120^2)$. The total operating lifetime is $T=X+Y$. Find the probability that $T$ exceeds $2000$ hours.",
    lines: [
      { reasoning: "$T\\sim N(1800,90^2+120^2)=N(1800,22500)$; $P(T>2000)=1-\\Phi\\left(\\tfrac{200}{150}\\right)=1-\\Phi(1.333)=0.0912$.", working: "$P=0.0912$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.0912$", markCode: "A" },
    ],
    finalAnswer: "$P=0.0912$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q46",
    difficulty: "challenge",
    stem: "A school has two independent examinations, Mathematics and Physics. Mathematics scores follow $X\\sim N(72,10^2)$, while Physics scores follow $Y\\sim N(68,8^2)$. A student receives a combined score $S=X+Y$. Find the probability that the combined score exceeds $160$.",
    lines: [
      { reasoning: "$S\\sim N(140,100+64)=N(140,164)$; $P(S>160)=1-\\Phi\\left(\\tfrac{20}{\\sqrt{164}}\\right)=1-\\Phi(1.562)=0.0592$.", working: "$P=0.0592$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.0592$", markCode: "A" },
    ],
    finalAnswer: "$P=0.0592$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q47",
    difficulty: "challenge",
    stem: "The heights of students in a school follow $X\\sim N(\\mu,\\sigma^2)$. It is known that $20\\%$ of students are shorter than $160\\text{ cm}$, while $10\\%$ are taller than $180\\text{ cm}$. Determine $\\mu$ and $\\sigma$.",
    lines: [
      { reasoning: "$z=-0.8416$ and $z=1.2816$: $160=\\mu-0.8416\\sigma$, $180=\\mu+1.2816\\sigma$; subtracting gives $2.1232\\sigma=20$, so $\\sigma=9.42$, $\\mu=167.93$.", working: "$\\mu=167.93$, $\\sigma=9.42$", markCode: "M" },
      { reasoning: "State answers.", working: "167.93;\\ 9.42", markCode: "A" },
    ],
    finalAnswer: "$\\mu\\approx167.93\\text{ cm}$, $\\sigma\\approx9.42\\text{ cm}$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q48",
    difficulty: "challenge",
    stem: "A company produces electronic devices whose operating lifetimes follow $X\\sim N(1500,180^2)$. Each device is inspected after $1200$ hours. Devices that have failed are replaced immediately. Assuming independent lifetimes for successive devices, find the probability that a device survives the inspection period. Hence, calculate the probability that at least one of three independently selected devices survives beyond $1200$ hours.",
    lines: [
      { reasoning: "$P(X>1200)=1-\\Phi\\left(\\tfrac{-300}{180}\\right)=1-\\Phi(-1.667)=0.9522$; at least one of 3: $1-(1-0.9522)^3=0.9999$.", working: "$0.9522$; $0.9999$", markCode: "M" },
      { reasoning: "State answers.", working: "0.9522;\\ 0.9999", markCode: "A" },
    ],
    finalAnswer: "$0.9522$; $\\approx0.9999$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q49",
    difficulty: "challenge",
    stem: "Two independent variables $X$ and $Y$ follow normal distributions with $X\\sim N(100,12^2)$ and $Y\\sim N(95,8^2)$. A new variable is defined by $W=3X-2Y$. Determine the distribution of $W$, and calculate $P(W>130)$.",
    lines: [
      { reasoning: "$W\\sim N(3(100)-2(95),\\,9\\cdot144+4\\cdot64)=N(110,1552)$, $\\sigma_W\\approx39.40$; $P(W>130)=1-\\Phi\\left(\\tfrac{20}{39.40}\\right)=1-\\Phi(0.508)=0.3058$.", working: "$W\\sim N(110,1552)$; $P=0.3058$", markCode: "M" },
      { reasoning: "State answers.", working: "$N(110,1552)$; $0.3058$", markCode: "A" },
    ],
    finalAnswer: "$W\\sim N(110,1552)$; $P(W>130)=0.3058$",
  }),
  ansQ({
    id: "bank-u9-normt-s5-q50",
    difficulty: "challenge",
    stem: "A manufacturer produces two types of precision components, A and B. Their lengths are independently normally distributed: $X\\sim N(25,0.3^2)$ and $Y\\sim N(24.5,0.4^2)$. A component pair is assembled if the difference between their lengths is between $0.1\\text{ cm}$ and $1.0\\text{ cm}$. Find the probability that a randomly selected pair can be assembled.",
    lines: [
      { reasoning: "$D=X-Y\\sim N(0.5,0.09+0.16)=N(0.5,0.25)$, $\\sigma=0.5$; $P(0.1<D<1.0)=\\Phi(1)-\\Phi(-0.8)=0.6295$ and $P(-1.0<D<-0.1)=0.1137$; total $0.7432$.", working: "$P=0.7432$", markCode: "M" },
      { reasoning: "State answer.", working: "$P=0.7432$", markCode: "A" },
    ],
    finalAnswer: "$P=0.7432$",
    commonErrors: ["Ignoring the negative side $-1.0<D<-0.1$ of $|X-Y|$."],
  }),
];


export const lesson911: Lesson = {
  id: "bank-u9-norm-transform",
  code: "9-11",
  title: "Normal Transformations and Combinations",
  goal: "I CAN standardize normal variables, find symmetric probability intervals, and use the rules for linear transformations and sums/differences of independent normals.",
  standards: ["AI.AHL.4.15", "AA.AHL.4.15"],
  vocabulary: [
    {
      term: "Linear transformation",
      definition: "If $X\\sim N(\\mu,\\sigma^2)$ then $aX+b\\sim N(a\\mu+b,\\,a^2\\sigma^2)$.",
    },
    {
      term: "Sum/difference of independents",
      definition: "$X+Y\\sim N(\\mu_X+\\mu_Y,\\ \\sigma_X^2+\\sigma_Y^2)$; $X-Y$ uses $\\mu_X-\\mu_Y$.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-normt-z",
      title: "Standardization and central intervals",
      skill:
        "Convert between x and z, evaluate probabilities via Φ(z), and find symmetric intervals containing a given central percentage.",
      lesson: {
        sections: [
          {
            heading: "z ↔ x",
            body: "$z=\\frac{x-\\mu}{\\sigma}$ and $x=\\mu+\\sigma z$. Table values: $\\Phi(1)=0.8413$, $\\Phi(1.96)=0.9750$.",
          },
          {
            heading: "Empirical rule",
            body: "68% within $\\pm1\\sigma$, 95% within $\\pm1.96\\sigma$, 99% within $\\pm2.58\\sigma$.",
          },
        ],
        keyFormulas: [
          {
            name: "Central interval",
            statement: "Central $p\\%$ symmetric about $\\mu$: $x=\\mu\\pm z_{(1+p)/2}\\,\\sigma$.",
          },
        ],
        workedExample: {
          problem: "$X\\sim N(72,9^2)$. Find $a,b$ with $P(a<X<b)=0.95$.",
          solution: "$z=\\pm1.96$: $a=72-17.64=54.36$, $b=89.64$.",
        },
      },
      questions: t16a,
    },
    {
      id: "bank-u9-normt-comb",
      title: "Linear combinations of independents",
      skill:
        "Apply $aX+b\\sim N(a\\mu+b,a^2\\sigma^2)$ and $X\\pm Y\\sim N(\\mu_X\\pm\\mu_Y,\\sigma_X^2+\\sigma_Y^2)$ to answer probability questions.",
      lesson: {
        sections: [
          {
            heading: "Independent normals stay normal",
            body: "Any linear combination $aX+bY+c$ of independent normals is normal; means add linearly, variances add with squared coefficients.",
          },
          {
            heading: "Comparisons",
            body: "$P(X>Y)=P(X-Y>0)$ where $X-Y\\sim N(\\mu_X-\\mu_Y,\\sigma_X^2+\\sigma_Y^2)$.",
          },
        ],
        keyFormulas: [
          {
            name: "Combination",
            statement: "$aX+bY+c\\sim N(a\\mu_X+b\\mu_Y+c,\\ a^2\\sigma_X^2+b^2\\sigma_Y^2)$ for independent $X,Y$.",
          },
        ],
        workedExample: {
          problem: "$X\\sim N(50,6^2)$, $Y\\sim N(55,8^2)$. Find $P(X>Y)$.",
          solution: "$X-Y\\sim N(-5,100)$; $P(X-Y>0)=1-\\Phi(0.5)=0.3085$.",
        },
      },
      questions: t16b,
    },
    {
      id: "bank-u9-normt-adv",
      title: "Advanced combinations and parameter recovery",
      skill:
        "Handle sums, differences, parallel reliability, two-parameter recovery, and linear rescaling of scores.",
      lesson: {
        sections: [
          {
            heading: "Sums and parallel systems",
            body: "$X+Y$ for total lifetime; 'at least one works' uses $1-P(\\text{both fail})$.",
          },
          {
            heading: "Recovering μ, σ",
            body: "Two tail probabilities → two z-values → two linear equations in μ, σ.",
          },
        ],
        keyFormulas: [
          {
            name: "Parallel reliability",
            statement: "$P(\\text{at least one}>t)=1-P(X\\le t)\\,P(Y\\le t)$ for independent lifetimes.",
          },
        ],
        workedExample: {
          problem: "$X\\sim N(800,90^2)$, $Y\\sim N(1000,120^2)$. Find $P(X+Y>2000)$.",
          solution: "$T\\sim N(1800,22500)$; $P=1-\\Phi(1.333)=0.0912$.",
        },
      },
      questions: t16c,
    },
  ],
};
