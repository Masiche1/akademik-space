import type { Lesson, Question } from "../../../types.ts";
import { mcqQ, tfQ, numQ, openQ } from "./mixlib.ts";

/* ===== Concept 1: Spearman's rank correlation ===== */

const c1: Question[] = [
  numQ({
    id: "bank-u14-spear-s1-q1",
    difficulty: "core",
    stem: "Two examiners rank six students. The rank differences are $d=-1,1,0,-1,1,0$. Calculate $\\sum d^2$.",
    answers: [{ answer: 4 }],
    steps: [
      { reasoning: "Square each difference and add.", working: "$(-1)^2+1^2+0+(-1)^2+1^2+0=4$", markCode: "M" },
      { reasoning: "$\\sum d^2=4$.", markCode: "A" },
    ],
    finalAnswer: "$4$",
  }),
  numQ({
    id: "bank-u14-spear-s1-q2",
    difficulty: "core",
    stem: "For $n=6$ students with $\\sum d^2=4$, calculate Spearman's $r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$.",
    answers: [{ answer: 0.886, tolerance: 0.001 }],
    steps: [
      { reasoning: "Apply the formula.", working: "$r_s=1-\\frac{24}{6\\times35}=1-0.1143=0.886$", markCode: "M" },
      { reasoning: "$r_s\\approx0.886$ — strong positive agreement.", markCode: "A" },
    ],
    finalAnswer: "$r_s\\approx0.886$",
  }),
  numQ({
    id: "bank-u14-spear-s1-q3",
    difficulty: "core",
    stem: "Given $n=8$ and $\\sum d^2=140$, calculate Spearman's $r_s$.",
    answers: [{ answer: -0.667, tolerance: 0.001 }],
    steps: [
      { reasoning: "$r_s=1-\\frac{6(140)}{8(64-1)}=1-\\frac{840}{504}=1-1.667=-0.667$.", working: "$r_s\\approx-0.667$", markCode: "M" },
      { reasoning: "Moderate-to-strong negative rank association.", markCode: "A" },
    ],
    finalAnswer: "$r_s\\approx-0.667$",
  }),
  mcqQ({
    id: "bank-u14-spear-s1-q4",
    difficulty: "foundation",
    stem: "Spearman's rank correlation is most appropriate when the data are:",
    choices: [
      "Continuous and normally distributed",
      "Ordinal ranks or when Pearson's assumptions fail",
      "Categorical with no ordering",
      "Only two values",
    ],
    correct: 1,
    steps: [
      { reasoning: "Spearman works on ranks — ideal for ordinal data, ties aside, and robust to outliers/non-linearity.", markCode: "A" },
    ],
    finalAnswer: "Ordinal/ranked data",
  }),
  mcqQ({
    id: "bank-u14-spear-s1-q5",
    difficulty: "core",
    stem: "A researcher obtains $r_s=0.92$ between two ranked variables. The correct interpretation is:",
    choices: [
      "One variable causes the other",
      "The rankings agree very strongly and positively",
      "The variables are identical",
      "The result is definitely wrong",
    ],
    correct: 1,
    steps: [
      { reasoning: "$r_s=0.92$ means very strong positive rank agreement — but says nothing about causation.", markCode: "A" },
    ],
    finalAnswer: "Very strong positive rank agreement",
  }),
  tfQ({
    id: "bank-u14-spear-s1-q6",
    difficulty: "core",
    stem: "A perfect Spearman correlation of $r_s=1$ means every pair of ranks is identical.",
    answer: true,
    steps: [
      { reasoning: "$r_s=1\\Rightarrow\\sum d^2=0\\Rightarrow$ all $d=0$ — rankings coincide exactly.", markCode: "A" },
    ],
  }),
  numQ({
    id: "bank-u14-spear-s2-q1",
    difficulty: "core",
    stem: "Eight products are ranked by two reviewers. The rank differences are $d=-1,1,0,-1,1,0,-1,1$. Calculate $r_s$.",
    answers: [{ answer: 0.929, tolerance: 0.001 }],
    steps: [
      { reasoning: "$\\sum d^2=6$; $r_s=1-\\frac{36}{8\\times63}=1-0.0714=0.929$.", working: "$r_s\\approx0.929$", markCode: "M" },
      { reasoning: "Strong positive agreement between reviewers.", markCode: "A" },
    ],
    finalAnswer: "$r_s\\approx0.929$",
  }),
  numQ({
    id: "bank-u14-spear-s2-q2",
    difficulty: "core",
    stem: "Ten learners are ranked in mathematics and computer science. The rank differences are all $\\pm1$, giving $\\sum d^2=10$. Calculate $r_s$.",
    answers: [{ answer: 0.939, tolerance: 0.001 }],
    steps: [
      { reasoning: "$r_s=1-\\frac{60}{10\\times99}=1-0.0606=0.939$.", working: "$r_s\\approx0.939$", markCode: "M" },
      { reasoning: "Very strong positive association between the subjects' ranks.", markCode: "A" },
    ],
    finalAnswer: "$r_s\\approx0.939$",
  }),
  numQ({
    id: "bank-u14-spear-s2-q3",
    difficulty: "challenge",
    stem: "Ten students have mathematics/physics rank pairs giving $\\sum d^2=22$. Calculate $r_s$.",
    answers: [{ answer: 0.867, tolerance: 0.001 }],
    steps: [
      { reasoning: "$r_s=1-\\frac{132}{10\\times99}=1-0.1333=0.867$.", working: "$r_s\\approx0.867$", markCode: "M" },
      { reasoning: "Strong positive rank association.", markCode: "A" },
    ],
    finalAnswer: "$r_s\\approx0.867$",
  }),
  mcqQ({
    id: "bank-u14-spear-s2-q4",
    difficulty: "challenge",
    stem: "Tied ranks (e.g. two judges both give rank 1.5) require special treatment because:",
    choices: [
      "The formula $1-\\frac{6\\sum d^2}{n(n^2-1)}$ assumes no ties",
      "Ties always give $r_s=0$",
      "Tied data cannot be ranked",
      "Spearman cannot handle more than 5 items",
    ],
    correct: 0,
    steps: [
      { reasoning: "The simplified formula assumes distinct ranks; ties need mid-ranks and a tie correction (or software).", markCode: "A" },
    ],
    finalAnswer: "Formula assumes no ties",
  }),
  mcqQ({
    id: "bank-u14-spear-s2-q5",
    difficulty: "core",
    stem: "Compared with Pearson's $r$, Spearman's $r_s$ is generally MORE robust to:",
    choices: [
      "Sampling error",
      "Outliers and non-linear (but monotonic) relationships",
      "Small sample sizes only",
      "Nothing — they are identical",
    ],
    correct: 1,
    steps: [
      { reasoning: "Ranking reduces the influence of extreme values and detects any monotonic trend, not just linear.", markCode: "A" },
    ],
    finalAnswer: "Outliers and monotonic non-linearity",
  }),
  mcqQ({
    id: "bank-u14-spear-s2-q6",
    difficulty: "core",
    stem: "A Spearman coefficient of $r_s=-0.78$ between two educational-development rankings means:",
    choices: [
      "Strong positive agreement",
      "Strong negative rank association — higher rank on one tends to pair with lower rank on the other",
      "No relationship",
      "Perfect agreement",
    ],
    correct: 1,
    steps: [
      { reasoning: "Negative sign = inverse ranking; $|r_s|=0.78$ is strong.", markCode: "A" },
    ],
    finalAnswer: "Strong negative rank association",
  }),
  tfQ({
    id: "bank-u14-spear-s2-q7",
    difficulty: "foundation",
    stem: "Spearman's correlation can be used on interval data after converting values to ranks.",
    answer: true,
    steps: [
      { reasoning: "Any data can be ranked; Spearman then measures monotonic association of the ranks.", markCode: "A" },
    ],
  }),
  openQ({
    id: "bank-u14-spear-s2-q8",
    difficulty: "core",
    stem: "Household income and monthly expenditure show $r=0.9$ (Pearson) and $r_s=0.85$ (Spearman). Explain one situation where Spearman would be preferred and how an extreme outlier affects each coefficient differently.",
    steps: [
      { reasoning: "Spearman preferred for skewed income data, ordinal measures, or monotonic non-linear trends. An extreme outlier inflates Pearson's $r$ disproportionately; Spearman's ranks bound its influence.", working: "Ranks cap leverage; Pearson uses raw squared deviations", markCode: "A" },
    ],
    finalAnswer: "Spearman preferred for skewed/ordinal/monotonic data; outliers distort Pearson more than Spearman",
  }),
  openQ({
    id: "bank-u14-spear-s3-q1",
    difficulty: "challenge",
    stem: "Two judges rank 8 participants with some tied ranks (1.5, 1.5). Explain why ties need special treatment, how mid-ranks are assigned, and why the simplified formula may be inaccurate here.",
    steps: [
      { reasoning: "Tied items share the average of the ranks they would occupy (mid-ranks). The formula $1-\\frac{6\\sum d^2}{n(n^2-1)}$ assumes untied ranks; with ties a correction term is needed or software should be used.", markCode: "A" },
    ],
    finalAnswer: "Mid-ranks average tied positions; simplified formula invalid with ties — use tie-corrected formula or software",
  }),
];

