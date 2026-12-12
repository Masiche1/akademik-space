import type { Lesson, Question } from "../../../types.ts";
import { mcqQ, tfQ, numQ, openQ } from "./mixlib.ts";

/* ===== Concept 1: Confidence intervals (z and t) ===== */

const c1: Question[] = [
  numQ({
    id: "bank-u15-ci-s1-q1",
    difficulty: "core",
    stem: "Battery lifetimes (hours): 48, 52, 55, 49, 57, 53, 51, 54, 50, 56, 52, 58 ($n=12$). Given $\\bar x=52.92$, $s=3.18$, construct a 95% t-confidence interval ($t^*=2.201$, $SE=0.917$).",
    answers: [{ answer: 50.9, label: "lower bound", tolerance: 0.05 }],
    steps: [
      { reasoning: "CI $=\\bar x\\pm t^*SE=52.92\\pm2.201(0.917)=52.92\\pm2.018$.", working: "$(50.90,\\,54.93)$", markCode: "M" },
      { reasoning: "95% CI is approximately $(50.90,\\,54.93)$ hours.", markCode: "A" },
    ],
    finalAnswer: "$(50.90,\\,54.93)$",
  }),
  mcqQ({
    id: "bank-u15-ci-s1-q2",
    difficulty: "foundation",
    stem: "When constructing a confidence interval for a mean with UNKNOWN population standard deviation and a small sample, you should use:",
    choices: ["The z-distribution with 1.96", "The t-distribution with $df=n-1$", "The chi-square distribution", "The normal table always"],
    correct: 1,
    steps: [
      { reasoning: "Unknown $\\sigma$ + small $n$ → t-distribution; $\\sigma$ known → z.", markCode: "A" },
    ],
    finalAnswer: "t-distribution, $df=n-1$",
  }),
  numQ({
    id: "bank-u15-ci-s1-q3",
    difficulty: "core",
    stem: "Given $\\sigma=18$, $\\bar x=120$, find the 95% CI when (a) $n=36$ and (b) $n=225$.",
    answers: [
      { answer: 5.88, label: "(a) half-width", tolerance: 0.01 },
      { answer: 2.35, label: "(b) half-width", tolerance: 0.01 },
    ],
    unordered: false,
    steps: [
      { reasoning: "(a) $SE=18/6=3$; half-width $=1.96(3)=5.88$; CI $(114.12,\\,125.88)$.", working: "$120\\pm5.88$", part: "(a)", markCode: "M" },
      { reasoning: "(b) $SE=18/15=1.2$; half-width $=1.96(1.2)=2.35$; CI $(117.65,\\,122.35)$.", working: "$120\\pm2.35$", part: "(b)", markCode: "A" },
    ],
    finalAnswer: "(a) $(114.12,125.88)$; (b) $(117.65,122.35)$",
    parts: [
      { label: "(a)", prompt: "CI for $n=36$", marks: 1 },
      { label: "(b)", prompt: "CI for $n=225$", marks: 1 },
    ],
  }),
  numQ({
    id: "bank-u15-ci-s1-q4",
    difficulty: "core",
    stem: "With $\\sigma=18$ and desired margin of error $E=2$ at 95%, find the required sample size ($n=\\left(\\frac{z\\sigma}{E}\\right)^2$).",
    answers: [{ answer: 312 }],
    steps: [
      { reasoning: "$n=\\left(\\frac{1.96\\times18}{2}\\right)^2=311.17$, round UP to 312.", working: "$n=312$", markCode: "M" },
      { reasoning: "Minimum $n=312$.", markCode: "A" },
    ],
    finalAnswer: "$n=312$",
    commonErrors: ["Rounding 311.17 down to 311 — sample size must always round up."],
  }),
  numQ({
    id: "bank-u15-ci-s1-q5",
    difficulty: "core",
    stem: "In a sample of 500, 315 prefer mobile learning. Find the 95% CI for the population proportion.",
    answers: [{ answer: 0.042, label: "half-width", tolerance: 0.002 }],
    steps: [
      { reasoning: "$\\hat p=0.63$; $SE=\\sqrt{0.63(0.37)/500}=0.0216$; CI $=0.63\\pm1.96(0.0216)=0.63\\pm0.042$ → $(0.588,\\,0.672)$.", working: "$0.63\\pm0.042$", markCode: "M" },
      { reasoning: "95% CI $\\approx(0.588,\\,0.672)$, i.e. 58.8%–67.2%.", markCode: "A" },
    ],
    finalAnswer: "$(0.588,\\,0.672)$",
  }),
  numQ({
    id: "bank-u15-ci-s1-q6",
    difficulty: "core",
    stem: "For $n=16$, $\\bar x=42.5$, $s=3.2$ ($SE=0.8$, $df=15$), find the 95% t-confidence interval ($t^*=2.131$).",
    answers: [{ answer: 1.7, label: "half-width", tolerance: 0.01 }],
    steps: [
      { reasoning: "Half-width $=2.131(0.8)=1.705$; CI $=(40.80,\\,44.20)$.", working: "$42.5\\pm1.705$", markCode: "M" },
      { reasoning: "95% CI $\\approx(40.80,\\,44.20)$.", markCode: "A" },
    ],
    finalAnswer: "$(40.80,\\,44.20)$",
  }),
  numQ({
    id: "bank-u15-ci-s2-q1",
    difficulty: "core",
    stem: "For the same data ($n=16$, $\\bar x=42.5$, $s=3.2$), find the 90% and 99% t-confidence intervals ($t^*=1.753$ and $2.947$).",
    answers: [
      { answer: 1.4, label: "90% half-width", tolerance: 0.01 },
      { answer: 2.36, label: "99% half-width", tolerance: 0.01 },
    ],
    unordered: false,
    steps: [
      { reasoning: "90%: $1.753(0.8)=1.402$ → $(41.10,\\,43.90)$. 99%: $2.947(0.8)=2.358$ → $(40.14,\\,44.86)$.", working: "$\\pm1.40$ and $\\pm2.36$", part: "90% half-width", markCode: "M" },
      { reasoning: "Higher confidence → wider interval.", part: "99% half-width", markCode: "A" },
    ],
    finalAnswer: "90%: $(41.10,43.90)$; 99%: $(40.14,44.86)$",
    parts: [
      { label: "90% half-width", prompt: "Half-width of 90% CI", marks: 1 },
      { label: "99% half-width", prompt: "Half-width of 99% CI", marks: 1 },
    ],
  }),
  tfQ({
    id: "bank-u15-ci-s2-q2",
    difficulty: "core",
    stem: "Increasing the confidence level makes a confidence interval wider (for the same data and sample size).",
    answer: true,
    steps: [
      { reasoning: "Higher confidence demands a larger critical value, hence a larger margin of error.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u15-ci-s2-q3",
    difficulty: "core",
    stem: "The correct interpretation of a 95% confidence interval $(50.9,\\,54.9)$ for mean battery life is:",
    choices: [
      "95% of batteries last between 50.9 and 54.9 hours",
      "We are 95% confident the TRUE population mean lies in this interval",
      "The sample mean is certainly 52.9",
      "The interval will contain 95% of future samples",
    ],
    correct: 1,
    steps: [
      { reasoning: "A CI is about the unknown parameter, not individual observations or future samples.", markCode: "A" },
    ],
    finalAnswer: "95% confident the true mean is in the interval",
  }),
  numQ({
    id: "bank-u15-ci-s2-q4",
    difficulty: "core",
    stem: "With $\\sigma=10$, find the required sample sizes for margin of error $E=2$ and $E=1$ at 95% confidence.",
    answers: [
      { answer: 97, label: "E=2" },
      { answer: 385, label: "E=1" },
    ],
    unordered: false,
    steps: [
      { reasoning: "$E=2$: $n=(1.96\\times10/2)^2=96.04\\to97$. $E=1$: $n=(19.6)^2=384.16\\to385$.", working: "$n=97$ and $n=385$", part: "E=2", markCode: "M" },
      { reasoning: "Halving the margin of error quadruples the required $n$.", part: "E=1", markCode: "A" },
    ],
    finalAnswer: "$n=97$ (E=2); $n=385$ (E=1)",
    parts: [
      { label: "E=2", prompt: "Sample size for $E=2$", marks: 1 },
      { label: "E=1", prompt: "Sample size for $E=1$", marks: 1 },
    ],
  }),
  mcqQ({
    id: "bank-u15-ci-s2-q5",
    difficulty: "core",
    stem: "A 95% CI for a difference in means is $(0.317,\\,2.883)$. What does this tell you about $H_0:\\mu_A-\\mu_B=0$ at 5%?",
    choices: [
      "Reject — interval excludes 0",
      "Fail to reject — interval includes 0",
      "Cannot determine",
      "The means are equal",
    ],
    correct: 0,
    steps: [
      { reasoning: "Interval entirely above 0 → significant positive difference; consistent with rejecting $H_0$.", markCode: "A" },
    ],
    finalAnswer: "Reject $H_0$ — interval excludes 0",
  }),
  openQ({
    id: "bank-u15-ci-s2-q6",
    difficulty: "challenge",
    stem: "Explain why quadrupling the sample size only halves the margin of error, and why reaching a very small margin of error can be impractical.",
    steps: [
      { reasoning: "$E=z\\sigma/\\sqrt n$ — error shrinks with $\\sqrt n$, so each halving of $E$ requires ~4× the data; very precise estimates demand very large samples.", markCode: "A" },
    ],
    finalAnswer: "$E\\propto1/\\sqrt n$: 4× data halves error; small errors are costly",
  }),
];

/* ===== Concept 2: One-proportion z-tests and error types ===== */

const c2: Question[] = [
  numQ({
    id: "bank-u15-prop-s1-q1",
    difficulty: "core",
    stem: "A company claims 70% satisfaction. In $n=200$, $x=128$ are satisfied. Find $\\hat p$, the standard error under $H_0:p=0.70$, and the z-statistic (two-tailed test).",
    answers: [{ answer: -1.85, label: "z", tolerance: 0.02 }],
    steps: [
      { reasoning: "$\\hat p=0.64$; $SE=\\sqrt{0.7(0.3)/200}=0.0324$; $z=\\frac{0.64-0.70}{0.0324}=-1.852$.", working: "$z=-1.852$, $p=0.0641$ — fail to reject", markCode: "M" },
      { reasoning: "$z\\approx-1.85$; p-value $\\approx0.064>0.05$, insufficient evidence against 70%.", markCode: "A" },
    ],
    finalAnswer: "$z\\approx-1.85$; fail to reject",
  }),
  numQ({
    id: "bank-u15-prop-s1-q2",
    difficulty: "core",
    stem: "A programme claims a 60% pass rate. In $n=200$, $x=132$ pass. Find the z-statistic for $H_1:p>0.60$ and state the decision at 5%.",
    answers: [{ answer: 1.73, tolerance: 0.02 }],
    steps: [
      { reasoning: "$\\hat p=0.66$; $SE=\\sqrt{0.6(0.4)/200}=0.0346$; $z=\\frac{0.66-0.60}{0.0346}=1.732$; one-tailed $p=0.0416<0.05$ → reject.", working: "$z=1.732$, $p=0.0416$", markCode: "M" },
      { reasoning: "$z\\approx1.73$; reject $H_0$ — evidence the pass rate improved.", markCode: "A" },
    ],
    finalAnswer: "$z\\approx1.73$; reject",
  }),
  numQ({
    id: "bank-u15-prop-s1-q3",
    difficulty: "core",
    stem: "A company claims 85% renewal. In $n=300$, $x=240$ renew. Find the z-statistic for $H_1:p<0.85$ (left-tailed) and the p-value.",
    answers: [{ answer: -2.43, tolerance: 0.02 }],
    steps: [
      { reasoning: "$\\hat p=0.80$; $SE=\\sqrt{0.85(0.15)/300}=0.0206$; $z=\\frac{0.80-0.85}{0.0206}=-2.425$; $p=0.00765<0.05$ → reject.", working: "$z=-2.425$, $p=0.00765$", markCode: "M" },
      { reasoning: "$z\\approx-2.43$; reject — renewal rate has fallen.", markCode: "A" },
    ],
    finalAnswer: "$z\\approx-2.43$; reject",
  }),
  mcqQ({
    id: "bank-u15-prop-s1-q4",
    difficulty: "foundation",
    stem: "A Type I error occurs when you:",
    choices: [
      "Fail to reject a false $H_0$",
      "Reject $H_0$ when it is actually true",
      "Accept $H_1$ correctly",
      "Compute the wrong p-value",
    ],
    correct: 1,
    steps: [
      { reasoning: "Type I = false positive: rejecting a true null. Its probability is $\\alpha$.", markCode: "A" },
    ],
    finalAnswer: "Rejecting a true $H_0$",
  }),
  mcqQ({
    id: "bank-u15-prop-s1-q5",
    difficulty: "foundation",
    stem: "A Type II error occurs when you:",
    choices: [
      "Reject $H_0$ when false",
      "Fail to reject $H_0$ when it is actually false",
      "Use the wrong test",
      "Set $\\alpha$ too small",
    ],
    correct: 1,
    steps: [
      { reasoning: "Type II = false negative: missing a real effect. Its probability is $\\beta$; power $=1-\\beta$.", markCode: "A" },
    ],
    finalAnswer: "Failing to reject a false $H_0$",
  }),
  tfQ({
    id: "bank-u15-prop-s1-q6",
    difficulty: "core",
    stem: "A 5% significance level means there is a 5% probability of a Type I error assuming $H_0$ is true.",
    answer: true,
    steps: [
      { reasoning: "By definition $\\alpha=P(\\text{reject }H_0\\mid H_0\\text{ true})=0.05$.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u15-prop-s1-q7",
    difficulty: "core",
    stem: "For a two-tailed z-test at 5%, the critical values and rejection regions are:",
    choices: [
      "$\\pm1.645$; reject if $z<-1.645$ or $z>1.645$",
      "$\\pm1.96$; reject if $z<-1.96$ or $z>1.96$",
      "$\\pm2.576$; reject if $|z|>2.576$",
      "$\\pm1.96$; reject only if $z>1.96$",
    ],
    correct: 1,
    steps: [
      { reasoning: "Two-tailed 5% splits $\\alpha$ into two 2.5% tails → critical values $\\pm1.96$.", working: "$z_{0.025}=1.96$", markCode: "M" },
      { reasoning: "Reject outside $(-1.96,\\,1.96)$.", markCode: "A" },
    ],
    finalAnswer: "$\\pm1.96$",
  }),
  mcqQ({
    id: "bank-u15-prop-s1-q8",
    difficulty: "challenge",
    stem: "With $z=1.85$: a RIGHT-tailed test at 5% gives $p=0.0322$ (reject); a TWO-tailed test gives $p=0.0644$ (fail to reject). The key lesson is:",
    choices: [
      "One-tailed tests are always better",
      "The alternative hypothesis must be chosen BEFORE seeing data — it changes the p-value",
      "Two-tailed tests are always wrong",
      "z=1.85 is always significant",
    ],
    correct: 1,
    steps: [
      { reasoning: "Tail choice is a design decision; switching after seeing data inflates error rates.", markCode: "A" },
    ],
    finalAnswer: "Choose tails before looking at data",
  }),
  numQ({
    id: "bank-u15-prop-s1-q9",
    difficulty: "core",
    stem: "Given $z=1.85$, compute (a) the right-tailed p-value and (b) the two-tailed p-value.",
    answers: [
      { answer: 0.0322, label: "(a)", tolerance: 0.001 },
      { answer: 0.0644, label: "(b)", tolerance: 0.001 },
    ],
    unordered: false,
    steps: [
      { reasoning: "(a) $P(Z>1.85)=0.0322$. (b) $2\\times0.0322=0.0644$.", working: "$p=0.0322$ and $0.0644$", part: "(a)", markCode: "M" },
      { reasoning: "Right-tailed rejects at 5%; two-tailed does not.", part: "(b)", markCode: "A" },
    ],
    finalAnswer: "(a) $0.0322$; (b) $0.0644$",
    parts: [
      { label: "(a)", prompt: "Right-tailed p-value", marks: 1 },
      { label: "(b)", prompt: "Two-tailed p-value", marks: 1 },
    ],
  }),
  mcqQ({
    id: "bank-u15-prop-s2-q1",
    difficulty: "core",
    stem: "For a two-tailed z-test at 5%, which statistics lead to rejecting $H_0$?",
    choices: [
      "$z=1.82$ only",
      "$z=-2.15$ and $z=2.70$",
      "$z=1.82$ and $z=1.90$",
      "None of them",
    ],
    correct: 1,
    steps: [
      { reasoning: "Reject when $|z|>1.96$: $|-2.15|=2.15$ and $|2.70|$ exceed it; $1.82<1.96$ does not.", markCode: "A" },
    ],
    finalAnswer: "$z=-2.15$ and $z=2.70$",
  }),
  numQ({
    id: "bank-u15-prop-s2-q2",
    difficulty: "core",
    stem: "Delivery times: $\\mu_0=30$, $n=64$, $\\bar x=32$, $\\sigma=8$. Find (a) the 95% CI and (b) the two-tailed p-value for $H_0:\\mu=30$.",
    answers: [
      { answer: 30.04, label: "(a) lower bound", tolerance: 0.01 },
      { answer: 0.0455, label: "(b) p-value", tolerance: 0.001 },
    ],
    unordered: false,
    steps: [
      { reasoning: "(a) $SE=8/8=1$; CI $=32\\pm1.96=(30.04,\\,33.96)$ — excludes 30. (b) $z=2$; $p=0.0455<0.05$ → reject; consistent with CI.", working: "CI $(30.04,33.96)$; $p=0.0455$", part: "(a) lower bound", markCode: "M" },
      { reasoning: "Reject $H_0$; CI and test agree.", part: "(b) p-value", markCode: "A" },
    ],
    finalAnswer: "CI $(30.04,33.96)$; $p=0.0455$, reject",
    parts: [
      { label: "(a) lower bound", prompt: "Lower bound of 95% CI", marks: 1 },
      { label: "(b) p-value", prompt: "Two-tailed p-value", marks: 1 },
    ],
  }),
  openQ({
    id: "bank-u15-prop-s2-q3",
    difficulty: "core",
    stem: "A medicine trial defines $H_0$: 'not effective' and $H_1$: 'effective'. Describe the consequence of a Type I error and of a Type II error in this context, and state what a 5% significance level controls.",
    steps: [
      { reasoning: "Type I: conclude the medicine works when it doesn't (approve an ineffective drug). Type II: miss a genuinely effective medicine. $\\alpha=0.05$ caps the Type I error probability at 5% when $H_0$ is true.", markCode: "A" },
    ],
    finalAnswer: "Type I = approve ineffective drug; Type II = miss effective drug; $\\alpha$ controls P(Type I)",
  }),
];

/* ===== Concept 3: t-tests, chi-square tests and correlation significance ===== */

const c3: Question[] = [
  numQ({
    id: "bank-u15-ttest-s1-q1",
    difficulty: "challenge",
    stem: "Independent two-sample t-test: Group A ($n=45$, $\\bar x=74$, $s=9$), Group B ($n=50$, $\\bar x=78$, $s=8$), equal variances. Compute the pooled variance and the t-statistic.",
    answers: [{ answer: -2.29, label: "t", tolerance: 0.02 }],
    steps: [
      { reasoning: "$s_p^2=\\frac{44(81)+49(64)}{93}=72.04$; $SE=8.488\\sqrt{1/45+1/50}=1.744$; $t=\\frac{74-78}{1.744}=-2.293$, df $=93$, $p=0.0241$ → reject.", working: "$t=-2.293$", markCode: "M" },
      { reasoning: "$t\\approx-2.29$; significant difference between means.", markCode: "A" },
    ],
    finalAnswer: "$t\\approx-2.29$; reject",
  }),
  numQ({
    id: "bank-u15-ttest-s1-q2",
    difficulty: "challenge",
    stem: "Paired t-test: heart-rate reductions (before−after) are 8, 6, 10, 5, 7, 9, 4, 6, 11, 4. Given $\\bar d=7$, $s_d=2.449$, find the t-statistic and df.",
    answers: [{ answer: 9.04, tolerance: 0.01 }],
    steps: [
      { reasoning: "$SE=2.449/\\sqrt{10}=0.7746$; $t=7/0.7746=9.037$; df $=9$; $p\\approx4\\times10^{-6}$ → strong reject.", working: "$t=9.037$, df $=9$", markCode: "M" },
      { reasoning: "$t\\approx9.04$; very strong evidence of reduction.", markCode: "A" },
    ],
    finalAnswer: "$t\\approx9.04$, df $=9$",
  }),
  numQ({
    id: "bank-u15-ttest-s1-q3",
    difficulty: "challenge",
    stem: "Two independent groups: A ($n=18$, $\\bar x=52.4$, $s=2.1$), B ($n=20$, $\\bar x=50.8$, $s=1.8$). Compute the t-statistic for $H_0:\\mu_A=\\mu_B$ and the 95% CI for $\\mu_A-\\mu_B$ ($t^*=2.028$, df $=36$).",
    answers: [{ answer: 2.53, label: "t", tolerance: 0.01 }],
    steps: [
      { reasoning: "$s_p=1.947$; $SE=1.947\\sqrt{1/18+1/20}=0.633$; $t=1.6/0.633=2.529$; $p=0.016$ → reject. CI: $1.6\\pm2.028(0.633)=(0.32,\\,2.88)$.", working: "$t=2.529$; CI $(0.317,2.883)$", markCode: "M" },
      { reasoning: "$t\\approx2.53$; CI excludes 0 — A's mean is higher.", markCode: "A" },
    ],
    finalAnswer: "$t\\approx2.53$; CI $(0.317,2.883)$",
  }),
  mcqQ({
    id: "bank-u15-ttest-s1-q4",
    difficulty: "core",
    stem: "When should a PAIRED t-test be used instead of an independent two-sample t-test?",
    choices: [
      "When sample sizes differ",
      "When the same subjects are measured before and after a treatment",
      "When variances are unequal",
      "When $\\sigma$ is known",
    ],
    correct: 1,
    steps: [
      { reasoning: "Paired tests analyse differences within matched/related observations — removes between-subject variability.", markCode: "A" },
    ],
    finalAnswer: "Related/before-after measurements",
  }),
  numQ({
    id: "bank-u15-chi2-s1-q1",
    difficulty: "core",
    stem: "A fair die rolled 120 times gives observed 14, 18, 22, 16, 28, 22. Compute the chi-square statistic ($E=20$ each).",
    answers: [{ answer: 6.4, tolerance: 0.01 }],
    steps: [
      { reasoning: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}=\\frac{36+4+4+16+64+4}{20}=\\frac{128}{20}=6.40$; df $=5$; crit $=11.070$ → fail to reject (die fair).", working: "$\\chi^2=6.40$", markCode: "M" },
      { reasoning: "$\\chi^2=6.40<11.07$ — insufficient evidence of bias.", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=6.40$",
  }),
  numQ({
    id: "bank-u15-chi2-s1-q2",
    difficulty: "core",
    stem: "A company claims package proportions 0.40, 0.30, 0.20, 0.10. Observed (of 250): 96, 82, 45, 27. Compute the chi-square statistic.",
    answers: [{ answer: 1.47, tolerance: 0.01 }],
    steps: [
      { reasoning: "Expected: 100, 75, 50, 25. $\\chi^2=\\frac{16}{100}+\\frac{49}{75}+\\frac{25}{50}+\\frac{4}{25}=0.16+0.653+0.5+0.16=1.473$; df $=3$; crit $=7.815$ → fail to reject.", working: "$\\chi^2=1.473$", markCode: "M" },
      { reasoning: "$\\chi^2\\approx1.47$; data consistent with claims.", markCode: "A" },
    ],
    finalAnswer: "$\\chi^2=1.473$",
  }),
  numQ({
    id: "bank-u15-chi2-s1-q3",
    difficulty: "challenge",
    stem: "Accomodation vs performance (200 students): on-campus 45/35/20, off-campus 25/40/35 (high/average/low). The chi-square statistic is 10.139 with df $=2$. State the critical value at 5%, the decision, and the approximate p-value.",
    answers: [{ answer: 5.99, label: "critical value", tolerance: 0.01 }],
    steps: [
      { reasoning: "$\\chi^2_{crit}(2)=5.991$; $10.139>5.991$ → reject $H_0$; $p\\approx0.0063$ — association exists (but not causation).", working: "$\\chi^2=10.139>5.991$, $p=0.0063$", markCode: "M" },
      { reasoning: "Reject independence — significant association.", markCode: "A" },
    ],
    finalAnswer: "Reject; $p\\approx0.0063$",
  }),
  mcqQ({
    id: "bank-u15-chi2-s1-q4",
    difficulty: "core",
    stem: "For a chi-square test of independence with a 2×3 table, the degrees of freedom are:",
    choices: ["2", "3", "5", "6"],
    correct: 2,
    steps: [
      { reasoning: "$df=(r-1)(c-1)=(2-1)(3-1)=2$.", working: "$df=2$", markCode: "M" },
      { reasoning: "$df=2$; critical value at 5% is 5.991.", markCode: "A" },
    ],
    finalAnswer: "$df=2$",
  }),
  mcqQ({
    id: "bank-u15-chi2-s1-q5",
    difficulty: "core",
    stem: "Which is NOT a valid assumption for a chi-square test?",
    choices: [
      "Observations are independent",
      "Data are frequency counts",
      "Expected frequencies should be at least 5",
      "The data must be normally distributed",
    ],
    correct: 3,
    steps: [
      { reasoning: "Chi-square needs counts and adequate expected frequencies — not normality of the raw data.", markCode: "A" },
    ],
    finalAnswer: "Normal distribution of data",
  }),
  numQ({
    id: "bank-u15-corr-s1-q1",
    difficulty: "core",
    stem: "Test whether $\\rho=0$ for $n=25$, $r=0.52$. Compute $t=r\\sqrt{\\frac{n-2}{1-r^2}}$, state df, and give the two-tailed p-value.",
    answers: [{ answer: 2.92, tolerance: 0.01 }],
    steps: [
      { reasoning: "$t=0.52\\sqrt{23/(1-0.2704)}=0.52\\sqrt{31.52}=0.52(5.613)=2.92$; df $=23$; $p\\approx0.0077$ → reject $H_0$.", working: "$t=2.92$, df $=23$, $p=0.0077$", markCode: "M" },
      { reasoning: "$t\\approx2.92$; significant linear correlation.", markCode: "A" },
    ],
    finalAnswer: "$t=2.92$, df $=23$, $p\\approx0.0077$",
  }),
  numQ({
    id: "bank-u15-corr-s1-q2",
    difficulty: "core",
    stem: "Test $\\rho=0$ for $n=15$, $r=0.61$. Compute the t-statistic, df, and p-value.",
    answers: [{ answer: 2.78, tolerance: 0.01 }],
    steps: [
      { reasoning: "$t=0.61\\sqrt{13/(1-0.3721)}=0.61\\sqrt{20.70}=0.61(4.550)=2.776$; df $=13$; $p=0.01575<0.05$ → reject.", working: "$t=2.776$, df $=13$, $p=0.0158$", markCode: "M" },
      { reasoning: "$t\\approx2.78$; significant correlation.", markCode: "A" },
    ],
    finalAnswer: "$t=2.776$, df $=13$, $p\\approx0.0158$",
  }),
  mcqQ({
    id: "bank-u15-corr-s1-q3",
    difficulty: "challenge",
    stem: "Study A ($n=15$, $r=0.60$) gives $t=2.70$, df $=13$; Study B ($n=100$, $r=0.25$) gives $t=2.56$, df $=98$. Both are significant. The lesson is:",
    choices: [
      "Larger $r$ always means more significant",
      "Large samples can make small correlations statistically significant — practical importance differs from significance",
      "Study A is wrong",
      "df doesn't matter",
    ],
    correct: 1,
    steps: [
      { reasoning: "The t-statistic scales with $\\sqrt n$ — big samples detect tiny $r$; significance $\\neq$ importance.", markCode: "A" },
    ],
    finalAnswer: "Significance depends on n as well as r",
  }),
  openQ({
    id: "bank-u15-corr-s1-q4",
    difficulty: "challenge",
    stem: "Match each scenario to its test: (a) mean with unknown $\\sigma$, one sample; (b) proportion vs claimed value; (c) two categorical variables; (d) before/after on same subjects; (e) observed vs claimed frequencies; (f) two independent group means; (g) correlation significance; (h) mean with known $\\sigma$.",
    steps: [
      { reasoning: "(a) one-sample t-test; (b) one-proportion z-test; (c) chi-square independence; (d) paired t-test; (e) chi-square GOF; (f) independent two-sample t-test; (g) correlation t-test; (h) z-interval.", markCode: "A" },
    ],
    finalAnswer: "t-test; z-prop; chi-sq indep; paired t; chi-sq GOF; two-sample t; corr t; z-CI",
  }),
  openQ({
    id: "bank-u15-corr-s2-q1",
    difficulty: "core",
    stem: "A school runs a before/after maths assessment on 20 learners: mean improvement 4.2 marks, SD of differences 5. Outline the paired t-test: hypotheses, test statistic, and what additional analysis would strengthen the causal claim.",
    steps: [
      { reasoning: "$H_0:\\mu_d=0$, $H_1:\\mu_d>0$; $SE=5/\\sqrt{20}=1.118$, $t=4.2/1.118=3.76$, df $=19$, $p<0.01$ → reject. Strengthen with a control group and confounder checks (tuition, teacher, difficulty).", markCode: "A" },
    ],
    finalAnswer: "$t\\approx3.76$, df $=19$ — significant; add control group for causation",
  }),
];

export const lesson151: Lesson = {
  id: "bank-u15-cit",
  code: "15-1",
  title: "Confidence Intervals and Hypothesis Tests",
  goal: "I CAN construct z- and t-confidence intervals for means and proportions, determine required sample sizes, carry out one-proportion z-tests and t-tests, run chi-square tests, and test correlation significance.",
  standards: ["IB.AI.AHL.4.10", "IB.AA.AHL.4.11", "IB.AI.SL.4.11"],
  vocabulary: [
    {
      term: "Confidence interval",
      definition: "$\\hat\\theta\\pm z^*SE$ (or $t^*SE$) — an interval estimate of a population parameter with stated confidence.",
    },
    {
      term: "Type I / Type II error",
      definition: "Type I: reject true $H_0$ (probability $\\alpha$). Type II: fail to reject false $H_0$ (probability $\\beta$); power $=1-\\beta$.",
    },
    {
      term: "Chi-square test",
      definition: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$ comparing observed and expected frequencies for GOF or independence.",
    },
  ],
  concepts: [
    {
      id: "bank-u15-confidence",
      title: "Confidence intervals",
      skill:
        "Construct intervals for means (z when $\\sigma$ known, t when unknown) and proportions, interpret them correctly, and compute required sample sizes.",
      lesson: {
        sections: [
          {
            heading: "Mean intervals",
            body: "Known $\\sigma$: $\\bar x\\pm z^*\\frac{\\sigma}{\\sqrt n}$. Unknown $\\sigma$: use $s$ and $t^*$ with $df=n-1$ — critical values are larger for small samples and higher confidence.",
          },
          {
            heading: "Proportion intervals and sample size",
            body: "$\\hat p\\pm z^*\\sqrt{\\hat p(1-\\hat p)/n}$. Required $n=\\left(\\frac{z^*\\sigma}{E}\\right)^2$, always rounded UP; halving the margin of error quadruples $n$.",
          },
        ],
        keyFormulas: [
          {
            name: "Mean CI (t)",
            statement: "$\\bar x\\pm t^*\\,\\frac{s}{\\sqrt n}$, $df=n-1$",
          },
          {
            name: "Proportion CI",
            statement: "$\\hat p\\pm z^*\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}$",
          },
          {
            name: "Sample size",
            statement: "$n=\\left(\\frac{z^*\\sigma}{E}\\right)^2$ (round up)",
          },
        ],
        workedExample: {
          problem: "$n=12$, $\\bar x=52.92$, $s=3.18$: 95% t-CI?",
          solution: "$SE=0.917$, $t^*=2.201$ → $(50.90,\\,54.93)$ hours.",
        },
      },
      questions: c1,
    },
    {
      id: "bank-u15-proportion-tests",
      title: "Proportion tests and error types",
      skill:
        "State hypotheses, compute z-statistics and p-values for one-proportion tests, distinguish one- vs two-tailed decisions, and identify Type I/II errors.",
      lesson: {
        sections: [
          {
            heading: "The z-test for a proportion",
            body: "Under $H_0:p=p_0$, $SE=\\sqrt{p_0(1-p_0)/n}$ and $z=\\frac{\\hat p-p_0}{SE}$. Two-tailed p $=2P(Z>|z|)$; one-tailed uses a single tail. Reject when $p<\\alpha$.",
          },
          {
            heading: "Errors",
            body: "Type I (false positive) probability is $\\alpha$; Type II (false negative) is $\\beta$; power $=1-\\beta$. Tail choice must be fixed before seeing data.",
          },
        ],
        keyFormulas: [
          {
            name: "Proportion z-statistic",
            statement: "$z=\\frac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}$",
          },
        ],
        workedExample: {
          problem: "Claim $p=0.70$; $\\hat p=0.64$, $n=200$.",
          solution: "$SE=0.0324$, $z=-1.852$, two-tailed $p=0.064$ → fail to reject at 5%.",
        },
      },
      questions: c2,
    },
    {
      id: "bank-u15-ttests",
      title: "t-tests, chi-square and correlation significance",
      skill:
        "Carry out independent and paired t-tests, chi-square goodness-of-fit and independence tests, and test whether a correlation is significant.",
      lesson: {
        sections: [
          {
            heading: "t-tests",
            body: "Independent: $t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}}$, $s_p$ pooled, $df=n_1+n_2-2$. Paired: work on differences $d_i$ with $df=n-1$.",
          },
          {
            heading: "Chi-square and correlation",
            body: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$ with $df=(r-1)(c-1)$ for independence or $k-1$ for GOF. Correlation test: $t=r\\sqrt{\\frac{n-2}{1-r^2}}$, $df=n-2$.",
          },
        ],
        keyFormulas: [
          {
            name: "Pooled variance",
            statement: "$s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$",
          },
          {
            name: "Chi-square",
            statement: "$\\chi^2=\\sum\\frac{(O-E)^2}{E}$",
          },
          {
            name: "Correlation t",
            statement: "$t=r\\sqrt{\\frac{n-2}{1-r^2}}$, $df=n-2$",
          },
        ],
        workedExample: {
          problem: "Die rolled 120 times, observed 14,18,22,16,28,22.",
          solution: "$E=20$; $\\chi^2=6.40$, df $=5$, crit $=11.07$ → fail to reject fair die.",
        },
      },
      questions: c3,
    },
  ],
};
