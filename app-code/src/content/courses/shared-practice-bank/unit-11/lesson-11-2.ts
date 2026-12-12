import type { Lesson, Question } from "../../../types.ts";
import { ansQ } from "../unit-9/problib.ts";

/* ================= Unit 11 / T22: Hypothesis testing ================= */

const t22a: Question[] = [
  ansQ({
    id: "bank-u11-hyp-s1-q1",
    difficulty: "easy",
    stem: "A manufacturer claims mean cereal mass is 500 g; a researcher suspects it differs. (a) $H_0$. (b) $H_1$. (c) One- or two-tailed?",
    parts: [
      { label: "a", prompt: "$H_0$", marks: 1 },
      { label: "b", prompt: "$H_1$", marks: 1 },
      { label: "c", prompt: "Tails", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:\\mu=500$ — the claim.", working: "$\\mu=500$", markCode: "M", part: "a" },
      { reasoning: "$H_1:\\mu\\ne500$ — 'differs' means either direction.", working: "$\\mu\\ne500$", markCode: "M", part: "b" },
      { reasoning: "Two-tailed, since $\\ne$ covers both $>$ and $<$.", working: "two-tailed", markCode: "M", part: "c" },
    ],
    finalAnswer: "$H_0:\\mu=500$, $H_1:\\mu\\ne500$; two-tailed",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q2",
    difficulty: "easy",
    stem: "A school claims mean math score is 70%; a researcher believes it is greater. Formulate $H_0$ and $H_1$ and identify the direction.",
    lines: [
      { reasoning: "$H_0:\\mu=70$; $H_1:\\mu>70$ — one-tailed (right).", working: "$\\mu>70$", markCode: "M" },
      { reasoning: "State answer.", working: "right-tailed", markCode: "A" },
    ],
    finalAnswer: "$H_0:\\mu=70$, $H_1:\\mu>70$; one-tailed (right)",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q3",
    difficulty: "easy",
    stem: "A company claims 80% of customers are satisfied; a survey investigates whether the proportion is lower. State $H_0$ and $H_1$.",
    lines: [
      { reasoning: "$H_0:p=0.80$; $H_1:p<0.80$ — left-tailed.", working: "$p<0.80$", markCode: "M" },
      { reasoning: "State answer.", working: "left-tailed", markCode: "A" },
    ],
    finalAnswer: "$H_0:p=0.80$, $H_1:p<0.80$",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q4",
    difficulty: "easy",
    stem: "Explain: (a) null hypothesis, (b) alternative hypothesis, (c) significance level, (d) test statistic.",
    lines: [
      { reasoning: "$H_0$: claim of no effect/equality, assumed true until evidence contradicts. $H_1$: what we test for. Significance level $\\alpha$: max probability of Type I error. Test statistic: standardised measure (e.g. z) of how far data deviate from $H_0$.", working: "four definitions", markCode: "M" },
      { reasoning: "State definitions.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "$H_0$ = no-effect claim; $H_1$ = effect claim; $\\alpha$ = tolerated Type I risk; test statistic = standardised deviation measure",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q5",
    difficulty: "easy",
    stem: "A hypothesis test is conducted at the 5% significance level. Explain what this represents.",
    lines: [
      { reasoning: "We accept a 5% chance of rejecting $H_0$ when it is actually true (Type I error rate).", working: "5% Type I risk", markCode: "M" },
      { reasoning: "State interpretation.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "A 5% probability of a Type I error — rejecting a true null hypothesis",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q6",
    difficulty: "easy",
    stem: "A test uses $H_0:\\mu=100$, $H_1:\\mu\\ne100$. Explain why this is two-tailed.",
    lines: [
      { reasoning: "$\\ne$ means evidence in EITHER direction (above or below 100) leads to rejection — both tails count.", working: "both tails", markCode: "M" },
      { reasoning: "State explanation.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "Because $H_1$ includes both $\\mu>100$ and $\\mu<100$ — extreme values in either tail reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q7",
    difficulty: "medium",
    stem: "Population is normal, $\\sigma=12$; sample of 36 has mean 104. Test $H_0:\\mu=100$ vs $H_1:\\mu>100$ at 5%.",
    lines: [
      { reasoning: "$z=\\frac{104-100}{12/\\sqrt{36}}=\\frac{4}{2}=2$; critical value 1.645 (right-tailed).", working: "$z=2$", markCode: "M" },
      { reasoning: "$z=2>1.645$ (p $=0.0228<0.05$) — reject $H_0$; evidence mean exceeds 100.", working: "reject $H_0$", markCode: "A" },
    ],
    finalAnswer: "$z=2$, p $\\approx0.0228$ — reject $H_0$ at 5%",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q8",
    difficulty: "medium",
    stem: "A sample of 100 customers gives $\\hat p=0.46$. Test whether the population proportion differs from 0.50 at 5%.",
    lines: [
      { reasoning: "$z=\\frac{0.46-0.50}{\\sqrt{0.5(0.5)/100}}=\\frac{-0.04}{0.05}=-0.8$; two-tailed critical $\\pm1.96$.", working: "$z=-0.8$", markCode: "M" },
      { reasoning: "$|z|=0.8<1.96$ (p $\\approx0.42$) — fail to reject $H_0$.", working: "fail to reject", markCode: "A" },
    ],
    finalAnswer: "$z=-0.8$, p $\\approx0.4237$ — insufficient evidence; fail to reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q9",
    difficulty: "easy",
    stem: "A company claims defect probability 0.04. In 200 products, 14 are defective. State hypotheses to test whether the defect rate has INCREASED.",
    lines: [
      { reasoning: "$H_0:p=0.04$; $H_1:p>0.04$ — right-tailed.", working: "$p>0.04$", markCode: "M" },
      { reasoning: "State answer.", working: "right-tailed", markCode: "A" },
    ],
    finalAnswer: "$H_0:p=0.04$, $H_1:p>0.04$",
  }),
  ansQ({
    id: "bank-u11-hyp-s1-q10",
    difficulty: "medium",
    stem: "Explain the difference between Type I and Type II errors when testing whether a new medicine is effective.",
    lines: [
      { reasoning: "Type I: conclude the medicine works when it doesn't (false positive) — prob $\\alpha$. Type II: conclude it doesn't work when it does (false negative) — prob $\\beta$; power $=1-\\beta$.", working: "I vs II", markCode: "M" },
      { reasoning: "State distinction.", working: "false + vs false −", markCode: "A" },
    ],
    finalAnswer: "Type I = claim effective when it isn't; Type II = miss a truly effective medicine",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q1",
    difficulty: "medium",
    stem: "Claimed mean battery life 1,200 h; SD 100 h; sample of 64 has mean 1,175 h. Test at 5% whether mean is LESS than 1,200 h.",
    lines: [
      { reasoning: "$H_0:\\mu=1200$, $H_1:\\mu<1200$; $z=\\frac{1175-1200}{100/8}=\\frac{-25}{12.5}=-2$; left-tailed critical $-1.645$.", working: "$z=-2$", markCode: "M" },
      { reasoning: "$z=-2<-1.645$ (p $=0.0228$) — reject $H_0$; evidence lifetime is below claim.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$z=-2$, p $\\approx0.0228$ — reject $H_0$; mean is significantly below 1,200 h",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q2",
    difficulty: "medium",
    stem: "School claims 65% pass; in 200 students, 116 pass ($\\hat p=0.58$). Test at 5% whether pass rate is lower than claimed.",
    lines: [
      { reasoning: "$H_0:p=0.65$, $H_1:p<0.65$; $z=\\frac{0.58-0.65}{\\sqrt{0.65\\cdot0.35/200}}=\\frac{-0.07}{0.0337}\\approx-2.08$.", working: "$z\\approx-2.08$", markCode: "M" },
      { reasoning: "p $\\approx0.019<0.05$ — reject $H_0$; pass rate is significantly below 65%.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$z\\approx-2.08$, p $\\approx0.019$ — reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q3",
    difficulty: "medium",
    stem: "Claimed mean production 450 units/day; sample of 49 days gives 460; SD 28. Test at 1% whether production has increased.",
    lines: [
      { reasoning: "$H_0:\\mu=450$, $H_1:\\mu>450$; $z=\\frac{460-450}{28/7}=\\frac{10}{4}=2.5$; critical 2.326.", working: "$z=2.5$", markCode: "M" },
      { reasoning: "$z=2.5>2.326$ (p $=0.0062<0.01$) — reject $H_0$; production significantly increased.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$z=2.5$, p $\\approx0.0062$ — reject $H_0$ at 1%",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q4",
    difficulty: "medium",
    stem: "A researcher believes mean waiting time differs from 30 min; sample of 100 has mean 32; SD 10. Two-tailed test at 5%.",
    lines: [
      { reasoning: "$z=\\frac{32-30}{10/10}=2$; two-tailed critical $\\pm1.96$; p $=2(1-0.9772)=0.0455$.", working: "$z=2$, p $=0.0455$", markCode: "M" },
      { reasoning: "p $<0.05$ — reject $H_0$; mean waiting time differs from 30 min.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$z=2$, p $\\approx0.0455$ — reject $H_0$ (just significant)",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q5",
    difficulty: "medium",
    stem: "Company claims 90% on-time delivery; 215 of 250 deliveries are on time. Test at 5% whether true proportion is below 0.90.",
    lines: [
      { reasoning: "$\\hat p=0.86$; $z=\\frac{0.86-0.90}{\\sqrt{0.9\\cdot0.1/250}}=\\frac{-0.04}{0.019}\\approx-2.11$.", working: "$z\\approx-2.11$", markCode: "M" },
      { reasoning: "p $\\approx0.0175<0.05$ — reject $H_0$; on-time rate is below 90%.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$z\\approx-2.11$, p $\\approx0.0175$ — reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q6",
    difficulty: "medium",
    stem: "Known SD 15; sample of 25 has mean 52. Test $H_0:\\mu=50$ vs $H_1:\\mu\\ne50$ at 5%.",
    lines: [
      { reasoning: "$z=\\frac{52-50}{15/5}=\\frac{2}{3}\\approx0.667$; p $=2(1-0.7475)\\approx0.505$.", working: "$z\\approx0.667$", markCode: "M" },
      { reasoning: "p $\\gg0.05$ — fail to reject $H_0$.", working: "fail to reject", markCode: "A" },
    ],
    finalAnswer: "$z\\approx0.667$, p $\\approx0.505$ — insufficient evidence; fail to reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q7",
    difficulty: "medium",
    stem: "University claims 75% of applicants meet requirements; 108 of 160 do ($\\hat p=0.675$). Test at 5% whether proportion differs from 0.75.",
    lines: [
      { reasoning: "$z=\\frac{0.675-0.75}{\\sqrt{0.75\\cdot0.25/160}}=\\frac{-0.075}{0.0342}\\approx-2.19$; two-tailed p $\\approx0.0285$.", working: "$z\\approx-2.19$", markCode: "M" },
      { reasoning: "p $<0.05$ — reject $H_0$; proportion differs from 75%.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$z\\approx-2.19$, p $\\approx0.0285$ — reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q8",
    difficulty: "medium",
    stem: "Bottler claims mean volume 1,000 ml; sample of 36 has mean 996; SD 9 ml. (a) Hypotheses for underfilling. (b) Test statistic. (c) Conclusion at 5%.",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "z", marks: 1 },
      { label: "c", prompt: "Conclusion", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:\\mu=1000$, $H_1:\\mu<1000$ — underfilling is a decrease.", working: "$\\mu<1000$", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{996-1000}{9/6}=\\frac{-4}{1.5}\\approx-2.67$.", working: "$z\\approx-2.67$", markCode: "M", part: "b" },
      { reasoning: "p $=0.0038<0.05$ — reject $H_0$; evidence of underfilling.", working: "reject", markCode: "M", part: "c" },
    ],
    finalAnswer: "$H_0:\\mu=1000$, $H_1:\\mu<1000$; $z\\approx-2.67$, p $\\approx0.0038$ — reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q9",
    difficulty: "medium",
    stem: "A two-tailed test gives $z=-2.15$. (a) p-value. (b) Reject at 5%? (c) Reject at 1%?",
    parts: [
      { label: "a", prompt: "p-value", marks: 1 },
      { label: "b", prompt: "5% decision", marks: 1 },
      { label: "c", prompt: "1% decision", marks: 1 },
    ],
    lines: [
      { reasoning: "Two-tailed p $=2(1-0.9842)=0.0316$.", working: "0.0316", markCode: "M", part: "a" },
      { reasoning: "$0.0316<0.05$ — reject $H_0$ at 5%.", working: "reject", markCode: "M", part: "b" },
      { reasoning: "$0.0316>0.01$ — fail to reject at 1%.", working: "fail to reject", markCode: "M", part: "c" },
    ],
    finalAnswer: "p $=0.0316$; reject at 5%, fail to reject at 1%",
  }),
  ansQ({
    id: "bank-u11-hyp-s2-q10",
    difficulty: "easy",
    stem: "A test produces p-value 0.032. (a) Decision at 5%. (b) Decision at 1%. (c) Interpret the p-value.",
    parts: [
      { label: "a", prompt: "5%", marks: 1 },
      { label: "b", prompt: "1%", marks: 1 },
      { label: "c", prompt: "Interpretation", marks: 1 },
    ],
    lines: [
      { reasoning: "$0.032<0.05$ — reject $H_0$.", working: "reject", markCode: "M", part: "a" },
      { reasoning: "$0.032>0.01$ — fail to reject $H_0$.", working: "fail to reject", markCode: "M", part: "b" },
      { reasoning: "p-value = probability, assuming $H_0$ true, of a result at least this extreme — small p means strong evidence against $H_0$.", working: "definition", markCode: "M", part: "c" },
    ],
    finalAnswer: "Reject at 5%, not at 1%; p = probability of data this extreme if $H_0$ true",
  }),
];

const t22b: Question[] = [
  ansQ({
    id: "bank-u11-hyp-s3-q1",
    difficulty: "medium",
    stem: "Claimed mean mass 250 g; SD 8 g; sample of 64 has mean 252.1 g. (a) Test claim at 5%. (b) p-value. (c) Interpret.",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "Interpretation", marks: 1 },
    ],
    lines: [
      { reasoning: "Two-tailed: $z=\\frac{252.1-250}{8/8}=2.1$; p $=2(1-0.9821)=0.0357<0.05$ — reject $H_0$.", working: "$z=2.1$, p $=0.0357$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0357$.", working: "0.0357", markCode: "M", part: "b" },
      { reasoning: "Significant evidence the true mean mass differs from 250 g — but the difference (2.1 g) may be practically small.", working: "interpret", markCode: "M", part: "c" },
    ],
    finalAnswer: "$z=2.1$, p $\\approx0.0357$ — reject $H_0$; mean differs from 250 g",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q2",
    difficulty: "medium",
    stem: "Public transport proportion believed 0.40; 138 of 300 students use it ($\\hat p=0.46$). (a) Hypotheses for increase. (b) Test statistic. (c) p-value. (d) Conclusion at 5%.",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "z", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
      { label: "d", prompt: "Conclusion", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:p=0.40$, $H_1:p>0.40$.", working: "$p>0.40$", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{0.46-0.40}{\\sqrt{0.4\\cdot0.6/300}}=\\frac{0.06}{0.0283}\\approx2.12$.", working: "$z\\approx2.12$", markCode: "M", part: "b" },
      { reasoning: "p $=1-0.983=0.0169$.", working: "0.0169", markCode: "M", part: "c" },
      { reasoning: "p $<0.05$ — reject $H_0$; proportion has significantly increased.", working: "reject", markCode: "M", part: "d" },
    ],
    finalAnswer: "$H_0:p=0.40$, $H_1:p>0.40$; $z\\approx2.12$, p $\\approx0.0169$ — reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q3",
    difficulty: "medium",
    stem: "Claimed mean loan processing 5 days; sample of 100 has mean 4.7; SD 1.5. Test at 1% whether time has decreased.",
    lines: [
      { reasoning: "$H_0:\\mu=5$, $H_1:\\mu<5$; $z=\\frac{4.7-5}{1.5/10}=\\frac{-0.3}{0.15}=-2$; p $=0.0228$.", working: "$z=-2$, p $=0.0228$", markCode: "M" },
      { reasoning: "$0.0228>0.01$ — fail to reject $H_0$ at 1% (would reject at 5%).", working: "fail at 1%", markCode: "A" },
    ],
    finalAnswer: "$z=-2$, p $\\approx0.0228$ — not significant at 1%; insufficient evidence of decrease",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q4",
    difficulty: "medium",
    stem: "Before a campaign 30% recognised the brand; after, 180 of 500 do ($\\hat p=0.36$). Test at 5% whether recognition increased.",
    lines: [
      { reasoning: "$H_0:p=0.30$, $H_1:p>0.30$; $z=\\frac{0.36-0.30}{\\sqrt{0.3\\cdot0.7/500}}=\\frac{0.06}{0.0205}\\approx2.93$.", working: "$z\\approx2.93$", markCode: "M" },
      { reasoning: "p $=0.0017<0.05$ — reject $H_0$; recognition significantly increased.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$z\\approx2.93$, p $\\approx0.0017$ — reject $H_0$; recognition increased",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q5",
    difficulty: "medium",
    stem: "Test $H_0:\\mu=80$ vs $H_1:\\mu<80$; sample of 49 has mean 77.5; SD 14. (a) Test statistic. (b) p-value. (c) Conclusion at 5%. (d) Practical meaning.",
    parts: [
      { label: "a", prompt: "z", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "Conclusion", marks: 1 },
      { label: "d", prompt: "Meaning", marks: 1 },
    ],
    lines: [
      { reasoning: "$z=\\frac{77.5-80}{14/7}=\\frac{-2.5}{2}=-1.25$.", working: "$z=-1.25$", markCode: "M", part: "a" },
      { reasoning: "p $=0.1056$.", working: "0.1056", markCode: "M", part: "b" },
      { reasoning: "p $>0.05$ — fail to reject $H_0$.", working: "fail to reject", markCode: "M", part: "c" },
      { reasoning: "No significant evidence the mean is below 80 — but this does NOT prove $\\mu=80$; the true mean could still be lower.", working: "not proof", markCode: "M", part: "d" },
    ],
    finalAnswer: "$z=-1.25$, p $\\approx0.1056$ — fail to reject; absence of evidence is not evidence of equality",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q6",
    difficulty: "medium",
    stem: "Factory claims at most 5% defective; sample of 400 has 28 defectives ($\\hat p=0.07$). Test at 5% whether defect proportion exceeds 5%.",
    lines: [
      { reasoning: "$H_0:p=0.05$, $H_1:p>0.05$; $z=\\frac{0.07-0.05}{\\sqrt{0.05\\cdot0.95/400}}=\\frac{0.02}{0.0109}\\approx1.84$.", working: "$z\\approx1.84$", markCode: "M" },
      { reasoning: "p $=0.0332<0.05$ — reject $H_0$; defect rate significantly exceeds 5%.", working: "reject", markCode: "A" },
    ],
    finalAnswer: "$z\\approx1.84$, p $\\approx0.0332$ — reject $H_0$",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q7",
    difficulty: "medium",
    stem: "Historical mean score 68, SD 12; 81 students with a new method have mean 71. Test at 1% whether the method improved scores.",
    lines: [
      { reasoning: "$H_0:\\mu=68$, $H_1:\\mu>68$; $z=\\frac{71-68}{12/9}=\\frac{3}{1.33}=2.25$; p $=0.0122$.", working: "$z=2.25$, p $=0.0122$", markCode: "M" },
      { reasoning: "$0.0122>0.01$ — fail to reject $H_0$ at 1% (significant at 5%).", working: "fail at 1%", markCode: "A" },
    ],
    finalAnswer: "$z=2.25$, p $\\approx0.0122$ — not significant at 1%; evidence insufficient at that level",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q8",
    difficulty: "medium",
    stem: "Sample of 150 gives satisfaction $\\hat p=0.72$; company claims 0.75. (a) Two-tailed test at 5%. (b) p-value. (c) Sufficient evidence against the claim?",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "Conclusion", marks: 1 },
    ],
    lines: [
      { reasoning: "$z=\\frac{0.72-0.75}{\\sqrt{0.75\\cdot0.25/150}}=\\frac{-0.03}{0.0354}\\approx-0.85$; two-tailed p $=2(1-0.8023)=0.3961$.", working: "$z\\approx-0.85$, p $=0.3961$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.3961$.", working: "0.3961", markCode: "M", part: "b" },
      { reasoning: "p $\\gg0.05$ — fail to reject $H_0$; no evidence against the claim.", working: "fail to reject", markCode: "M", part: "c" },
    ],
    finalAnswer: "$z\\approx-0.85$, p $\\approx0.3961$ — insufficient evidence against the claim",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q9",
    difficulty: "hard",
    stem: "Two independent samples, population SD 20: A ($n_1=64$, $\\bar x_1=105$), B ($n_2=81$, $\\bar x_2=100$). Test at 5% whether the population means differ.",
    lines: [
      { reasoning: "$\\sigma_{diff}=\\sqrt{\\frac{400}{64}+\\frac{400}{81}}=\\sqrt{6.25+4.94}=\\sqrt{11.19}\\approx3.34$; $z=\\frac{105-100}{3.34}\\approx1.49$.", working: "$z\\approx1.49$", markCode: "M" },
      { reasoning: "Two-tailed p $=2(1-0.9325)\\approx0.135>0.05$ — fail to reject; means not significantly different.", working: "fail to reject", markCode: "A" },
    ],
    finalAnswer: "$z\\approx1.49$, p $\\approx0.135$ — no significant difference between means",
  }),
  ansQ({
    id: "bank-u11-hyp-s3-q10",
    difficulty: "medium",
    stem: "A test at 5% does not reject $H_0$. (a) Why doesn't this prove $H_0$ true? (b) How can sample size influence the result? (c) Statistical vs practical significance.",
    lines: [
      { reasoning: "Failing to reject ≠ accepting; $H_0$ may still be false but evidence was insufficient. Larger samples detect smaller differences — may reject where small n didn't.", working: "absence of evidence", markCode: "M" },
      { reasoning: "State answer.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "Non-rejection isn't proof; larger n increases power; statistical significance ≠ practical importance",
  }),
];

const t22c: Question[] = [
  ansQ({
    id: "bank-u11-hyp-s4-q1",
    difficulty: "hard",
    stem: "Claimed mean delivery 48 h; normally distributed, SD 6 h; sample of 36 has mean 46.2. (a) Test at 5% whether mean < 48. (b) p-value. (c) Does conclusion change at 1%? (d) Interpret for the company.",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "1% decision", marks: 1 },
      { label: "d", prompt: "Interpretation", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:\\mu=48$, $H_1:\\mu<48$; $z=\\frac{46.2-48}{6/6}=\\frac{-1.8}{1}=-1.8$; p $=0.0359<0.05$ — reject.", working: "$z=-1.8$, p $=0.0359$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0359$.", working: "0.0359", markCode: "M", part: "b" },
      { reasoning: "$0.0359>0.01$ — at 1% we would NOT reject $H_0$; conclusion depends on significance level.", working: "not at 1%", markCode: "M", part: "c" },
      { reasoning: "Significant evidence delivery is faster than claimed — but the 1.8 h gap may be practically minor.", working: "interpret", markCode: "M", part: "d" },
    ],
    finalAnswer: "$z=-1.8$, p $\\approx0.0359$ — reject at 5% but not 1%; evidence mean delivery < 48 h",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q2",
    difficulty: "hard",
    stem: "A treatment claims to reduce symptom proportion from 0.40; 82 of 250 treated patients show it ($\\hat p=0.328$). (a) Hypotheses. (b) z. (c) p-value. (d) Test at 5%. (e) One limitation.",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "z", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
      { label: "e", prompt: "Limitation", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:p=0.40$, $H_1:p<0.40$.", working: "$p<0.40$", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{0.328-0.40}{\\sqrt{0.4\\cdot0.6/250}}=\\frac{-0.072}{0.031}\\approx-2.32$.", working: "$z\\approx-2.32$", markCode: "M", part: "b" },
      { reasoning: "p $=0.0101$.", working: "0.0101", markCode: "M", part: "c" },
      { reasoning: "p $<0.05$ — reject $H_0$; significant evidence of reduction.", working: "reject", markCode: "M", part: "d" },
      { reasoning: "No control group — improvement could be due to placebo effect, natural recovery, or other factors, not the treatment.", working: "no control", markCode: "M", part: "e" },
    ],
    finalAnswer: "$H_0:p=0.40$, $H_1:p<0.40$; $z\\approx-2.32$, p $\\approx0.010$ — reject; but no control group limits causal claims",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q3",
    difficulty: "hard",
    stem: "Claimed starting salary Ksh 65,000; sample of 100 graduates has mean 68,200; SD 15,000. (a) Formulate test. (b) z. (c) p-value. (d) Conclusion at 5%. (e) 95% CI and compare.",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "z", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
      { label: "e", prompt: "CI comparison", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:\\mu=65000$; $H_1:\\mu>65000$ (one-tailed, salaries higher).", working: "$\\mu>65000$", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{68200-65000}{15000/\\sqrt{100}}=\\frac{3200}{1500}\\approx2.13$.", working: "$z\\approx2.13$", markCode: "M", part: "b" },
      { reasoning: "One-tailed p $=1-0.9834=0.0166$.", working: "p $\\approx0.0166$", markCode: "M", part: "c" },
      { reasoning: "p $<0.05$ — reject $H_0$; salaries significantly exceed Ksh 65,000.", working: "reject", markCode: "M", part: "d" },
      { reasoning: "95% CI: $68200\\pm1.96(1500)=68200\\pm2940=(65260,71140)$ — excludes 65,000, consistent with rejection.", working: "(65260, 71140)", markCode: "M", part: "e" },
    ],
    finalAnswer: "$z\\approx2.13$, p $\\approx0.0166$ — reject $H_0$; CI $(65260,71140)$ agrees",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q4",
    difficulty: "hard",
    stem: "Claimed mean diameter 20 mm; SD 0.5 mm; sample of 64 has mean 20.14. (a) Two-tailed test at 5%. (b) p-value. (c) Significant at 1%? (d) Consequences of a Type I error here.",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "1% decision", marks: 1 },
      { label: "d", prompt: "Type I consequence", marks: 1 },
    ],
    lines: [
      { reasoning: "$z=\\frac{20.14-20}{0.5/8}=\\frac{0.14}{0.0625}=2.24$; two-tailed p $=0.0251<0.05$ — reject $H_0$.", working: "$z=2.24$, p $=0.0251$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0251$.", working: "0.0251", markCode: "M", part: "b" },
      { reasoning: "$0.0251>0.01$ — not significant at 1%.", working: "not at 1%", markCode: "M", part: "c" },
      { reasoning: "Type I error: halting a correctly-calibrated production line unnecessarily — wasted time and cost.", working: "Type I cost", markCode: "M", part: "d" },
    ],
    finalAnswer: "$z=2.24$, p $\\approx0.0251$ — reject at 5%, not at 1%; Type I error wastes production resources",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q5",
    difficulty: "hard",
    stem: "Pollster claims 52% support a candidate; 550 of 1,000 voters support ($\\hat p=0.55$). (a) Test at 5% whether support > 52%. (b) p-value. (c) 95% CI. (d) Does statistical significance imply a meaningful electoral advantage?",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "CI", marks: 1 },
      { label: "d", prompt: "Meaningful?", marks: 1 },
    ],
    lines: [
      { reasoning: "$z=\\frac{0.55-0.52}{\\sqrt{0.52\\cdot0.48/1000}}=\\frac{0.03}{0.0158}\\approx1.90$; p $=0.0288<0.05$ — reject.", working: "$z\\approx1.90$, p $=0.0288$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0288$.", working: "0.0288", markCode: "M", part: "b" },
      { reasoning: "95% CI: $0.55\\pm1.96(0.0157)=(0.519,0.581)$.", working: "(0.519, 0.581)", markCode: "M", part: "c" },
      { reasoning: "Statistically significant but the edge is only ~3 points — practically small; margin of error and undecided voters matter more.", working: "practical", markCode: "M", part: "d" },
    ],
    finalAnswer: "$z\\approx1.90$, p $\\approx0.0288$ — reject; CI $(0.519,0.581)$; significant but small practical advantage",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q6",
    difficulty: "hard",
    stem: "Group A: $n_1=100$, $\\bar x_1=74$, $\\sigma_1=10$; Group B: $n_2=100$, $\\bar x_2=71$, $\\sigma_2=12$. (a) Hypotheses for A higher. (b) SE of difference. (c) z. (d) p-value. (e) Conclusion at 5%.",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "SE", marks: 1 },
      { label: "c", prompt: "z", marks: 1 },
      { label: "d", prompt: "p-value", marks: 1 },
      { label: "e", prompt: "Conclusion", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:\\mu_1=\\mu_2$, $H_1:\\mu_1>\\mu_2$.", working: "$\\mu_1>\\mu_2$", markCode: "M", part: "a" },
      { reasoning: "$\\sigma_{diff}=\\sqrt{\\frac{100}{100}+\\frac{144}{100}}=\\sqrt{1+1.44}=\\sqrt{2.44}\\approx1.56$.", working: "1.56", markCode: "M", part: "b" },
      { reasoning: "$z=\\frac{74-71}{1.56}\\approx1.92$.", working: "$z\\approx1.92$", markCode: "M", part: "c" },
      { reasoning: "One-tailed p $=1-0.9726=0.0274$.", working: "0.0274", markCode: "M", part: "d" },
      { reasoning: "p $<0.05$ — reject $H_0$; Group A's mean is significantly higher.", working: "reject", markCode: "M", part: "e" },
    ],
    finalAnswer: "$z\\approx1.92$, p $\\approx0.027$ — reject $H_0$; Group A scores significantly higher",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q7",
    difficulty: "hard",
    stem: "New process claims to reduce defect rate from 8%; 29 of 500 products are defective ($\\hat p=0.058$). (a) Hypotheses. (b) $\\hat p$. (c) z. (d) p-value. (e) Sufficient evidence of improvement at 1%?",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "$\\hat p$", marks: 1 },
      { label: "c", prompt: "z", marks: 1 },
      { label: "d", prompt: "p-value", marks: 1 },
      { label: "e", prompt: "1% decision", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:p=0.08$, $H_1:p<0.08$.", working: "$p<0.08$", markCode: "M", part: "a" },
      { reasoning: "$\\hat p=\\frac{29}{500}=0.058$.", working: "0.058", markCode: "M", part: "b" },
      { reasoning: "$z=\\frac{0.058-0.08}{\\sqrt{0.08\\cdot0.92/500}}=\\frac{-0.022}{0.0121}\\approx-1.81$.", working: "$z\\approx-1.81$", markCode: "M", part: "c" },
      { reasoning: "p $=0.0349$.", working: "0.0349", markCode: "M", part: "d" },
      { reasoning: "$0.0349>0.01$ — fail to reject at 1% (would reject at 5%).", working: "fail at 1%", markCode: "M", part: "e" },
    ],
    finalAnswer: "$\\hat p=0.058$, $z\\approx-1.81$, p $\\approx0.0349$ — improvement shown at 5% but not 1%",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q8",
    difficulty: "medium",
    stem: "A test at 0.05 has probability 0.20 of failing to reject a false null. (a) Type II error probability. (b) Statistical power. (c) Effect of increasing sample size on power. (d) How does significance level affect Type I probability?",
    parts: [
      { label: "a", prompt: "Type II", marks: 1 },
      { label: "b", prompt: "Power", marks: 1 },
      { label: "c", prompt: "n effect", marks: 1 },
      { label: "d", prompt: "Alpha effect", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\beta=0.20$.", working: "$\\beta=0.20$", markCode: "M", part: "a" },
      { reasoning: "Power $=1-\\beta=0.80$.", working: "0.80", markCode: "M", part: "b" },
      { reasoning: "Larger samples shrink the SE, making true effects easier to detect — power increases.", working: "power up", markCode: "M", part: "c" },
      { reasoning: "Raising $\\alpha$ increases Type I risk but also increases power (easier rejection).", working: "trade-off", markCode: "M", part: "d" },
    ],
    finalAnswer: "$\\beta=0.20$, power $=0.80$; larger n raises power; larger $\\alpha$ raises both power and Type I risk",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q9",
    difficulty: "medium",
    stem: "A drug test: $H_0$ = no effect on recovery, $H_1$ = increases recovery. (a) Consequence of Type I error. (b) Type II. (c) Why may they not be equally serious? (d) How might $\\alpha$ be chosen?",
    lines: [
      { reasoning: "Type I: approve an ineffective/harmful drug — patients suffer, company liable. Type II: reject a genuinely effective drug — patients miss benefit. Type I often worse for a drug.", working: "context", markCode: "M" },
      { reasoning: "State answer.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "Type I approves a useless drug (harmful); Type II misses a cure; choose smaller $\\alpha$ when Type I is costlier",
  }),
  ansQ({
    id: "bank-u11-hyp-s4-q10",
    difficulty: "hard",
    stem: "A researcher runs 20 independent tests at 5%, all nulls true. (a) $P(\\text{no Type I errors})$. (b) $P(\\ge1\\text{ Type I})$. (c) Why do many tests raise false-positive risk? (d) One method to control it.",
    parts: [
      { label: "a", prompt: "No errors", marks: 1 },
      { label: "b", prompt: "At least one", marks: 1 },
      { label: "c", prompt: "Why risk grows", marks: 1 },
      { label: "d", prompt: "Control method", marks: 1 },
    ],
    lines: [
      { reasoning: "$0.95^{20}\\approx0.3585$.", working: "0.3585", markCode: "M", part: "a" },
      { reasoning: "$1-0.3585=0.6415$ — over 64% chance of at least one false positive!", working: "0.6415", markCode: "M", part: "b" },
      { reasoning: "Each test independently risks a Type I error; more tests = more chances.", working: "independent risks", markCode: "M", part: "c" },
      { reasoning: "Bonferroni correction: use $\\alpha/m$ per test (here $0.05/20=0.0025$), or control FWER/FDR.", working: "Bonferroni", markCode: "M", part: "d" },
    ],
    finalAnswer: "P(none) $\\approx0.3585$; P(≥1) $\\approx0.6415$; independent risks accumulate; Bonferroni/FWER controls",
  }),
];

const t22d: Question[] = [
  ansQ({
    id: "bank-u11-hyp-s5-q1",
    difficulty: "challenge",
    stem: "Claimed mean mass 100 g; SD 8 g; sample of 64 has mean 102.4. (a) Two-tailed test at 5%. (b) p-value. (c) Conclusion at 1%. (d) 99% CI. (e) Relationship between CI and test.",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "1% decision", marks: 1 },
      { label: "d", prompt: "99% CI", marks: 1 },
      { label: "e", prompt: "Relationship", marks: 1 },
    ],
    lines: [
      { reasoning: "$z=\\frac{102.4-100}{8/8}=2.4$; two-tailed p $=2(1-0.9918)=0.0164<0.05$ — reject $H_0$.", working: "$z=2.4$, p $=0.0164$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0164$.", working: "0.0164", markCode: "M", part: "b" },
      { reasoning: "$0.0164>0.01$ — fail to reject at 1%.", working: "fail at 1%", markCode: "M", part: "c" },
      { reasoning: "99% CI: $102.4\\pm2.576(1)=(99.82,104.98)$ — contains 100, consistent with failing to reject at 1%.", working: "(99.82, 104.98)", markCode: "M", part: "d" },
      { reasoning: "A $(1-\\alpha)$ CI excludes $\\mu_0$ iff the two-tailed test at level $\\alpha$ rejects — here 99% CI ↔ 1% test.", working: "CI↔test", markCode: "M", part: "e" },
    ],
    finalAnswer: "$z=2.4$, p $\\approx0.0164$ — reject at 5%, not 1%; 99% CI $(99.82,104.98)$ contains 100, consistent",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q2",
    difficulty: "challenge",
    stem: "Claimed $p=0.30$; sample of 500 gives 170 successes ($\\hat p=0.34$). (a) Test $H_1:p>0.30$ at 5%. (b) p-value. (c) 95% CI for p. (d) Why can CI and one-tailed test seem to disagree?",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "CI", marks: 1 },
      { label: "d", prompt: "Apparent conflict", marks: 1 },
    ],
    lines: [
      { reasoning: "$z=\\frac{0.34-0.30}{\\sqrt{0.3\\cdot0.7/500}}=\\frac{0.04}{0.0205}\\approx1.95$; p $=0.0255<0.05$ — reject.", working: "$z\\approx1.95$, p $=0.0255$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0255$.", working: "0.0255", markCode: "M", part: "b" },
      { reasoning: "95% CI: $0.34\\pm1.96(0.0212)=(0.2985,0.3815)$ — contains 0.30.", working: "(0.299, 0.382)", markCode: "M", part: "c" },
      { reasoning: "The two-sided 95% CI corresponds to a two-tailed 5% test, which would NOT reject; the one-tailed test puts all 5% in one tail — different questions.", working: "tail conventions", markCode: "M", part: "d" },
    ],
    finalAnswer: "$z\\approx1.95$, p $\\approx0.0255$ — reject one-tailed; CI $(0.299,0.382)$ contains 0.30 — apparent conflict explained by tail conventions",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q3",
    difficulty: "challenge",
    stem: "Detect a mean increase from 50 to 54; SD 12; test at 5%. (a) Hypotheses. (b) Minimum n for power ≥ 0.90 when $\\mu=54$. (c) Role of power. (d) Effect of larger SD on n.",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "Minimum n", marks: 1 },
      { label: "c", prompt: "Power role", marks: 1 },
      { label: "d", prompt: "SD effect", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:\\mu=50$, $H_1:\\mu>50$.", working: "$\\mu>50$", markCode: "M", part: "a" },
      { reasoning: "$n=\\left(\\frac{(z_{0.975}+z_{0.90})\\sigma}{\\delta}\\right)^2=\\left(\\frac{(1.96+1.282)\\times12}{4}\\right)^2=(9.726)^2\\approx94.6\\Rightarrow n=95$.", working: "$n=95$", markCode: "M", part: "b" },
      { reasoning: "Power = probability of correctly rejecting $H_0$ when the true mean is 54; 90% power means a 90% chance of detecting the improvement.", working: "power def", markCode: "M", part: "c" },
      { reasoning: "n grows with $\\sigma^2$ — a larger SD needs a much bigger sample to detect the same 4-unit difference.", working: "$n\\propto\\sigma^2$", markCode: "M", part: "d" },
    ],
    finalAnswer: "$H_0:\\mu=50$, $H_1:\\mu>50$; $n=95$; power is the chance of detecting a real effect; larger SD requires larger n",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q4",
    difficulty: "hard",
    stem: "Company claims 95% of orders delivered within 48 h; 276 of 300 meet it ($\\hat p=0.92$). (a) Test whether proportion < 0.95 at 5%. (b) p-value. (c) 95% CI. (d) Should the company change its process?",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "CI", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
    ],
    lines: [
      { reasoning: "$z=\\frac{0.92-0.95}{\\sqrt{0.95\\cdot0.05/300}}=\\frac{-0.03}{0.0126}\\approx-2.38$; p $=0.0086<0.05$ — reject.", working: "$z\\approx-2.38$, p $=0.0086$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0086$.", working: "0.0086", markCode: "M", part: "b" },
      { reasoning: "95% CI: $0.92\\pm1.96(0.0158)=(0.889,0.951)$.", working: "(0.889, 0.951)", markCode: "M", part: "c" },
      { reasoning: "Yes — strong evidence the true rate is below 95%; investigate delivery bottlenecks (though CI upper bound reaches 0.95).", working: "act", markCode: "M", part: "d" },
    ],
    finalAnswer: "$z\\approx-2.38$, p $\\approx0.0086$ — reject; CI $(0.889,0.951)$; evidence supports reviewing the process",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q5",
    difficulty: "hard",
    stem: "Method A: $n_1=80$, $\\bar x_1=78$, $\\sigma_1=10$; Method B: $n_2=120$, $\\bar x_2=75$, $\\sigma_2=12$. (a) Test at 1% whether A is higher. (b) p-value. (c) 99% CI for difference. (d) Interpret vs the test.",
    parts: [
      { label: "a", prompt: "Test", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "99% CI", marks: 1 },
      { label: "d", prompt: "Interpret", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{diff}=\\sqrt{\\frac{100}{80}+\\frac{144}{120}}=\\sqrt{1.25+1.2}=\\sqrt{2.45}\\approx1.565$; $z=\\frac{78-75}{1.565}\\approx1.92$; p $=0.0274$.", working: "$z\\approx1.92$, p $=0.0274$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0274>0.01$ — fail to reject at 1%.", working: "fail at 1%", markCode: "M", part: "b" },
      { reasoning: "99% CI: $3\\pm2.576(1.565)=3\\pm4.03=(-1.03,7.03)$ — contains 0.", working: "(-1.03, 7.03)", markCode: "M", part: "c" },
      { reasoning: "Consistent: at 1% there's insufficient evidence A beats B (though at 5% it would be significant).", working: "consistent", markCode: "M", part: "d" },
    ],
    finalAnswer: "$z\\approx1.92$, p $\\approx0.027$ — not significant at 1%; 99% CI $(-1.03,7.03)$ contains 0, consistent",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q6",
    difficulty: "challenge",
    stem: "Two-tailed test $H_0:\\mu=120$ vs $H_1:\\mu\\ne120$; SD 18; sample of 81 gives mean 124. (a) z. (b) p-value. (c) Conclusion at 5%. (d) Sample size to detect a 4-unit difference with 90% power at 5%. (e) Why might a significant difference lack practical importance?",
    parts: [
      { label: "a", prompt: "z", marks: 1 },
      { label: "b", prompt: "p-value", marks: 1 },
      { label: "c", prompt: "Conclusion", marks: 1 },
      { label: "d", prompt: "Sample size", marks: 1 },
      { label: "e", prompt: "Practical", marks: 1 },
    ],
    lines: [
      { reasoning: "$z=\\frac{124-120}{18/9}=\\frac{4}{2}=2$; two-tailed p $=0.0455<0.05$ — reject $H_0$.", working: "$z=2$, p $=0.0455$", markCode: "M", part: "a" },
      { reasoning: "p $\\approx0.0455$.", working: "0.0455", markCode: "M", part: "b" },
      { reasoning: "Reject — mean significantly differs from 120.", working: "reject", markCode: "M", part: "c" },
      { reasoning: "$n=\\left(\\frac{(1.96+1.282)\\times18}{4}\\right)^2=(14.589)^2\\approx212.8\\Rightarrow n=213$.", working: "$n=213$", markCode: "M", part: "d" },
      { reasoning: "A 4-unit shift may be trivial in context — statistical significance doesn't measure real-world impact.", working: "practical", markCode: "M", part: "e" },
    ],
    finalAnswer: "$z=2$, p $\\approx0.0455$ — reject; $n=213$ for 90% power; significance ≠ practical importance",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q7",
    difficulty: "hard",
    stem: "Test whether household internet proportion exceeds 0.75; 468 of 600 have it ($\\hat p=0.78$). (a) Hypotheses. (b) z. (c) p-value. (d) Conclusion at 1%. (e) 99% CI.",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "z", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
      { label: "d", prompt: "1% decision", marks: 1 },
      { label: "e", prompt: "99% CI", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:p=0.75$, $H_1:p>0.75$.", working: "$p>0.75$", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{0.78-0.75}{\\sqrt{0.75\\cdot0.25/600}}=\\frac{0.03}{0.0177}\\approx1.70$.", working: "$z\\approx1.70$", markCode: "M", part: "b" },
      { reasoning: "p $=0.0448$.", working: "0.0448", markCode: "M", part: "c" },
      { reasoning: "$0.0448>0.01$ — fail to reject at 1% (would reject at 5%).", working: "fail at 1%", markCode: "M", part: "d" },
      { reasoning: "99% CI: $0.78\\pm2.576(0.0169)=(0.736,0.824)$ — contains 0.75, consistent.", working: "(0.736, 0.824)", markCode: "M", part: "e" },
    ],
    finalAnswer: "$z\\approx1.70$, p $\\approx0.0448$ — significant at 5%, not 1%; 99% CI $(0.736,0.824)$ contains 0.75",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q8",
    difficulty: "challenge",
    stem: "New exercise programme; historical mean heart rate 72, SD 10; 100 participants have mean 69.8. (a) Hypotheses. (b) z. (c) p-value. (d) Test at 5%. (e) Min n to detect a 2 bpm reduction with 90% power at 5%. (f) Why might a controlled experiment beat before/after comparison?",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "z", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
      { label: "e", prompt: "Min n", marks: 1 },
      { label: "f", prompt: "Controlled vs before/after", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:\\mu=72$, $H_1:\\mu<72$.", working: "$\\mu<72$", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{69.8-72}{10/10}=\\frac{-2.2}{1}=-2.2$.", working: "$z=-2.2$", markCode: "M", part: "b" },
      { reasoning: "p $=0.0139$.", working: "0.0139", markCode: "M", part: "c" },
      { reasoning: "p $<0.05$ — reject $H_0$; heart rate significantly reduced.", working: "reject", markCode: "M", part: "d" },
      { reasoning: "$n=\\left(\\frac{(1.645+1.282)\\times10}{2}\\right)^2=(14.635)^2\\approx214.2\\Rightarrow n=215$.", working: "$n=215$", markCode: "M", part: "e" },
      { reasoning: "Before/after can't separate programme effect from time trends, placebo, or self-selection; a control group isolates the treatment effect.", working: "control group", markCode: "M", part: "f" },
    ],
    finalAnswer: "$z=-2.2$, p $\\approx0.0139$ — reject; $n=215$ for 90% power on 2 bpm; controlled trials control confounders",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q9",
    difficulty: "hard",
    stem: "15 independent tests at 5%, all nulls true. (a) Expected Type I errors. (b) $P(\\text{exactly 2})$. (c) $P(\\ge1)$. (d) Per-test $\\alpha$ for family-wise error < 0.05 (Bonferroni). (e) One disadvantage of the correction.",
    parts: [
      { label: "a", prompt: "Expected", marks: 1 },
      { label: "b", prompt: "Exactly 2", marks: 1 },
      { label: "c", prompt: "At least 1", marks: 1 },
      { label: "d", prompt: "Bonferroni alpha", marks: 1 },
      { label: "e", prompt: "Disadvantage", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=15(0.05)=0.75$.", working: "0.75", markCode: "M", part: "a" },
      { reasoning: "$\\binom{15}{2}(0.05)^2(0.95)^{13}=105(0.0025)(0.513)\\approx0.1347$.", working: "0.1347", markCode: "M", part: "b" },
      { reasoning: "$1-0.95^{15}=1-0.4633=0.5367$.", working: "0.5367", markCode: "M", part: "c" },
      { reasoning: "$\\alpha_{each}=\\frac{0.05}{15}\\approx0.00333$.", working: "0.00333", markCode: "M", part: "d" },
      { reasoning: "Bonferroni is conservative — it lowers power, so true effects are more likely to be missed.", working: "power loss", markCode: "M", part: "e" },
    ],
    finalAnswer: "Expected 0.75; P(=2) $\\approx0.135$; P(≥1) $\\approx0.537$; Bonferroni $\\alpha\\approx0.0033$; costs power",
  }),
  ansQ({
    id: "bank-u11-hyp-s5-q10",
    difficulty: "challenge",
    stem: "New curriculum; historical mean 65, SD 12; 144 students have mean 67.2. (a) Hypotheses. (b) z. (c) p-value. (d) Test at 5%. (e) 95% CI. (f) Statistical evidence vs causation. (g) Two sources of bias.",
    parts: [
      { label: "a", prompt: "Hypotheses", marks: 1 },
      { label: "b", prompt: "z", marks: 1 },
      { label: "c", prompt: "p-value", marks: 1 },
      { label: "d", prompt: "Decision", marks: 1 },
      { label: "e", prompt: "CI", marks: 1 },
      { label: "f", prompt: "Evidence vs causation", marks: 1 },
      { label: "g", prompt: "Bias sources", marks: 1 },
    ],
    lines: [
      { reasoning: "$H_0:\\mu=65$, $H_1:\\mu>65$.", working: "$\\mu>65$", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{67.2-65}{12/12}=\\frac{2.2}{1}=2.2$.", working: "$z=2.2$", markCode: "M", part: "b" },
      { reasoning: "p $=0.0139$.", working: "0.0139", markCode: "M", part: "c" },
      { reasoning: "p $<0.05$ — reject $H_0$; scores significantly higher.", working: "reject", markCode: "M", part: "d" },
      { reasoning: "95% CI: $67.2\\pm1.96(1)=(65.24,69.16)$ — excludes 65, consistent.", working: "(65.24, 69.16)", markCode: "M", part: "e" },
      { reasoning: "Statistical evidence shows association, not causation — other factors (teacher quality, student intake) could explain the gain.", working: "association≠cause", markCode: "M", part: "f" },
      { reasoning: "Bias: non-random student selection into the programme; different teachers/resources between groups (confounding).", working: "two biases", markCode: "M", part: "g" },
    ],
    finalAnswer: "$z=2.2$, p $\\approx0.0139$ — reject; CI $(65.24,69.16)$; association ≠ causation; selection/confounding bias possible",
  }),
];

export const lesson112: Lesson = {
  id: "bank-u11-hypothesis-testing",
  code: "11-2",
  title: "Hypothesis Testing",
  goal: "I CAN formulate null and alternative hypotheses, compute z test statistics and p-values for means and proportions, make decisions at given significance levels, and interpret Type I/II errors, power and confidence intervals.",
  standards: ["AI.AHL.4.10", "AA.AHL.4.10"],
  vocabulary: [
    {
      term: "Null and alternative hypotheses",
      definition: "$H_0$ states no effect/equality (the claim); $H_1$ states the effect being tested ($>,<,\\ne$).",
    },
    {
      term: "p-value",
      definition: "Probability, assuming $H_0$ true, of a result at least as extreme as observed; reject when p $<\\alpha$.",
    },
    {
      term: "Type I / Type II errors",
      definition: "Type I: reject a true $H_0$ (prob $\\alpha$). Type II: fail to reject a false $H_0$ (prob $\\beta$); power $=1-\\beta$.",
    },
  ],
  concepts: [
    {
      id: "bank-u11-hyp-concepts",
      title: "Hypotheses, errors and p-values",
      skill:
        "State H₀/H₁ for one- and two-tailed tests, explain significance level, Type I/II errors, power, and interpret p-values.",
      lesson: {
        sections: [
          {
            heading: "Tail direction",
            body: "$H_1:\\mu>\\mu_0$ right-tailed; $<$ left-tailed; $\\ne$ two-tailed. The claim always sits in $H_0$.",
          },
          {
            heading: "Errors and power",
            body: "Smaller $\\alpha$ reduces Type I risk but lowers power; larger samples raise power. Multiple testing inflates false positives — use Bonferroni.",
          },
        ],
        keyFormulas: [
          {
            name: "Power",
            statement: "$\\text{power}=1-\\beta=P(\\text{reject }H_0\\mid H_0\\text{ false})$.",
          },
        ],
        workedExample: {
          problem: "p = 0.032. Decide at 5% and 1%.",
          solution: "Reject at 5%, fail to reject at 1%.",
        },
      },
      questions: [...t22a.slice(0, 6), t22a[9], t22b[9], t22c[7], t22c[8], t22c[9], t22d[8]],
    },
    {
      id: "bank-u11-hyp-mean",
      title: "One-sample tests for the mean",
      skill:
        "Compute z = (x̄−μ₀)/(σ/√n) for mean tests, find p-values, compare with critical values, and relate CIs to test conclusions.",
      lesson: {
        sections: [
          {
            heading: "Test statistic",
            body: "$z=\\frac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}$ when σ is known and n is large (or population normal).",
          },
          {
            heading: "CI ↔ test",
            body: "A two-tailed test at level $\\alpha$ rejects iff the $(1-\\alpha)$ CI excludes $\\mu_0$; one-tailed tests need different conventions.",
          },
        ],
        keyFormulas: [
          {
            name: "z-test",
            statement: "$z=\\frac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}$; compare |z| with 1.645/1.96/2.576 or use p.",
          },
        ],
        workedExample: {
          problem: "$\\mu_0=100$, $\\sigma=12$, $n=36$, $\\bar x=104$. Test $H_1:\\mu>100$.",
          solution: "$z=2$, p $=0.0228$ — reject at 5%.",
        },
      },
      questions: [
        t22a[6], t22a[10], t22a[12], t22a[13], t22a[17], t22a[18], t22a[19],
        t22b[0], t22b[2], t22b[4], t22b[6],
        t22c[0], t22c[2], t22c[3],
        t22d[0], t22d[2], t22d[5], t22d[7], t22d[9],
      ],
    },
    {
      id: "bank-u11-hyp-prop",
      title: "Proportion tests and two-sample comparisons",
      skill:
        "Test proportions with z = (p̂−p₀)/√(p₀q₀/n), compare two independent means, and discuss practical vs statistical significance.",
      lesson: {
        sections: [
          {
            heading: "Proportion z-test",
            body: "Use $p_0$ (the claimed value) in the SE under $H_0$: $\\sigma_{\\hat p}=\\sqrt{\\frac{p_0(1-p_0)}{n}}$.",
          },
          {
            heading: "Two-sample z-test",
            body: "$z=\\frac{\\bar x_1-\\bar x_2}{\\sqrt{\\frac{\\sigma_1^2}{n_1}+\\frac{\\sigma_2^2}{n_2}}}$ for independent samples with known SDs.",
          },
        ],
        keyFormulas: [
          {
            name: "Two-sample SE",
            statement: "$\\sigma_{\\bar x_1-\\bar x_2}=\\sqrt{\\sigma_1^2/n_1+\\sigma_2^2/n_2}$; variances add.",
          },
        ],
        workedExample: {
          problem: "$\\hat p=0.58$ vs $p_0=0.65$, $n=200$. Test $H_1:p<0.65$.",
          solution: "$z\\approx-2.08$, p $\\approx0.019$ — reject.",
        },
      },
      questions: [
        t22a[7], t22a[8], t22a[11], t22a[14], t22a[15], t22a[16],
        t22b[1], t22b[3], t22b[5], t22b[7], t22b[8],
        t22c[1], t22c[4], t22c[5], t22c[6],
        t22d[1], t22d[3], t22d[4], t22d[6],
      ],
    },
  ],
};
