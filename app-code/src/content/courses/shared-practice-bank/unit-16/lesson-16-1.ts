import type { Lesson, Question } from "../../../types.ts";
import { mcqQ, tfQ, numQ, openQ } from "./mixlib.ts";

/* ===== Concept 1: Computing regression and inverse regression ===== */

const c1: Question[] = [
  numQ({
    id: "bank-u16-reg-s1-q1",
    difficulty: "core",
    stem: "Delivery distance (km) 10–70 vs time (min) 18,30,39,55,62,78,85. The regression equation is $\\hat y=6.71+1.143x$ with $r=0.9967$. Predict the time for 45 km.",
    answers: [{ answer: 58.1, tolerance: 0.05 }],
    steps: [
      { reasoning: "$\\hat y=6.71+1.143(45)=6.71+51.43=58.14$ min.", working: "$\\hat y\\approx58.1$", markCode: "M" },
      { reasoning: "Predicted time $\\approx58.1$ minutes.", markCode: "A" },
    ],
    finalAnswer: "$\\approx58.1$ min",
  }),
  numQ({
    id: "bank-u16-reg-s1-q2",
    difficulty: "challenge",
    stem: "For the same delivery model $\\hat y=6.71+1.143x$, estimate the distance for a 70-minute delivery using the inverse regression (regress $x$ on $y$).",
    answers: [{ answer: 55.4, tolerance: 0.1 }],
    steps: [
      { reasoning: "Inverse regression of $x$ on $y$ gives approximately $\\hat x=-3.6+0.844y$; at $y=70$: $\\hat x\\approx55.4$ km. (Simply rearranging $y=6.71+1.143x$ gives 55.4 too here because $r\\approx1$.)", working: "$\\hat x\\approx55.4$ km", markCode: "M" },
      { reasoning: "Estimated distance $\\approx55.4$ km.", markCode: "A" },
    ],
    finalAnswer: "$\\approx55.4$ km",
    commonErrors: ["Rearranging $y$ on $x$ is not the same as regressing $x$ on $y$ — they differ unless $r=\\pm1$."],
  }),
  numQ({
    id: "bank-u16-reg-s1-q3",
    difficulty: "core",
    stem: "Given $\\bar x=12$, $\\bar y=30$, $s_x=3$, $s_y=8$, $r=0.75$: find the regression of $y$ on $x$ and of $x$ on $y$.",
    answers: [{ answer: 2, label: "b(y on x)", tolerance: 0.001 }],
    steps: [
      { reasoning: "$b_{yx}=r\\frac{s_y}{s_x}=0.75\\times\\frac{8}{3}=2$; $a=30-2(12)=6$ → $y=6+2x$. $b_{xy}=r\\frac{s_x}{s_y}=0.75\\times\\frac{3}{8}=0.28125$; $a_x=12-0.28125(30)=3.5625$ → $x=3.5625+0.28125y$.", working: "$y=6+2x$; $x=3.5625+0.28125y$", markCode: "M" },
      { reasoning: "Two different lines — regression is not symmetric.", markCode: "A" },
    ],
    finalAnswer: "$y=6+2x$; $x=3.5625+0.28125y$",
  }),
  mcqQ({
    id: "bank-u16-reg-s1-q4",
    difficulty: "core",
    stem: "The product of the two regression gradients $b_{yx}\\times b_{xy}$ equals:",
    choices: ["$r$", "$r^2$", "$1$", "$s_x s_y"],
    correct: 1,
    steps: [
      { reasoning: "$b_{yx}b_{xy}=\\left(r\\frac{s_y}{s_x}\\right)\\left(r\\frac{s_x}{s_y}\\right)=r^2$.", working: "$=r^2=0.5625$", markCode: "M" },
      { reasoning: "Product is $r^2$ — here $0.5625$.", markCode: "A" },
    ],
    finalAnswer: "$r^2$",
  }),
  numQ({
    id: "bank-u16-reg-s1-q5",
    difficulty: "core",
    stem: "Training hours vs productivity: $\\hat y=38.54+2.816x$ with $r=0.987$. Predict productivity for 11 hours, and find the residual for an employee with 8 hours and observed index 65.",
    answers: [
      { answer: 69.5, label: "prediction", tolerance: 0.05 },
      { answer: 3.94, label: "residual", tolerance: 0.05 },
    ],
    unordered: false,
    steps: [
      { reasoning: "$\\hat y(11)=38.54+2.816(11)=69.5$.", working: "$69.5$", part: "prediction", markCode: "M" },
      { reasoning: "Residual at $x=8$: $65-(38.54+22.52)=65-61.06=3.94$ — above prediction.", working: "$e=+3.94$", part: "residual", markCode: "A" },
    ],
    finalAnswer: "$\\hat y=69.5$; $e=+3.94$",
    parts: [
      { label: "prediction", prompt: "Predicted productivity", marks: 1 },
      { label: "residual", prompt: "Residual", marks: 1 },
    ],
  }),
  numQ({
    id: "bank-u16-reg-s1-q6",
    difficulty: "core",
    stem: "Machine temperature vs defects: $\\hat y=47.86-0.514x$ with $r=-0.9985$. Predict defects at 68°C and interpret the gradient.",
    answers: [{ answer: 12.9, tolerance: 0.05 }],
    steps: [
      { reasoning: "$\\hat y=47.86-0.514(68)=47.86-34.97=12.89$; gradient $-0.514$: each extra °C reduces expected defects by ~0.51.", working: "$\\hat y=12.89$", markCode: "M" },
      { reasoning: "About 12.9 defective items predicted.", markCode: "A" },
    ],
    finalAnswer: "$\\hat y\\approx12.9$",
  }),
  numQ({
    id: "bank-u16-reg-s1-q7",
    difficulty: "challenge",
    stem: "Original data $(x,y)$: (2,10),(4,15),(6,21),(8,26),(10,32),(12,37) give $r=1.000$, $\\hat y=4.4+2.73x$. After adding $(30,12)$, the new fit is $\\hat y=22.56-0.068x$ with $r=-0.062$. Explain what happened.",
    answers: [{ answer: -0.062, label: "new r", tolerance: 0.001 }],
    steps: [
      { reasoning: "The point (30,12) is a high-leverage outlier far from the trend; it destroyed the near-perfect correlation and flattened the gradient. This is an influential observation — investigate before removing.", working: "$r: 1.000\\to-0.062$", markCode: "M" },
      { reasoning: "New $r=-0.062$ — relationship effectively destroyed by one point.", markCode: "A" },
    ],
    finalAnswer: "$r=-0.062$ — influential outlier",
  }),
  numQ({
    id: "bank-u16-reg-s1-q8",
    difficulty: "core",
    stem: "Revenue model $\\hat y=120+18x$ ($x$ = months, $y$ = $000s). Predict month-6 and month-12 revenue, and estimate when revenue reaches $500,000.",
    answers: [
      { answer: 228, label: "month 6" },
      { answer: 336, label: "month 12" },
      { answer: 21.1, label: "month for $500k", tolerance: 0.05 },
    ],
    unordered: false,
    steps: [
      { reasoning: "$\\hat y(6)=120+108=228$ ($000s).", working: "$228$", part: "month 6", markCode: "M" },
      { reasoning: "$\\hat y(12)=120+216=336$ ($000s).", working: "$336$", part: "month 12", markCode: "M" },
      { reasoning: "For 500: $x=(500-120)/18=21.1$ — month ~21, far beyond data → risky extrapolation.", working: "$x\\approx21.1$", part: "month for $500k", markCode: "A" },
    ],
    finalAnswer: "$228k, 336k$; month $\\approx21$",
    parts: [
      { label: "month 6", prompt: "Month-6 revenue ($000s)", marks: 1 },
      { label: "month 12", prompt: "Month-12 revenue ($000s)", marks: 1 },
      { label: "month for $500k", prompt: "Month for $500k revenue", marks: 1 },
    ],
  }),
  numQ({
    id: "bank-u16-reg-s1-q9",
    difficulty: "core",
    stem: "For $\\bar x=40$, $\\bar y=75$, $s_x=8$, $s_y=16$, $r=0.875$: find (a) $y$ on $x$ equation, (b) prediction at $x=50$, (c) $R^2$.",
    answers: [{ answer: 92.5, label: "prediction", tolerance: 0.01 }],
    steps: [
      { reasoning: "$b_{yx}=0.875\\times2=1.75$; $a=75-70=5$ → $y=5+1.75x$; $\\hat y(50)=92.5$; $R^2=0.765625$; product of gradients $=1.75\\times0.4375=0.7656=r^2$ ✓.", working: "$y=5+1.75x$; $\\hat y=92.5$", markCode: "M" },
      { reasoning: "Predicted $y=92.5$.", markCode: "A" },
    ],
    finalAnswer: "$y=5+1.75x$; $\\hat y=92.5$; $R^2=0.766$",
  }),
  numQ({
    id: "bank-u16-reg-s1-q10",
    difficulty: "core",
    stem: "Advertising vs sales: $\\hat y=21.21+1.374x$ ($x$ in $000s) with $r=0.9987$. Predict sales at $x=27$ and the advertising needed for sales of $65$ (inverse regression).",
    answers: [{ answer: 58.3, label: "sales at 27", tolerance: 0.05 }],
    steps: [
      { reasoning: "$\\hat y(27)=21.21+37.09=58.30$; inverse estimate $\\hat x\\approx31.9$ (rearranging gives $(65-21.21)/1.374=31.9$ — close here since $r\\approx1$).", working: "$\\hat y=58.3$; $\\hat x\\approx31.9$", markCode: "M" },
      { reasoning: "Sales $\\approx58.3k$; advertising needed $\\approx32k$.", markCode: "A" },
    ],
    finalAnswer: "$58.3k$; $\\approx32k$ advertising",
  }),
];