/* ===== Concept 2: Regression diagnostics and multiple regression ===== */

const c2: Question[] = [
  numQ({
    id: "bank-u14-diag-s1-q1",
    difficulty: "core",
    stem: "For actual/predicted scores (65,60), (72,75), (80,78), (85,88), (90,86), find the residual for the student with the largest absolute residual.",
    answers: [{ answer: 5, tolerance: 0.01 }],
    steps: [
      { reasoning: "Residuals: $5,-3,2,-3,4$. Largest absolute is student A with $e=5$.", working: "$|e|$: $5,3,2,3,4$", markCode: "M" },
      { reasoning: "Largest absolute residual is $+5$ (student A).", markCode: "A" },
    ],
    finalAnswer: "$e=5$ for student A",
  }),
  numQ({
    id: "bank-u14-diag-s1-q2",
    difficulty: "core",
    stem: "A model predicts 75 for a learner who actually scores 82. Calculate the residual and state whether the model over- or under-estimated.",
    answers: [{ answer: 7 }],
    steps: [
      { reasoning: "$e=y-\\hat y=82-75=7>0$ — actual exceeds prediction, so the model UNDER-estimated.", working: "$e=+7$", markCode: "M" },
      { reasoning: "Residual $+7$; under-estimate.", markCode: "A" },
    ],
    finalAnswer: "$e=+7$, under-estimate",
  }),
  numQ({
    id: "bank-u14-diag-s1-q3",
    difficulty: "core",
    stem: "A regression has $r=0.85$. Calculate $R^2$ and interpret it.",
    answers: [{ answer: 0.7225, tolerance: 0.001 }],
    steps: [
      { reasoning: "$R^2=r^2=0.7225$ — about 72% of the variation in $y$ is explained by the model.", working: "$0.85^2=0.7225$", markCode: "M" },
      { reasoning: "$R^2\\approx0.72$.", markCode: "A" },
    ],
    finalAnswer: "$R^2=0.7225$ (72% of variance explained)",
  }),
  mcqQ({
    id: "bank-u14-diag-s1-q4",
    difficulty: "core",
    stem: "Two models on the same data have $R^2$ of 0.72 (A) and 0.91 (B). Which statement is correct?",
    choices: [
      "Model B is automatically better in every way",
      "B explains more variance, but other factors (residual patterns, parsimony, context) also matter",
      "A is better because it is simpler",
      "R² cannot be compared",
    ],
    correct: 1,
    steps: [
      { reasoning: "Higher $R^2$ means more variance explained, but overfitting, residual diagnostics and interpretability matter too.", markCode: "A" },
    ],
    finalAnswer: "B explains more variance; other checks still needed",
  }),
  mcqQ({
    id: "bank-u14-diag-s1-q5",
    difficulty: "core",
    stem: "A regression fitted on 1–8 study hours predicts a score for 15 hours. The key problem is:",
    choices: [
      "The prediction is always wrong",
      "Extrapolation beyond the data range is unreliable — the relationship may not hold",
      "15 is not an integer",
      "The model must be quadratic",
    ],
    correct: 1,
    steps: [
      { reasoning: "The line is only validated on [1,8]; at 15 the true relationship may curve or change.", markCode: "A" },
    ],
    finalAnswer: "Unreliable extrapolation",
  }),
  numQ({
    id: "bank-u14-diag-s2-q1",
    difficulty: "core",
    stem: "For $\\hat y=12+4.5x$ with data $(x,y)$: (2,22), (4,28), (6,42), (8,45), (10,60), find the largest positive residual.",
    answers: [{ answer: 3 }],
    steps: [
      { reasoning: "Predictions: 21, 30, 39, 48, 57. Residuals: $1,-2,3,-3,3$. Largest positive $=3$ (at $x=6$ and $x=10$).", working: "$e=3$", markCode: "M" },
      { reasoning: "Largest positive residual is $+3$.", markCode: "A" },
    ],
    finalAnswer: "$e=+3$",
  }),
  numQ({
    id: "bank-u14-diag-s2-q2",
    difficulty: "core",
    stem: "Residuals from a model are $2,-1,3,-2,1$. Calculate $SSE=\\sum e^2$.",
    answers: [{ answer: 19 }],
    steps: [
      { reasoning: "$SSE=4+1+9+4+1=19$.", working: "$SSE=19$", markCode: "M" },
      { reasoning: "$SSE=19$ — smaller SSE indicates better fit on the same data.", markCode: "A" },
    ],
    finalAnswer: "$SSE=19$",
  }),
  mcqQ({
    id: "bank-u14-diag-s2-q3",
    difficulty: "core",
    stem: "Model A has $R^2=0.82$ (linear), Model B has $R^2=0.96$ (quadratic). The BEST additional check before choosing B is:",
    choices: [
      "Nothing — higher R² always wins",
      "Examine B's residual plot for remaining patterns",
      "Check that B uses more data",
      "Verify the intercept is positive",
    ],
    correct: 1,
    steps: [
      { reasoning: "High $R^2$ can still hide curved residual patterns or overfitting; diagnostics matter.", markCode: "A" },
    ],
    finalAnswer: "Check residual plot",
  }),
  mcqQ({
    id: "bank-u14-diag-s2-q4",
    difficulty: "core",
    stem: "Vehicle resale value drops fast early then levels off. The best model choice is:",
    choices: [
      "Linear — simplest",
      "A decreasing non-linear model (e.g. exponential decay)",
      "Constant model",
      "Quadratic opening upward",
    ],
    correct: 1,
    steps: [
      { reasoning: "Rapid-then-slow decline is exponential decay, not a straight line.", markCode: "A" },
    ],
    finalAnswer: "Non-linear decay model",
  }),
  numQ({
    id: "bank-u14-diag-s2-q5",
    difficulty: "core",
    stem: "Residuals from Model A: $2,-2,3,-3,2,-2$; Model B: $1,-1,1,-1,1,-1$. Calculate each SSE and identify the better-fitting model.",
    answers: [{ answer: 6, tolerance: 0.01 }],
    steps: [
      { reasoning: "$SSE_A=4+4+9+9+4+4=34$; $SSE_B=6$. Model B fits better.", working: "$SSE_A=34$, $SSE_B=6$", markCode: "M" },
      { reasoning: "Model B (SSE=6) fits better.", markCode: "A" },
    ],
    finalAnswer: "$SSE_A=34$, $SSE_B=6$ — Model B better",
  }),
  tfQ({
    id: "bank-u14-diag-s2-q6",
    difficulty: "core",
    stem: "A smaller SSE alone is always sufficient to select the best model.",
    answer: false,
    steps: [
      { reasoning: "SSE ignores model complexity — more parameters always reduce SSE; parsimony and residual diagnostics also matter.", markCode: "A" },
    ],
  }),
  numQ({
    id: "bank-u14-diag-s3-q1",
    difficulty: "core",
    stem: "For $\\hat y=18+2.4x$ with $r=0.88$, calculate $R^2$ and the prediction at $x=25$.",
    answers: [{ answer: 78 }],
    steps: [
      { reasoning: "$R^2=0.7744$; $\\hat y=18+2.4(25)=78$.", working: "$R^2=0.774$; $\\hat y=78$", markCode: "M" },
      { reasoning: "Prediction is $\\hat y=78$.", markCode: "A" },
    ],
    finalAnswer: "$R^2=0.774$, $\\hat y=78$",
  }),
  mcqQ({
    id: "bank-u14-diag-s3-q2",
    difficulty: "challenge",
    stem: "Residuals $5,2,-1,-4,-5,-2,1,4$ against increasing $x$ show a U-shaped (curved) pattern. This indicates:",
    choices: [
      "An excellent linear fit",
      "A curved relationship the linear model misses — try a quadratic",
      "Random noise only",
      "The correlation is 1",
    ],
    correct: 1,
    steps: [
      { reasoning: "Positive residuals at both ends and negative in the middle = systematic curvature.", markCode: "A" },
    ],
    finalAnswer: "Non-linear relationship — quadratic suggested",
  }),
  mcqQ({
    id: "bank-u14-diag-s3-q3",
    difficulty: "challenge",
    stem: "A model has $R^2=0.96$ but its residual plot shows a curved pattern and increasing spread. The correct conclusion is:",
    choices: [
      "The model is perfect",
      "High R² does not guarantee validity — non-constant variance and bias remain",
      "R² must be wrong",
      "More data will fix everything",
    ],
    correct: 1,
    steps: [
      { reasoning: "R² measures fit, not assumption validity; curved residuals and heteroscedasticity signal problems.", markCode: "A" },
    ],
    finalAnswer: "R² high but assumptions violated",
  }),
  mcqQ({
    id: "bank-u14-diag-s3-q4",
    difficulty: "core",
    stem: "In $\\hat y=35+2.1x_1+1.4x_2$, the coefficient 2.1 for study hours means:",
    choices: [
      "Score rises 2.1 per hour regardless of other variables",
      "Holding practice assessments constant, each extra study hour adds ~2.1 points",
      "Study hours contribute 2.1% of the score",
      "The intercept is 2.1",
    ],
    correct: 1,
    steps: [
      { reasoning: "Partial coefficients are interpreted ceteris paribus — other predictors held fixed.", markCode: "A" },
    ],
    finalAnswer: "+2.1 per study hour, holding x₂ constant",
  }),
  numQ({
    id: "bank-u14-diag-s3-q5",
    difficulty: "core",
    stem: "For $\\hat y=35+2.1x_1+1.4x_2$, predict the score for $x_1=10$ study hours and $x_2=5$ assessments.",
    answers: [{ answer: 66 }],
    steps: [
      { reasoning: "$\\hat y=35+21+7=66$.", working: "$35+2.1(10)+1.4(5)=66$", markCode: "M" },
      { reasoning: "$\\hat y=66$.", markCode: "A" },
    ],
    finalAnswer: "$66$",
  }),
  mcqQ({
    id: "bank-u14-diag-s3-q6",
    difficulty: "challenge",
    stem: "A bacterial population grows 100, 150, 225, 338, 506, 759 at hours 0–5. The best model is:",
    choices: ["Linear $P=at+b$", "Exponential $P=ab^t$ with $b\\approx1.5$", "Quadratic", "Constant"],
    correct: 1,
    steps: [
      { reasoning: "Each value is ~1.5× the previous — constant ratio means exponential growth, $a\\approx100$, $b\\approx1.5$.", working: "$100(1.5)^5=759$", markCode: "M" },
      { reasoning: "Exponential model $P=100(1.5)^t$.", markCode: "A" },
    ],
    finalAnswer: "$P\\approx100(1.5)^t$",
  }),
  numQ({
    id: "bank-u14-diag-s3-q7",
    difficulty: "core",
    stem: "For $P(t)=100(1.5)^t$, predict the population at $t=7$.",
    answers: [{ answer: 1708.6, tolerance: 1 }],
    steps: [
      { reasoning: "$1.5^7=17.086$; $P=100\\times17.086=1708.6$.", working: "$P(7)\\approx1708.6$", markCode: "M" },
      { reasoning: "$P(7)\\approx1709$.", markCode: "A" },
    ],
    finalAnswer: "$\\approx1709$",
    commonErrors: ["Extrapolating an exponential model far beyond the data — growth may slow or saturate."],
  }),
  mcqQ({
    id: "bank-u14-diag-s3-q8",
    difficulty: "challenge",
    stem: "Adding one distant point changed $r$ from 0.94 to 0.61. This point is called:",
    choices: ["An outlier only", "An influential observation", "A leverage point only", "A residual"],
    correct: 1,
    steps: [
      { reasoning: "It changed the fit substantially — an influential observation. Don't delete automatically; investigate first.", markCode: "A" },
    ],
    finalAnswer: "Influential observation",
  }),
];

