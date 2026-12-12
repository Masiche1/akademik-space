import type { Lesson, Question } from "../../../types.ts";
import { ansQ } from "../unit-9/problib.ts";

/* ================= Unit 11 / T23: Chi-squared goodness of fit ================= */

const t23a: Question[] = [
  ansQ({
    id: "bank-u11-chi-s1-q1",
    difficulty: "easy",
    stem: "A fair die is rolled 120 times with frequencies 18,22,17,23,19,21 for outcomes 1–6. (a) Expected frequency per outcome. (b) Chi-squared statistic.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=\\frac{120}{6}=20$ per outcome.", working: "20 each", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}=\\frac{4+4+9+9+1+1}{20}=\\frac{28}{20}=1.4$.", working: "$\\chi^2=1.4$", markCode: "M", part: "b" },
    ],
    finalAnswer: "Expected 20 each; $\\chi^2=1.4$",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q2",
    difficulty: "easy",
    stem: "90 students choose among Mathematics, Physics, Chemistry with frequencies 40,30,20. (a) Expected frequencies under equal preference. (b) Chi-squared statistic.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=\\frac{90}{3}=30$ each.", working: "30 each", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{100}{30}+0+\\frac{100}{30}=\\frac{200}{30}=6.67$.", working: "$6.67$", markCode: "M", part: "b" },
    ],
    finalAnswer: "Expected 30 each; $\\chi^2\\approx6.67$",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q3",
    difficulty: "easy",
    stem: "A student claims red, blue and green counters occur equally; 150 counters give 45, 55, 50. State $H_0$ and $H_1$ for a GOF test.",
    lines: [
      { reasoning: "$H_0$: colours occur in equal proportions ($p_R=p_B=p_G=\\frac13$); $H_1$: proportions are not all equal.", working: "equal vs not", markCode: "M" },
      { reasoning: "State answer.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "$H_0$: equal proportions; $H_1$: proportions differ",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q4",
    difficulty: "easy",
    stem: "A fair coin is tossed 200 times giving 112 heads, 88 tails. (a) Expected frequencies. (b) Chi-squared statistic.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=100$ each.", working: "100 each", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{144}{100}+\\frac{144}{100}=2.88$.", working: "$2.88$", markCode: "M", part: "b" },
    ],
    finalAnswer: "Expected 100 each; $\\chi^2=2.88$",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q5",
    difficulty: "easy",
    stem: "A restaurant claims four meal options are chosen equally; 160 customers give 35,45,50,30. (a) Expected frequencies. (b) Degrees of freedom.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "df", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=\\frac{160}{4}=40$ each.", working: "40 each", markCode: "M", part: "a" },
      { reasoning: "$df=k-1=3$ (no estimated parameters).", working: "$df=3$", markCode: "M", part: "b" },
    ],
    finalAnswer: "Expected 40 each; $df=3$",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q6",
    difficulty: "easy",
    stem: "A GOF test has five categories. (a) Degrees of freedom. (b) Why one fewer than the number of categories?",
    parts: [
      { label: "a", prompt: "df", marks: 1 },
      { label: "b", prompt: "Why", marks: 1 },
    ],
    lines: [
      { reasoning: "$df=5-1=4$.", working: "$df=4$", markCode: "M", part: "a" },
      { reasoning: "The frequencies must sum to n, so only k−1 are free — the last is determined.", working: "sum constraint", markCode: "M", part: "b" },
    ],
    finalAnswer: "$df=4$; frequencies sum to n so one is dependent",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q7",
    difficulty: "medium",
    stem: "A test gives $\\chi^2=8.4$ with 3 df. (a) Identify the distribution. (b) Critical value at 5%. (c) State the decision rule.",
    parts: [
      { label: "a", prompt: "Distribution", marks: 1 },
      { label: "b", prompt: "Critical value", marks: 1 },
      { label: "c", prompt: "Rule", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\chi^2$ distribution with 3 degrees of freedom.", working: "$\\chi^2_3$", markCode: "M", part: "a" },
      { reasoning: "Critical value $=7.81$.", working: "7.81", markCode: "M", part: "b" },
      { reasoning: "Reject $H_0$ if $\\chi^2>7.81$ (right tail); here 8.4 > 7.81 → reject.", working: "reject", markCode: "M", part: "c" },
    ],
    finalAnswer: "$\\chi^2_3$; critical value 7.81; reject since 8.4 exceeds it",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q8",
    difficulty: "medium",
    stem: "A die rolled 120 times gives $\\chi^2=9.2$. (a) Degrees of freedom. (b) Test fairness at 5%.",
    parts: [
      { label: "a", prompt: "df", marks: 1 },
      { label: "b", prompt: "Test", marks: 1 },
    ],
    lines: [
      { reasoning: "$df=6-1=5$; critical value at 5% is 11.07.", working: "$df=5$", markCode: "M", part: "a" },
      { reasoning: "$9.2<11.07$ — fail to reject; die appears fair.", working: "fair", markCode: "M", part: "b" },
    ],
    finalAnswer: "$df=5$; $\\chi^2=9.2<11.07$ — fail to reject, die consistent with fair",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q9",
    difficulty: "easy",
    stem: "Explain: (a) observed frequency, (b) expected frequency, (c) chi-squared statistic, (d) degrees of freedom.",
    lines: [
      { reasoning: "Observed: actual count in a category. Expected: count predicted by $H_0$. Statistic: $\\sum\\frac{(O-E)^2}{E}$ — total discrepancy. df: independent categories = k−1 minus estimated parameters.", working: "four terms", markCode: "M" },
      { reasoning: "State definitions.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "O = actual count; E = model-predicted count; $\\chi^2$ = summed squared discrepancies; df = free categories",
  }),
  ansQ({
    id: "bank-u11-chi-s1-q10",
    difficulty: "medium",
    stem: "A GOF test gives p-value 0.018. (a) Conclusion at 5%. (b) At 1%. (c) Interpret the p-value.",
    parts: [
      { label: "a", prompt: "5%", marks: 1 },
      { label: "b", prompt: "1%", marks: 1 },
      { label: "c", prompt: "Interpretation", marks: 1 },
    ],
    lines: [
      { reasoning: "$0.018<0.05$ — reject $H_0$.", working: "reject", markCode: "M", part: "a" },
      { reasoning: "$0.018>0.01$ — fail to reject at 1%.", working: "fail", markCode: "M", part: "b" },
      { reasoning: "p = probability, if $H_0$'s distribution is correct, of a $\\chi^2$ at least this large — evidence against the model.", working: "definition", markCode: "M", part: "c" },
    ],
    finalAnswer: "Reject at 5%, not at 1%; p = probability of discrepancy this large if model correct",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q1",
    difficulty: "medium",
    stem: "Four colours claimed equally produced; sample of 200 gives 42,58,45,55. (a) Expected. (b) Statistic. (c) df. (d) Test at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "df", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=50$ each.", working: "50 each", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{64+64+25+25}{50}=\\frac{178}{50}=3.56$.", working: "$3.56$", markCode: "M", part: "b" },
      { reasoning: "$df=3$.", working: "$df=3$", markCode: "M", part: "c" },
      { reasoning: "$3.56<7.81$ — fail to reject; equal production consistent with data.", working: "fail", markCode: "M", part: "d" },
    ],
    finalAnswer: "Expected 50 each; $\\chi^2=3.56$, df 3; fail to reject — colours consistent with equal",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q2",
    difficulty: "medium",
    stem: "Students arrive equally across four intervals; sample of 160 gives 25,50,60,25. Test uniformity at 5%.",
    lines: [
      { reasoning: "$E=40$ each; $\\chi^2=\\frac{225+100+400+225}{40}=\\frac{950}{40}=23.75$; df 3, critical 7.81.", working: "$\\chi^2=23.75$", markCode: "M" },
      { reasoning: "$23.75>7.81$ (p $\\approx0.00003$) — reject; arrivals are NOT uniform.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=23.75$, df 3 — reject $H_0$; arrivals not uniform",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q3",
    difficulty: "medium",
    stem: "Customers prefer payment methods in ratio 5:3:2; sample of 200 gives 110,54,36. (a) Expected frequencies. (b) Statistic. (c) Test claim at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Expected: $\\frac{5}{10}(200)=100$, $60$, $40$.", working: "100, 60, 40", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{100}{100}+\\frac{36}{60}+\\frac{16}{40}=1+0.6+0.4=2.0$.", working: "$2.0$", markCode: "M", part: "b" },
      { reasoning: "df 2, critical 5.99; $2.0<5.99$ — fail to reject; ratio consistent.", working: "fail", markCode: "M", part: "c" },
    ],
    finalAnswer: "Expected 100,60,40; $\\chi^2=2.0$, df 2 — fail to reject; ratio 5:3:2 consistent",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q4",
    difficulty: "medium",
    stem: "Offspring predicted in ratio 1:2:1; 160 offspring give 35,90,35. Test consistency with the ratio at 5%.",
    lines: [
      { reasoning: "Expected: 40,80,40; $\\chi^2=\\frac{25}{40}+\\frac{100}{80}+\\frac{25}{40}=0.625+1.25+0.625=2.5$; df 2.", working: "$\\chi^2=2.5$", markCode: "M" },
      { reasoning: "$2.5<5.99$ — fail to reject; data consistent with 1:2:1.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=2.5$, df 2 — fail to reject; consistent with ratio 1:2:1",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q5",
    difficulty: "medium",
    stem: "Supermarket visits across 7 days, 350 customers: 40,45,50,42,48,75,50. (a) Expected. (b) Statistic. (c) Test at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=50$ each day.", working: "50 each", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{100+25+0+64+4+625+0}{50}=\\frac{818}{50}=16.36$.", working: "$16.36$", markCode: "M", part: "b" },
      { reasoning: "df 6, critical 12.59; $16.36>12.59$ (p $\\approx0.012$) — reject; days not equal.", working: "reject", markCode: "M", part: "c" },
    ],
    finalAnswer: "Expected 50 each; $\\chi^2=16.36$, df 6 — reject; visits not equally distributed",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q6",
    difficulty: "medium",
    stem: "240 students prefer resources with frequencies 60,72,84,24 (textbooks, videos, quizzes, notes). Test equal preference at 1%.",
    lines: [
      { reasoning: "$E=60$ each; $\\chi^2=0+\\frac{144}{60}+\\frac{576}{60}+\\frac{1296}{60}=0+2.4+9.6+21.6=33.6$; df 3, critical 11.34.", working: "$\\chi^2=33.6$", markCode: "M" },
      { reasoning: "$33.6>11.34$ — reject even at 1%; preferences are NOT equal.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=33.6$, df 3 — reject at 1%; resources not equally preferred",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q7",
    difficulty: "medium",
    stem: "Claimed proportions cash/debit/mobile = 0.2/0.3/0.5; sample of 300 gives 48,102,150. Test at 5%.",
    lines: [
      { reasoning: "Expected 60,90,150; $\\chi^2=\\frac{144}{60}+\\frac{144}{90}+0=2.4+1.6=4.0$; df 2.", working: "$\\chi^2=4.0$", markCode: "M" },
      { reasoning: "$4.0<5.99$ — fail to reject; claimed proportions consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=4.0$, df 2 — fail to reject; proportions consistent with claim",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q8",
    difficulty: "medium",
    stem: "A GOF test has 5 categories and statistic 11.1. (a) df. (b) p-value. (c) Conclusion at 5%.",
    parts: [
      { label: "a", prompt: "df", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "Conclusion", marks: 1 },
    ],
    lines: [
      { reasoning: "$df=4$.", working: "$df=4$", markCode: "M", part: "a" },
      { reasoning: "p $=0.0255$.", working: "0.0255", markCode: "M", part: "b" },
      { reasoning: "$0.0255<0.05$ — reject $H_0$ at 5%.", working: "reject", markCode: "M", part: "c" },
    ],
    finalAnswer: "df 4; p $\\approx0.0255$ — reject at 5%",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q9",
    difficulty: "medium",
    stem: "A statistic of 14.8 is obtained with 4 df. (a) Critical value at 1%. (b) Reject? (c) Meaning of the decision.",
    parts: [
      { label: "a", prompt: "Critical value", marks: 1 },
      { label: "b", prompt: "Reject?", marks: 1 },
      { label: "c", prompt: "Meaning", marks: 1 },
    ],
    lines: [
      { reasoning: "Critical value $=13.28$.", working: "13.28", markCode: "M", part: "a" },
      { reasoning: "$14.8>13.28$ — reject $H_0$ at 1%.", working: "reject", markCode: "M", part: "b" },
      { reasoning: "The observed distribution is very unlikely under $H_0$ — strong evidence the model is wrong.", working: "meaning", markCode: "M", part: "c" },
    ],
    finalAnswer: "Critical value 13.28; 14.8 exceeds it — reject; strong evidence against the model",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q10",
    difficulty: "medium",
    stem: "A fair 4-outcome spinner is spun 240 times giving 48,72,60,60. (a) Expected. (b) Statistic. (c) p-value. (d) Is the spinner fair?",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
      { label: "d", prompt: "Fair?", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=60$ each.", working: "60 each", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{144+144+0+0}{60}=\\frac{288}{60}=4.8$.", working: "$4.8$", markCode: "M", part: "b" },
      { reasoning: "p $=0.187$ (df 3).", working: "0.187", markCode: "M", part: "c" },
      { reasoning: "Fail to reject — spinner consistent with fair.", working: "fair", markCode: "M", part: "d" },
    ],
    finalAnswer: "$\\chi^2=4.8$, p $\\approx0.187$ — fail to reject; spinner consistent with fair",
  }),
];

const t23b: Question[] = [
  ansQ({
    id: "bank-u11-chi-s2-q11",
    difficulty: "medium",
    stem: "Spinner sections predicted in ratio 9:3:3:1; 180 spins give 90,35,40,15. (a) Expected frequencies. (b) Statistic. (c) Test at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Ratio total 16: $E=81,27,27,9$.", working: "81, 27, 27, 9", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{81}{81}+\\frac{64}{27}+\\frac{169}{27}+\\frac{36}{9}=1+2.37+6.26+4=13.63$.", working: "$13.63$", markCode: "M", part: "b" },
      { reasoning: "df 3, critical 7.81; $13.63>7.81$ (p $\\approx0.0035$) — reject; ratio inconsistent.", working: "reject", markCode: "M", part: "c" },
    ],
    finalAnswer: "Expected 81,27,27,9; $\\chi^2\\approx13.63$, df 3 — reject; ratio 9:3:3:1 inconsistent",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q12",
    difficulty: "medium",
    stem: "Claimed proportions 0.1,0.2,0.3,0.4; sample of 500 gives 45,110,165,180. Test the claim at 5%.",
    lines: [
      { reasoning: "Expected 50,100,150,200; $\\chi^2=\\frac{25}{50}+\\frac{100}{100}+\\frac{225}{150}+\\frac{400}{200}=0.5+1+1.5+2=5.0$; df 3.", working: "$\\chi^2=5.0$", markCode: "M" },
      { reasoning: "$5.0<7.81$ — fail to reject; proportions consistent with claim.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=5.0$, df 3 — fail to reject; proportions consistent with claim",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q13",
    difficulty: "hard",
    stem: "Daily event counts over 200 days are claimed Poisson with mean 2, in categories 0,1,2,3,≥4: observed 28,55,62,35,20. Test the Poisson model at 5%.",
    lines: [
      { reasoning: "$P(X=k)=\\frac{2^k e^{-2}}{k!}$: probabilities 0.1353, 0.2707, 0.2707, 0.1804, 0.1429 → expected 27.1, 54.1, 54.1, 36.1, 28.6.", working: "expected listed", markCode: "M" },
      { reasoning: "$\\chi^2\\approx3.80$, df $=5-1=4$ (λ known); critical 9.49 — fail to reject; Poisson(2) consistent.", working: "fail", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2\\approx3.80$, df 4 — fail to reject; counts consistent with Poisson(2)",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q14",
    difficulty: "hard",
    stem: "Measurement intervals (<17, 17–20, 20–23, >23) for a N(20,3²) variable give counts 35,70,65,30 in 200 trials. Test the normal model at 5%.",
    lines: [
      { reasoning: "Probabilities 0.1587, 0.3413, 0.3413, 0.1587 → expected 31.7, 68.3, 68.3, 31.7; $\\chi^2=\\frac{10.9+2.8+10.9+2.9}{1}\\approx0.63$.", working: "$\\chi^2\\approx0.63$", markCode: "M" },
      { reasoning: "df 3, critical 7.81 — fail to reject; normal model consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2\\approx0.63$, df 3 — fail to reject; data consistent with N(20, 9)",
  }),
  ansQ({
    id: "bank-u11-chi-s2-q15",
    difficulty: "medium",
    stem: "Three outcomes claimed in proportions 0.25, 0.5, 0.25; sample of 400 gives 85, 230, 85. Test at 5%.",
    lines: [
      { reasoning: "Expected 100, 200, 100; $\\chi^2=\\frac{225}{100}+\\frac{900}{200}+\\frac{225}{100}=2.25+4.5+2.25=9.0$; df 2, critical 5.99.", working: "$\\chi^2=9.0$", markCode: "M" },
      { reasoning: "$9.0>5.99$ (p $\\approx0.011$) — reject; proportions inconsistent.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=9.0$, df 2 — reject $H_0$; proportions inconsistent with 0.25:0.5:0.25",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q1",
    difficulty: "hard",
    stem: "A die is rolled 300 times giving 35,42,48,55,60,60. (a) Test fairness at 5%. (b) At 1%.",
    parts: [
      { label: "a", prompt: "5% test", marks: 1 },
      { label: "b", prompt: "1% test", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=50$ each; $\\chi^2=\\frac{225+64+4+25+100+100}{50}=\\frac{518}{50}=10.36$; df 5.", working: "$\\chi^2=10.36$", markCode: "M", part: "a" },
      { reasoning: "At 5%: $10.36<11.07$ — fail to reject. At 1% (crit 15.09): fail to reject; die consistent with fair.", working: "fail both", markCode: "M", part: "b" },
    ],
    finalAnswer: "$\\chi^2=10.36$, df 5 — fail to reject at 5% and 1%; die consistent with fair",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q2",
    difficulty: "hard",
    stem: "Claimed proportions 0.4, 0.35, 0.25; sample of 450 gives 180, 150, 120. Test at 5%.",
    lines: [
      { reasoning: "Expected 180, 157.5, 112.5; $\\chi^2=0+\\frac{56.25}{157.5}+\\frac{56.25}{112.5}=0.357+0.5=0.857$; df 2.", working: "$\\chi^2\\approx0.857$", markCode: "M" },
      { reasoning: "$0.857<5.99$ — fail to reject; proportions consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2\\approx0.857$, df 2 — fail to reject; proportions consistent",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q3",
    difficulty: "hard",
    stem: "Claimed proportions 0.1, 0.2, 0.3, 0.4; sample of 1000 gives 80, 210, 310, 400. Test at 5%.",
    lines: [
      { reasoning: "Expected 100, 200, 300, 400; $\\chi^2=\\frac{400}{100}+\\frac{100}{200}+\\frac{100}{300}+0=4+0.5+0.333=4.83$; df 3.", working: "$\\chi^2\\approx4.83$", markCode: "M" },
      { reasoning: "$4.83<7.81$ — fail to reject; proportions consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2\\approx4.83$, df 3 — fail to reject; proportions consistent",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q4",
    difficulty: "hard",
    stem: "X ~ Binomial(3, 0.5) predicts probabilities 1:3:3:1; sample of 400 gives 48,145,155,52. Test the binomial model at 5%.",
    lines: [
      { reasoning: "Expected 50,150,150,50; $\\chi^2=\\frac{4}{50}+\\frac{25}{150}+\\frac{25}{150}+\\frac{4}{50}=0.08+0.167+0.167+0.08=0.493$; df 3.", working: "$\\chi^2\\approx0.493$", markCode: "M" },
      { reasoning: "$0.493<7.81$ — fail to reject; Bin(3,0.5) consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2\\approx0.493$, df 3 — fail to reject; binomial model consistent",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q5",
    difficulty: "medium",
    stem: "In a GOF test with k categories, (a) what is the df if no parameters are estimated? (b) If one parameter (e.g. Poisson λ) is estimated from the data? (c) Why?",
    parts: [
      { label: "a", prompt: "No estimation", marks: 1 },
      { label: "b", prompt: "One estimated", marks: 1 },
      { label: "c", prompt: "Why", marks: 1 },
    ],
    lines: [
      { reasoning: "$df=k-1$.", working: "$k-1$", markCode: "M", part: "a" },
      { reasoning: "$df=k-1-p=k-2$.", working: "$k-2$", markCode: "M", part: "b" },
      { reasoning: "Each estimated parameter adds a constraint fitted to the data, reducing the degrees of freedom by one.", working: "constraint", markCode: "M", part: "c" },
    ],
    finalAnswer: "$k-1$; $k-2$; each estimated parameter consumes one degree of freedom",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q6",
    difficulty: "hard",
    stem: "Daily counts over 300 days fit categories 0,1,2,3,≥4 with Poisson mean 1.5: observed 65,110,75,35,15. (a) Expected frequencies. (b) Statistic. (c) Test at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Probabilities 0.2231, 0.3347, 0.2510, 0.1255, 0.0657 → expected 66.9, 100.4, 75.3, 37.7, 19.7.", working: "expected listed", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{3.6+92}{100.4}+\\frac{0.1}{75.3}+\\frac{7.3}{37.7}+\\frac{22}{19.7}\\approx2.28$.", working: "$2.28$", markCode: "M", part: "b" },
      { reasoning: "df 4 (λ given), critical 9.49 — fail to reject; Poisson(1.5) consistent.", working: "consistent", markCode: "M", part: "c" },
    ],
    finalAnswer: "Expected ≈66.9,100.4,75.3,37.7,19.7; $\\chi^2\\approx2.28$, df 4 — fail to reject",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q7",
    difficulty: "hard",
    stem: "Waiting times in intervals 0–2, 2–5, 5–10, ≥10 minutes follow Exp(mean 5) with counts 65,58,48,29 in 200. Test the exponential model at 5%.",
    lines: [
      { reasoning: "$F(t)=1-e^{-t/5}$: probabilities 0.3297, 0.3024, 0.2325, 0.1353 → expected 65.9, 60.5, 46.5, 27.1; $\\chi^2\\approx0.30$.", working: "$\\chi^2\\approx0.30$", markCode: "M" },
      { reasoning: "df 3, critical 7.81 — fail to reject; exponential fit consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2\\approx0.30$, df 3 — fail to reject; exponential model consistent",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q8",
    difficulty: "hard",
    stem: "A discrete variable has $P(X=x)=\\frac{x}{21}$ for x=1..6; 420 observations give 18,35,54,70,105,138. (a) Expected frequencies. (b) Statistic. (c) Test at 1%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Expected: $\\frac{x}{21}\\cdot420=20x$: 20, 40, 60, 80, 100, 120.", working: "20..120", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{4}{20}+\\frac{25}{40}+\\frac{36}{60}+\\frac{100}{80}+\\frac{25}{100}+\\frac{324}{120}=0.2+0.625+0.6+1.25+0.25+2.7=5.625$.", working: "$5.625$", markCode: "M", part: "b" },
      { reasoning: "df 5, critical at 1% = 15.09; $5.625<15.09$ — fail to reject.", working: "fail", markCode: "M", part: "c" },
    ],
    finalAnswer: "Expected 20,40,60,80,100,120; $\\chi^2=5.625$, df 5 — fail to reject at 1%",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q9",
    difficulty: "hard",
    stem: "Test scores in intervals <48, 48–60, 60–72, >72 for a N(60,12²) variable give 95,160,155,90 in 500. Test the normal model at 5%.",
    lines: [
      { reasoning: "Probabilities 0.1587, 0.3413, 0.3413, 0.1587 → expected 79.4, 170.7, 170.7, 79.4; $\\chi^2\\approx6.64$.", working: "$\\chi^2\\approx6.64$", markCode: "M" },
      { reasoning: "df 3, critical 7.81 — fail to reject (p $\\approx0.084$); normal model consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2\\approx6.64$, df 3 — fail to reject at 5%; consistent with N(60, 144)",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q10",
    difficulty: "hard",
    stem: "Three groups claimed in ratio 2:5:3; sample of 600 gives 100, 330, 170. (a) Expected frequencies. (b) Statistic. (c) Test at 1%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Expected 120, 300, 180.", working: "120, 300, 180", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{400}{120}+\\frac{900}{300}+\\frac{100}{180}=3.33+3+0.56=6.89$.", working: "$6.89$", markCode: "M", part: "b" },
      { reasoning: "df 2, critical at 1% = 9.21; $6.89<9.21$ — fail to reject at 1% (though it would reject at 5%).", working: "fail", markCode: "M", part: "c" },
    ],
    finalAnswer: "Expected 120,300,180; $\\chi^2\\approx6.89$, df 2 — fail to reject at 1%",
  }),
];

const t23c: Question[] = [
  ansQ({
    id: "bank-u11-chi-s3-q11",
    difficulty: "hard",
    stem: "A variable is claimed Binomial(4, p) with p unknown; 500 trials give success counts 0,1,2,3,4 as 40,135,190,110,25. (a) Estimate p. (b) Expected frequencies. (c) Statistic and df. (d) Test at 5%.",
    parts: [
      { label: "a", prompt: "Estimate p", marks: 1 },
      { label: "b", prompt: "Expected", marks: 1 },
      { label: "c", prompt: "Statistic & df", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Mean successes per trial: $\\hat p=\\frac{0(40)+1(135)+2(190)+3(110)+4(25)}{4(500)}=\\frac{945}{2000}\\approx0.4725$.", working: "$\\hat p\\approx0.4725$", markCode: "M", part: "a" },
      { reasoning: "Binomial probabilities ≈0.0774, 0.2774, 0.3727, 0.2226, 0.0499 → expected ≈38.7, 138.7, 186.4, 111.3, 24.9.", working: "expected listed", markCode: "M", part: "b" },
      { reasoning: "$\\chi^2\\approx0.23$; $df=5-1-1=3$ (one parameter estimated).", working: "$\\chi^2=0.23$, df 3", markCode: "M", part: "c" },
      { reasoning: "$0.23<7.81$ — fail to reject; binomial model consistent.", working: "consistent", markCode: "M", part: "d" },
    ],
    finalAnswer: "$\\hat p\\approx0.4725$; $\\chi^2\\approx0.23$, df 3 — fail to reject; binomial model consistent",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q12",
    difficulty: "hard",
    stem: "Five categories have claimed proportions 0.3, 0.25, 0.2, 0.15, 0.1; sample of 500 gives 145,115,95,90,55. (a) Expected frequencies. (b) Statistic. (c) Largest contribution and its category. (d) Test at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "Largest", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Expected 150, 125, 100, 75, 50.", working: "150,125,100,75,50", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{25}{150}+\\frac{100}{125}+\\frac{25}{100}+\\frac{225}{75}+\\frac{25}{50}=0.167+0.8+0.25+3+0.5=4.72$.", working: "$4.72$", markCode: "M", part: "b" },
      { reasoning: "Largest contribution is 3.0 from category 4 (90 vs 75).", working: "cat 4", markCode: "M", part: "c" },
      { reasoning: "df 4, critical 9.49; $4.72<9.49$ — fail to reject.", working: "fail", markCode: "M", part: "d" },
    ],
    finalAnswer: "Expected 150,125,100,75,50; $\\chi^2=4.72$, df 4 — fail to reject; largest contribution from category 4",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q13",
    difficulty: "hard",
    stem: "Counts over 250 trials in categories 0,1,2,3,≥4 are 20,55,75,60,40, claimed Poisson with mean 2.4. (a) Expected frequencies. (b) Statistic. (c) df. (d) Test at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "df", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "$P(X=k)=\\frac{2.4^k e^{-2.4}}{k!}$: probabilities 0.0907, 0.2177, 0.2613, 0.2090, 0.2213 → expected ≈22.7, 54.4, 65.3, 52.3, 55.3.", working: "expected listed", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{7.3+0.36+94}{65.3}+\\frac{59}{52.3}+\\frac{234}{55.3}\\approx7.15$.", working: "$7.15$", markCode: "M", part: "b" },
      { reasoning: "$df=5-1=4$ (λ given).", working: "df 4", markCode: "M", part: "c" },
      { reasoning: "$7.15<9.49$ — fail to reject; Poisson(2.4) consistent.", working: "consistent", markCode: "M", part: "d" },
    ],
    finalAnswer: "Expected ≈22.7,54.4,65.3,52.3,55.3; $\\chi^2\\approx7.15$, df 4 — fail to reject",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q14",
    difficulty: "hard",
    stem: "A GOF statistic of 9.0 has contributions 0.8, 2.4, 0.5, 4.1, 1.2 and df 4. (a) Verify the statistic. (b) p-value. (c) Conclusion at 5% and 10%.",
    parts: [
      { label: "a", prompt: "Verify", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "Conclusions", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\chi^2=0.8+2.4+0.5+4.1+1.2=9.0$ — consistent.", working: "9.0", markCode: "M", part: "a" },
      { reasoning: "p $=0.061$.", working: "0.061", markCode: "M", part: "b" },
      { reasoning: "$0.061>0.05$ — fail to reject at 5%; $0.061<0.10$ — reject at 10%.", working: "5% fail, 10% reject", markCode: "M", part: "c" },
    ],
    finalAnswer: "Stat 9.0; p $\\approx0.061$ — fail to reject at 5%, reject at 10%",
  }),
  ansQ({
    id: "bank-u11-chi-s3-q15",
    difficulty: "hard",
    stem: "A GOF test gives $\\chi^2=12.6$ with df 5. (a) Critical values at 5% and 1%. (b) Decision at each level. (c) p-value.",
    parts: [
      { label: "a", prompt: "Critical values", marks: 1 },
      { label: "b", prompt: "Decisions", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
    ],
    lines: [
      { reasoning: "Critical values: 11.07 (5%), 15.09 (1%).", working: "11.07, 15.09", markCode: "M", part: "a" },
      { reasoning: "$12.6>11.07$ — reject at 5%; $12.6<15.09$ — fail to reject at 1%.", working: "reject/fail", markCode: "M", part: "b" },
      { reasoning: "p $\\approx0.027$.", working: "0.027", markCode: "M", part: "c" },
    ],
    finalAnswer: "Reject at 5%, fail at 1%; p $\\approx0.027$",
  }),
  ansQ({
    id: "bank-u11-chi-s4-q1",
    difficulty: "hard",
    stem: "Counts 0,1,2,3,≥4 over 300 trials are 45,90,85,50,30 and the mean is estimated from the data. (a) Estimate λ (using midpoints). (b) Expected frequencies. (c) Statistic and df. (d) Test at 5%.",
    parts: [
      { label: "a", prompt: "Estimate λ", marks: 1 },
      { label: "b", prompt: "Expected", marks: 1 },
      { label: "c", prompt: "Statistic & df", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\hat\\lambda\\approx\\frac{0(45)+1(90)+2(85)+3(50)+5(30)}{300}=\\frac{560}{300}\\approx1.87$.", working: "$\\hat\\lambda\\approx1.87$", markCode: "M", part: "a" },
      { reasoning: "Poisson(1.87) probabilities ≈0.1546, 0.2887, 0.2697, 0.1681, 0.1189 → expected ≈46.4, 86.6, 80.8, 50.3, 35.9.", working: "expected listed", markCode: "M", part: "b" },
      { reasoning: "$\\chi^2\\approx1.36$; $df=5-1-1=3$ (λ estimated).", working: "$1.36$, df 3", markCode: "M", part: "c" },
      { reasoning: "$1.36<7.81$ — fail to reject; Poisson model consistent.", working: "consistent", markCode: "M", part: "d" },
    ],
    finalAnswer: "$\\hat\\lambda\\approx1.87$; $\\chi^2\\approx1.36$, df 3 — fail to reject",
  }),
  ansQ({
    id: "bank-u11-chi-s4-q2",
    difficulty: "hard",
    stem: "A normal model with both parameters estimated predicts proportions 0.1, 0.2, 0.4, 0.2, 0.1 across five intervals; 400 observations give 45,95,125,90,45. (a) Expected. (b) Statistic. (c) df. (d) Test at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "df", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Expected: 40, 80, 160, 80, 40.", working: "40,80,160,80,40", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{25}{40}+\\frac{225}{80}+\\frac{1225}{160}+\\frac{100}{80}+\\frac{25}{40}=0.625+2.8125+7.656+1.25+0.625=12.97$.", working: "$12.97$", markCode: "M", part: "b" },
      { reasoning: "$df=5-1-2=2$ (mean and variance both estimated).", working: "df 2", markCode: "M", part: "c" },
      { reasoning: "df 2, critical 5.99; $12.97>5.99$ (p $\\approx0.0015$) — reject; normal fit poor.", working: "reject", markCode: "M", part: "d" },
    ],
    finalAnswer: "Expected 40,80,160,80,40; $\\chi^2\\approx12.97$, df 2 — reject at 5%; normal model rejected",
  }),
  ansQ({
    id: "bank-u11-chi-s4-q3",
    difficulty: "hard",
    stem: "Four categories claimed equally likely; sample of 800 gives 175, 210, 205, 210. Test uniformity at 5%.",
    lines: [
      { reasoning: "Expected 200 each; $\\chi^2=\\frac{625+100+25+100}{200}=\\frac{850}{200}=4.25$; df 3.", working: "$\\chi^2=4.25$", markCode: "M" },
      { reasoning: "$4.25<7.81$ — fail to reject; equal likelihood consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=4.25$, df 3 — fail to reject; categories consistent with equal",
  }),
  ansQ({
    id: "bank-u11-chi-s4-q4",
    difficulty: "hard",
    stem: "Successes per trial ~ Binomial(5, 0.1): 1000 trials give counts 0,1,2,≥3 of 580,320,85,15. Test at 1%.",
    lines: [
      { reasoning: "Probabilities 0.5905, 0.3281, 0.0729, 0.0086 → expected ≈590.5, 328.1, 72.9, 8.6; $\\chi^2=\\frac{110.25}{590.5}+\\frac{65.6}{328.1}+\\frac{146.4}{72.9}+\\frac{40.96}{8.6}\\approx7.24$.", working: "$\\chi^2\\approx7.24$", markCode: "M" },
      { reasoning: "df 3, critical 11.34; $7.24<11.34$ — fail to reject at 1%; binomial model consistent.", working: "consistent", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2\\approx7.24$, df 3 — fail to reject at 1%; Bin(5,0.1) consistent",
  }),
  ansQ({
    id: "bank-u11-chi-s4-q5",
    difficulty: "hard",
    stem: "Two competing models predict proportions for categories with observed 70,130,140,60 in 400 trials. Model A expects 80,120,120,80; model B expects 60,140,140,60. (a) Statistic for each. (b) Test each at 5%. (c) Which model is preferred?",
    parts: [
      { label: "a", prompt: "Statistics", marks: 1 },
      { label: "b", prompt: "Tests", marks: 1 },
      { label: "c", prompt: "Preferred", marks: 1 },
    ],
    lines: [
      { reasoning: "A: $\\chi^2=\\frac{100}{80}+\\frac{100}{120}+\\frac{400}{120}+\\frac{400}{80}=1.25+0.833+3.333+5=10.42$; B: $\\chi^2=\\frac{100}{60}+\\frac{100}{140}+0+0=1.667+0.714=2.38$.", working: "10.42, 2.38", markCode: "M", part: "a" },
      { reasoning: "Both df 3 (crit 7.81): A rejects (p $\\approx0.015$), B fails (p $\\approx0.50$).", working: "A reject, B fail", markCode: "M", part: "b" },
      { reasoning: "Model B is preferred — it is consistent with the data while A is rejected.", working: "model B", markCode: "M", part: "c" },
    ],
    finalAnswer: "A: $\\chi^2=10.42$ rejected; B: $\\chi^2=2.38$ not rejected — prefer model B",
  }),
  ansQ({
    id: "bank-u11-chi-s4-q6",
    difficulty: "hard",
    stem: "A fair 4-section spinner is spun 1000 times giving 220, 260, 240, 280. (a) Statistic and df. (b) Decision at 5%. (c) At 1%.",
    parts: [
      { label: "a", prompt: "Statistic & df", marks: 1 },
      { label: "b", prompt: "5%", marks: 1 },
      { label: "c", prompt: "1%", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=250$ each; $\\chi^2=\\frac{900+100+100+900}{250}=\\frac{2000}{250}=8.0$; df 3.", working: "$\\chi^2=8.0$", markCode: "M", part: "a" },
      { reasoning: "$8.0>7.81$ — reject at 5% (p $\\approx0.046$).", working: "reject", markCode: "M", part: "b" },
      { reasoning: "$8.0<11.34$ — fail to reject at 1%; evidence is borderline.", working: "fail", markCode: "M", part: "c" },
    ],
    finalAnswer: "$\\chi^2=8.0$, df 3 — reject at 5%, fail at 1%; borderline evidence against fair spinner",
  }),
  ansQ({
    id: "bank-u11-chi-s4-q7",
    difficulty: "medium",
    stem: "Observed 35,65,110,95,45 across five categories with expected 40,60,100,100,50 (n=300). (a) Verify df. (b) Statistic. (c) p-value. (d) Conclusion.",
    parts: [
      { label: "a", prompt: "df", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
      { label: "d", prompt: "Conclusion", marks: 1 },
    ],
    lines: [
      { reasoning: "$df=5-1=4$.", working: "df 4", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2=\\frac{25}{40}+\\frac{25}{60}+\\frac{100}{100}+\\frac{25}{100}+\\frac{25}{50}=0.625+0.417+1+0.25+0.5=2.79$.", working: "$2.79$", markCode: "M", part: "b" },
      { reasoning: "p $\\approx0.593$.", working: "0.593", markCode: "M", part: "c" },
      { reasoning: "Fail to reject — data consistent with expected distribution.", working: "consistent", markCode: "M", part: "d" },
    ],
    finalAnswer: "df 4; $\\chi^2=2.79$, p $\\approx0.593$ — fail to reject; consistent",
  }),
  ansQ({
    id: "bank-u11-chi-s4-q8",
    difficulty: "hard",
    stem: "Counts 0,1,2,3,≥4 over 300 trials are 30,75,90,65,40 with Poisson mean estimated as 2.0. (a) Expected frequencies. (b) Statistic. (c) df. (d) Test at 5%.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Statistic", marks: 1 },
      { label: "c", prompt: "df", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Probabilities 0.1353, 0.2707, 0.2707, 0.1804, 0.1613 → expected ≈40.6, 81.2, 81.2, 54.1, 48.4. (Using λ=2.1: ≈36.7, 77.2, 81.0, 56.7, 48.4.)", working: "expected listed", markCode: "M", part: "a" },
      { reasoning: "$\\chi^2\\approx4.97$.", working: "$4.97$", markCode: "M", part: "b" },
      { reasoning: "$df=5-1-1=3$ (λ estimated).", working: "df 3", markCode: "M", part: "c" },
      { reasoning: "$4.97<7.81$ — fail to reject; Poisson model consistent.", working: "consistent", markCode: "M", part: "d" },
    ],
    finalAnswer: "Expected ≈36.7,77.2,81.0,56.7,48.4; $\\chi^2\\approx4.97$, df 3 — fail to reject",
  }),
  ansQ({
    id: "bank-u11-chi-s5-q1",
    difficulty: "hard",
    stem: "Four GOF tests report ($\\chi^2$, df): A(5.2, 3), B(8.9, 4), C(13.1, 5), D(6.7, 2). (a) Approximate p-values. (b) Which reject $H_0$ at 5%? (c) Which model is most compatible with data?",
    parts: [
      { label: "a", prompt: "p-values", marks: 1 },
      { label: "b", prompt: "Rejections", marks: 1 },
      { label: "c", prompt: "Most compatible", marks: 1 },
    ],
    lines: [
      { reasoning: "p-values: A $\\approx0.158$, B $\\approx0.064$, C $\\approx0.023$, D $\\approx0.035$.", working: "0.158, 0.064, 0.023, 0.035", markCode: "M", part: "a" },
      { reasoning: "C and D have p < 0.05 — reject; A and B do not.", working: "C, D", markCode: "M", part: "b" },
      { reasoning: "Model A — largest p-value means the observed discrepancy is most typical under its model.", working: "model A", markCode: "M", part: "c" },
    ],
    finalAnswer: "p: 0.158, 0.064, 0.023, 0.035; C and D reject at 5%; model A most compatible",
  }),
  ansQ({
    id: "bank-u11-chi-s5-q2",
    difficulty: "hard",
    stem: "Household expenditure proportions claimed 0.35, 0.25, 0.15, 0.1, 0.15; 1000 households give 390, 220, 130, 110, 150. (a) Statistic and df. (b) p-value. (c) Decision at 1% and 5%. (d) Category with largest contribution.",
    parts: [
      { label: "a", prompt: "Statistic & df", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "Decisions", marks: 1 },
      { label: "d", prompt: "Largest", marks: 1 },
    ],
    lines: [
      { reasoning: "Expected 350, 250, 150, 100, 150; $\\chi^2=\\frac{1600}{350}+\\frac{900}{250}+\\frac{400}{150}+\\frac{100}{100}+0=4.57+3.6+2.67+1=11.84$; df 4.", working: "$11.84$, df 4", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.019$.", working: "0.019", markCode: "M", part: "b" },
      { reasoning: "Reject at 5%; fail to reject at 1% (11.84 < 13.28).", working: "5% reject, 1% fail", markCode: "M", part: "c" },
      { reasoning: "Largest contribution 4.57 from category 1 (390 vs 350).", working: "cat 1", markCode: "M", part: "d" },
    ],
    finalAnswer: "$\\chi^2=11.84$, df 4, p $\\approx0.019$ — reject at 5%, not 1%; largest contribution category 1",
  }),
];

export const lesson113: Lesson = {
  id: "bank-u11-chi2-gof",
  code: "11-3",
  title: "Chi-squared Goodness of Fit",
  goal: "I CAN compute expected frequencies and chi-squared statistics, determine degrees of freedom (including estimated parameters), compare with critical values or p-values, and choose between competing models.",
  standards: ["AI.AHL.4.10", "AA.AHL.4.10"],
  vocabulary: [
    {
      term: "Observed vs expected frequency",
      definition: "Observed = actual count $O_i$; expected = $E_i=n\,p_i$ predicted by $H_0$.",
    },
    {
      term: "Chi-squared statistic",
      definition: "$\\chi^2=\\sum\\frac{(O_i-E_i)^2}{E_i}$, compared with the $\\chi^2_{k-1-p}$ distribution.",
    },
    {
      term: "Degrees of freedom",
      definition: "$df=k-1$ minus the number of parameters estimated from the data.",
    },
  ],
  concepts: [
    {
      id: "bank-u11-chi-basics",
      title: "GOF basics: expected frequencies, statistic, decisions",
      skill:
        "Compute expected frequencies and chi-squared statistics for uniform, ratio and proportional claims; find df and compare with critical values or p-values.",
      lesson: {
        sections: [
          {
            heading: "The statistic",
            body: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$ is always non-negative and right-tailed: large values signal poor fit.",
          },
          {
            heading: "Expected frequencies",
            body: "Under $H_0$, $E_i=np_i$ — for uniform claims $E_i=n/k$; for ratios, split n proportionally.",
          },
        ],
        keyFormulas: [
          {
            name: "Chi-squared GOF",
            statement: "$\\chi^2=\\sum_{i=1}^k\\frac{(O_i-E_i)^2}{E_i}\\sim\\chi^2_{k-1}$ (adjust for estimated parameters).",
          },
        ],
        workedExample: {
          problem: "120 rolls of a die give 18,22,17,23,19,21. Is it fair?",
          solution: "$E=20$ each; $\\chi^2=\\frac{28}{20}=1.4<11.07$ (df 5, 5%) — fail to reject; consistent with fair.",
        },
      },
      questions: [...t23a.slice(0, 10), ...t23b.slice(0, 5)],
    },
    {
      id: "bank-u11-chi-distributions",
      title: "GOF for named distributions",
      skill:
        "Test Poisson, binomial, normal and exponential models; find expected frequencies from probabilities and handle grouped intervals.",
      lesson: {
        sections: [
          {
            heading: "Model probabilities",
            body: "Compute $p_i$ from the claimed distribution (e.g. $P(X=k)=\\frac{\\lambda^k e^{-\\lambda}}{k!}$), multiply by n for $E_i$, merge categories so $E_i\\ge5$.",
          },
          {
            heading: "Normal fits",
            body: "Use $Z=\\frac{x-\\mu}{\\sigma}$ and the standard normal table for interval probabilities.",
          },
        ],
        keyFormulas: [
          {
            name: "Poisson GOF",
            statement: "$E_k=n\\,\\frac{\\lambda^k e^{-\\lambda}}{k!}$ for count categories including a tail $\\ge m$.",
          },
        ],
        workedExample: {
          problem: "Daily counts fit Poisson(2): expected 27.1, 54.1, 54.1, 36.1, 28.6 vs observed 28,55,62,35,20.",
          solution: "$\\chi^2=3.80<9.49$ (df 4) — fail to reject; Poisson(2) consistent.",
        },
      },
      questions: [...t23b.slice(5), ...t23c.slice(0, 5)],
    },
    {
      id: "bank-u11-chi-advanced",
      title: "Estimated parameters and model comparison",
      skill:
        "Estimate distribution parameters from grouped data, reduce df accordingly, test competing models, and interpret borderline p-values.",
      lesson: {
        sections: [
          {
            heading: "Estimating parameters",
            body: "When $\\lambda$, $p$, $\\mu$ or $\\sigma$ is fitted to the same data, df drops by one per parameter: $df=k-1-p$.",
          },
          {
            heading: "Comparing models",
            body: "The model with the smaller $\\chi^2$ (larger p-value) fits better; several tests at 5% inflate false rejections.",
          },
        ],
        keyFormulas: [
          {
            name: "df with estimation",
            statement: "$df=k-1-p$ where $p$ = number of parameters estimated from the data.",
          },
        ],
        workedExample: {
          problem: "Two models expect proportions giving $\\chi^2=10.42$ and $2.38$ (df 3 each). Which fits?",
          solution: "Model A rejected (p $\\approx0.015$); model B not (p $\\approx0.50$) — prefer B.",
        },
      },
      questions: [...t23a.slice(10), ...t23c.slice(5)],
    },
  ],
};