/* ===== Concept 2: Transformations and nonlinear models ===== */

const c2: Question[] = [
  numQ({
    id: "bank-u16-trans-s1-q1",
    difficulty: "core",
    stem: "Population model $\\log_{10}P=3.1+0.025t$. Express $P$ in terms of $t$, and find $P(0)$ and $P(10)$.",
    answers: [
      { answer: 1258.9, label: "P(0)", tolerance: 1 },
      { answer: 2238.7, label: "P(10)", tolerance: 1 },
    ],
    unordered: false,
    steps: [
      { reasoning: "$P=10^{3.1}\\cdot10^{0.025t}=1258.9\\times1.0593^t$.", working: "$P=1258.9(1.0593)^t$", part: "P(0)", markCode: "M" },
      { reasoning: "$P(0)=1258.9$; $P(10)=1258.9\\times10^{0.25}=2238.7$.", working: "$P(10)\\approx2239$", part: "P(10)", markCode: "A" },
    ],
    finalAnswer: "$P=1258.9(1.0593)^t$; $P(0)\\approx1259$, $P(10)\\approx2239$",
    parts: [
      { label: "P(0)", prompt: "Population at $t=0$", marks: 1 },
      { label: "P(10)", prompt: "Population at $t=10$", marks: 1 },
    ],
  }),
  numQ({
    id: "bank-u16-trans-s1-q2",
    difficulty: "core",
    stem: "For $\\log_{10}P=3.1+0.025t$, find the annual multiplicative growth factor and the percentage growth per year.",
    answers: [{ answer: 5.93, label: "percent growth", tolerance: 0.05 }],
    steps: [
      { reasoning: "Factor per year $=10^{0.025}=1.0593$ → $5.93\\%$ annual growth.", working: "$10^{0.025}=1.0593$", markCode: "M" },
      { reasoning: "Growth factor $1.0593$; $5.93\\%$ per year.", markCode: "A" },
    ],
    finalAnswer: "$1.0593$ per year; $5.93\\%$",
  }),
  numQ({
    id: "bank-u16-trans-s1-q3",
    difficulty: "core",
    stem: "Model $\\ln y=1.8+0.12\\ln x$ can be rewritten as $y=Ax^b$. Find $A$, $b$, and $y$ at $x=10$ and $x=20$.",
    answers: [
      { answer: 6.05, label: "A", tolerance: 0.01 },
      { answer: 0.12, label: "b" },
      { answer: 7.97, label: "y(10)", tolerance: 0.01 },
      { answer: 8.67, label: "y(20)", tolerance: 0.01 },
    ],
    unordered: false,
    steps: [
      { reasoning: "$y=e^{1.8}x^{0.12}=6.05x^{0.12}$, so $A=6.05$, $b=0.12$.", working: "$A=6.05$, $b=0.12$", part: "A", markCode: "M" },
      { reasoning: "$y(10)=6.05\\times10^{0.12}=7.97$; $y(20)=6.05\\times20^{0.12}=8.67$.", working: "$7.97$ and $8.67$", part: "y(10)", markCode: "A" },
      { reasoning: "Values as computed.", part: "y(20)", markCode: "A" },
      { reasoning: "Value of $b$ is the elasticity exponent.", part: "b", markCode: "A" },
    ],
    finalAnswer: "$y=6.05x^{0.12}$; $y(10)=7.97$, $y(20)=8.67$",
    parts: [
      { label: "A", prompt: "Value of $A$", marks: 1 },
      { label: "b", prompt: "Value of $b$", marks: 1 },
      { label: "y(10)", prompt: "$y$ at $x=10$", marks: 1 },
      { label: "y(20)", prompt: "$y$ at $x=20$", marks: 1 },
    ],
  }),
  mcqQ({
    id: "bank-u16-trans-s1-q4",
    difficulty: "core",
    stem: "In $y=Ax^b$, the exponent $b$ represents:",
    choices: [
      "The y-intercept",
      "The elasticity — a 1% increase in $x$ produces a ~$b\\%$ change in $y$",
      "The correlation",
      "The number of data points",
    ],
    correct: 1,
    steps: [
      { reasoning: "Power-law models have constant elasticity $b$ — log-log regression estimates it directly.", markCode: "A" },
    ],
    finalAnswer: "Elasticity exponent",
  }),
  numQ({
    id: "bank-u16-trans-s2-q1",
    difficulty: "core",
    stem: "Population model $\\ln P=7.2+0.035t$. Find (a) $P(0)$, (b) $P(10)$, (c) annual growth rate, (d) time to double.",
    answers: [
      { answer: 1339.4, label: "(a)", tolerance: 1 },
      { answer: 1900.7, label: "(b)", tolerance: 1 },
      { answer: 3.56, label: "(c)", tolerance: 0.01 },
      { answer: 19.8, label: "(d)", tolerance: 0.05 },
    ],
    unordered: false,
    steps: [
      { reasoning: "$P=e^{7.2}e^{0.035t}=1339.4(1.0356)^t$; $P(0)=1339.4$.", working: "$P(0)=1339$", part: "(a)", markCode: "M" },
      { reasoning: "$P(10)=1339.4\\times e^{0.35}=1900.7$.", working: "$P(10)\\approx1901$", part: "(b)", markCode: "M" },
      { reasoning: "Annual rate $=e^{0.035}-1=3.56\\%$.", working: "$3.56\\%$", part: "(c)", markCode: "M" },
      { reasoning: "Doubling: $e^{0.035t}=2\\Rightarrow t=\\ln2/0.035=19.8$ yr.", working: "$t=19.8$", part: "(d)", markCode: "A" },
    ],
    finalAnswer: "$P=1339(1.0356)^t$; $3.56\\%$/yr; doubles in $\\approx19.8$ yr",
    parts: [
      { label: "(a)", prompt: "$P(0)$", marks: 1 },
      { label: "(b)", prompt: "$P(10)$", marks: 1 },
      { label: "(c)", prompt: "Annual growth rate", marks: 1 },
      { label: "(d)", prompt: "Doubling time (yr)", marks: 1 },
    ],
  }),
  mcqQ({
    id: "bank-u16-trans-s2-q2",
    difficulty: "core",
    stem: "Study time vs exam performance rises quickly then levels off. The best model choice is:",
    choices: ["Linear $y=a+bx$", "Logarithmic or exponential-decay-to-asymptote model", "Constant", "Quadratic opening upward"],
    correct: 1,
    steps: [
      { reasoning: "Diminishing returns → concave curve; a log or saturating exponential fits better than a straight line.", markCode: "A" },
    ],
    finalAnswer: "Log/saturating model",
  }),
  mcqQ({
    id: "bank-u16-trans-s2-q3",
    difficulty: "core",
    stem: "Residuals 8, 4, 1, −3, −6, −9, −12 for increasing $x$ show a steady downward trend. This suggests:",
    choices: [
      "A perfect linear fit",
      "Systematic misfit — the relationship is curved (concave down), try a nonlinear model",
      "The data is random",
      "The intercept is wrong only",
    ],
    correct: 1,
    steps: [
      { reasoning: "Monotone residual trend = curvature the linear model can't capture.", markCode: "A" },
    ],
    finalAnswer: "Curved relationship — nonlinear model",
  }),
  tfQ({
    id: "bank-u16-trans-s2-q4",
    difficulty: "core",
    stem: "A logarithmic transformation turns exponential growth into a linear relationship.",
    answer: true,
    steps: [
      { reasoning: "$\\ln(P)=\\ln a+t\\ln b$ is linear in $t$ when $P=ab^t$.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u16-trans-s2-q5",
    difficulty: "challenge",
    stem: "Temperature vs process efficiency rises to a peak near 50°C then declines. The most appropriate model is:",
    choices: ["Linear", "Quadratic (inverted parabola)", "Exponential growth", "Constant"],
    correct: 1,
    steps: [
      { reasoning: "Rise-then-fall is a downward-opening quadratic — a line can't capture the peak.", markCode: "A" },
    ],
    finalAnswer: "Quadratic",
  }),
  numQ({
    id: "bank-u16-trans-s2-q6",
    difficulty: "challenge",
    stem: "For the temperature/efficiency data (20–60°C, efficiency peaks ~85% at 50°C), the linear fit is $\\hat y=32.09+0.97x$ ($r=0.915$). Predict at 42°C and the residual at 50°C.",
    answers: [{ answer: 72.8, label: "prediction", tolerance: 0.05 }],
    steps: [
      { reasoning: "$\\hat y(42)=32.09+40.74=72.83$; residual at 50°C: $85-(32.09+48.50)=85-80.59=4.41$. Linear model underpredicts near peak and would be dangerous at 80°C (predicts ~110%, impossible).", working: "$\\hat y=72.8$; $e=+4.41$", markCode: "M" },
      { reasoning: "Prediction $72.8\\%$; residual $+4.41$.", markCode: "A" },
    ],
    finalAnswer: "$\\hat y=72.8$; $e=+4.41$",
  }),
];

/* ===== Concept 3: Units, standardisation and model evaluation ===== */

const c3: Question[] = [
  numQ({
    id: "bank-u16-unit-s1-q1",
    difficulty: "core",
    stem: "Model $\\hat y=180-3.6x$ relates temperature $x$ in °C to consumption $y$ in kWh. Predict at 15°C and 25°C, and find the change for an 8°C rise.",
    answers: [
      { answer: 126, label: "15°C" },
      { answer: 90, label: "25°C" },
      { answer: -28.8, label: "8°C change" },
    ],
    unordered: false,
    steps: [
      { reasoning: "$\\hat y(15)=180-54=126$ kWh.", working: "$126$", part: "15°C", markCode: "M" },
      { reasoning: "$\\hat y(25)=180-90=90$ kWh.", working: "$90$", part: "25°C", markCode: "M" },
      { reasoning: "$\\Delta\\hat y=-3.6(8)=-28.8$ kWh for an 8°C rise.", working: "$-28.8$", part: "8°C change", markCode: "A" },
    ],
    finalAnswer: "$126, 90$ kWh; $-28.8$ kWh",
    parts: [
      { label: "15°C", prompt: "Consumption at 15°C", marks: 1 },
      { label: "25°C", prompt: "Consumption at 25°C", marks: 1 },
      { label: "8°C change", prompt: "Change for +8°C", marks: 1 },
    ],
  }),
  numQ({
    id: "bank-u16-unit-s1-q2",
    difficulty: "challenge",
    stem: "Rewrite $\\hat y=180-3.6x$ (x in °C, y in kWh) with temperature in Fahrenheit, using $F=1.8C+32$.",
    answers: [{ answer: 244, label: "intercept", tolerance: 0.01 }],
    steps: [
      { reasoning: "$C=(F-32)/1.8$, so $\\hat y=180-3.6\\frac{F-32}{1.8}=180-2(F-32)=244-2F$.", working: "$\\hat y=244-2F$", markCode: "M" },
      { reasoning: "New model: $\\hat y=244-2F$ — gradient changes because the unit scale changed.", markCode: "A" },
    ],
    finalAnswer: "$\\hat y=244-2F$",
  }),
  openQ({
    id: "bank-u16-unit-s1-q3",
    difficulty: "core",
    stem: "Model $\\hat y=25+0.8x$ has $x$ in metres and $y$ in centimetres. (a) Predict $y$ at $x=10$. (b) Rewrite the model with $x$ measured in centimetres. (c) Rewrite the model with $y$ measured in metres.",
    steps: [
      { reasoning: "$\\hat y=25+0.8(10)=33$ cm.", working: "$33$ cm", part: "(a)", markCode: "M" },
      { reasoning: "$x_{cm}=100x_m$: $\\hat y=25+0.8\\cdot\\frac{x_{cm}}{100}=25+0.008x_{cm}$.", working: "$\\hat y=25+0.008x$", part: "(b)", markCode: "M" },
      { reasoning: "$y_m=y_{cm}/100$: $\\hat y_m=0.25+0.008x_m$.", working: "$\\hat y=0.25+0.008x$", part: "(c)", markCode: "A" },
    ],
    finalAnswer: "(a) $33$ cm; (b) $\\hat y=25+0.008x$; (c) $\\hat y=0.25+0.008x$",
    parts: [
      { label: "(a)", prompt: "Predicted $y$", marks: 1 },
      { label: "(b)", prompt: "Model with $x$ in cm", marks: 1 },
      { label: "(c)", prompt: "Model with $y$ in m", marks: 1 },
    ],
  }),
  tfQ({
    id: "bank-u16-unit-s1-q4",
    difficulty: "core",
    stem: "Pearson's correlation coefficient is unaffected by multiplying a variable by a positive constant, but its sign flips if a variable is multiplied by a negative constant.",
    answer: true,
    steps: [
      { reasoning: "Positive rescaling changes units only; negating one variable reverses the direction of association.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u16-unit-s2-q1",
    difficulty: "core",
    stem: "Given $\\bar x=50$, $s_x=10$, $\\bar y=80$, $s_y=15$, $r=0.90$: the regression of $y$ on $x$ is:",
    choices: ["$y=26+1.08x$", "$y=12.5+1.35x$", "$y=80+0.9x$", "$y=50+1.35x"],
    correct: 1,
    steps: [
      { reasoning: "$b=0.9\\times15/10=1.35$; $a=80-1.35(50)=12.5$ → $y=12.5+1.35x$; $R^2=0.81$.", working: "$y=12.5+1.35x$", markCode: "M" },
      { reasoning: "Line is $y=12.5+1.35x$.", markCode: "A" },
    ],
    finalAnswer: "$y=12.5+1.35x$",
  }),
  mcqQ({
    id: "bank-u16-unit-s2-q2",
    difficulty: "challenge",
    stem: "The standardised regression $z_y=rz_x$ implies that a one-standard-deviation increase in $x$ is associated with:",
    choices: [
      "A one-SD increase in $y$",
      "An $r$-SD increase in $y$",
      "A $r^2$-SD increase",
      "No predictable change",
    ],
    correct: 1,
    steps: [
      { reasoning: "$z_y=rz_x$: a 1-SD rise in $x$ ($\\Delta z_x=1$) gives $\\Delta z_y=r$ SDs in $y$.", markCode: "A" },
    ],
    finalAnswer: "$r$ SD increase in $y$",
  }),
  numQ({
    id: "bank-u16-unit-s2-q3",
    difficulty: "core",
    stem: "For $\\bar x=50$, $s_x=10$, $\\bar y=80$, $s_y=15$, $r=0.90$: predict $y$ at $x=60$ and compute $R^2$.",
    answers: [{ answer: 93.5, tolerance: 0.01 }],
    steps: [
      { reasoning: "$\\hat y=12.5+1.35(60)=93.5$; $R^2=0.81$.", working: "$\\hat y=93.5$; $R^2=0.81$", markCode: "M" },
      { reasoning: "Predicted $y=93.5$.", markCode: "A" },
    ],
    finalAnswer: "$\\hat y=93.5$; $R^2=0.81$",
  }),
  numQ({
    id: "bank-u16-unit-s2-q4",
    difficulty: "core",
    stem: "Model A has $SSE=120$, Model B has $SSE=75$ on the same data. Compute the percentage reduction and state what lower SSE indicates.",
    answers: [{ answer: 37.5, label: "percent reduction", tolerance: 0.1 }],
    steps: [
      { reasoning: "$\\frac{120-75}{120}=37.5\\%$ less squared error — Model B fits better, though compare cautiously across different datasets.", working: "$37.5\\%$ reduction", markCode: "M" },
      { reasoning: "37.5% reduction; B fits better.", markCode: "A" },
    ],
    finalAnswer: "$37.5\\%$ reduction",
  }),
  mcqQ({
    id: "bank-u16-unit-s2-q5",
    difficulty: "core",
    stem: "Why should SSE be compared cautiously across DIFFERENT datasets?",
    choices: [
      "SSE is always zero",
      "The scale of $y$ differs — SSE isn't comparable across different response variables",
      "SSE can't be computed",
      "It can always be compared",
    ],
    correct: 1,
    steps: [
      { reasoning: "SSE depends on the units/scale of $y$; only compare on the same response data.", markCode: "A" },
    ],
    finalAnswer: "Scale of y differs",
  }),
  mcqQ({
    id: "bank-u16-unit-s2-q6",
    difficulty: "challenge",
    stem: "Income and healthcare expenditure show $r=0.93$. The BEST statement is:",
    choices: [
      "Wealth causes health spending directly",
      "Strong association ($R^2=0.865$) but confounders (population age, price levels) may drive both — correlation $\\neq$ causation",
      "The relationship is definitely causal",
      "r is too high to be real",
    ],
    correct: 1,
    steps: [
      { reasoning: "$R^2=0.8649$ — most variation shared, but third variables can produce this.", markCode: "A" },
    ],
    finalAnswer: "Strong association, not proven causation",
  }),
  numQ({
    id: "bank-u16-unit-s3-q1",
    difficulty: "core",
    stem: "For $\\hat y=42+4.5x$ with residual SD $s=5$: predict at $x=6$ and give an approximate $\\hat y\\pm2s$ prediction range; repeat for $x=10$.",
    answers: [
      { answer: 69, label: "x=6" },
      { answer: 87, label: "x=10" },
    ],
    unordered: false,
    steps: [
      { reasoning: "$\\hat y(6)=42+4.5(6)=69$; range $69\\pm10=(59,79)$.", working: "$69\\pm10$", part: "x=6", markCode: "M" },
      { reasoning: "$\\hat y(10)=42+45=87$; range $87\\pm10=(77,97)$. Rough $\\pm2s$ intervals, not exact 95% prediction intervals.", working: "$87\\pm10$", part: "x=10", markCode: "A" },
    ],
    finalAnswer: "$69\\pm10$; $87\\pm10$",
    parts: [
      { label: "x=6", prompt: "Prediction at $x=6$", marks: 1 },
      { label: "x=10", prompt: "Prediction at $x=10$", marks: 1 },
    ],
  }),
  mcqQ({
    id: "bank-u16-unit-s3-q2",
    difficulty: "core",
    stem: "A prediction interval is generally WIDER than a confidence interval for the mean response because:",
    choices: [
      "It uses a bigger sample",
      "It must account for the random scatter of an individual observation, not just uncertainty in the mean",
      "It is always two-tailed",
      "It uses $z$ instead of $t$",
    ],
    correct: 1,
    steps: [
      { reasoning: "Individual predictions include residual noise $s$; mean-response intervals only reflect uncertainty in $\\hat y$ itself.", markCode: "A" },
    ],
    finalAnswer: "Includes individual scatter",
  }),
  numQ({
    id: "bank-u16-unit-s3-q3",
    difficulty: "core",
    stem: "Linear model $\\hat y=15+2.8x$ vs quadratic $\\hat y=12+4.1x-0.05x^2$. Compute both predictions at $x=10$ and $x=20$.",
    answers: [
      { answer: 43, label: "linear x=10" },
      { answer: 48, label: "quad x=10" },
      { answer: 71, label: "linear x=20" },
      { answer: 74, label: "quad x=20" },
    ],
    unordered: false,
    steps: [
      { reasoning: "At $x=10$: linear $43$, quad $12+41-5=48$. At $x=20$: linear $71$, quad $12+82-20=74$.", working: "$43,48$ and $71,74$", markCode: "M" },
      { reasoning: "Quad predicts higher near the peak region.", markCode: "A" },
    ],
    finalAnswer: "Linear $43,71$; quad $48,74$",
  }),
  numQ({
    id: "bank-u16-unit-s3-q4",
    difficulty: "challenge",
    stem: "For the quadratic $\\hat y=12+4.1x-0.05x^2$, find the vertex $x$ and maximum predicted $y$.",
    answers: [{ answer: 96.1, label: "max y", tolerance: 0.05 }],
    steps: [
      { reasoning: "$x^*=-\\frac{4.1}{2(-0.05)}=41$; $\\hat y_{max}=12+4.1(41)-0.05(41^2)=12+168.1-84.05=96.05$.", working: "$x=41$, $\\hat y=96.05$", markCode: "M" },
      { reasoning: "Maximum predicted $y\\approx96.1$ at $x=41$.", markCode: "A" },
    ],
    finalAnswer: "$x=41$, $\\hat y_{max}\\approx96.05$",
  }),
  openQ({
    id: "bank-u16-unit-s3-q5",
    difficulty: "core",
    stem: "Explain two disadvantages of using a quadratic model compared with a linear one.",
    steps: [
      { reasoning: "(1) It eventually turns back down/up — predictions outside the data range become unrealistic. (2) More complex to interpret; gradient changes with $x$, so 'the' effect of $x$ isn't constant.", markCode: "A" },
    ],
    finalAnswer: "Unrealistic extrapolation + non-constant gradient/interpretability",
  }),
];

export const lesson161: Lesson = {
  id: "bank-u16-advreg",
  code: "16-1",
  title: "Advanced Regression: Transformations, Units and Diagnostics",
  goal: "I CAN compute regression from raw data and summary statistics in both directions, apply log/linear transformations, handle changes of units, use standardised regression, and evaluate models with residuals, SSE and prediction intervals.",
  standards: ["IB.AI.AHL.4.5", "IB.AA.AHL.4.5", "IB.AI.SL.4.6"],
  vocabulary: [
    {
      term: "Inverse regression",
      definition: "Regressing $x$ on $y$ — different from rearranging $y=a+bx$ unless $r=\\pm1$.",
    },
    {
      term: "Standardised regression",
      definition: "$z_y=rz_x$ — slope of $y$ in SD units per SD of $x$; gradients multiply to $r^2$.",
    },
    {
      term: "Prediction interval",
      definition: "Range for an INDIVIDUAL prediction, wider than a confidence interval for the mean response.",
    },
  ],
  concepts: [
    {
      id: "bank-u16-computation",
      title: "Regression computation and inverse regression",
      skill:
        "Compute least-squares lines from raw data and summary statistics, predict values, compute inverse regressions, and handle influential observations.",
      lesson: {
        sections: [
          {
            heading: "Both directions",
            body: "$b_{yx}=r\\frac{s_y}{s_x}$, $b_{xy}=r\\frac{s_x}{s_y}$; product $=r^2$. Regressing $x$ on $y$ is NOT the same as solving $y=a+bx$ for $x$ unless $|r|=1$.",
          },
          {
            heading: "Influence",
            body: "A high-leverage point far from the trend can flip $r$ and flatten the gradient — diagnose with residual and influence checks before deciding whether to exclude it.",
          },
        ],
        keyFormulas: [
          {
            name: "Gradient",
            statement: "$b=r\\,\\frac{s_y}{s_x}$; intercept $a=\\bar y-b\\bar x$",
          },
          {
            name: "Gradient product",
            statement: "$b_{yx}\\,b_{xy}=r^2$",
          },
        ],
        workedExample: {
          problem: "$\\bar x=12$, $\\bar y=30$, $s_x=3$, $s_y=8$, $r=0.75$.",
          solution: "$y=6+2x$ and $x=3.5625+0.28125y$; gradients multiply to $0.5625=r^2$.",
        },
      },
      questions: c1,
    },
    {
      id: "bank-u16-transformations",
      title: "Transformations and nonlinear models",
      skill:
        "Convert exponential and power models to linear form, interpret transformed parameters, choose nonlinear models for curved relationships, and use residual patterns for diagnosis.",
      lesson: {
        sections: [
          {
            heading: "Log transforms",
            body: "$\\log P=a+bt \\Leftrightarrow P=10^a(10^b)^t$ — growth factor $10^b$, rate $(10^b-1)\\times100\\%$. $\\ln y=A+bn\\ln x \\Leftrightarrow y=e^Ax^b$ — power law with elasticity $b$.",
          },
          {
            heading: "Choosing models",
            body: "Diminishing returns → concave (log/saturating) curve; rise-then-fall → quadratic. Curved or trending residuals signal a linear model is inadequate.",
          },
        ],
        keyFormulas: [
          {
            name: "Exponential",
            statement: "$\\log_{10}P=a+bt \\Rightarrow P=10^a(10^b)^t$",
          },
          {
            name: "Power law",
            statement: "$\\ln y=A+b\\ln x \\Rightarrow y=e^Ax^b$",
          },
        ],
        workedExample: {
          problem: "$\\ln P=7.2+0.035t$: find doubling time.",
          solution: "$P=1339(1.0356)^t$; $e^{0.035t}=2\\Rightarrow t=19.8$ yr.",
        },
      },
      questions: c2,
    },
    {
      id: "bank-u16-evaluation",
      title: "Units, standardisation and model evaluation",
      skill:
        "Rescale models for unit changes, use standardised regression for comparison, evaluate fits via SSE, R², residual plots and prediction intervals, and recognise extrapolation danger.",
      lesson: {
        sections: [
          {
            heading: "Units and standardisation",
            body: "Changing units rescales gradient and intercept but not $r$. $z_y=rz_x$: 1 SD of $x$ ↔ $r$ SD of $y$. Standardised coefficients are comparable across different units.",
          },
          {
            heading: "Evaluation",
            body: "SSE compares models on the SAME data only. Prediction intervals ($\\hat y\\pm2s$ roughly) are wider than confidence intervals for the mean. Extrapolating curved models (e.g. predicting 110% efficiency) is dangerous.",
          },
        ],
        keyFormulas: [
          {
            name: "Standardised regression",
            statement: "$z_y=rz_x$",
          },
          {
            name: "SSE reduction",
            statement: "$\\frac{SSE_A-SSE_B}{SSE_A}\\times100\\%$",
          },
        ],
        workedExample: {
          problem: "Rescale $\\hat y=180-3.6x$ for Fahrenheit.",
          solution: "$\\hat y=244-2F$ — gradient halves because °F units are larger.",
        },
      },
      questions: c3,
    },
  ],
};