/* ===== Concept 3: Sampling distributions, confidence intervals and inference ===== */

const c3: Question[] = [
  numQ({
    id: "bank-u14-samp-s1-q1",
    difficulty: "core",
    stem: "A population has $p=0.40$. For a sample of $n=100$, find the mean and standard error of the sampling distribution of $\\hat p$.",
    answers: [{ answer: 0.049, label: "standard error", tolerance: 0.001 }],
    steps: [
      { reasoning: "Mean of $\\hat p$ is $p=0.40$; $SE=\\sqrt{\\frac{pq}{n}}=\\sqrt{\\frac{0.24}{100}}=0.049$.", working: "$SE\\approx0.049$", markCode: "M" },
      { reasoning: "Mean $=0.40$, SE $\\approx0.049$.", markCode: "A" },
    ],
    finalAnswer: "Mean $0.40$, SE $\\approx0.049$",
  }),
  numQ({
    id: "bank-u14-samp-s1-q2",
    difficulty: "core",
    stem: "With $p=0.40$, $n=100$, find $P(\\hat p>0.45)$ using a normal approximation.",
    answers: [{ answer: 0.154, tolerance: 0.005 }],
    steps: [
      { reasoning: "$z=\\frac{0.45-0.40}{0.049}=1.02$; $P(Z>1.02)\\approx0.154$.", working: "$z\\approx1.02 \\Rightarrow 0.154$", markCode: "M" },
      { reasoning: "$P\\approx0.154$.", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.154$",
  }),
  numQ({
    id: "bank-u14-samp-s1-q3",
    difficulty: "core",
    stem: "A population has $\\mu=80$, $\\sigma=15$. For $n=100$, find $P(\\bar X>83)$.",
    answers: [{ answer: 0.0228, tolerance: 0.001 }],
    steps: [
      { reasoning: "$SE=15/\\sqrt{100}=1.5$; $z=\\frac{83-80}{1.5}=2$; $P(Z>2)=0.0228$.", working: "$z=2 \\Rightarrow 0.0228$", markCode: "M" },
      { reasoning: "$P\\approx0.0228$.", markCode: "A" },
    ],
    finalAnswer: "$0.0228$",
  }),
  numQ({
    id: "bank-u14-samp-s1-q4",
    difficulty: "core",
    stem: "For $\\mu=80$, $\\sigma=15$, $n=100$, find $P(78<\\bar X<82)$.",
    answers: [{ answer: 0.818, tolerance: 0.003 }],
    steps: [
      { reasoning: "$z$-bounds: $-1.33$ and $1.33$; probability $=2\\Phi(1.33)-1\\approx0.818$.", working: "$P\\approx0.818$", markCode: "M" },
      { reasoning: "$P\\approx0.818$.", markCode: "A" },
    ],
    finalAnswer: "$0.818$",
  }),
  numQ({
    id: "bank-u14-samp-s1-q5",
    difficulty: "foundation",
    stem: "A population has $\\sigma=24$. Find the standard error of the mean for $n=16, 36, 64, 144$.",
    answers: [
      { answer: 6, label: "n=16" },
      { answer: 4, label: "n=36" },
      { answer: 3, label: "n=64" },
      { answer: 2, label: "n=144" },
    ],
    unordered: false,
    steps: [
      { reasoning: "$SE=24/\\sqrt n$.", working: "$24/4=6$", part: "n=16", markCode: "M" },
      { reasoning: "$24/6=4$.", working: "$SE=4$", part: "n=36", markCode: "M" },
      { reasoning: "$24/8=3$.", working: "$SE=3$", part: "n=64", markCode: "M" },
      { reasoning: "$24/12=2$.", working: "$SE=2$; SE falls as $\\sqrt n$ grows — quadrupling $n$ halves the SE.", part: "n=144", markCode: "A" },
    ],
    finalAnswer: "$6, 4, 3, 2$",
    parts: [
      { label: "n=16", prompt: "SE for $n=16$", marks: 1 },
      { label: "n=36", prompt: "SE for $n=36$", marks: 1 },
      { label: "n=64", prompt: "SE for $n=64$", marks: 1 },
      { label: "n=144", prompt: "SE for $n=144$", marks: 1 },
    ],
  }),
  numQ({
    id: "bank-u14-samp-s2-q1",
    difficulty: "core",
    stem: "A sample of 49 learners has $\\bar x=68$, $\\sigma=7$. Construct a 95% confidence interval for $\\mu$.",
    answers: [{ answer: 1.96, label: "half-width", tolerance: 0.01 }],
    steps: [
      { reasoning: "$SE=7/\\sqrt{49}=1$; half-width $=1.96\\times1=1.96$; CI $=(66.04,\\,69.96)$.", working: "$68\\pm1.96$", markCode: "M" },
      { reasoning: "95% CI is $(66.04, 69.96)$.", markCode: "A" },
    ],
    finalAnswer: "$(66.04,\\ 69.96)$",
  }),
  numQ({
    id: "bank-u14-samp-s2-q2",
    difficulty: "core",
    stem: "In 400 students surveyed, 260 prefer online learning. Find the 95% confidence interval for the population proportion.",
    answers: [{ answer: 0.047, label: "half-width", tolerance: 0.002 }],
    steps: [
      { reasoning: "$\\hat p=0.65$; $SE=\\sqrt{0.65\\times0.35/400}=0.0238$; half-width $=1.96\\times0.0238=0.0466$; CI $=(0.603,\\,0.697)$.", working: "$0.65\\pm0.047$", markCode: "M" },
      { reasoning: "95% CI $\\approx(0.60,\\,0.70)$.", markCode: "A" },
    ],
    finalAnswer: "$(0.603,\\ 0.697)$",
  }),
  mcqQ({
    id: "bank-u14-samp-s2-q3",
    difficulty: "core",
    stem: "A test has Type II error probability 0.20. Its power is:",
    choices: ["0.20", "0.80", "0.05", "Cannot be determined"],
    correct: 1,
    steps: [
      { reasoning: "Power $=1-P(\\text{Type II})=1-0.20=0.80$.", working: "$1-0.20=0.80$", markCode: "M" },
      { reasoning: "Power is 0.80.", markCode: "A" },
    ],
    finalAnswer: "0.80",
  }),
  tfQ({
    id: "bank-u14-samp-s2-q4",
    difficulty: "core",
    stem: "Increasing the significance level $\\alpha$ enlarges the rejection region, raises the probability of a Type I error, and can increase power.",
    answer: true,
    steps: [
      { reasoning: "Larger $\\alpha$ rejects more often — more false positives (Type I) but also more true detections (power up).", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u14-samp-s2-q5",
    difficulty: "core",
    stem: "A test gives $p=0.032$. Decisions at $\\alpha=0.01$, $0.05$, $0.10$ are respectively:",
    choices: [
      "Reject, reject, reject",
      "Fail to reject, reject, reject",
      "Reject, fail to reject, fail to reject",
      "Fail to reject at all levels",
    ],
    correct: 1,
    steps: [
      { reasoning: "Reject when $p<\\alpha$: $0.032>0.01$ fail; $0.032<0.05$ and $<0.10$ reject.", working: "$p=0.032$ vs $\\alpha$ values", markCode: "M" },
      { reasoning: "Fail at 1%, reject at 5% and 10%.", markCode: "A" },
    ],
    finalAnswer: "Fail, reject, reject",
  }),
  mcqQ({
    id: "bank-u14-samp-s2-q6",
    difficulty: "core",
    stem: "A 95% CI for a difference in means is $(-2.4,\\,5.8)$. A two-tailed test of $H_0:\\mu_1-\\mu_2=0$ at 5% will:",
    choices: ["Reject — interval is wide", "Fail to reject — interval contains 0", "Reject — upper bound positive", "Cannot link CI and test"],
    correct: 1,
    steps: [
      { reasoning: "The CI contains 0, so the difference is not significant at 5%.", markCode: "A" },
    ],
    finalAnswer: "Fail to reject",
  }),
  numQ({
    id: "bank-u14-samp-s3-q1",
    difficulty: "challenge",
    stem: "A population has $\\mu=120$, $\\sigma=24$, $n=64$. Find (a) $P(\\bar X>125)$ and (b) $P(117<\\bar X<123)$.",
    answers: [
      { answer: 0.0478, label: "(a)" },
      { answer: 0.683, label: "(b)", tolerance: 0.002 },
    ],
    unordered: false,
    steps: [
      { reasoning: "$SE=24/8=3$; $z=\\frac{125-120}{3}=1.67$, so $P(Z>1.67)=0.0478$.", working: "$P(>125)=0.0478$", part: "(a)", markCode: "M" },
      { reasoning: "$z$-bounds $\\pm1$, so $P=2\\Phi(1)-1=0.683$.", working: "$P(117,123)=0.683$", part: "(b)", markCode: "A" },
    ],
    finalAnswer: "(a) $0.0478$; (b) $0.683$",
    parts: [
      { label: "(a)", prompt: "$P(\\bar X>125)$", marks: 1 },
      { label: "(b)", prompt: "$P(117<\\bar X<123)$", marks: 1 },
    ],
  }),
  numQ({
    id: "bank-u14-samp-s3-q2",
    difficulty: "challenge",
    stem: "With $\\sigma=16$ and margin of error $\\le3$, find the minimum $n$ for 95% confidence ($z=1.96$).",
    answers: [{ answer: 110 }],
    steps: [
      { reasoning: "$n\\ge\\left(\\frac{1.96\\times16}{3}\\right)^2=109.3$, so $n=110$.", working: "$n=110$", markCode: "M" },
      { reasoning: "Minimum sample size is 110.", markCode: "A" },
    ],
    finalAnswer: "$n=110$",
    commonErrors: ["Forgetting to round UP to the next integer — 109 is too small."],
  }),
  numQ({
    id: "bank-u14-samp-s3-q3",
    difficulty: "challenge",
    stem: "A manufacturer claims 95% of products meet standards; 184 of 200 do. Find the z-statistic for testing $H_0:p=0.95$ vs $H_1:p<0.95$.",
    answers: [{ answer: -1.95, tolerance: 0.02 }],
    steps: [
      { reasoning: "$\\hat p=0.92$; $SE=\\sqrt{0.95\\times0.05/200}=0.0154$; $z=\\frac{0.92-0.95}{0.0154}=-1.95$.", working: "$z\\approx-1.95$, $p\\approx0.026<0.05$ — reject", markCode: "M" },
      { reasoning: "$z\\approx-1.95$; significant at 5%.", markCode: "A" },
    ],
    finalAnswer: "$z\\approx-1.95$",
  }),
  numQ({
    id: "bank-u14-samp-s3-q4",
    difficulty: "challenge",
    stem: "Study A: $n=15$, $r=0.60$. Compute the correlation significance statistic $t=r\\sqrt{\\frac{n-2}{1-r^2}}$ and state df.",
    answers: [{ answer: 2.7, tolerance: 0.01 }],
    steps: [
      { reasoning: "$t=0.6\\sqrt{13/0.64}=0.6\\times4.507=2.70$; df $=n-2=13$.", working: "$t=2.70$, df $=13$", markCode: "M" },
      { reasoning: "$t\\approx2.70$, df $=13$ — significant.", markCode: "A" },
    ],
    finalAnswer: "$t=2.70$, df $=13$",
  }),
  numQ({
    id: "bank-u14-samp-s3-q5",
    difficulty: "challenge",
    stem: "Two schools: A (250 sampled, 200 passed), B (300 sampled, 210 passed). Compute the pooled proportion and z-statistic for comparing pass rates.",
    answers: [{ answer: 2.68, tolerance: 0.02 }],
    steps: [
      { reasoning: "$\\hat p_A=0.80$, $\\hat p_B=0.70$; pooled $\\hat p=410/550=0.745$; $SE=\\sqrt{0.745\\times0.255(1/250+1/300)}=0.0373$; $z=0.10/0.0373=2.68$.", working: "$z\\approx2.68$, $p\\approx0.007$ — significant difference", markCode: "M" },
      { reasoning: "$z\\approx2.68$; reject $H_0$ at 5%.", markCode: "A" },
    ],
    finalAnswer: "$z\\approx2.68$",
  }),
  numQ({
    id: "bank-u14-samp-s3-q6",
    difficulty: "challenge",
    stem: "Group A: $n=40$, $\\bar x=72$, $s=8$; Group B: $n=45$, $\\bar x=68$, $s=7$. Compute the pooled SD and the 95% CI for $\\mu_A-\\mu_B$.",
    answers: [{ answer: 1.63, label: "SE", tolerance: 0.01 }],
    steps: [
      { reasoning: "$s_p=\\sqrt{\\frac{39(64)+44(49)}{83}}=7.49$; $SE=7.49\\sqrt{1/40+1/45}=1.63$; CI $=4\\pm1.96(1.63)=(0.81,\\,7.19)$.", working: "$SE=1.63$, CI $(0.81,7.19)$", markCode: "M" },
      { reasoning: "CI $(0.81,\\,7.19)$ excludes 0 — significant difference.", markCode: "A" },
    ],
    finalAnswer: "CI $(0.81,\\,7.19)$",
  }),
  numQ({
    id: "bank-u14-samp-s3-q7",
    difficulty: "challenge",
    stem: "A claim of mean 45 min is tested with $n=36$, $\\bar x=47.2$, $s=6$. Find the t-statistic and a 95% CI for $\\mu$.",
    answers: [{ answer: 2.2, label: "t", tolerance: 0.01 }],
    steps: [
      { reasoning: "$SE=6/6=1$; $t=(47.2-45)/1=2.2$, df $=35$, $p\\approx0.035$ — reject at 5%. CI: $47.2\\pm2.03=(45.17,\\,49.23)$ — excludes 45, consistent.", working: "$t=2.2$; CI $(45.17,49.23)$", markCode: "M" },
      { reasoning: "$t=2.2$; CI $(45.17,\\,49.23)$.", markCode: "A" },
    ],
    finalAnswer: "$t=2.2$; CI $(45.17,\\,49.23)$",
  }),
  mcqQ({
    id: "bank-u14-samp-s3-q8",
    difficulty: "core",
    stem: "Study A ($n=50$) has CI (68,76); Study B ($n=200$) has (70,74) for the same mean. The narrower interval for B is mainly due to:",
    choices: [
      "B used a different confidence level",
      "Larger sample size reduces the standard error",
      "B's data was less variable",
      "Coincidence",
    ],
    correct: 1,
    steps: [
      { reasoning: "$SE=\\sigma/\\sqrt n$ — larger $n$ gives smaller SE and narrower CI (other factors equal).", markCode: "A" },
    ],
    finalAnswer: "Larger $n$ → smaller SE",
  }),
  mcqQ({
    id: "bank-u14-samp-s3-q9",
    difficulty: "challenge",
    stem: "A study of 10,000 people finds a treatment improves scores by 0.3 units with $p=0.001$. The correct conclusion is:",
    choices: [
      "The treatment is clearly worthwhile",
      "Statistically significant but possibly not practically significant — effect size matters",
      "The p-value is too large",
      "The study is invalid",
    ],
    correct: 1,
    steps: [
      { reasoning: "Huge $n$ makes tiny effects significant; 0.3 units may be negligible in practice.", markCode: "A" },
    ],
    finalAnswer: "Significant but maybe not practical",
  }),
  openQ({
    id: "bank-u14-samp-s3-q10",
    difficulty: "challenge",
    stem: "For each investigation, name the appropriate technique: (a) before/after scores for the SAME learners; (b) mean scores of two independent schools; (c) relationship between two continuous variables; (d) two ranked variables; (e) observed vs expected frequencies; (f) two categorical variables; (g) estimate a mean with known $\\sigma$; (h) estimate a proportion; (i) test if a proportion increased; (j) predict a score from several variables.",
    steps: [
      { reasoning: "(a) paired t-test; (b) two-sample t-test/CI for difference; (c) Pearson correlation + regression; (d) Spearman; (e) chi-squared GOF; (f) chi-squared independence; (g) z-based CI for mean; (h) CI for proportion; (i) one-proportion z-test; (j) multiple regression.", markCode: "A" },
    ],
    finalAnswer: "paired t; two-sample t; Pearson+regression; Spearman; chi-sq GOF; chi-sq independence; z-CI mean; CI proportion; one-prop z-test; multiple regression",
  }),
];

export const lesson141: Lesson = {
  id: "bank-u14-inference",
  code: "14-1",
  title: "Advanced Statistical Inference and Modelling",
  goal: "I CAN compute and interpret Spearman's rank correlation, diagnose regression models using residuals and R², apply sampling distributions, construct confidence intervals and carry out proportion and mean hypothesis tests.",
  standards: ["IB.AI.AHL.4.10", "IB.AA.AHL.4.11", "IB.AI.SL.4.10"],
  vocabulary: [
    {
      term: "Spearman's $r_s$",
      definition: "Rank correlation $1-\\frac{6\\sum d^2}{n(n^2-1)}$ (no ties) measuring monotonic association.",
    },
    {
      term: "SSE / residual sum of squares",
      definition: "$\\sum e_i^2$ — total squared prediction error; smaller means better fit.",
    },
    {
      term: "Statistical power",
      definition: "$1-P(\\text{Type II error})$ — probability of correctly rejecting a false $H_0$.",
    },
  ],
  concepts: [
    {
      id: "bank-u14-spearman",
      title: "Spearman's rank correlation",
      skill:
        "Calculate $r_s$ from rank differences, interpret its direction and strength, and recognise when rank correlation is preferable to Pearson.",
      lesson: {
        sections: [
          {
            heading: "The formula",
            body: "Rank the data under each variable, find differences $d_i$, then $r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$. Perfect agreement gives $r_s=1$; perfect reversal gives $-1$.",
          },
          {
            heading: "When to use it",
            body: "Use Spearman for ordinal data, skewed distributions, monotonic non-linear trends, or when outliers would distort Pearson's $r$. Tied ranks need mid-ranks and a correction.",
          },
        ],
        keyFormulas: [
          {
            name: "Spearman",
            statement: "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$ (untied ranks)",
          },
        ],
        workedExample: {
          problem: "Rank differences $-1,1,0,-1,1,0$ for $n=6$.",
          solution: "$\\sum d^2=4$, $r_s=1-\\frac{24}{210}=0.886$ — strong positive agreement.",
        },
      },
      questions: c1,
    },
    {
      id: "bank-u14-diagnostics",
      title: "Regression diagnostics and multiple regression",
      skill:
        "Compute residuals and SSE, interpret R², detect non-linearity and influential points, fit non-linear models, and interpret multiple-regression coefficients.",
      lesson: {
        sections: [
          {
            heading: "Diagnostics",
            body: "Residuals $e=y-\\hat y$ should scatter randomly around 0; patterns (curves, funnels) signal misfit. $SSE=\\sum e^2$ compares models on the same data; $R^2$ is the proportion of variance explained — but neither guarantees valid assumptions.",
          },
          {
            heading: "Multiple regression",
            body: "$\\hat y=a+b_1x_1+b_2x_2$: each $b_i$ is the change in $\\hat y$ per unit of $x_i$ holding other predictors constant. Predict by substitution; always check residual plots and avoid over-interpreting individual correlations.",
          },
        ],
        keyFormulas: [
          {
            name: "SSE",
            statement: "$SSE=\\sum e_i^2$",
          },
          {
            name: "Coefficient of determination",
            statement: "$R^2=r^2$ for simple regression",
          },
        ],
        workedExample: {
          problem: "Model A SSE=34, Model B SSE=6 on the same data.",
          solution: "Model B fits better on SSE, but also check residual patterns and parsimony.",
        },
      },
      questions: c2,
    },
    {
      id: "bank-u14-sampling",
      title: "Sampling distributions, intervals and tests",
      skill:
        "Apply the sampling distribution of $\\hat p$ and $\\bar X$, construct confidence intervals for means and proportions, compute power and p-value decisions, and choose appropriate test statistics.",
      lesson: {
        sections: [
          {
            heading: "Sampling distributions",
            body: "$\\hat p\\sim N\\left(p,\\sqrt{pq/n}\\right)$ and $\\bar X\\sim N\\left(\\mu,\\sigma/\\sqrt n\\right)$ for large $n$ — the basis for interval estimates and z/t tests.",
          },
          {
            heading: "Intervals, power and decisions",
            body: "95% CI: estimate $\\pm1.96\\,SE$ (or $t$-value). Power $=1-P(\\text{Type II})$. Reject $H_0$ when $p<\\alpha$; a CI containing the null value agrees with failing to reject.",
          },
        ],
        keyFormulas: [
          {
            name: "SE of proportion",
            statement: "$SE_{\\hat p}=\\sqrt{\\frac{pq}{n}}$",
          },
          {
            name: "SE of mean",
            statement: "$SE_{\\bar x}=\\frac{s}{\\sqrt n}$",
          },
          {
            name: "Power",
            statement: "$\\text{Power}=1-\\beta=1-P(\\text{Type II})$",
          },
        ],
        workedExample: {
          problem: "$p=0.40$, $n=100$: find $SE$ and $P(\\hat p>0.45)$.",
          solution: "$SE=0.049$; $z=1.02$; $P\\approx0.154$.",
        },
      },
      questions: c3,
    },
  ],
};
