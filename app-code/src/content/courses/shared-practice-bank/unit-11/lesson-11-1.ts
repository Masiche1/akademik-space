import type { Lesson, Question } from "../../../types.ts";
import { ansQ } from "../unit-9/problib.ts";

/* ================= Unit 11 / T21: Sampling, sampling distributions, CLT ================= */

const t21a: Question[] = [
  ansQ({
    id: "bank-u11-samp-s1-q1",
    difficulty: "easy",
    stem: "A school has 1,200 students; a researcher selects 60 to study average daily study time. (a) Identify the population. (b) Identify the sample. (c) State one parameter and one statistic.",
    parts: [
      { label: "a", prompt: "Population", marks: 1 },
      { label: "b", prompt: "Sample", marks: 1 },
      { label: "c", prompt: "Parameter and statistic", marks: 1 },
    ],
    lines: [
      { reasoning: "The population is all 1,200 students; the sample is the 60 selected students.", working: "1200 / 60", markCode: "M", part: "a" },
      { reasoning: "Sample identified.", working: "60 students", markCode: "A", part: "b" },
      { reasoning: "Parameter: population mean study time $\\mu$; statistic: sample mean $\\bar x$.", working: "$\\mu$ vs $\\bar x$", markCode: "M", part: "c" },
    ],
    finalAnswer: "Population: all 1,200 students; sample: 60 students; parameter $\\mu$, statistic $\\bar x$",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q2",
    difficulty: "easy",
    stem: "A company makes 5,000 bulbs; 100 are randomly tested for lifespan. (a) Identify population and sample. (b) Why is testing every bulb impractical? (c) Give one source of sampling error.",
    parts: [
      { label: "a", prompt: "Population and sample", marks: 1 },
      { label: "b", prompt: "Impracticality", marks: 1 },
      { label: "c", prompt: "Sampling error source", marks: 1 },
    ],
    lines: [
      { reasoning: "Population: all 5,000 bulbs; sample: the 100 tested bulbs.", working: "5000 / 100", markCode: "M", part: "a" },
      { reasoning: "Destructive testing — testing destroys the bulb; cost and time also prohibitive.", working: "destructive/cost", markCode: "M", part: "b" },
      { reasoning: "Random chance: the 100 bulbs may not represent all 5,000 (e.g. unrepresentative batch).", working: "chance variation", markCode: "M", part: "c" },
    ],
    finalAnswer: "Population 5,000 bulbs; sample 100; testing is destructive/costly; sampling error from chance variation",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q3",
    difficulty: "easy",
    stem: "A researcher selects every 15th student from an alphabetical register. (a) Identify the sampling method. (b) State one advantage. (c) State one limitation.",
    parts: [
      { label: "a", prompt: "Method", marks: 1 },
      { label: "b", prompt: "Advantage", marks: 1 },
      { label: "c", prompt: "Limitation", marks: 1 },
    ],
    lines: [
      { reasoning: "Systematic sampling — every kth member of the ordered list.", working: "systematic", markCode: "M", part: "a" },
      { reasoning: "Simple to apply, evenly spread across the register, no need for random numbers for each pick.", working: "simple/even", markCode: "M", part: "b" },
      { reasoning: "If the register has a periodic pattern aligned with k=15, the sample could be biased.", working: "periodic bias", markCode: "M", part: "c" },
    ],
    finalAnswer: "Systematic sampling; advantage: simple and evenly spread; limitation: periodic patterns can bias it",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q4",
    difficulty: "medium",
    stem: "A university has 600 first-years, 400 second-years and 200 third-years. A proportional stratified sample of 120 is selected. How many from each year group?",
    lines: [
      { reasoning: "Total 1,200; proportions $\\frac12,\\frac13,\\frac16$; sample sizes $60,40,20$.", working: "60, 40, 20", markCode: "M" },
      { reasoning: "State answers.", working: "60/40/20", markCode: "A" },
    ],
    finalAnswer: "First-years: 60; second-years: 40; third-years: 20",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q5",
    difficulty: "easy",
    stem: "A researcher interviews 50 people who happen to be walking through a shopping centre. (a) Identify the method. (b) Why may the sample not represent the population?",
    parts: [
      { label: "a", prompt: "Method", marks: 1 },
      { label: "b", prompt: "Bias explanation", marks: 1 },
    ],
    lines: [
      { reasoning: "Convenience sampling — whoever is available at that place/time.", working: "convenience", markCode: "M", part: "a" },
      { reasoning: "People at a shopping centre at that time are not representative (e.g. excludes those who shop elsewhere or at other times); self-selection bias.", working: "unrepresentative", markCode: "M", part: "b" },
    ],
    finalAnswer: "Convenience sampling; likely unrepresentative of the whole population",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q6",
    difficulty: "medium",
    stem: "Student heights have population mean 168 cm and SD 8 cm. A random sample of 64 is selected. Find $E(\\bar X)$ and the standard error of $\\bar X$.",
    lines: [
      { reasoning: "$E(\\bar X)=\\mu=168$; $\\sigma_{\\bar X}=\\frac{8}{\\sqrt{64}}=1$ cm.", working: "168, 1", markCode: "M" },
      { reasoning: "State answers.", working: "168 cm, SE 1 cm", markCode: "A" },
    ],
    finalAnswer: "$E(\\bar X)=168$ cm; standard error $=1$ cm",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q7",
    difficulty: "medium",
    stem: "A population has $\\mu=75$, $\\sigma=12$. A random sample of 36 is selected. Find (a) $E(\\bar X)$, (b) $\\sigma_{\\bar X}$.",
    parts: [
      { label: "a", prompt: "$E(\\bar X)$", marks: 1 },
      { label: "b", prompt: "Standard error", marks: 1 },
    ],
    lines: [
      { reasoning: "$E(\\bar X)=75$ regardless of sample size.", working: "$75$", markCode: "M", part: "a" },
      { reasoning: "$\\sigma_{\\bar X}=\\frac{12}{\\sqrt{36}}=2$.", working: "$2$", markCode: "M", part: "b" },
    ],
    finalAnswer: "$E(\\bar X)=75$; $\\sigma_{\\bar X}=2$",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q8",
    difficulty: "medium",
    stem: "The sample mean of 100 observations comes from a population with mean 50 and SD 20. Find the standard error of $\\bar X$.",
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{20}{\\sqrt{100}}=2$.", working: "$2$", markCode: "M" },
      { reasoning: "State answer.", working: "2", markCode: "A" },
    ],
    finalAnswer: "Standard error $=2$",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q9",
    difficulty: "easy",
    stem: "Explain the difference between (a) sampling error, (b) sampling bias, (c) measurement error.",
    lines: [
      { reasoning: "Sampling error: random difference between statistic and parameter due to chance. Sampling bias: systematic unrepresentativeness from the sampling method. Measurement error: inaccuracy in recording/measuring values.", working: "three definitions", markCode: "M" },
      { reasoning: "State distinctions.", working: "random / systematic / recording", markCode: "A" },
    ],
    finalAnswer: "Sampling error is random chance; sampling bias is systematic method flaws; measurement error is inaccurate data collection",
  }),
  ansQ({
    id: "bank-u11-samp-s1-q10",
    difficulty: "medium",
    stem: "A random sample of 25 comes from a normal population with mean 40, SD 10. Find $P(\\bar X>44)$.",
    lines: [
      { reasoning: "$\\bar X\\sim N(40,\\frac{100}{25})=N(40,4)$; $z=\\frac{44-40}{2}=2$; $P(Z>2)=0.0228$.", working: "$z=2$, $P=0.0228$", markCode: "M" },
      { reasoning: "State answer.", working: "0.0228", markCode: "A" },
    ],
    finalAnswer: "$P(\\bar X>44)\\approx0.0228$",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q1",
    difficulty: "medium",
    stem: "Package weights have mean 2.5 kg, SD 0.4 kg; a sample of 64 is taken. Find $P(\\bar X)$ for: (a) $>2.6$, (b) $<2.45$, (c) between 2.45 and 2.55.",
    parts: [
      { label: "a", prompt: "$P(\\bar X>2.6)$", marks: 1 },
      { label: "b", prompt: "$P(\\bar X<2.45)$", marks: 1 },
      { label: "c", prompt: "Between", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{0.4}{8}=0.05$; $z=\\frac{2.6-2.5}{0.05}=2\\Rightarrow P=0.0228$.", working: "SE 0.05; 0.0228", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{2.45-2.5}{0.05}=-1\\Rightarrow P(Z<-1)=0.1587$.", working: "0.1587", markCode: "M", part: "b" },
      { reasoning: "$P(-1<Z<1)=0.6827$.", working: "0.6827", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.0228; (b) 0.1587; (c) 0.6827",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q2",
    difficulty: "medium",
    stem: "Battery lifetimes have mean 800 h, SD 120 h. For a sample of 36, find $P(\\bar X<770)$.",
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{120}{6}=20$; $z=\\frac{770-800}{20}=-1.5$; $P(Z<-1.5)=0.0668$.", working: "$z=-1.5$, $P=0.0668$", markCode: "M" },
      { reasoning: "State answer.", working: "0.0668", markCode: "A" },
    ],
    finalAnswer: "$P(\\bar X<770)\\approx0.0668$",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q3",
    difficulty: "medium",
    stem: "A population has mean 120, SD 30. Samples of size 100 are repeatedly selected. Find (a) mean of sampling distribution, (b) standard error, (c) $P(\\bar X>125)$.",
    parts: [
      { label: "a", prompt: "Mean", marks: 1 },
      { label: "b", prompt: "SE", marks: 1 },
      { label: "c", prompt: "$P(\\bar X>125)$", marks: 1 },
    ],
    lines: [
      { reasoning: "$E(\\bar X)=120$.", working: "120", markCode: "M", part: "a" },
      { reasoning: "$\\sigma_{\\bar X}=\\frac{30}{10}=3$.", working: "3", markCode: "M", part: "b" },
      { reasoning: "$z=\\frac{125-120}{3}=1.67\\Rightarrow P=1-0.9525=0.0475$ approx $0.0478$.", working: "0.0478", markCode: "M", part: "c" },
    ],
    finalAnswer: "Mean 120; SE 3; $P(\\bar X>125)\\approx0.0478$",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q4",
    difficulty: "hard",
    stem: "The defective proportion is 0.08; a sample of 200 is selected. (a) Expected sample proportion. (b) Standard error of $\\hat p$. (c) $P(\\hat p>0.10)$ via normal approximation.",
    parts: [
      { label: "a", prompt: "$E(\\hat p)$", marks: 1 },
      { label: "b", prompt: "SE", marks: 1 },
      { label: "c", prompt: "Probability", marks: 1 },
    ],
    lines: [
      { reasoning: "$E(\\hat p)=p=0.08$.", working: "0.08", markCode: "M", part: "a" },
      { reasoning: "$\\sigma_{\\hat p}=\\sqrt{\\frac{0.08\\times0.92}{200}}=\\sqrt{0.000368}\\approx0.0192$.", working: "0.0192", markCode: "M", part: "b" },
      { reasoning: "$z=\\frac{0.10-0.08}{0.0192}\\approx1.04\\Rightarrow P\\approx0.1486$.", working: "0.1486", markCode: "M", part: "c" },
    ],
    finalAnswer: "$E(\\hat p)=0.08$; SE $\\approx0.0192$; $P(\\hat p>0.10)\\approx0.1486$",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q5",
    difficulty: "medium",
    stem: "A survey finds 54% of 400 voters support a proposal. (a) Find the standard error of $\\hat p$. (b) Construct an approximate 95% CI for $p$.",
    parts: [
      { label: "a", prompt: "SE", marks: 1 },
      { label: "b", prompt: "95% CI", marks: 2 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\hat p}=\\sqrt{\\frac{0.54\\times0.46}{400}}=\\sqrt{0.000621}\\approx0.0249$.", working: "0.0249", markCode: "M", part: "a" },
      { reasoning: "$0.54\\pm1.96(0.0249)=0.54\\pm0.0488$.", working: "$0.54\\pm0.0488$", markCode: "M", part: "b" },
      { reasoning: "CI $=(0.4912,\\ 0.5888)$.", working: "(0.491, 0.589)", markCode: "A", part: "b" },
    ],
    finalAnswer: "SE $\\approx0.0249$; 95% CI $\\approx(0.491,\\ 0.589)$",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q6",
    difficulty: "medium",
    stem: "Population mean score is 68, SD 15; a sample of 49 is selected. Find $P(65<\\bar X<71)$.",
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{15}{7}\\approx2.143$; $z_1=\\frac{65-68}{2.143}=-1.4$, $z_2=\\frac{71-68}{2.143}=1.4$.", working: "$z=\\pm1.4$", markCode: "M" },
      { reasoning: "$P(-1.4<Z<1.4)=0.8385$.", working: "0.8385", markCode: "A" },
    ],
    finalAnswer: "$P(65<\\bar X<71)\\approx0.8385$",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q7",
    difficulty: "medium",
    stem: "A pilot study suggests population SD 2.4 hours for screen time. Find the minimum sample size for a margin of error of 0.5 hours at ~95% confidence.",
    lines: [
      { reasoning: "$n=\\left(\\frac{1.96\\sigma}{E}\\right)^2=\\left(\\frac{1.96\\times2.4}{0.5}\\right)^2=(9.408)^2=88.5$.", working: "$n\\approx88.5$", markCode: "M" },
      { reasoning: "Round up: $n=89$.", working: "$n=89$", markCode: "A" },
    ],
    finalAnswer: "Minimum sample size $n=89$",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q8",
    difficulty: "medium",
    stem: "A sample of 81 observations has mean 42; population SD is 9. Construct an approximate 95% CI for $\\mu$.",
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{9}{9}=1$; CI $=42\\pm1.96(1)=42\\pm1.96$.", working: "$42\\pm1.96$", markCode: "M" },
      { reasoning: "CI $=(40.04,\\ 43.96)$.", working: "(40.04, 43.96)", markCode: "A" },
    ],
    finalAnswer: "95% CI $\\approx(40.04,\\ 43.96)$",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q9",
    difficulty: "medium",
    stem: "Population SD is 18. Sample size increases from 36 to 144. (a) Standard errors before and after. (b) Effect on sampling variability.",
    parts: [
      { label: "a", prompt: "Standard errors", marks: 1 },
      { label: "b", prompt: "Effect", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\frac{18}{6}=3$ before; $\\frac{18}{12}=1.5$ after.", working: "3 then 1.5", markCode: "M", part: "a" },
      { reasoning: "Quadrupling $n$ halves the standard error — sample means cluster more tightly around $\\mu$.", working: "halved SE", markCode: "M", part: "b" },
    ],
    finalAnswer: "SE: 3 → 1.5; variability halves as $n$ quadruples",
  }),
  ansQ({
    id: "bank-u11-samp-s2-q10",
    difficulty: "medium",
    stem: "A researcher uses a convenience sample to estimate average monthly household expenditure in a city. Explain two ways bias could arise and suggest a better method.",
    lines: [
      { reasoning: "Bias sources: only certain groups encountered (e.g. shoppers at one mall/time); self-selection. Better: stratified random sampling across districts/income groups, or systematic sampling from a register.", working: "bias + fix", markCode: "M" },
      { reasoning: "State answer.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "Convenience samples over-represent whoever is accessible; stratified or systematic random sampling would be better",
  }),
];

const t21b: Question[] = [
  ansQ({
    id: "bank-u11-samp-s3-q1",
    difficulty: "medium",
    stem: "Online transaction times have mean 4.8 min, SD 1.6 min; sample of 64. (a) State the approximate distribution of $\\bar X$. (b) $P(\\bar X<4.5)$. (c) $P(4.6<\\bar X<5.0)$.",
    parts: [
      { label: "a", prompt: "Distribution", marks: 1 },
      { label: "b", prompt: "$P(\\bar X<4.5)$", marks: 1 },
      { label: "c", prompt: "Between", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\bar X\\approx N(4.8,\\frac{1.6^2}{64})=N(4.8,0.04)$, SD $=0.2$.", working: "$N(4.8,0.04)$", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{4.5-4.8}{0.2}=-1.5\\Rightarrow P=0.0668$.", working: "0.0668", markCode: "M", part: "b" },
      { reasoning: "$z=\\pm1\\Rightarrow P(-1<Z<1)=0.6827$.", working: "0.6827", markCode: "M", part: "c" },
    ],
    finalAnswer: "$\\bar X\\approx N(4.8,0.04)$; (b) 0.0668; (c) 0.6827",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q2",
    difficulty: "medium",
    stem: "A population has unknown distribution, mean 85, SD 20; samples of size 100 are taken. (a) Why may the CLT be applied? (b) State the approximate distribution of $\\bar X$. (c) $P(\\bar X>88)$.",
    parts: [
      { label: "a", prompt: "CLT justification", marks: 1 },
      { label: "b", prompt: "Distribution", marks: 1 },
      { label: "c", prompt: "Probability", marks: 1 },
    ],
    lines: [
      { reasoning: "$n=100$ is large, so the CLT applies even without knowing the population shape.", working: "n large → CLT", markCode: "M", part: "a" },
      { reasoning: "$\\bar X\\approx N(85,\\frac{400}{100})=N(85,4)$, SD $=2$.", working: "$N(85,4)$", markCode: "M", part: "b" },
      { reasoning: "$z=\\frac{88-85}{2}=1.5\\Rightarrow P=0.0668$.", working: "0.0668", markCode: "M", part: "c" },
    ],
    finalAnswer: "CLT applies (n=100); $\\bar X\\approx N(85,4)$; $P(\\bar X>88)\\approx0.0668$",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q3",
    difficulty: "medium",
    stem: "Subscription renewal proportion is 0.72; a sample of 150 is taken. Find $P(0.68<\\hat p<0.76)$ using a normal approximation.",
    lines: [
      { reasoning: "$\\sigma_{\\hat p}=\\sqrt{\\frac{0.72\\times0.28}{150}}\\approx0.0367$; $z=\\frac{0.68-0.72}{0.0367}\\approx-1.09$ and $\\frac{0.76-0.72}{0.0367}\\approx1.09$.", working: "$z\\approx\\pm1.09$", markCode: "M" },
      { reasoning: "$P(-1.09<Z<1.09)\\approx0.7248$.", working: "0.7248", markCode: "A" },
    ],
    finalAnswer: "$P(0.68<\\hat p<0.76)\\approx0.7248$",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q4",
    difficulty: "medium",
    stem: "Study hours have mean 14, SD 5; a sample of 100 students is taken. Find $P(\\bar X\\ge15)$.",
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{5}{10}=0.5$; $z=\\frac{15-14}{0.5}=2\\Rightarrow P(Z\\ge2)=0.0228$.", working: "$z=2$, $P=0.0228$", markCode: "M" },
      { reasoning: "State answer.", working: "0.0228", markCode: "A" },
    ],
    finalAnswer: "$P(\\bar X\\ge15)\\approx0.0228$",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q5",
    difficulty: "hard",
    stem: "A sample of 64 has mean 52; population SD is 8. (a) Construct a 90% CI. (b) Interpret it. (c) Effect of increasing $n$ to 256.",
    parts: [
      { label: "a", prompt: "90% CI", marks: 2 },
      { label: "b", prompt: "Interpretation", marks: 1 },
      { label: "c", prompt: "Effect of larger n", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{8}{8}=1$; 90% uses $z=1.645$: CI $=52\\pm1.645$.", working: "$52\\pm1.645$", markCode: "M", part: "a" },
      { reasoning: "CI $=(50.355,\\ 53.645)$.", working: "(50.36, 53.65)", markCode: "A", part: "a" },
      { reasoning: "We are ~90% confident the true population mean lies in this interval.", working: "interpretation", markCode: "M", part: "b" },
      { reasoning: "SE becomes $\\frac{8}{16}=0.5$, halving the width — more precision at the same confidence.", working: "width halves", markCode: "M", part: "c" },
    ],
    finalAnswer: "90% CI $\\approx(50.36,\\ 53.65)$; larger $n$ halves the width",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q6",
    difficulty: "hard",
    stem: "A company claims 65% satisfaction; in a sample of 500, 310 report satisfaction. (a) Sample proportion. (b) 95% CI. (c) Does the claimed 65% lie inside?",
    parts: [
      { label: "a", prompt: "$\\hat p$", marks: 1 },
      { label: "b", prompt: "95% CI", marks: 2 },
      { label: "c", prompt: "Claim inside?", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\hat p=\\frac{310}{500}=0.62$; $\\sigma_{\\hat p}=\\sqrt{\\frac{0.62\\times0.38}{500}}\\approx0.0217$.", working: "$\\hat p=0.62$", markCode: "M", part: "a" },
      { reasoning: "$0.62\\pm1.96(0.0217)=0.62\\pm0.0425$.", working: "$0.62\\pm0.0425$", markCode: "M", part: "b" },
      { reasoning: "CI $=(0.5775,\\ 0.6625)$.", working: "(0.578, 0.663)", markCode: "A", part: "b" },
      { reasoning: "Yes — 0.65 lies inside the interval, so the claim is plausible.", working: "yes", markCode: "M", part: "c" },
    ],
    finalAnswer: "$\\hat p=0.62$; 95% CI $\\approx(0.578,\\ 0.663)$; claim 0.65 is inside",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q7",
    difficulty: "medium",
    stem: "Population SD is 24. Find the minimum $n$ for a 99% CI with margin of error at most 4.",
    lines: [
      { reasoning: "$n=\\left(\\frac{2.576\\times24}{4}\\right)^2=(15.456)^2=238.9$.", working: "$n\\approx238.9$", markCode: "M" },
      { reasoning: "Round up: $n=239$.", working: "$n=239$", markCode: "A" },
    ],
    finalAnswer: "Minimum sample size $n=239$",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q8",
    difficulty: "hard",
    stem: "A sample of 100 households has mean consumption 320 kWh; population SD is 50 kWh. (a) 95% CI. (b) Margin of error. (c) Sample size to halve the margin of error.",
    parts: [
      { label: "a", prompt: "95% CI", marks: 2 },
      { label: "b", prompt: "MOE", marks: 1 },
      { label: "c", prompt: "New n", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{50}{10}=5$; CI $=320\\pm1.96(5)=320\\pm9.8$.", working: "$320\\pm9.8$", markCode: "M", part: "a" },
      { reasoning: "CI $=(310.2,\\ 329.8)$; MOE $=9.8$ kWh.", working: "(310.2, 329.8)", markCode: "A", part: "a" },
      { reasoning: "MOE halves when $n$ quadruples: $n=400$.", working: "$n=400$", markCode: "M", part: "b" },
      { reasoning: "State answer.", working: "$n=400$", markCode: "A", part: "c" },
    ],
    finalAnswer: "95% CI $\\approx(310.2,\\ 329.8)$; MOE 9.8 kWh; $n=400$ to halve it",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q9",
    difficulty: "medium",
    stem: "One researcher selects 10 students from each of 12 randomly selected schools; another selects 120 students randomly from the whole district. (a) Identify both methods. (b) Compare them. (c) How might clustering within schools affect precision?",
    lines: [
      { reasoning: "First is two-stage cluster sampling (schools then students); second is simple random sampling.", working: "cluster vs SRS", markCode: "M" },
      { reasoning: "Cluster sampling is cheaper but less precise if schools differ; within-school similarity (clustering) reduces effective information.", working: "precision trade-off", markCode: "M" },
      { reasoning: "State answer.", working: "as above", markCode: "A" },
    ],
    finalAnswer: "Cluster sampling vs SRS; clustering reduces effective sample size and precision",
  }),
  ansQ({
    id: "bank-u11-samp-s3-q10",
    difficulty: "hard",
    stem: "Population mean 200, SD 40. Two independent samples of sizes 25 and 100 are taken. (a) Sampling distribution of each mean. (b) Standard error of each. (c) Compare $P(|\\bar X-200|>8)$ for each.",
    parts: [
      { label: "a", prompt: "Distributions", marks: 1 },
      { label: "b", prompt: "Standard errors", marks: 1 },
      { label: "c", prompt: "Probability comparison", marks: 2 },
    ],
    lines: [
      { reasoning: "Both $\\approx N(200,\\sigma^2/n)$: $N(200,64)$ for $n=25$ and $N(200,16)$ for $n=100$.", working: "two normals", markCode: "M", part: "a" },
      { reasoning: "SE: $\\frac{40}{5}=8$ and $\\frac{40}{10}=4$.", working: "8 and 4", markCode: "M", part: "b" },
      { reasoning: "$n=25$: $P(|Z|>1)=0.3174$; $n=100$: $P(|Z|>2)=0.0455$.", working: "0.317 vs 0.046", markCode: "M", part: "c" },
      { reasoning: "The larger sample is far less likely to stray more than 8 from 200.", working: "comment", markCode: "A", part: "c" },
    ],
    finalAnswer: "$N(200,64)$ and $N(200,16)$; SE 8 and 4; probabilities 0.317 and 0.046",
  }),
];

const t21c: Question[] = [
  ansQ({
    id: "bank-u11-samp-s4-q1",
    difficulty: "hard",
    stem: "Retail outlet revenues have mean Ksh 48,000, SD 12,000; sample of 100. (a) $P(\\bar X>50000)$. (b) Find $k$ with $P(\\bar X<k)=0.95$. (c) Why is the CLT relevant if revenues aren't normal?",
    parts: [
      { label: "a", prompt: "Probability", marks: 1 },
      { label: "b", prompt: "Value of k", marks: 1 },
      { label: "c", prompt: "CLT relevance", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{12000}{10}=1200$; $z=\\frac{50000-48000}{1200}=1.67\\Rightarrow P\\approx0.0478$.", working: "0.0478", markCode: "M", part: "a" },
      { reasoning: "$k=48000+1.645(1200)=48000+1974=49974$.", working: "Ksh 49,974", markCode: "M", part: "b" },
      { reasoning: "With $n=100$ the CLT makes $\\bar X$ approximately normal even if individual revenues are skewed.", working: "CLT", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) $\\approx0.0478$; (b) $k\\approx$ Ksh 49,974; (c) CLT justifies normality of $\\bar X$",
  }),
  ansQ({
    id: "bank-u11-samp-s4-q2",
    difficulty: "hard",
    stem: "A manufacturer claims 3% defectives; an inspector samples 250. (a) Expected number defective. (b) SE of $\\hat p$. (c) $P(\\hat p>0.05)$. (d) Is the normal approximation appropriate? Justify.",
    parts: [
      { label: "a", prompt: "Expected count", marks: 1 },
      { label: "b", prompt: "SE", marks: 1 },
      { label: "c", prompt: "Probability", marks: 1 },
      { label: "d", prompt: "Appropriateness", marks: 1 },
    ],
    lines: [
      { reasoning: "$E=np=250(0.03)=7.5$.", working: "7.5", markCode: "M", part: "a" },
      { reasoning: "$\\sigma_{\\hat p}=\\sqrt{\\frac{0.03\\times0.97}{250}}\\approx0.0108$.", working: "0.0108", markCode: "M", part: "b" },
      { reasoning: "$z=\\frac{0.05-0.03}{0.0108}\\approx1.85\\Rightarrow P\\approx0.032$.", working: "0.032", markCode: "M", part: "c" },
      { reasoning: "$np=7.5<10$ — borderline; the normal approximation is marginal (a binomial/exact method would be safer).", working: "borderline", markCode: "M", part: "d" },
    ],
    finalAnswer: "Expected 7.5 defectives; SE $\\approx0.0108$; $P(\\hat p>0.05)\\approx0.032$; approximation borderline since $np<10$",
    commonErrors: ["Applying the normal approximation when np < 10 without comment."],
  }),
  ansQ({
    id: "bank-u11-samp-s4-q3",
    difficulty: "hard",
    stem: "Population SD for commuting time is ~18 minutes. Minimum sample size for margin of error at most 3 minutes at (a) 90%, (b) 95%, (c) 99% confidence. (d) Compare.",
    parts: [
      { label: "a", prompt: "90% n", marks: 1 },
      { label: "b", prompt: "95% n", marks: 1 },
      { label: "c", prompt: "99% n", marks: 1 },
      { label: "d", prompt: "Comparison", marks: 1 },
    ],
    lines: [
      { reasoning: "$n=\\left(\\frac{z\\cdot18}{3}\\right)^2=(6z)^2$; 90%: $(6\\times1.645)^2=(9.87)^2\\approx97.4\\Rightarrow n=98$.", working: "$n=98$", markCode: "M", part: "a" },
      { reasoning: "95%: $(6\\times1.96)^2=(11.76)^2\\approx138.3\\Rightarrow n=139$.", working: "$n=139$", markCode: "A", part: "b" },
      { reasoning: "99%: $(6\\times2.576)^2=(15.456)^2\\approx238.9\\Rightarrow n=239$.", working: "$n=239$", markCode: "A", part: "c" },
      { reasoning: "Higher confidence demands a much larger sample for the same margin of error.", working: "compare", markCode: "M", part: "d" },
    ],
    finalAnswer: "$n=98$ (90%), $n=139$ (95%), $n=239$ (99%)",
  }),
  ansQ({
    id: "bank-u11-samp-s4-q4",
    difficulty: "hard",
    stem: "A sample of 144 has mean 75, population SD 18. (a) 95% CI. (b) 99% CI. (c) Why is the second wider? (d) Percentage increase in width.",
    parts: [
      { label: "a", prompt: "95% CI", marks: 1 },
      { label: "b", prompt: "99% CI", marks: 1 },
      { label: "c", prompt: "Why wider", marks: 1 },
      { label: "d", prompt: "Increase %", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{18}{12}=1.5$; 95%: $75\\pm1.96(1.5)=75\\pm2.94\\Rightarrow(72.06,77.94)$.", working: "(72.06, 77.94)", markCode: "M", part: "a" },
      { reasoning: "99%: $75\\pm2.576(1.5)=75\\pm3.864\\Rightarrow(71.136,78.864)$.", working: "(71.14, 78.86)", markCode: "M", part: "b" },
      { reasoning: "Higher confidence needs a larger $z$ (2.576 vs 1.96), widening the interval.", working: "larger z", markCode: "M", part: "c" },
      { reasoning: "$\\frac{2.576-1.96}{1.96}\\times100\\approx31.4\\%$ wider.", working: "31.4%", markCode: "M", part: "d" },
    ],
    finalAnswer: "95% CI $(72.06,77.94)$; 99% CI $(71.14,78.86)$; ~31.4% wider",
  }),
  ansQ({
    id: "bank-u11-samp-s4-q5",
    difficulty: "hard",
    stem: "Of 800 voters, 440 support a policy. (a) Sample proportion. (b) 95% CI. (c) Is there sufficient evidence that support exceeds 50%? (d) One limitation of CIs for public opinion.",
    parts: [
      { label: "a", prompt: "$\\hat p$", marks: 1 },
      { label: "b", prompt: "95% CI", marks: 1 },
      { label: "c", prompt: "Exceeds 50%?", marks: 1 },
      { label: "d", prompt: "Limitation", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\hat p=\\frac{440}{800}=0.55$; $\\sigma_{\\hat p}=\\sqrt{\\frac{0.55\\times0.45}{800}}\\approx0.0176$.", working: "$\\hat p=0.55$", markCode: "M", part: "a" },
      { reasoning: "$0.55\\pm1.96(0.0176)=0.55\\pm0.0345\\Rightarrow(0.5155,0.5845)$.", working: "(0.516, 0.585)", markCode: "M", part: "b" },
      { reasoning: "Yes — the entire interval lies above 0.50, so support plausibly exceeds 50%.", working: "yes", markCode: "M", part: "c" },
      { reasoning: "Non-response bias: only those who answer are counted; the sample may not represent non-respondents.", working: "non-response", markCode: "M", part: "d" },
    ],
    finalAnswer: "$\\hat p=0.55$; CI $\\approx(0.516,0.585)$; yes, exceeds 50%; non-response bias is a limitation",
  }),
  ansQ({
    id: "bank-u11-samp-s4-q6",
    difficulty: "hard",
    stem: "Two independent groups: A ($n_1=64$, $\\bar x_1=72$, $\\sigma_1=12$), B ($n_2=100$, $\\bar x_2=75$, $\\sigma_2=15$). (a) SE of each mean. (b) SE of the difference. (c) 95% CI for $\\mu_1-\\mu_2$. (d) Interpret.",
    parts: [
      { label: "a", prompt: "SEs", marks: 1 },
      { label: "b", prompt: "SE of difference", marks: 1 },
      { label: "c", prompt: "95% CI", marks: 1 },
      { label: "d", prompt: "Interpretation", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar x_1}=\\frac{12}{8}=1.5$; $\\sigma_{\\bar x_2}=\\frac{15}{10}=1.5$.", working: "1.5 and 1.5", markCode: "M", part: "a" },
      { reasoning: "$\\sigma_{\\bar x_1-\\bar x_2}=\\sqrt{1.5^2+1.5^2}=\\sqrt{4.5}\\approx2.121$.", working: "2.121", markCode: "M", part: "b" },
      { reasoning: "Difference $=72-75=-3$; CI $=-3\\pm1.96(2.121)=-3\\pm4.158\\Rightarrow(-7.16,1.16)$.", working: "(-7.16, 1.16)", markCode: "M", part: "c" },
      { reasoning: "The interval contains 0 — no significant difference between group means at 95% confidence.", working: "contains 0", markCode: "M", part: "d" },
    ],
    finalAnswer: "SEs 1.5 and 1.5; SE of difference $\\approx2.12$; CI $\\approx(-7.16,1.16)$ — includes 0, no significant difference",
  }),
  ansQ({
    id: "bank-u11-samp-s4-q7",
    difficulty: "medium",
    stem: "True proportion with internet is 0.80; 400 households sampled. (a) SE of $\\hat p$. (b) $P(\\hat p<0.76)$. (c) $P(\\hat p>0.84)$. (d) Effect of doubling $n$.",
    parts: [
      { label: "a", prompt: "SE", marks: 1 },
      { label: "b", prompt: "$P(\\hat p<0.76)$", marks: 1 },
      { label: "c", prompt: "$P(\\hat p>0.84)$", marks: 1 },
      { label: "d", prompt: "Doubling n", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\hat p}=\\sqrt{\\frac{0.8\\times0.2}{400}}=\\sqrt{0.0004}=0.02$.", working: "0.02", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{0.76-0.80}{0.02}=-2\\Rightarrow P=0.0228$.", working: "0.0228", markCode: "M", part: "b" },
      { reasoning: "$z=\\frac{0.84-0.80}{0.02}=2\\Rightarrow P=0.0228$.", working: "0.0228", markCode: "M", part: "c" },
      { reasoning: "SE becomes $0.02/\\sqrt2\\approx0.0141$ — estimates concentrate more tightly around 0.80.", working: "SE $\\to0.0141$", markCode: "M", part: "d" },
    ],
    finalAnswer: "SE 0.02; both tail probabilities $\\approx0.0228$; doubling $n$ reduces SE to $\\approx0.0141$",
  }),
  ansQ({
    id: "bank-u11-samp-s4-q8",
    difficulty: "hard",
    stem: "Normal population, known SD 16, unknown mean; sample of 64 gives mean 105. (a) 95% CI for $\\mu$. (b) $P(|\\bar X-\\mu|\\ge4)$. (c) Minimum $n$ to make this probability below 0.05.",
    parts: [
      { label: "a", prompt: "95% CI", marks: 1 },
      { label: "b", prompt: "Probability", marks: 1 },
      { label: "c", prompt: "Minimum n", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{16}{8}=2$; CI $=105\\pm3.92\\Rightarrow(101.08,108.92)$.", working: "(101.08, 108.92)", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{4}{2}=2\\Rightarrow P(|Z|\\ge2)=0.0455$.", working: "0.0455", markCode: "M", part: "b" },
      { reasoning: "Need $\\frac{4}{16/\\sqrt n}>1.96\\Rightarrow\\sqrt n>7.84\\Rightarrow n>61.5\\Rightarrow n=62$.", working: "$n=62$", markCode: "M", part: "c" },
    ],
    finalAnswer: "CI $\\approx(101.08,108.92)$; probability 0.0455; minimum $n=62$",
  }),
  ansQ({
    id: "bank-u11-samp-s4-q9",
    difficulty: "hard",
    stem: "Stratified survey: Urban 20,000 pop / 200 sample / mean Ksh 85,000; Rural 30,000 / 150 / Ksh 48,000; Peri-urban 10,000 / 100 / Ksh 62,000. (a) Population weight of each stratum. (b) Weighted estimate of overall mean income. (c) Why is the unweighted average misleading?",
    parts: [
      { label: "a", prompt: "Weights", marks: 1 },
      { label: "b", prompt: "Weighted mean", marks: 1 },
      { label: "c", prompt: "Why misleading", marks: 1 },
    ],
    lines: [
      { reasoning: "Total 60,000: weights $\\frac{20000}{60000}=\\frac13$, $\\frac12$, $\\frac16$.", working: "1/3, 1/2, 1/6", markCode: "M", part: "a" },
      { reasoning: "$\\frac13(85000)+\\frac12(48000)+\\frac16(62000)\\approx28333+24000+10333=$ Ksh 62,667.", working: "Ksh 62,667", markCode: "M", part: "b" },
      { reasoning: "Strata have different sizes; unweighted mean (Ksh 65,000) over-weights the small peri-urban stratum and under-weights rural.", working: "size ignored", markCode: "M", part: "c" },
    ],
    finalAnswer: "Weights 1/3, 1/2, 1/6; weighted mean $\\approx$ Ksh 62,667; unweighted ignores stratum sizes",
  }),
  ansQ({
    id: "bank-u11-samp-s4-q10",
    difficulty: "medium",
    stem: "A researcher estimates a mean from $n=100$ with estimated SD 20. (a) Approximate 95% margin of error. (b) Sample size to reduce MOE to 2. (c) Why doesn't larger $n$ eliminate sampling bias?",
    parts: [
      { label: "a", prompt: "MOE", marks: 1 },
      { label: "b", prompt: "New n", marks: 1 },
      { label: "c", prompt: "Bias comment", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{20}{10}=2$; MOE $=1.96(2)=3.92$.", working: "3.92", markCode: "M", part: "a" },
      { reasoning: "$n=\\left(\\frac{1.96\\times20}{2}\\right)^2=(19.6)^2=384.16\\Rightarrow n=385$.", working: "$n=385$", markCode: "M", part: "b" },
      { reasoning: "Larger samples reduce random sampling error only; systematic bias from a flawed method persists regardless of $n$.", working: "bias persists", markCode: "M", part: "c" },
    ],
    finalAnswer: "MOE $\\approx3.92$; $n=385$ for MOE 2; bias is unaffected by sample size",
  }),
];

const t21d: Question[] = [
  ansQ({
    id: "bank-u11-samp-s5-q1",
    difficulty: "challenge",
    stem: "A population has mean 100, SD 30 and is strongly right-skewed; samples of size $n$ are taken. (a) $E(\\bar X)$. (b) SE in terms of $n$. (c) How does the CLT change the sampling distribution's shape as $n$ grows? (d) Why might $n=5$ be insufficient for a normal approximation?",
    parts: [
      { label: "a", prompt: "$E(\\bar X)$", marks: 1 },
      { label: "b", prompt: "SE", marks: 1 },
      { label: "c", prompt: "Shape", marks: 1 },
      { label: "d", prompt: "n=5 issue", marks: 1 },
    ],
    lines: [
      { reasoning: "$E(\\bar X)=\\mu=100$ for any $n$.", working: "100", markCode: "M", part: "a" },
      { reasoning: "$\\sigma_{\\bar X}=\\frac{30}{\\sqrt n}$.", working: "$30/\\sqrt n$", markCode: "M", part: "b" },
      { reasoning: "As $n$ increases the sampling distribution becomes more symmetric and bell-shaped (CLT), approaching $N(100,900/n)$.", working: "→ normal", markCode: "M", part: "c" },
      { reasoning: "With strong skew and small $n$, $\\bar X$ remains skewed — the normal approximation is unreliable.", working: "skew persists", markCode: "M", part: "d" },
    ],
    finalAnswer: "$E(\\bar X)=100$; SE $=30/\\sqrt n$; distribution → normal as $n$ grows; $n=5$ too small for skewed population",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q2",
    difficulty: "challenge",
    stem: "Cereal packets have mean mass 500 g, SD 12 g. Find the smallest integer $n$ such that $P(|\\bar X-500|>2)<0.05$.",
    lines: [
      { reasoning: "Need $\\frac{2}{12/\\sqrt n}>1.96\\Rightarrow\\sqrt n>11.76\\Rightarrow n>138.3$.", working: "$n>138.3$", markCode: "M" },
      { reasoning: "Smallest integer $n=139$.", working: "$n=139$", markCode: "A" },
    ],
    finalAnswer: "$n=139$",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q3",
    difficulty: "challenge",
    stem: "A sample of 600 contains 348 with a characteristic. (a) Estimate $p$. (b) 99% CI. (c) Sample size for MOE ≤ 0.02 at 99% confidence using the pilot estimate. (d) Repeat with conservative $p=0.5$.",
    parts: [
      { label: "a", prompt: "Estimate p", marks: 1 },
      { label: "b", prompt: "99% CI", marks: 1 },
      { label: "c", prompt: "n (pilot)", marks: 1 },
      { label: "d", prompt: "n (p=0.5)", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\hat p=\\frac{348}{600}=0.58$; $\\sigma_{\\hat p}=\\sqrt{\\frac{0.58\\times0.42}{600}}\\approx0.0201$.", working: "$\\hat p=0.58$", markCode: "M", part: "a" },
      { reasoning: "99% CI: $0.58\\pm2.576(0.0201)=0.58\\pm0.0519\\Rightarrow(0.528,0.632)$.", working: "(0.528, 0.632)", markCode: "M", part: "b" },
      { reasoning: "$n=\\frac{2.576^2\\times0.58\\times0.42}{0.02^2}=\\frac{6.636\\times0.2436}{0.0004}\\approx4042$.", working: "$n\\approx4042$", markCode: "M", part: "c" },
      { reasoning: "$n=\\frac{2.576^2\\times0.25}{0.0004}=\\frac{1.6589}{0.0004}\\approx4148$ — slightly larger.", working: "$n\\approx4148$", markCode: "M", part: "d" },
    ],
    finalAnswer: "$\\hat p=0.58$; 99% CI $\\approx(0.528,0.632)$; $n\\approx4042$ (pilot) vs $\\approx4148$ ($p=0.5$)",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q4",
    difficulty: "challenge",
    stem: "Two samples from normal populations with common SD 10: A ($n_1=25$), B ($n_2=64$). (a) SE of $\\bar X_A-\\bar X_B$. (b) $P(|\\bar X_A-\\bar X_B-(\\mu_A-\\mu_B)|>3)$. (c) Minimum $n_A$ (B unchanged) for this probability < 0.05.",
    parts: [
      { label: "a", prompt: "SE", marks: 1 },
      { label: "b", prompt: "Probability", marks: 1 },
      { label: "c", prompt: "Minimum n_A", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{diff}=\\sqrt{\\frac{100}{25}+\\frac{100}{64}}=\\sqrt{4+1.5625}=\\sqrt{5.5625}\\approx2.358$.", working: "2.358", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{3}{2.358}\\approx1.27\\Rightarrow P(|Z|>1.27)\\approx0.2034$.", working: "0.2034", markCode: "M", part: "b" },
      { reasoning: "Need $\\frac{3}{10\\sqrt{1/n_1+1/64}}>1.96\\Rightarrow\\sqrt{1/n_1+1/64}<0.1531\\Rightarrow n_1>128.2\\Rightarrow n_1=129$.", working: "$n_1=129$", markCode: "M", part: "c" },
    ],
    finalAnswer: "SE $\\approx2.358$; probability $\\approx0.2034$; minimum $n_A=129$",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q5",
    difficulty: "challenge",
    stem: "A company wants a 95% CI for a proportion with total width ≤ 0.06. (a) Minimum $n$ using $p=0.5$. (b) Using pilot $p=0.72$. (c) Which estimate is safer and why?",
    parts: [
      { label: "a", prompt: "n (p=0.5)", marks: 1 },
      { label: "b", prompt: "n (p=0.72)", marks: 1 },
      { label: "c", prompt: "Safer choice", marks: 1 },
    ],
    lines: [
      { reasoning: "Width ≤ 0.06 means MOE ≤ 0.03: $n=\\frac{1.96^2\\times0.25}{0.03^2}=\\frac{0.9604}{0.0009}\\approx1067.1\\Rightarrow n=1068$.", working: "$n=1068$", markCode: "M", part: "a" },
      { reasoning: "$n=\\frac{1.96^2\\times0.72\\times0.28}{0.0009}=\\frac{0.7744}{0.0009}\\approx860.5\\Rightarrow n=861$.", working: "$n=861$", markCode: "M", part: "b" },
      { reasoning: "$p=0.5$ is safer — it maximizes $p(1-p)$, giving a conservative (larger) sample size robust to a wrong pilot estimate.", working: "p=0.5 safer", markCode: "M", part: "c" },
    ],
    finalAnswer: "$n=1068$ ($p=0.5$) vs $n=861$ ($p=0.72$); $p=0.5$ is the safer conservative choice",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q6",
    difficulty: "hard",
    stem: "From 400 observations: population mean 60, SD 25. (a) $P(58<\\bar X<62)$. (b) Interval containing the central 90% of sample means. (c) Minimum $n$ for SE ≤ 1.25. (d) Difference between the distribution of individual observations and that of $\\bar X$.",
    parts: [
      { label: "a", prompt: "Probability", marks: 1 },
      { label: "b", prompt: "Central 90%", marks: 1 },
      { label: "c", prompt: "Minimum n", marks: 1 },
      { label: "d", prompt: "Conceptual", marks: 1 },
    ],
    lines: [
      { reasoning: "$\\sigma_{\\bar X}=\\frac{25}{20}=1.25$; $z=\\frac{58-60}{1.25}=-1.6$, $\\frac{62-60}{1.25}=1.6$; $P(-1.6<Z<1.6)=0.8904$.", working: "0.8904", markCode: "M", part: "a" },
      { reasoning: "Central 90%: $60\\pm1.645(1.25)=60\\pm2.056\\Rightarrow(57.94,62.06)$.", working: "(57.94, 62.06)", markCode: "M", part: "b" },
      { reasoning: "$\\frac{25}{\\sqrt n}\\le1.25\\Rightarrow\\sqrt n\\ge20\\Rightarrow n\\ge400$ — already met.", working: "$n\\ge400$", markCode: "M", part: "c" },
      { reasoning: "Individual values spread with SD 25 around 60; sample means cluster tightly (SD 1.25) — less variability, approximately normal by CLT.", working: "conceptual", markCode: "M", part: "d" },
    ],
    finalAnswer: "(a) 0.8904; (b) $(57.94,62.06)$; (c) $n\\ge400$; (d) means are far less variable than individuals",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q7",
    difficulty: "medium",
    stem: "A population is 40% urban (mean expenditure Ksh 45,000) and 60% rural (Ksh 30,000). A stratified sample of 200 urban and 300 rural is taken. (a) Weighted estimate of population mean expenditure. (b) Unweighted average of the two means. (c) When would the two estimates differ? (d) How could disproportionate stratified sampling be corrected?",
    parts: [
      { label: "a", prompt: "Weighted mean", marks: 1 },
      { label: "b", prompt: "Unweighted", marks: 1 },
      { label: "c", prompt: "When differ", marks: 1 },
      { label: "d", prompt: "Correction", marks: 1 },
    ],
    lines: [
      { reasoning: "Weighted: $0.4(45000)+0.6(30000)=18000+18000=$ Ksh 36,000.", working: "Ksh 36,000", markCode: "M", part: "a" },
      { reasoning: "Unweighted: $\\frac{45000+30000}{2}=$ Ksh 37,500.", working: "Ksh 37,500", markCode: "M", part: "b" },
      { reasoning: "They differ whenever stratum proportions differ from sample proportions — here rural is under-sampled relative to its 60% share.", working: "proportions differ", markCode: "M", part: "c" },
      { reasoning: "Use weights equal to population stratum proportions (or reweight the sample means accordingly).", working: "reweight", markCode: "M", part: "d" },
    ],
    finalAnswer: "Weighted Ksh 36,000; unweighted Ksh 37,500; differ when sample proportions ≠ population proportions; correct via population weights",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q8",
    difficulty: "medium",
    stem: "Repeated samples of size 100 from a population with mean 72, SD 15. (a) Shape, mean and SD of the sampling distribution of $\\bar X$. (b) $P(70<\\bar X<74)$. (c) Proportion of repeated samples with means outside this interval. (d) Why doesn't this mean few population values lie outside the interval?",
    parts: [
      { label: "a", prompt: "Shape/mean/SD", marks: 1 },
      { label: "b", prompt: "Probability", marks: 1 },
      { label: "c", prompt: "Outside proportion", marks: 1 },
      { label: "d", prompt: "Conceptual", marks: 1 },
    ],
    lines: [
      { reasoning: "Approximately normal (CLT, $n=100$), mean 72, SD $\\frac{15}{10}=1.5$.", working: "N(72, 2.25)", markCode: "M", part: "a" },
      { reasoning: "$z=\\frac{70-72}{1.5}=-1.33$, $\\frac{74-72}{1.5}=1.33$; $P(-1.33<Z<1.33)\\approx0.8176$.", working: "0.8176", markCode: "M", part: "b" },
      { reasoning: "Outside $\\approx1-0.8176=0.1824$ — about 18% of sample means.", working: "0.1824", markCode: "M", part: "c" },
      { reasoning: "The interval is for sample MEANS (SD 1.5), not individual values (SD 15); most individual observations spread much wider around 72.", working: "means vs individuals", markCode: "M", part: "d" },
    ],
    finalAnswer: "$\\bar X\\approx N(72,1.5^2)$; $P(70<\\bar X<74)\\approx0.8176$; ~18% of means outside; individuals spread far wider",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q9",
    difficulty: "hard",
    stem: "A reported 95% CI for a population mean is $(48.2,\\ 51.8)$. (a) Sample estimate of the mean. (b) Margin of error. (c) If population SD is 9, find the sample size. (d) New $n$ to reduce MOE by 40%. (e) Why are confidence level and margin of error different concepts?",
    parts: [
      { label: "a", prompt: "Estimate", marks: 1 },
      { label: "b", prompt: "MOE", marks: 1 },
      { label: "c", prompt: "n", marks: 1 },
      { label: "d", prompt: "New n", marks: 1 },
      { label: "e", prompt: "Concepts", marks: 1 },
    ],
    lines: [
      { reasoning: "Midpoint: $\\frac{48.2+51.8}{2}=50$; MOE $=\\frac{51.8-48.2}{2}=1.8$.", working: "50, 1.8", markCode: "M", part: "a" },
      { reasoning: "MOE $=1.8$.", working: "1.8", markCode: "M", part: "b" },
      { reasoning: "$1.8=1.96\\cdot\\frac{9}{\\sqrt n}\\Rightarrow\\sqrt n=\\frac{17.64}{1.8}=9.8\\Rightarrow n=96.04\\Rightarrow n=97$.", working: "$n=97$", markCode: "M", part: "c" },
      { reasoning: "New MOE $=1.08$; since $n\\propto1/\\text{MOE}^2$, $n_{new}=\\left(\\frac{1.96\\times9}{1.08}\\right)^2=(16.33)^2\\approx267$.", working: "$n\\approx267$", markCode: "M", part: "d" },
      { reasoning: "Confidence level is the long-run capture probability (e.g. 95%); margin of error is the interval's half-width — precision vs certainty.", working: "concepts", markCode: "M", part: "e" },
    ],
    finalAnswer: "Mean 50; MOE 1.8; $n=97$; new $n\\approx267$; confidence = certainty, MOE = precision",
  }),
  ansQ({
    id: "bank-u11-samp-s5-q10",
    difficulty: "challenge",
    stem: "A national authority must estimate mean mathematics scores across counties, schools and grade levels with limited resources. (a) Propose a sampling method accounting for county and grade differences. (b) How to select schools within counties. (c) How to select students within schools. (d) Three sources of sampling bias. (e) How does the CLT support the estimate? (f) Trade-off between sample size, cost and precision.",
    parts: [
      { label: "a", prompt: "Method", marks: 1 },
      { label: "b", prompt: "Schools", marks: 1 },
      { label: "c", prompt: "Students", marks: 1 },
      { label: "d", prompt: "Bias sources", marks: 1 },
      { label: "e", prompt: "CLT", marks: 1 },
      { label: "f", prompt: "Trade-off", marks: 1 },
    ],
    lines: [
      { reasoning: "Two-stage stratified cluster sampling: stratify by county and grade level, then cluster by school.", working: "stratified cluster", markCode: "M", part: "a" },
      { reasoning: "Select schools within each stratum with probability proportional to size (or randomly).", working: "PPS/random", markCode: "M", part: "b" },
      { reasoning: "Within chosen schools, randomly select students (possibly stratified by grade).", working: "random within", markCode: "M", part: "c" },
      { reasoning: "Bias sources: non-response, schools opting out, inaccessible regions, within-school selection bias.", working: "three sources", markCode: "M", part: "d" },
      { reasoning: "With a large total sample the CLT makes the sampling distribution of $\\bar X$ approximately normal, enabling CI construction.", working: "CLT → normal", markCode: "M", part: "e" },
      { reasoning: "Larger $n$ improves precision (smaller SE/MOE) but costs more; stratification/clustering manages cost while preserving representativeness.", working: "trade-off", markCode: "M", part: "f" },
    ],
    finalAnswer: "Stratified cluster sampling by county/grade; PPS school selection; random student selection; bias: non-response, opt-outs, accessibility; CLT enables normal CIs; larger n costs more but narrows CIs",
  }),
];

export const lesson111: Lesson = {
  id: "bank-u11-sampling-clt",
  code: "11-1",
  title: "Sampling, Sampling Distributions and the CLT",
  goal: "I CAN identify sampling methods and sources of bias, compute the mean and standard error of sample means and proportions, apply the CLT, and construct confidence intervals and required sample sizes.",
  standards: ["AI.AHL.4.9", "AA.AHL.4.9"],
  vocabulary: [
    {
      term: "Standard error",
      definition: "$\\sigma_{\\bar X}=\\frac{\\sigma}{\\sqrt n}$ for means; $\\sigma_{\\hat p}=\\sqrt{\\frac{p(1-p)}{n}}$ for proportions.",
    },
    {
      term: "Central Limit Theorem",
      definition: "For large $n$, $\\bar X$ is approximately normal with mean $\\mu$ and SD $\\sigma/\\sqrt n$ regardless of population shape.",
    },
    {
      term: "Margin of error",
      definition: "Half-width of a confidence interval: $z\\cdot\\sigma_{\\bar X}$ (or $z\\cdot\\sigma_{\\hat p}$).",
    },
  ],
  concepts: [
    {
      id: "bank-u11-sampling-methods",
      title: "Sampling methods and error",
      skill:
        "Identify simple random, systematic, stratified, cluster and convenience sampling; distinguish sampling error, bias and measurement error.",
      lesson: {
        sections: [
          {
            heading: "Sampling frame",
            body: "Population vs sample; parameters ($\\mu,p$) vs statistics ($\\bar x,\\hat p$).",
          },
          {
            heading: "Sources of bias",
            body: "Convenience and voluntary samples over-represent accessible groups; clustering reduces effective sample size; larger n fixes random error only, not bias.",
          },
        ],
        keyFormulas: [
          {
            name: "Proportional allocation",
            statement: "Stratified sample sizes proportional to stratum sizes.",
          },
        ],
        workedExample: {
          problem: "600/400/200 split, sample 120 proportionally.",
          solution: "$60,40,20$.",
        },
      },
      questions: [...t21a.slice(0, 9), t21b[8], t21c[8], t21d[6], t21d[9]],
    },
    {
      id: "bank-u11-samp-dist",
      title: "Sampling distribution of the mean",
      skill:
        "Compute E(x̄), standard errors, probabilities for sample means via the normal model/CLT, including right-skewed populations and sample-size effects.",
      lesson: {
        sections: [
          {
            heading: "Sampling distribution",
            body: "$E(\\bar X)=\\mu$; $\\operatorname{Var}(\\bar X)=\\frac{\\sigma^2}{n}$; approximately $N(\\mu,\\frac{\\sigma^2}{n})$ for large n.",
          },
          {
            heading: "CLT caveats",
            body: "Skewed populations need larger n before normality holds; n=5 may be far too small.",
          },
        ],
        keyFormulas: [
          {
            name: "Standard error",
            statement: "$\\sigma_{\\bar X}=\\frac{\\sigma}{\\sqrt n}$; quadrupling n halves the SE.",
          },
        ],
        workedExample: {
          problem: "$\\mu=75$, $\\sigma=12$, $n=36$. Find SE and $P(\\bar X>77)$.",
          solution: "SE $=2$; $z=1\\Rightarrow P\\approx0.1587$.",
        },
      },
      questions: [...t21a.slice(9, 16), ...t21b.slice(0, 4), t21b[9], t21c[0], t21c[7], t21d[0], t21d[1], t21d[5], t21d[7]],
    },
    {
      id: "bank-u11-ci-samplesize",
      title: "Proportions, confidence intervals and sample size",
      skill:
        "Compute sample proportions and their SE, build z-intervals for means and proportions, and determine required sample sizes for a target margin of error.",
      lesson: {
        sections: [
          {
            heading: "Confidence intervals",
            body: "$\\bar x\\pm z\\frac{\\sigma}{\\sqrt n}$ or $\\hat p\\pm z\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}$; 95% uses $z=1.96$, 90% $z=1.645$, 99% $z=2.576$.",
          },
          {
            heading: "Sample size",
            body: "$n=\\left(\\frac{z\\sigma}{E}\\right)^2$ for means; $n=\\frac{z^2p(1-p)}{E^2}$ for proportions ($p=0.5$ is conservative).",
          },
        ],
        keyFormulas: [
          {
            name: "Sample size",
            statement: "$n\\propto1/E^2$ — halving the margin of error quadruples n.",
          },
        ],
        workedExample: {
          problem: "$\\sigma=20$, want MOE 2 at 95%. Find n.",
          solution: "$n=(1.96\\cdot20/2)^2=384.16\\Rightarrow385$.",
        },
      },
      questions: [...t21a.slice(16), ...t21b.slice(4, 8), t21c[1], t21c[2], t21c[3], t21c[4], t21c[5], t21c[6], t21c[9], t21d[2], t21d[3], t21d[4], t21d[8]],
    },
  ],
};
