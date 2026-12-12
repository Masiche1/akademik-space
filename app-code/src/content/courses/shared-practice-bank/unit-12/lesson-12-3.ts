import type { Lesson, Question } from "../../../types.ts";
import { mcqQ, tfQ, numQ, openQ } from "./mixlib.ts";

/* ===== Concept 1: Compound interest and growth ===== */

const c1: Question[] = [
  mcqQ({
    id: "bank-u12-fin-s1-q1",
    difficulty: "core",
    stem: "$\\$5,000$ is invested at $3\\%$ annual interest, compounded monthly, for $10$ years. Find the final amount.",
    choices: ["$\\$6,746.77$", "$\\$6,719.58$", "$\\$6,500.00$", "$\\$5,150.00$"],
    correct: 0,
    steps: [
      { reasoning: "Use $A=P\\left(1+\\frac{r}{n}\\right)^{nt}$ with $n=12$.", working: "$A=5000\\left(1+\\frac{0.03}{12}\\right)^{120}=5000(1.0025)^{120}$", markCode: "M" },
      { reasoning: "$A\\approx \\$6,746.77$.", markCode: "A" },
    ],
    finalAnswer: "$\\$6,746.77$",
    commonErrors: ["Using $n=1$ (annual) instead of monthly compounding; or using $nt=10$ instead of $120$."],
  }),
  mcqQ({
    id: "bank-u12-fin-s1-q2",
    difficulty: "core",
    stem: "$\\$3,000$ is invested at $4\\%$ annual interest, compounded annually, for $8$ years. Find the final amount.",
    choices: ["$\\$4,105.71$", "$\\$4,320.00$", "$\\$3,960.00$", "$\\$3,000.96$"],
    correct: 0,
    steps: [
      { reasoning: "Annual compounding: $A=P(1+r)^t$.", working: "$A=3000(1.04)^8=3000(1.368569)\\approx \\$4,105.71$", markCode: "M" },
      { reasoning: "$A\\approx \\$4,105.71$.", markCode: "A" },
    ],
    finalAnswer: "$\\$4,105.71$",
  }),
  numQ({
    id: "bank-u12-fin-s2-q1",
    difficulty: "core",
    stem: "$\\$1,000$ grows to $\\$1,200$ in $5$ years, compounded annually. Find the approximate annual interest rate (as a decimal, e.g. 0.05 for 5%).",
    answers: [{ answer: 0.0371, tolerance: 0.001 }],
    steps: [
      { reasoning: "Solve $1200=1000(1+r)^5$ for $r$.", working: "$1.2=(1+r)^5 \\Rightarrow 1+r=1.2^{1/5}\\approx1.03714$", markCode: "M" },
      { reasoning: "$r\\approx 0.0371$ (about $3.71\\%$).", markCode: "A" },
    ],
    finalAnswer: "$r\\approx 3.71\\%$",
    commonErrors: ["Dividing the total growth $200/1000=20\\%$ by 5 to get 4% — compounding makes the rate smaller."],
  }),
  mcqQ({
    id: "bank-u12-fin-s2-q2",
    difficulty: "core",
    stem: "$\\$2,000$ is invested at $5\\%$ annual interest, compounded annually, for $10$ years. Find the final amount.",
    choices: ["$\\$3,107.95$", "$\\$3,257.79$", "$\\$3,000.00$", "$\\$3,500.00$"],
    correct: 1,
    steps: [
      { reasoning: "$A=P(1+r)^t$.", working: "$A=2000(1.05)^{10}=2000(1.628895)\\approx \\$3,257.79$", markCode: "M" },
      { reasoning: "$A\\approx \\$3,257.79$.", markCode: "A" },
    ],
    finalAnswer: "$\\$3,257.79$",
  }),
  mcqQ({
    id: "bank-u12-fin-s2-q3",
    difficulty: "core",
    stem: "$\\$10,000$ is invested at $6\\%$ annual interest, compounded quarterly, for $5$ years. Find the final amount.",
    choices: ["$\\$13,468.55$", "$\\$13,000.00$", "$\\$13,500.00$", "$\\$13,348.00$"],
    correct: 0,
    steps: [
      { reasoning: "Quarterly: $n=4$, so $A=10000\\left(1+\\frac{0.06}{4}\\right)^{20}$.", working: "$A=10000(1.015)^{20}\\approx \\$13,468.55$", markCode: "M" },
      { reasoning: "$A\\approx \\$13,468.55$.", markCode: "A" },
    ],
    finalAnswer: "$\\$13,468.55$",
  }),
  mcqQ({
    id: "bank-u12-fin-s2-q4",
    difficulty: "foundation",
    stem: "$\\$5,000$ earns $4\\%$ simple interest per year for $3$ years. Find the final amount.",
    choices: ["$\\$5,600$", "$\\$5,612.16$", "$\\$6,000$", "$\\$5,400$"],
    correct: 0,
    steps: [
      { reasoning: "Simple interest: $A=P(1+rt)$.", working: "$A=5000(1+0.04\\times3)=5000(1.12)=\\$5,600$", markCode: "M" },
      { reasoning: "$A=\\$5,600$.", markCode: "A" },
    ],
    finalAnswer: "$\\$5,600$",
  }),
  mcqQ({
    id: "bank-u12-fin-s2-q5",
    difficulty: "core",
    stem: "For the same principal, rate and time, which compounding frequency produces the largest final amount?",
    choices: ["Annually", "It depends on the principal", "Monthly", "They're all the same"],
    correct: 2,
    steps: [
      { reasoning: "More frequent compounding gives interest more chances to earn interest, so monthly beats annual.", working: "$\\left(1+\\frac{r}{n}\\right)^{nt}$ increases with $n$", markCode: "A" },
    ],
    finalAnswer: "Monthly",
  }),
  tfQ({
    id: "bank-u12-fin-s2-q6",
    difficulty: "foundation",
    stem: "In the formula $A=P\\left(1+\\frac{r}{n}\\right)^{nt}$, $n$ represents the number of years.",
    answer: false,
    steps: [
      { reasoning: "$n$ is the number of compounding periods per year; $t$ is the number of years.", working: "$n=12$ for monthly, $t$ in years", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-fin-s3-q1",
    difficulty: "core",
    stem: "$\\$8,000$ is invested at $7\\%$ annual interest, compounded semi-annually, for $6$ years. Find the final amount.",
    choices: ["$\\$12,088.55$", "$\\$11,360.00$", "$\\$12,500.00$", "$\\$11,760.00$"],
    correct: 0,
    steps: [
      { reasoning: "Semi-annual: $n=2$, $A=8000\\left(1+\\frac{0.07}{2}\\right)^{12}$.", working: "$A=8000(1.035)^{12}\\approx \\$12,088.55$", markCode: "M" },
      { reasoning: "$A\\approx \\$12,088.55$.", markCode: "A" },
    ],
    finalAnswer: "$\\$12,088.55$",
  }),
  numQ({
    id: "bank-u12-fin-s3-q2",
    difficulty: "challenge",
    stem: "$\\$12,000$ is invested at $5\\%$ annual interest, compounded monthly, for $8$ years. Find the final amount (to the nearest cent).",
    answers: [{ answer: 17887.03, tolerance: 0.5, unit: "$" }],
    steps: [
      { reasoning: "Monthly compounding: $n=12$, exponent $nt=96$.", working: "$A=12000\\left(1+\\frac{0.05}{12}\\right)^{96}=12000(1.0041667)^{96}$", markCode: "M" },
      { reasoning: "$A\\approx \\$17,887.03$.", markCode: "A" },
    ],
    finalAnswer: "$\\$17,887.03$",
  }),
  mcqQ({
    id: "bank-u12-fin-s3-q3",
    difficulty: "challenge",
    stem: "An account advertises a nominal rate of $12\\%$ compounded monthly. What is the effective annual rate?",
    choices: ["$12\\%$", "$12.68\\%$", "$11.39\\%$", "$13.00\\%$"],
    correct: 1,
    steps: [
      { reasoning: "Effective annual rate $=\\left(1+\\frac{0.12}{12}\\right)^{12}-1$.", working: "$(1.01)^{12}-1\\approx 0.1268=12.68\\%$", markCode: "M" },
      { reasoning: "Effective rate $\\approx 12.68\\%$ — higher than nominal because of intra-year compounding.", markCode: "A" },
    ],
    finalAnswer: "$12.68\\%$",
    commonErrors: ["Answering 12% — the effective rate exceeds the nominal rate when compounding is more frequent than annual."],
  }),
];

/* ===== Concept 2: Loans and debt ===== */

const c2: Question[] = [
  mcqQ({
    id: "bank-u12-loan-s1-q1",
    difficulty: "core",
    stem: "If the interest rate on a loan increases but the monthly payment stays exactly the same, what happens to the payoff time?",
    choices: ["It's impossible to tell", "It stays the same", "It decreases", "It increases"],
    correct: 3,
    steps: [
      { reasoning: "A higher rate sends more of each payment to interest and less to principal, so the balance falls more slowly.", markCode: "A" },
    ],
    finalAnswer: "It increases",
  }),
  tfQ({
    id: "bank-u12-loan-s1-q2",
    difficulty: "foundation",
    stem: "A higher monthly payment shortens a loan's payoff time and reduces its total interest paid.",
    answer: true,
    steps: [
      { reasoning: "Paying more each month reduces principal faster, shortening the term and cutting total interest.", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-loan-s1-q3",
    difficulty: "foundation",
    stem: "For the same monthly payment, stretching a loan over a longer term increases the total interest paid.",
    answer: true,
    steps: [
      { reasoning: "A longer term means more payment periods, each accruing interest on the outstanding balance.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-loan-s1-q4",
    difficulty: "core",
    stem: "Early in a loan's life, a fixed monthly payment is mostly paying what?",
    choices: ["Principal", "Interest", "Fees", "Equal parts of both"],
    correct: 1,
    steps: [
      { reasoning: "Interest is charged on the outstanding balance, which is largest at the start — so early payments are mostly interest.", markCode: "A" },
    ],
    finalAnswer: "Interest",
  }),
  tfQ({
    id: "bank-u12-loan-s2-q1",
    difficulty: "core",
    stem: "Making only the minimum payment on a credit card can keep the balance barely decreasing for a very long time.",
    answer: true,
    steps: [
      { reasoning: "Minimum payments are often close to the monthly interest, so principal reduces very slowly — possibly for decades.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-loan-s2-q2",
    difficulty: "core",
    stem: "What does APR (annual percentage rate) on a loan or card represent?",
    choices: [
      "The total dollar amount borrowed",
      "The yearly cost of borrowing expressed as a percentage, including fees",
      "The monthly payment amount",
      "The remaining balance after one year",
    ],
    correct: 1,
    steps: [
      { reasoning: "APR standardises the yearly cost of credit as a percentage so products can be compared.", markCode: "A" },
    ],
    finalAnswer: "Yearly borrowing cost as a percentage",
  }),
  mcqQ({
    id: "bank-u12-loan-s2-q3",
    difficulty: "core",
    stem: "Two loans have the same principal and monthly payment, but Loan A has a higher interest rate than Loan B. Which is true?",
    choices: [
      "Loan A is paid off sooner",
      "Loan A pays less total interest",
      "Loan A takes longer to pay off and costs more in total interest",
      "They cost the same",
    ],
    correct: 2,
    steps: [
      { reasoning: "Higher rate $\\Rightarrow$ slower principal reduction $\\Rightarrow$ longer term and more total interest.", markCode: "A" },
    ],
    finalAnswer: "Loan A takes longer and costs more",
  }),
  tfQ({
    id: "bank-u12-loan-s2-q4",
    difficulty: "foundation",
    stem: "In an amortizing loan, the fraction of each payment going to interest decreases over time while the principal fraction increases.",
    answer: true,
    steps: [
      { reasoning: "As the balance falls, interest charges shrink, so more of each fixed payment reaches the principal.", markCode: "A" },
    ],
  }),
];

/* ===== Concept 3: Retirement accounts and tax-advantaged saving ===== */

const c3: Question[] = [
  mcqQ({
    id: "bank-u12-ret-s1-q1",
    difficulty: "core",
    stem: "An investor expects to be in a higher tax bracket in retirement than they are now. Which account type tends to come out ahead?",
    choices: ["Roth", "Traditional", "Neither — the employer match matters more", "They're always equal"],
    correct: 0,
    steps: [
      { reasoning: "A Roth is funded with after-tax money and withdrawals are tax-free — advantageous when retirement taxes exceed current taxes.", markCode: "A" },
    ],
    finalAnswer: "Roth",
  }),
  mcqQ({
    id: "bank-u12-ret-s1-q2",
    difficulty: "core",
    stem: "If an investor expects their tax rate to be LOWER in retirement than now, which account tends to be better?",
    choices: ["Roth", "Traditional (pre-tax)", "HSA only", "Taxable brokerage"],
    correct: 1,
    steps: [
      { reasoning: "Traditional accounts defer tax to retirement — valuable when the retirement rate is lower.", markCode: "A" },
    ],
    finalAnswer: "Traditional",
  }),
  numQ({
    id: "bank-u12-ret-s1-q3",
    difficulty: "core",
    stem: "An investor withdraws $\\$5,000$ early, triggering a $10\\%$ penalty plus $24\\%$ income tax. Find (a) the total cost and (b) the net amount received.",
    answers: [
      { label: "a", prompt: "Total cost", answer: 1700, unit: "$" },
      { label: "b", prompt: "Net received", answer: 3300, unit: "$" },
    ],
    unordered: false,
    steps: [
      { reasoning: "Penalty: $5000\\times0.10=\\$500$; tax: $5000\\times0.24=\\$1,200$.", working: "Total cost $=500+1200=\\$1,700$", part: "a", markCode: "M" },
      { reasoning: "Net received: $5000-1700=\\$3,300$.", part: "b", markCode: "A" },
    ],
    finalAnswer: "Cost $\\$1,700$; net $\\$3,300$",
    parts: [
      { label: "a", prompt: "Total cost", marks: 1 },
      { label: "b", prompt: "Net amount received", marks: 1 },
    ],
  }),
  openQ({
    id: "bank-u12-ret-s1-q4",
    difficulty: "core",
    stem: "Match each account type to its tax treatment: **Taxable brokerage**, **Traditional (401k/IRA)**, **Health Savings Account (HSA)**, **Roth IRA** — with treatments: (i) after-tax contributions; gains may be taxed; (ii) pre-tax contributions now, taxed as ordinary income at withdrawal; (iii) pre-tax contributions, tax-free growth, tax-free withdrawals for qualified medical expenses; (iv) after-tax contributions, tax-free growth and tax-free qualified withdrawals.",
    steps: [
      { reasoning: "Brokerage = after-tax with taxable gains; Traditional = pre-tax now, taxed at withdrawal; HSA = triple tax-advantaged for medical expenses; Roth = after-tax now, tax-free later.", working: "Brokerage$\\to$(i); Traditional$\\to$(ii); HSA$\\to$(iii); Roth$\\to$(iv)", markCode: "A" },
    ],
    finalAnswer: "Taxable brokerage = after-tax/taxed gains; Traditional = pre-tax/taxed at withdrawal; HSA = pre-tax + tax-free medical withdrawals; Roth = after-tax/tax-free growth and withdrawal",
  }),
  tfQ({
    id: "bank-u12-ret-s1-q5",
    difficulty: "foundation",
    stem: "Starting to save 5 years earlier with smaller contributions can outperform starting later with larger ones.",
    answer: true,
    steps: [
      { reasoning: "Earlier contributions get more years of compounding; time in the market often beats contribution size.", markCode: "A" },
    ],
  }),
  numQ({
    id: "bank-u12-ret-s2-q1",
    difficulty: "challenge",
    stem: "An employee contributes $\\$2,500$/year and the employer matches $100\\%$. Assuming $5\\%$ annual growth and end-of-year contributions for $10$ years, how much does the employer match add compared to contributing alone? (Future value of an ordinary annuity: $FV=P\\cdot\\frac{(1+r)^n-1}{r}$.)",
    answers: [{ answer: 31444.73, tolerance: 1, unit: "$" }],
    steps: [
      { reasoning: "The match doubles contributions; the extra $\\$2,500$/yr grows like the employee's own contributions.", working: "$FV=2500\\cdot\\frac{1.05^{10}-1}{0.05}=2500(12.57789)\\approx\\$31,444.73$", markCode: "M" },
      { reasoning: "The match adds about $\\$31,445$ over 10 years.", markCode: "A" },
    ],
    finalAnswer: "$\\approx \\$31,444.73$",
  }),
  mcqQ({
    id: "bank-u12-ret-s2-q2",
    difficulty: "core",
    stem: "Why is an employer's 401(k) match often described as an immediate 100% return?",
    choices: [
      "It doubles your salary",
      "It contributes the same amount you do, instantly doubling your savings rate at no extra cost",
      "It guarantees 100% annual growth",
      "It eliminates all taxes on withdrawals",
    ],
    correct: 1,
    steps: [
      { reasoning: "A 100% match means every dollar you contribute is matched by a free dollar — an instant 100% return on that contribution.", markCode: "A" },
    ],
    finalAnswer: "It doubles your contribution for free",
  }),
  mcqQ({
    id: "bank-u12-ret-s2-q3",
    difficulty: "core",
    stem: "What is the key tax advantage of contributing to a traditional 401(k) or IRA?",
    choices: [
      "Withdrawals are always tax-free",
      "Contributions reduce your taxable income now; growth is tax-deferred",
      "There are no contribution limits",
      "You pay no tax until age 100",
    ],
    correct: 1,
    steps: [
      { reasoning: "Pre-tax contributions lower current taxable income and earnings compound tax-deferred until withdrawal.", markCode: "A" },
    ],
    finalAnswer: "Pre-tax contributions + tax-deferred growth",
  }),
  mcqQ({
    id: "bank-u12-ret-s2-q4",
    difficulty: "challenge",
    stem: "An HSA is sometimes called 'triple tax-advantaged' because:",
    choices: [
      "It charges three different fees",
      "Contributions are pre-tax, growth is tax-free, and qualified withdrawals are tax-free",
      "It can hold three asset classes",
      "It requires three accounts to use",
    ],
    correct: 1,
    steps: [
      { reasoning: "HSA contributions are tax-deductible, earnings grow tax-free, and qualified medical withdrawals are tax-free.", markCode: "A" },
    ],
    finalAnswer: "Pre-tax in, tax-free growth, tax-free medical withdrawals",
  }),
  tfQ({
    id: "bank-u12-ret-s2-q5",
    difficulty: "foundation",
    stem: "Money taken from a retirement account before the qualifying age usually triggers penalties in addition to ordinary income tax.",
    answer: true,
    steps: [
      { reasoning: "Early withdrawals generally incur a 10% penalty plus income tax — as in the $\\$5,000$ example costing $\\$1,700$ total.", markCode: "A" },
    ],
  }),
];

/* ===== Concept 4: Savings decisions and growth literacy ===== */

const c4: Question[] = [
  mcqQ({
    id: "bank-u12-save-s1-q1",
    difficulty: "core",
    stem: "Using the Rule of 72, roughly how long does it take money to double at an 8% annual return?",
    choices: ["6 years", "9 years", "12 years", "18 years"],
    correct: 1,
    steps: [
      { reasoning: "Rule of 72: years to double $\\approx 72\\div\\text{rate\\%}$.", working: "$72\\div 8=9$ years", markCode: "M" },
      { reasoning: "About 9 years.", markCode: "A" },
    ],
    finalAnswer: "$\\approx 9$ years",
  }),
  numQ({
    id: "bank-u12-save-s1-q2",
    difficulty: "challenge",
    stem: "Inflation averages 3% per year. What is the purchasing power of $\\$100$ after 10 years (to the nearest cent)?",
    answers: [{ answer: 74.41, tolerance: 0.05, unit: "$" }],
    steps: [
      { reasoning: "Prices grow at 3%, so today's $\\$100$ buys what costs $100(1.03)^{10}$ later.", working: "$100(1.03)^{10}\\approx 134.39$, so purchasing power $=\\frac{100}{1.3439}\\approx\\$74.41$", markCode: "M" },
      { reasoning: "Purchasing power falls to about $\\$74.41$.", markCode: "A" },
    ],
    finalAnswer: "$\\approx \\$74.41$",
    commonErrors: ["Computing $100(1.03)^{10}=134.39$ and reporting that — that's the future price level, not the remaining purchasing power."],
  }),
  mcqQ({
    id: "bank-u12-save-s1-q3",
    difficulty: "core",
    stem: "Why is carrying a balance on a high-interest credit card financially dangerous?",
    choices: [
      "It improves your credit score",
      "Interest compounds on the unpaid balance, so debt can grow faster than repayments reduce it",
      "It reduces your taxable income",
      "It locks in a low fixed rate",
    ],
    correct: 1,
    steps: [
      { reasoning: "Credit card APRs of 20%+ compound, often faster than minimum payments can reduce the balance.", markCode: "A" },
    ],
    finalAnswer: "Compounding makes the debt grow faster than it shrinks",
  }),
  mcqQ({
    id: "bank-u12-save-s1-q4",
    difficulty: "core",
    stem: "An investor pays a 1% annual fee on a fund. Compared to a fee-free fund with identical gross returns, the fee's effect over decades is best described as:",
    choices: [
      "Negligible — 1% is tiny",
      "Large — fees compound, so small annual charges become a big drag over long horizons",
      "Positive — fees signal quality",
      "Only affects the first year",
    ],
    correct: 1,
    steps: [
      { reasoning: "A 1% annual fee compounds just like returns; over 30+ years it can consume a substantial fraction of final wealth.", markCode: "A" },
    ],
    finalAnswer: "A large compounding drag over time",
  }),
  mcqQ({
    id: "bank-u12-save-s2-q1",
    difficulty: "foundation",
    stem: "What is 'paying yourself first'?",
    choices: [
      "Spending on yourself before bills",
      "Setting aside savings from each paycheck before spending on other things",
      "Taking the highest-paying job only",
      "Paying credit cards before anything else",
    ],
    correct: 1,
    steps: [
      { reasoning: "Automating savings contributions first ensures saving happens regardless of spending temptations.", markCode: "A" },
    ],
    finalAnswer: "Saving before discretionary spending",
  }),
  mcqQ({
    id: "bank-u12-save-s2-q2",
    difficulty: "core",
    stem: "Why do financial advisors recommend an emergency fund before investing aggressively?",
    choices: [
      "It earns more than stocks",
      "It prevents forced selling of investments or new debt when unexpected expenses hit",
      "It is required by law",
      "It replaces insurance",
    ],
    correct: 1,
    steps: [
      { reasoning: "Cash reserves avoid liquidating investments at bad times or borrowing at high rates for emergencies.", markCode: "A" },
    ],
    finalAnswer: "Avoids forced sales or high-interest borrowing in a crisis",
  }),
  tfQ({
    id: "bank-u12-save-s2-q3",
    difficulty: "foundation",
    stem: "Compound growth means interest earns additional interest, so growth accelerates over time.",
    answer: true,
    steps: [
      { reasoning: "Each period's interest is added to the principal, enlarging the base for the next period's interest.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-save-s2-q4",
    difficulty: "core",
    stem: "Two savers invest $\\$200$/month. Ann invests for 30 years then stops; Bo invests for 10 years then stops. If both earn the same return, who likely ends with more?",
    choices: ["Bo — bigger monthly commitment later", "Ann — her money compounds for 30 years vs Bo's 10", "They end equal", "Impossible to say"],
    correct: 1,
    steps: [
      { reasoning: "Ann's earlier contributions compound for far longer; time in the market dominates contribution length here.", markCode: "A" },
    ],
    finalAnswer: "Ann",
  }),
  mcqQ({
    id: "bank-u12-save-s2-q5",
    difficulty: "core",
    stem: "What is the main benefit of diversifying investments?",
    choices: [
      "It guarantees higher returns",
      "It reduces the impact of any single investment's poor performance",
      "It eliminates all risk",
      "It avoids all fees",
    ],
    correct: 1,
    steps: [
      { reasoning: "Spreading money across assets means losses in one are offset by others — lower risk, not guaranteed higher return.", markCode: "A" },
    ],
    finalAnswer: "Reduces risk from any single holding",
  }),
  tfQ({
    id: "bank-u12-save-s2-q6",
    difficulty: "foundation",
    stem: "A taxable brokerage account lets you contribute pre-tax dollars like a 401(k).",
    answer: false,
    steps: [
      { reasoning: "Brokerage contributions are made with after-tax money; only earnings are taxed when sold (capital gains).", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-save-s3-q1",
    difficulty: "core",
    stem: "$\\$1,000$ in a credit card balance at $22\\%$ APR, unpaid and compounding monthly, is closest to after 1 year?",
    choices: ["$\\$1,000$ (minimum payments cover interest)", "$\\$1,220$ or more", "$\\$1,100$", "$\\$900$"],
    correct: 1,
    steps: [
      { reasoning: "Without payments, balance grows by the effective monthly rate: $(1+0.22/12)^{12}-1\\approx 24.3\\%$ per year.", working: "$1000(1+0.22/12)^{12}\\approx \\$1,243$", markCode: "M" },
      { reasoning: "Balance grows to roughly $\\$1,220$–$\\$1,243$ even before new charges.", markCode: "A" },
    ],
    finalAnswer: "$\\approx \\$1,243$",
    commonErrors: ["Using simple interest $1000(1.22)=1220$ ignores intra-year compounding."],
  }),
  mcqQ({
    id: "bank-u12-save-s3-q2",
    difficulty: "core",
    stem: "Why might someone choose a Roth IRA over a traditional IRA even without an employer match?",
    choices: [
      "It has no rules at all",
      "Tax-free qualified withdrawals in retirement hedge against future tax-rate increases",
      "It allows unlimited contributions",
      "It charges lower fees always",
    ],
    correct: 1,
    steps: [
      { reasoning: "Roth withdrawals in retirement are tax-free, protecting against higher future rates; trade-off is no current deduction.", markCode: "A" },
    ],
    finalAnswer: "Tax-free retirement withdrawals",
  }),
  tfQ({
    id: "bank-u12-save-s3-q3",
    difficulty: "foundation",
    stem: "Saving $\\$500$/month for 40 years at a modest return typically produces far more than saving $\\$500$/month for 20 years, because of compounding.",
    answer: true,
    steps: [
      { reasoning: "The extra 20 years of contributions also get 20 extra years of growth — compounding amplifies both.", markCode: "A" },
    ],
  }),
];

export const lesson123: Lesson = {
  id: "bank-u12-finance",
  code: "12-3",
  title: "Financial Literacy: Interest, Loans & Saving",
  goal: "I CAN apply compound and simple interest formulas, compare compounding frequencies, analyse loan payments and payoff trade-offs, and reason about tax-advantaged accounts and long-term saving decisions.",
  standards: ["Cross-curricular financial literacy", "IB.AA.1.11"],
  vocabulary: [
    {
      term: "Compound interest",
      definition: "$A=P\\left(1+\\frac{r}{n}\\right)^{nt}$ — interest earned on both principal and accumulated interest.",
    },
    {
      term: "APR",
      definition: "Annual percentage rate — the yearly cost of borrowing expressed as a percentage.",
    },
    {
      term: "Tax-advantaged account",
      definition: "Accounts like 401(k), IRA, HSA and Roth that reduce or defer taxes on contributions, growth or withdrawals.",
    },
  ],
  concepts: [
    {
      id: "bank-u12-compound",
      title: "Compound and simple interest",
      skill:
        "Compute final amounts under different compounding frequencies, find rates from growth, compare simple vs compound interest, and interpret effective annual rates.",
      lesson: {
        sections: [
          {
            heading: "The compound interest formula",
            body: "$A=P\\left(1+\\frac{r}{n}\\right)^{nt}$ where $n$ is compounding periods per year and $t$ is years. More frequent compounding yields a larger final amount; effective annual rate exceeds the nominal rate when $n>1$.",
          },
          {
            heading: "Solving for the rate",
            body: "Rearrange to $r=n\\left[\\left(\\frac{A}{P}\\right)^{1/(nt)}-1\\right]$ — remember compounding makes the rate smaller than total growth divided by years.",
          },
        ],
        keyFormulas: [
          {
            name: "Compound interest",
            statement: "$A=P\\left(1+\\frac{r}{n}\\right)^{nt}$",
          },
          {
            name: "Simple interest",
            statement: "$A=P(1+rt)$",
          },
          {
            name: "Effective annual rate",
            statement: "$\\left(1+\\frac{r}{n}\\right)^n-1$",
          },
        ],
        workedExample: {
          problem: "$\\$5,000$ at $3\\%$ compounded monthly for 10 years.",
          solution: "$A=5000(1.0025)^{120}\\approx \\$6,746.77$.",
        },
      },
      questions: c1,
    },
    {
      id: "bank-u12-loans",
      title: "Loans and debt",
      skill:
        "Reason about how interest rates, payment size and term length affect payoff time and total interest, and understand amortization and APR.",
      lesson: {
        sections: [
          {
            heading: "Payoff dynamics",
            body: "Higher rate with fixed payment $\\Rightarrow$ longer payoff and more interest. Higher payment $\\Rightarrow$ shorter payoff and less interest. Early payments are mostly interest because the balance is largest.",
          },
          {
            heading: "APR and amortization",
            body: "APR standardises the yearly borrowing cost for comparison. In an amortizing loan the interest share of each payment falls over time as the balance shrinks.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Loan rate rises, payment unchanged — what happens?",
          solution: "More of each payment goes to interest, less to principal; payoff time increases.",
        },
      },
      questions: c2,
    },
    {
      id: "bank-u12-retirement",
      title: "Retirement accounts and tax-advantaged saving",
      skill:
        "Distinguish taxable, traditional, Roth and HSA accounts by tax treatment, evaluate early-withdrawal costs, and reason about employer matches and contribution timing.",
      lesson: {
        sections: [
          {
            heading: "Tax treatments",
            body: "Traditional: pre-tax in, taxed at withdrawal. Roth: after-tax in, tax-free qualified withdrawals. HSA: pre-tax in, tax-free growth and tax-free medical withdrawals. Taxable brokerage: after-tax in, gains taxed when sold.",
          },
          {
            heading: "Choosing between Roth and Traditional",
            body: "Expect higher taxes in retirement $\\Rightarrow$ Roth; expect lower $\\Rightarrow$ Traditional. Employer matches are effectively free money — an immediate 100% return on matched contributions.",
          },
        ],
        keyFormulas: [
          {
            name: "Ordinary annuity FV",
            statement: "$FV=P\\cdot\\frac{(1+r)^n-1}{r}$ for equal end-of-period contributions",
          },
        ],
        workedExample: {
          problem: "$\\$5,000$ early withdrawal with 10% penalty + 24% tax.",
          solution: "Cost $=500+1200=\\$1,700$; net received $=\\$3,300$.",
        },
      },
      questions: c3,
    },
    {
      id: "bank-u12-saving",
      title: "Savings decisions and growth literacy",
      skill:
        "Apply the Rule of 72, reason about compounding's long-term effects, inflation's erosion of purchasing power, emergency funds, fees and diversification.",
      lesson: {
        sections: [
          {
            heading: "Time and compounding",
            body: "The Rule of 72 estimates doubling time as $72\\div\\text{rate\\%}$. Starting earlier beats contributing more later because of compounding; even small annual fees compound into large drags.",
          },
          {
            heading: "Risk and resilience",
            body: "Emergency funds prevent forced asset sales or high-interest borrowing. Diversification lowers risk (not guaranteed return). Credit card balances compound dangerously at high APRs.",
          },
        ],
        keyFormulas: [
          {
            name: "Rule of 72",
            statement: "Years to double $\\approx \\frac{72}{\\text{annual rate in \\%}}$",
          },
        ],
        workedExample: {
          problem: "Purchasing power of $\\$100$ after 10 years at 3% inflation.",
          solution: "$\\frac{100}{1.03^{10}}\\approx \\$74.41$ — inflation quietly erodes savings.",
        },
      },
      questions: c4,
    },
  ],
};
