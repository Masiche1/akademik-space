import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pst } from "./problib.ts";
import { poisQ } from "./probq.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);

/* ================= T14 set 1-2: Poisson probabilities ================= */

const t14a: Question[] = [
  poisQ({
    id: "bank-u9-pois-s1-q01",
    difficulty: "foundation",
    lambda: 4,
    stemPrefix: "The average number of emails received by an office per hour is 4.",
    parts: [
      { prompt: "exactly 2 emails in an hour", k: 2 },
      { prompt: "exactly 5 emails in an hour", k: 5 },
      { prompt: "no emails in an hour", k: 0 },
    ],
    finalAnswer: "(a) 0.1465; (b) 0.1563; (c) 0.0183",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q02",
    difficulty: "foundation",
    lambda: 3,
    stemPrefix: "A call centre receives an average of 3 calls every 10 minutes.",
    parts: [{ prompt: "exactly 4 calls in a 10-minute period", k: 4 }],
    finalAnswer: "$P=0.1680$",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q03",
    difficulty: "foundation",
    lambda: 6,
    stemPrefix: "A bakery sells an average of 6 cakes per hour.",
    parts: [{ prompt: "exactly 8 cakes in the next hour", k: 8 }],
    finalAnswer: "$P=0.1033$",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q04",
    difficulty: "foundation",
    lambda: 2,
    stemPrefix: "A road experiences an average of 2 accidents per month.",
    parts: [
      { prompt: "no accidents in a month", k: 0 },
      { prompt: "exactly one accident in a month", k: 1 },
      { prompt: "more than 2 accidents in a month", ge: 3 },
    ],
    finalAnswer: "(a) 0.1353; (b) 0.2707; (c) 0.3233",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q05",
    difficulty: "foundation",
    lambda: 5,
    stemPrefix: "A website receives an average of 5 visitors per minute.",
    parts: [{ prompt: "exactly 3 visitors in a particular minute", k: 3 }],
    finalAnswer: "$P=0.1404$",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q06",
    difficulty: "foundation",
    lambda: 7,
    stemPrefix: "A hospital receives an average of 7 emergency patients per day.",
    parts: [{ prompt: "exactly 10 patients arrive on a randomly selected day", k: 10 }],
    finalAnswer: "$P=0.0710$",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q07",
    difficulty: "foundation",
    lambda: 2,
    stemPrefix: "A machine produces an average of 2 defective items per 1000 items and a batch of 1000 items is selected.",
    parts: [{ prompt: "the batch contains no defective items", k: 0 }],
    finalAnswer: "$P=0.1353$",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q08",
    difficulty: "foundation",
    lambda: 4,
    stemPrefix: "A shop receives an average of 4 customers every 15 minutes.",
    parts: [{ prompt: "exactly 6 customers in the next 15 minutes", k: 6 }],
    finalAnswer: "$P=0.1042$",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q09",
    difficulty: "foundation",
    lambda: 0.05,
    stemPrefix: "A printer produces an average of 1 printing error per 20 pages, so the mean per page is 0.05.",
    parts: [{ prompt: "a randomly selected page has no printing errors", k: 0 }],
    finalAnswer: "$P=e^{-0.05}\\approx0.9512$",
  }),
  poisQ({
    id: "bank-u9-pois-s1-q10",
    difficulty: "foundation",
    lambda: 3,
    stemPrefix: "A school receives an average of 3 late students per day.",
    parts: [{ prompt: "exactly 2 students arrive late tomorrow", k: 2 }],
    finalAnswer: "$P=0.2240$",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q11",
    difficulty: "core",
    lambda: 5,
    parts: [
      { prompt: "$P(X=2)$", k: 2 },
      { prompt: "$P(X=6)$", k: 6 },
      { prompt: "$P(X\\le3)$", le: 3 },
    ],
    finalAnswer: "(a) 0.0842; (b) 0.1462; (c) 0.2650",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q12",
    difficulty: "core",
    lambda: 8,
    stemPrefix: "A call centre receives an average of 8 calls per hour.",
    parts: [
      { prompt: "fewer than 5 calls in an hour", le: 4 },
      { prompt: "at least 10 calls in an hour", ge: 10 },
      { prompt: "between 6 and 9 calls inclusive", lo: 6, hi: 9 },
    ],
    finalAnswer: "(a) 0.0996; (b) 0.2834; (c) 0.5254",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q13",
    difficulty: "core",
    lambda: 2,
    stemPrefix: "A website experiences an average of 2 technical failures per week.",
    parts: [
      { prompt: "no failures in a week", k: 0 },
      { prompt: "exactly 3 failures in a week", k: 3 },
      { prompt: "more than 4 failures in a week", ge: 5 },
    ],
    finalAnswer: "(a) 0.1353; (b) 0.1804; (c) 0.0527",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q14",
    difficulty: "core",
    lambda: 1.6,
    stemPrefix: "A road has an average of 0.8 accidents per week; over two weeks the mean is 1.6.",
    parts: [{ prompt: "at least one accident occurring during a two-week period", ge: 1 }],
    finalAnswer: "$P=1-e^{-1.6}=0.7981$",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q15",
    difficulty: "core",
    lambda: 12,
    stemPrefix: "A shop receives an average of 12 customers every 30 minutes.",
    parts: [{ prompt: "fewer than 10 customers arrive in a 30-minute period", le: 9 }],
    finalAnswer: "$P=0.2424$",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q16",
    difficulty: "core",
    lambda: 3,
    stemPrefix: "A machine produces an average of 3 defective components per day.",
    parts: [{ prompt: "between 2 and 5 defective components inclusive in a day", lo: 2, hi: 5 }],
    finalAnswer: "$P=0.7170$",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q17",
    difficulty: "core",
    lambda: 6,
    stemPrefix: "A hospital receives an average of 4 emergency cases per hour; in 90 minutes the mean is 6.",
    parts: [
      { prompt: "exactly 6 cases in 90 minutes", k: 6 },
    ],
    finalAnswer: "$P=0.1606$",
  }),
  ansQ({
    id: "bank-u9-pois-s2-q18",
    difficulty: "core",
    stem: "A hospital receives an average of 4 emergency cases per hour. Find the probability that it receives: (a) no cases in 30 minutes; (b) at least 3 cases in 30 minutes.",
    lines: [
      { reasoning: "(a) $\\lambda=4\\times0.5=2$; $P(X=0)=e^{-2}=0.1353$.", working: "P=0.1353", markCode: "M", part: "a" },
      { reasoning: "(b) $P(X\\ge3)=1-P(X\\le2)=1-0.6767=0.3233$.", working: "P=0.3233", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) 0.1353; (b) 0.3233",
    parts: [
      { label: "a", prompt: "no cases in 30 minutes", marks: 1 },
      { label: "b", prompt: "at least 3 cases in 30 minutes", marks: 1 },
    ],
  }),
  poisQ({
    id: "bank-u9-pois-s2-q19",
    difficulty: "core",
    lambda: 6,
    stemPrefix: "A student receives an average of 2 messages per hour; over three hours the mean is 6.",
    parts: [{ prompt: "more than 5 messages in a three-hour period", ge: 6 }],
    finalAnswer: "$P=0.7149$",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q20",
    difficulty: "core",
    lambda: 1.5,
    stemPrefix: "A book contains an average of 1.5 typographical errors per page.",
    parts: [
      { prompt: "exactly 2 errors", k: 2 },
      { prompt: "no errors", k: 0 },
      { prompt: "at most 3 errors", le: 3 },
    ],
    finalAnswer: "(a) 0.2510; (b) 0.2231; (c) 0.9344",
  }),
  poisQ({
    id: "bank-u9-pois-s2-q21",
    difficulty: "core",
    lambda: 20,
    stemPrefix: "A supermarket has an average of 10 customers entering every 5 minutes; in 10 minutes the mean is 20.",
    parts: [{ prompt: "exactly 15 customers enter during a 10-minute period", k: 15 }],
    finalAnswer: "$P=0.0516$",
  }),
];

/* ================= T14 set 3-5: mean, variance, modelling ================= */

const t14b: Question[] = [
  ansQ({
    id: "bank-u9-pois-s3-q22",
    difficulty: "foundation",
    stem: "A random variable $X\\sim\\mathrm{Pois}(6)$. Find: (a) $E(X)$; (b) $\\operatorname{Var}(X)$; (c) $\\sigma_X$.",
    lines: [
      { reasoning: "For $X\\sim\\mathrm{Pois}(6)$, $E(X)=\\lambda=6$.", working: "E(X)=6", markCode: "M", part: "a" },
      { reasoning: "$\\operatorname{Var}(X)=\\lambda=6$.", working: "\\operatorname{Var}(X)=6", markCode: "M", part: "b" },
      { reasoning: "$\\sigma_X=\\sqrt{\\operatorname{Var}(X)}=\\sqrt6\\approx2.45$.", working: "\\sigma\\approx2.45", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 6; (b) 6; (c) ≈2.45",
    parts: [
      { label: "a", prompt: "E(X)", marks: 1 },
      { label: "b", prompt: "Var(X)", marks: 1 },
      { label: "c", prompt: "standard deviation", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-pois-s3-q23",
    difficulty: "core",
    stem: "A call centre receives an average of 15 calls per hour. Find the expected number and standard deviation of calls received in a 4-hour period.",
    lines: [
      { reasoning: "$\\lambda=15\\times4=60$; $E=\\operatorname{Var}=60$; $\\sigma=\\sqrt{60}\\approx7.75$.", working: "60;\\ \\approx7.75", markCode: "M" },
      { reasoning: "State answers.", working: "60\\ \\text{and}\\ \\approx7.75", markCode: "A" },
    ],
    finalAnswer: "$E=60$; $\\sigma\\approx7.75$",
  }),
  poisQ({
    id: "bank-u9-pois-s3-q24",
    difficulty: "core",
    lambda: 12.5,
    stemPrefix: "A machine produces an average of 2.5 defective items per 1000 items; a batch of 5000 items has mean $\\lambda=12.5$.",
    parts: [{ prompt: "the batch contains exactly 10 defective items", k: 10 }],
    finalAnswer: "$P=0.0956$",
  }),
  poisQ({
    id: "bank-u9-pois-s3-q25",
    difficulty: "core",
    lambda: 9,
    stemPrefix: "A random variable $X\\sim\\mathrm{Pois}(\\lambda)$ with $E(X)=\\operatorname{Var}(X)=9$, so $\\lambda=9$.",
    parts: [{ prompt: "$P(X=5)$", k: 5 }],
    finalAnswer: "$P=0.0607$",
  }),
  ansQ({
    id: "bank-u9-pois-s3-q26",
    difficulty: "core",
    stem: "A hospital receives an average of 6 emergency patients per hour. Find the probability that the number of patients arriving in 20 minutes is greater than the expected number for that period.",
    lines: [
      { reasoning: "$\\lambda=6\\times\\tfrac13=2$; expected number is 2; greater than expected means $X>2$, i.e. $X\\ge3$.", working: "P(X\\ge3)=1-P(X\\le2)=1-0.6767=0.3233", markCode: "M" },
      { reasoning: "State answer.", working: "0.3233", markCode: "A" },
    ],
    finalAnswer: "$P=0.3233$",
  }),
  poisQ({
    id: "bank-u9-pois-s3-q27",
    difficulty: "core",
    lambda: 12,
    stemPrefix: "A company receives an average of 4 complaints per day; over three days the mean is 12.",
    parts: [{ prompt: "it receives fewer than 10 complaints over a three-day period", le: 9 }],
    finalAnswer: "$P=0.2424$",
  }),
  ansQ({
    id: "bank-u9-pois-s3-q28",
    difficulty: "core",
    stem: "A random variable $X\\sim\\mathrm{Pois}(\\lambda)$ has variance 12. Find: (a) the value of $\\lambda$; (b) $P(X=8)$; (c) $P(X\\ge12)$.",
    lines: [
      { reasoning: "$\\operatorname{Var}(X)=\\lambda$, so $\\lambda=12$.", working: "\\lambda=12", markCode: "M", part: "a" },
      { reasoning: "$P(X=8)=\\frac{e^{-12}12^8}{8!}$.", working: "P(X=8)=0.0655", markCode: "M", part: "b" },
      { reasoning: "$P(X\\ge12)=1-P(X\\le11)$ for $\\mathrm{Pois}(12)$.", working: "P(X\\ge12)=0.5384", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 12; (b) 0.0655; (c) 0.5384",
    parts: [
      { label: "a", prompt: "value of λ", marks: 1 },
      { label: "b", prompt: "P(X=8)", marks: 1 },
      { label: "c", prompt: "P(X≥12)", marks: 1 },
    ],
  }),
  poisQ({
    id: "bank-u9-pois-s3-q29",
    difficulty: "core",
    lambda: 40,
    stemPrefix: "A website receives an average of 120 visitors per hour; during 20 minutes the mean is 40.",
    parts: [{ prompt: "between 35 and 45 visitors during a 20-minute period", lo: 35, hi: 45 }],
    finalAnswer: "$P=0.6158$",
  }),
  poisQ({
    id: "bank-u9-pois-s3-q30",
    difficulty: "core",
    lambda: 3,
    stemPrefix: "A bakery receives an average of 18 orders every 3 hours; in 30 minutes the mean is 3.",
    parts: [{ prompt: "at least 5 orders in a 30-minute period", ge: 5 }],
    finalAnswer: "$P=0.3528$",
  }),
  ansQ({
    id: "bank-u9-pois-s3-q31",
    difficulty: "challenge",
    stem: "A random variable $X$ follows a Poisson distribution with mean 4. Find the smallest integer $k$ such that $P(X\\le k)\\ge0.95$.",
    lines: [
      { reasoning: "From the Poisson table/GDC: $P(X\\le7)=0.9489$ and $P(X\\le8)=0.9786$.", working: "k=8", markCode: "M" },
      { reasoning: "State answer.", working: "8", markCode: "A" },
    ],
    finalAnswer: "$k=8$",
  }),
  poisQ({
    id: "bank-u9-pois-s4-q32",
    difficulty: "challenge",
    lambda: 3,
    stemPrefix: "A road has an average of 3 accidents per month; in a two-month period the mean is 6 and in three months it is 9.",
    parts: [
      { prompt: "exactly 2 accidents occur in a month", k: 2 },
      { prompt: "at least 5 accidents occur in a two-month period", ge: 5 },
      { prompt: "no accidents occur in a three-month period", k: 0, probTex: "P(X=0)=e^{-9}" },
    ],
    finalAnswer: "(a) 0.2240; (b) 0.7149; (c) 0.0001",
  }),
  poisQ({
    id: "bank-u9-pois-s4-q33",
    difficulty: "challenge",
    lambda: 3,
    stemPrefix: "A factory produces an average of 0.6 defective components per 100 components; a batch of 500 has mean $\\lambda=3$.",
    parts: [
      { prompt: "exactly 2 components are defective", k: 2 },
      { prompt: "at most 4 components are defective", le: 4 },
      { prompt: "more than 5 components are defective", ge: 6 },
    ],
    finalAnswer: "(a) 0.2240; (b) 0.8153; (c) 0.0839",
  }),
  ansQ({
    id: "bank-u9-pois-s4-q34",
    difficulty: "challenge",
    stem: "A call centre receives an average of 24 calls per hour. Find the probability that it receives: (a) exactly 10 calls in 25 minutes; (b) at least 15 calls in 30 minutes; (c) fewer than 5 calls in 10 minutes.",
    lines: [
      { reasoning: "(a) $\\lambda=24\\times\\tfrac{25}{60}=10$; $P(X=10)=\\frac{e^{-10}10^{10}}{10!}=0.1251$.", working: "P=0.1251", markCode: "M", part: "a" },
      { reasoning: "(b) $\\lambda=12$; $P(X\\ge15)=1-P(X\\le14)=0.2280$.", working: "P=0.2280", markCode: "M", part: "b" },
      { reasoning: "(c) $\\lambda=4$; $P(X<5)=P(X\\le4)=0.6288$.", working: "P=0.6288", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.1251; (b) 0.2280; (c) 0.6288",
    parts: [
      { label: "a", prompt: "exactly 10 calls in 25 minutes", marks: 1 },
      { label: "b", prompt: "at least 15 calls in 30 minutes", marks: 1 },
      { label: "c", prompt: "fewer than 5 calls in 10 minutes", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-pois-s4-q35",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Pois}(\\lambda)$ satisfies $P(X=0)=0.049787$. Find $\\lambda$, then calculate: (a) $P(X=3)$; (b) $P(X\\le5)$; (c) $P(X>7)$.",
    lines: [
      { reasoning: "$e^{-\\lambda}=0.049787=e^{-3}\\Rightarrow\\lambda=3$.", working: "\\lambda=3", markCode: "M", part: "a" },
      { reasoning: "$P(X=3)=\\frac{e^{-3}27}{6}=0.2240$; (b) $P(X\\le5)=0.9161$; (c) $P(X>7)=P(X\\ge8)=0.0335$.", working: "0.2240;\\ 0.9161;\\ 0.0335", markCode: "M", part: "b" },
      { reasoning: "State answers.", working: "3,\\ 0.2240,\\ 0.9161,\\ 0.0335", markCode: "A", part: "c" },
    ],
    finalAnswer: "λ=3; (a) 0.2240; (b) 0.9161; (c) 0.0335",
    parts: [
      { label: "a", prompt: "value of λ", marks: 1 },
      { label: "b", prompt: "P(X=3) and P(X≤5)", marks: 1 },
      { label: "c", prompt: "P(X>7)", marks: 1 },
    ],
  }),
  poisQ({
    id: "bank-u9-pois-s4-q36",
    difficulty: "challenge",
    lambda: 2.25,
    stemPrefix: "A hospital receives an average of 9 emergency patients every 2 hours; in 30 minutes the mean is 2.25.",
    parts: [{ prompt: "at least 4 patients in a 30-minute period", ge: 4 }],
    finalAnswer: "$P=0.3907$",
  }),
  poisQ({
    id: "bank-u9-pois-s4-q37",
    difficulty: "challenge",
    lambda: 12,
    stemPrefix: "A printing company produces an average of 1.2 errors per 100 pages; a batch of 1000 pages has mean $\\lambda=12$.",
    parts: [
      { prompt: "exactly 10 errors", k: 10 },
      { prompt: "fewer than 8 errors", le: 7 },
      { prompt: "between 8 and 15 errors inclusive", lo: 8, hi: 15 },
    ],
    finalAnswer: "(a) 0.1048; (b) 0.0895; (c) 0.7549",
  }),
  poisQ({
    id: "bank-u9-pois-s4-q38",
    difficulty: "challenge",
    lambda: 10,
    stemPrefix: "A restaurant receives an average of 5 online orders every 10 minutes; in 20 minutes the mean is 10.",
    parts: [
      { prompt: "exactly 12 orders arrive in 20 minutes", k: 12 },
    ],
    finalAnswer: "$P=0.0948$",
  }),
  ansQ({
    id: "bank-u9-pois-s4-q39",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Pois}(\\lambda)$ satisfies $P(X=2)=P(X=3)$. Find the value of $\\lambda$.",
    lines: [
      { reasoning: "$\\frac{\\lambda^2}{2}=\\frac{\\lambda^3}{6}\\Rightarrow\\lambda=3$ (rejecting $\\lambda=0$).", working: "\\lambda=3", markCode: "M" },
      { reasoning: "State answer.", working: "3", markCode: "A" },
    ],
    finalAnswer: "$\\lambda=3$",
  }),
  poisQ({
    id: "bank-u9-pois-s4-q40",
    difficulty: "challenge",
    lambda: 21,
    stemPrefix: "A school library receives an average of 7 visitors every 30 minutes; in 90 minutes the mean is 21.",
    parts: [{ prompt: "at least 20 visitors in a 90-minute period", ge: 20 }],
    finalAnswer: "$P=0.6157$",
  }),
  ansQ({
    id: "bank-u9-pois-s4-q41",
    difficulty: "challenge",
    stem: "A manufacturer produces items with an average of 0.04 defects per item batch of 10. A quality inspector examines 50 independent batches. Assuming the number of defective batches follows a Poisson distribution, find the probability that exactly 3 batches contain defects.",
    lines: [
      { reasoning: "P(a batch has ≥1 defect)$=1-e^{-0.04}=0.0392$; mean defective batches $\\mu=50\\times0.0392=1.9605$; model $Y\\sim\\mathrm{Pois}(1.9605)$: $P(Y=3)=\\frac{e^{-1.9605}(1.9605)^3}{6}=0.1768$.", working: "P=0.1768", markCode: "M" },
      { reasoning: "State answer.", working: "0.1768", markCode: "A" },
    ],
    finalAnswer: "$P=0.1768$",
    commonErrors: ["Using $\\lambda=0.04$ directly instead of scaling to the expected number of defective batches."],
  }),
  poisQ({
    id: "bank-u9-pois-s5-q42",
    difficulty: "challenge",
    lambda: 2,
    stemPrefix: "A call centre receives calls at 12 per hour; in 5 minutes the mean is 1, in 10 minutes it is 2, in 20 minutes it is 4.",
    parts: [
      { prompt: "exactly 5 calls arrive in 20 minutes", k: 5 },
    ],
    finalAnswer: "$P=0.1563$",
  }),
  ansQ({
    id: "bank-u9-pois-s5-q43",
    difficulty: "challenge",
    stem: "A call centre receives calls at an average rate of 12 calls per hour. Find the probability that: (a) at least 3 calls arrive in 10 minutes; (b) no calls arrive during a 5-minute interval.",
    lines: [
      { reasoning: "(a) $\\lambda=2$; $P(X\\ge3)=1-P(X\\le2)=1-0.6767=0.3233$.", working: "P=0.3233", markCode: "M", part: "a" },
      { reasoning: "(b) $\\lambda=1$; $P(X=0)=e^{-1}=0.3679$.", working: "P=0.3679", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) 0.3233; (b) 0.3679",
    parts: [
      { label: "a", prompt: "at least 3 calls in 10 minutes", marks: 1 },
      { label: "b", prompt: "no calls in 5 minutes", marks: 1 },
    ],
  }),
  poisQ({
    id: "bank-u9-pois-s5-q44",
    difficulty: "challenge",
    lambda: 2.4,
    stemPrefix: "A factory produces defective products according to a Poisson distribution with mean 2.4 per production batch.",
    parts: [
      { prompt: "exactly 4 defective products", k: 4 },
      { prompt: "at most 2 defective products", le: 2 },
      { prompt: "more than 5 defective products", ge: 6 },
    ],
    finalAnswer: "(a) 0.1254; (b) 0.5697; (c) 0.0959",
  }),
  ansQ({
    id: "bank-u9-pois-s5-q45",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Pois}(\\lambda)$ satisfies $P(X=0)+P(X=1)=0.4060$. Determine $\\lambda$, correct to 3 significant figures.",
    lines: [
      { reasoning: "$e^{-\\lambda}(1+\\lambda)=0.4060$; testing $\\lambda=2$: $e^{-2}(3)=0.4060$ ✓.", working: "\\lambda=2.00", markCode: "M" },
      { reasoning: "State answer.", working: "2.00", markCode: "A" },
    ],
    finalAnswer: "$\\lambda=2.00$",
  }),
  poisQ({
    id: "bank-u9-pois-s5-q46",
    difficulty: "challenge",
    lambda: 6,
    stemPrefix: "A road experiences an average of 1.5 accidents per week; in a 4-week period the mean is 6.",
    parts: [
      { prompt: "exactly 5 accidents occur", k: 5 },
      { prompt: "at least 8 accidents occur", ge: 8 },
      { prompt: "fewer than 3 accidents occur", le: 2 },
    ],
    finalAnswer: "(a) 0.1606; (b) 0.2560; (c) 0.0620",
  }),
  ansQ({
    id: "bank-u9-pois-s5-q47",
    difficulty: "challenge",
    stem: "A website receives visitors at an average rate of 18 visitors per hour. Find the probability that a 10-minute interval contains: (a) exactly 2 visitors; (b) at least 5 visitors; (c) no visitors.",
    lines: [
      { reasoning: "$\\lambda=18\\times\\tfrac{10}{60}=3$: (a) $P(X=2)=\\frac{e^{-3}9}{2}=0.2240$.", working: "P(X=2)=0.2240", markCode: "M", part: "a" },
      { reasoning: "(b) $P(X\\ge5)=1-P(X\\le4)=0.1847$.", working: "P(X\\ge5)=0.1847", markCode: "M", part: "b" },
      { reasoning: "(c) $P(X=0)=e^{-3}=0.0498$.", working: "P(X=0)=0.0498", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.2240; (b) 0.1847; (c) 0.0498",
    parts: [
      { label: "a", prompt: "exactly 2 visitors", marks: 1 },
      { label: "b", prompt: "at least 5 visitors", marks: 1 },
      { label: "c", prompt: "no visitors", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-pois-s5-q48",
    difficulty: "challenge",
    stem: "A random variable $X\\sim\\mathrm{Pois}(\\lambda)$ satisfies $P(X\\le1)=0.1991$. Find $\\lambda$ correct to 3 decimal places, and calculate $P(X\\ge5)$.",
    lines: [
      { reasoning: "$P(X\\le1)=e^{-\\lambda}(1+\\lambda)=0.1991=e^{-3}(4)\\Rightarrow\\lambda=3.000$; $P(X\\ge5)=1-P(X\\le4)=0.1847$.", working: "\\lambda=3.000;\\ P(X\\ge5)=0.1847", markCode: "M" },
      { reasoning: "State answers.", working: "3.000;\\ 0.1847", markCode: "A" },
    ],
    finalAnswer: "$\\lambda=3.000$; $P(X\\ge5)=0.1847$",
  }),
  ansQ({
    id: "bank-u9-pois-s5-q49",
    difficulty: "challenge",
    stem: "A hospital receives emergency patients at an average rate of 6 per hour. During a particular 30-minute period, exactly 5 patients arrive. Find the probability that exactly 2 of these patients arrive during the first 15 minutes and the remaining 3 arrive during the next 15 minutes.",
    lines: [
      { reasoning: "Each 15-minute interval has $\\lambda=1.5$; by independence $P=\\mathrm{Pois}(1.5;2)\\times\\mathrm{Pois}(1.5;3)=0.2510\\times0.1254=0.0315$.", working: "P=0.0315", markCode: "M" },
      { reasoning: "State answer.", working: "0.0315", markCode: "A" },
    ],
    finalAnswer: "$P=0.0315$",
    commonErrors: ["Multiplying probabilities without scaling λ to each 15-minute interval."],
  }),
  poisQ({
    id: "bank-u9-pois-s5-q50",
    difficulty: "challenge",
    lambda: 3,
    stemPrefix: "A manufacturer produces items with an average of 0.03 defective items per unit; a shipment of 100 units has mean $\\lambda=3$.",
    parts: [
      { prompt: "exactly 2 defective items", k: 2 },
      { prompt: "at most 3 defective items", le: 3 },
    ],
    finalAnswer: "(a) 0.2240; (b) 0.6472",
  }),
  ansQ({
    id: "bank-u9-pois-s5-q51",
    difficulty: "challenge",
    stem: "For the shipment in the previous question ($X\\sim\\mathrm{Pois}(3)$): (a) find the smallest integer $k$ such that $P(X\\le k)\\ge0.99$; (b) a call centre receives calls at 8 per hour — find the probability that exactly 4 calls arrive in the first 30 minutes, exactly 6 in the next 45 minutes, and exactly 10 during the entire 75 minutes.",
    lines: [
      { reasoning: "(a) $P(X\\le7)=0.9881$, $P(X\\le8)=0.9962\\Rightarrow k=8$.", working: "k=8", markCode: "M", part: "a" },
      { reasoning: "(b) $\\lambda$ values: 30min→4, 45min→6, 75min→10; $P=\\mathrm{Pois}(4;4)\\times\\mathrm{Pois}(6;6)\\times\\mathrm{Pois}(10;10)=0.1954\\times0.1606\\times0.1251=0.00392$.", working: "P=0.00392", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) k=8; (b) ≈0.00392",
    parts: [
      { label: "a", prompt: "smallest k with P(X≤k)≥0.99", marks: 1 },
      { label: "b", prompt: "call centre probabilities", marks: 1 },
    ],
  }),
];

export const lesson99: Lesson = {
  id: "bank-u9-poisson",
  code: "9-9",
  title: "The Poisson Distribution",
  goal: "I CAN model counts of rare events with X ~ Pois(λ), scale λ to different time intervals, and use E(X)=Var(X)=λ.",
  standards: ["AI.AHL.4.14", "AA.AHL.4.14"],
  vocabulary: [
    {
      term: "Poisson distribution",
      definition: "$X\\sim\\mathrm{Pois}(\\lambda)$ counts events occurring at average rate $\\lambda$ per interval.",
    },
    {
      term: "Rate scaling",
      definition: "If the rate is $r$ per unit time, the mean over $t$ units is $\\lambda=rt$.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-pois-prob",
      title: "Poisson probabilities",
      skill:
        "Identify Poisson scenarios, scale λ to the time interval, and evaluate pmf/cumulative/tail probabilities.",
      lesson: {
        sections: [
          {
            heading: "When is it Poisson?",
            body: "Events occurring independently at a constant average rate — emails, accidents, calls, defects per unit length/time.",
          },
          {
            heading: "Scaling λ",
            body: "Rate $r$ per unit → $\\lambda=rt$ for an interval of length $t$. E.g. 4/hr over 30 min gives $\\lambda=2$.",
          },
        ],
        keyFormulas: [
          {
            name: "Poisson pmf",
            statement: "$P(X=k)=\\dfrac{e^{-\\lambda}\\lambda^k}{k!}$, $\\quad E(X)=\\operatorname{Var}(X)=\\lambda$.",
          },
        ],
        workedExample: {
          problem: "Office gets 4 emails/hour on average; P(exactly 2 in an hour)?",
          solution: "$P(X=2)=\\frac{e^{-4}4^2}{2!}=0.1465$.",
        },
      },
      questions: t14a,
    },
    {
      id: "bank-u9-pois-model",
      title: "Modelling and inverse problems",
      skill:
        "Recover λ from P(X=0) or moment conditions, combine independent Poisson counts, and handle 'unusual' assessments.",
      lesson: {
        sections: [
          {
            heading: "Finding λ",
            body: "$P(X=0)=e^{-\\lambda}$ gives λ directly. Conditions like $P(X\\le1)=e^{-\\lambda}(1+\\lambda)$ are solved numerically/GDC.",
          },
          {
            heading: "Independent intervals",
            body: "Counts in disjoint intervals are independent: multiply the individual Poisson probabilities. Sum of independent Poissons is Poisson with summed λ.",
          },
        ],
        keyFormulas: [
          {
            name: "Zero probability",
            statement: "$P(X=0)=e^{-\\lambda}$; $P(X\\le1)=e^{-\\lambda}(1+\\lambda)$.",
          },
        ],
        workedExample: {
          problem: "$P(X=0)=0.049787$. Find λ.",
          solution: "$e^{-\\lambda}=e^{-3}\\Rightarrow\\lambda=3$.",
        },
      },
      questions: t14b,
    },
  ],
};
