import type { Lesson, Question } from "../../../types.ts";
import { mcqQ, tfQ, numQ, openQ } from "./mixlib.ts";

/* ===== Concept 1: Descriptive statistics and the empirical rule ===== */

const c1: Question[] = [
  mcqQ({
    id: "bank-u12-stat-s1-q1",
    difficulty: "foundation",
    stem: "A dataset has a mean of $60$ and a standard deviation of $8$. Find the range that contains about 68% of values.",
    choices: ["36 to 84", "44 to 76", "52 to 68", "60 to 68"],
    correct: 2,
    steps: [
      { reasoning: "By the Empirical Rule, 68% of values lie within 1 standard deviation of the mean: $\\mu\\pm\\sigma$.", working: "$60\\pm 8 \\Rightarrow 52\\text{ to }68$", markCode: "M" },
      { reasoning: "Range is $52$ to $68$.", markCode: "A" },
    ],
    finalAnswer: "$52$ to $68$",
    commonErrors: ["Using $2\\sigma$ (that's the 95% range) for the 68% question."],
  }),
  mcqQ({
    id: "bank-u12-stat-s1-q2",
    difficulty: "foundation",
    stem: "Using the same dataset (mean 60, standard deviation 8), find the range that contains about 95% of values.",
    choices: ["60 to 76", "36 to 84", "44 to 76", "52 to 68"],
    correct: 2,
    steps: [
      { reasoning: "95% lies within 2 standard deviations: $\\mu\\pm 2\\sigma$.", working: "$60\\pm 16 \\Rightarrow 44\\text{ to }76$", markCode: "M" },
      { reasoning: "Range is $44$ to $76$.", markCode: "A" },
    ],
    finalAnswer: "$44$ to $76$",
  }),
  numQ({
    id: "bank-u12-stat-s1-q3",
    difficulty: "foundation",
    stem: "Using the dataset (mean 60, SD 8), find the z-score for a value of 76.",
    answers: [{ answer: 2 }],
    steps: [
      { reasoning: "$z=\\frac{x-\\mu}{\\sigma}$.", working: "$z=\\frac{76-60}{8}=\\frac{16}{8}=2$", markCode: "M" },
      { reasoning: "$z=2$ — two standard deviations above the mean.", markCode: "A" },
    ],
    finalAnswer: "$z=2$",
  }),
  mcqQ({
    id: "bank-u12-stat-s1-q4",
    difficulty: "foundation",
    stem: "Using the dataset (mean 60, SD 8), find the z-score for a value of 44.",
    choices: ["$-16$", "$2$", "$-1$", "$-2$"],
    correct: 3,
    steps: [
      { reasoning: "$z=\\frac{44-60}{8}=\\frac{-16}{8}=-2$.", working: "$z=-2$ — two standard deviations below the mean", markCode: "M" },
      { reasoning: "$z=-2$.", markCode: "A" },
    ],
    finalAnswer: "$z=-2$",
  }),
  tfQ({
    id: "bank-u12-stat-s1-q5",
    difficulty: "foundation",
    stem: "The empirical rule states that about 99.7% of values fall within 3 standard deviations of the mean.",
    answer: true,
    steps: [
      { reasoning: "68–95–99.7: within 1, 2 and 3 SDs respectively for approximately normal data.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-stat-s1-q6",
    difficulty: "core",
    stem: "A dataset is $10, 12, 11, 13, 50$. How does adding the outlier (50) affect the mean compared to the median?",
    choices: [
      "Neither changes at all",
      "The mean barely changes; the median increases a lot",
      "Both change by about the same amount",
      "The mean increases a lot; the median barely changes",
    ],
    correct: 3,
    steps: [
      { reasoning: "The mean uses every value so the outlier pulls it up sharply; the median only depends on the middle position, so it barely moves.", working: "Without 50: mean $=11.5$, median $=11.5$; with 50: mean $=19.2$, median $=12$", markCode: "M" },
      { reasoning: "Mean jumps a lot; median barely changes.", markCode: "A" },
    ],
    finalAnswer: "Mean increases a lot; median barely changes",
  }),
  mcqQ({
    id: "bank-u12-stat-s1-q7",
    difficulty: "foundation",
    stem: "Which of these measures spread, not center?",
    choices: ["Standard deviation", "Mode", "Mean", "Median"],
    correct: 0,
    steps: [
      { reasoning: "Standard deviation quantifies how spread out values are; mode, mean and median all locate the centre.", markCode: "A" },
    ],
    finalAnswer: "Standard deviation",
  }),
  tfQ({
    id: "bank-u12-stat-s1-q8",
    difficulty: "foundation",
    stem: "A symmetric shape looks similar on both sides of the center.",
    answer: true,
    steps: [
      { reasoning: "Symmetry means the two halves of the distribution mirror each other about the centre.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-stat-s2-q1",
    difficulty: "core",
    stem: "A dataset has mean 100 and SD 15. Approximately what percentage of values lie between 85 and 115?",
    choices: ["About 50%", "About 68%", "About 95%", "About 99.7%"],
    correct: 1,
    steps: [
      { reasoning: "$85$ to $115$ is $\\mu\\pm\\sigma$ (one standard deviation each way).", working: "$100\\pm15$, so within 1 SD", markCode: "M" },
      { reasoning: "About 68%.", markCode: "A" },
    ],
    finalAnswer: "About 68%",
  }),
  mcqQ({
    id: "bank-u12-stat-s2-q2",
    difficulty: "core",
    stem: "Scores on a test have mean 70 and SD 10. A student scores 90. What is the z-score?",
    choices: ["$0.5$", "$1$", "$2$", "$20$"],
    correct: 2,
    steps: [
      { reasoning: "$z=\\frac{90-70}{10}=2$.", working: "$z=\\frac{20}{10}=2$", markCode: "M" },
      { reasoning: "$z=2$.", markCode: "A" },
    ],
    finalAnswer: "$z=2$",
  }),
  mcqQ({
    id: "bank-u12-stat-s2-q3",
    difficulty: "challenge",
    stem: "A value with z-score $-1.5$ in a dataset with mean 50 and SD 8 is approximately:",
    choices: ["38", "62", "41", "44"],
    correct: 0,
    steps: [
      { reasoning: "Convert z back to x: $x=\\mu+z\\sigma$.", working: "$x=50+(-1.5)(8)=50-12=38$", markCode: "M" },
      { reasoning: "$x=38$.", markCode: "A" },
    ],
    finalAnswer: "$x=38$",
  }),
  tfQ({
    id: "bank-u12-stat-s2-q4",
    difficulty: "core",
    stem: "The empirical rule applies exactly only to normally distributed data; for skewed data the percentages are only approximate.",
    answer: true,
    steps: [
      { reasoning: "The 68–95–99.7 rule is exact for a normal distribution and approximate for other shapes.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-stat-s2-q5",
    difficulty: "core",
    stem: "Which is more resistant to outliers: the mean or the median?",
    choices: ["Mean", "Median", "They are equally affected", "Mode"],
    correct: 1,
    steps: [
      { reasoning: "The median depends only on the middle position, so extreme values barely move it; the mean uses every value.", markCode: "A" },
    ],
    finalAnswer: "Median",
  }),
];

/* ===== Concept 2: Study design, sampling and causation ===== */

const c2: Question[] = [
  mcqQ({
    id: "bank-u12-design-s1-q1",
    difficulty: "foundation",
    stem: "A study asks people to self-report their opinions, without manipulating anything. What type of study is this?",
    choices: ["Experiment", "Observational study", "Simulation", "Census"],
    correct: 1,
    steps: [
      { reasoning: "Data are collected without manipulating variables — the hallmark of an observational study (the survey is the collection method).", markCode: "A" },
    ],
    finalAnswer: "Observational study",
  }),
  tfQ({
    id: "bank-u12-design-s1-q2",
    difficulty: "foundation",
    stem: "An observational study can prove causation.",
    answer: false,
    steps: [
      { reasoning: "Without manipulation, confounding variables can't be ruled out — observational studies show association, not causation.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-design-s1-q3",
    difficulty: "foundation",
    stem: "A study randomly assigns people to a treatment group and a control group. What type of study is this?",
    choices: ["Experiment", "Census", "Survey", "Observational study"],
    correct: 0,
    steps: [
      { reasoning: "Random assignment to treatment and control groups defines an experiment.", markCode: "A" },
    ],
    finalAnswer: "Experiment",
  }),
  openQ({
    id: "bank-u12-design-s1-q4",
    difficulty: "foundation",
    stem: "Match each study type to its definition: **Census**, **Survey**, **Experiment**, **Observational study** — with definitions: (i) self-reported answers, nothing manipulated; (ii) researcher records data without manipulating anything; (iii) data collected from every member of the population; (iv) researcher manipulates a treatment, ideally with random assignment.",
    steps: [
      { reasoning: "Census = everyone; survey = self-reported answers; experiment = manipulated treatment with random assignment; observational = recorded without manipulation.", working: "Census$\\to$(iii); Survey$\\to$(i); Experiment$\\to$(iv); Observational$\\to$(ii)", markCode: "A" },
    ],
    finalAnswer: "Census = whole population; Survey = self-reported answers; Experiment = manipulated treatment; Observational = recorded without manipulation",
  }),
  mcqQ({
    id: "bank-u12-design-s1-q5",
    difficulty: "core",
    stem: "A researcher divides a population into subgroups and samples proportionally from each one. What sampling method is this?",
    choices: ["Cluster sample", "Stratified sample", "Simple random sample", "Systematic sample"],
    correct: 1,
    steps: [
      { reasoning: "Dividing into strata and sampling proportionally from each is stratified sampling.", markCode: "A" },
    ],
    finalAnswer: "Stratified sample",
  }),
  mcqQ({
    id: "bank-u12-design-s1-q6",
    difficulty: "core",
    stem: "An online poll lets anyone click to vote. What sampling method is this?",
    choices: ["Convenience sample", "Simple random sample", "Voluntary response sample", "Systematic sample"],
    correct: 2,
    steps: [
      { reasoning: "People choose whether to participate — a voluntary response sample, prone to overrepresenting strong opinions.", markCode: "A" },
    ],
    finalAnswer: "Voluntary response sample",
  }),
  tfQ({
    id: "bank-u12-design-s1-q7",
    difficulty: "core",
    stem: "A convenience sample is prone to undercoverage bias.",
    answer: true,
    steps: [
      { reasoning: "Convenience sampling reaches only easily accessible people, so parts of the population may be missed entirely.", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-design-s2-q1",
    difficulty: "core",
    stem: "A well-designed, randomized experiment can support a causal claim.",
    answer: true,
    steps: [
      { reasoning: "Manipulation plus random assignment balances confounders, so outcome differences can be attributed to the treatment.", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-design-s2-q2",
    difficulty: "core",
    stem: "A voluntary response sample tends to underrepresent people with strong opinions.",
    answer: false,
    steps: [
      { reasoning: "It tends to OVERrepresent strong opinions — people with intense views are more motivated to respond.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-design-s2-q3",
    difficulty: "core",
    stem: "Ice cream sales and shark attacks both rise in summer. What best explains this?",
    choices: [
      "Ice cream sales cause shark attacks",
      "A confounding variable — warm weather drives both",
      "Shark attacks cause ice cream sales",
      "A spurious correlation with no real connection",
    ],
    correct: 1,
    steps: [
      { reasoning: "A lurking variable (warm weather / beach season) drives both — classic confounding, not causation.", markCode: "A" },
    ],
    finalAnswer: "Confounding variable — warm weather",
  }),
  tfQ({
    id: "bank-u12-design-s2-q4",
    difficulty: "challenge",
    stem: "Reverse causation means the true cause-and-effect direction is the opposite of what seems obvious at first.",
    answer: true,
    steps: [
      { reasoning: "E.g. 'fire stations cause fires' — the apparent effect may actually be causing the apparent cause.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-design-s2-q5",
    difficulty: "core",
    stem: "A survey finds an association between two habits. A headline claims one is 'proven to cause' the other. What's wrong?",
    choices: [
      "Nothing — surveys can prove causation",
      "The survey should have been an experiment instead",
      "The association itself is definitely false",
      "The headline overstates what a survey can prove — association is not causation",
    ],
    correct: 3,
    steps: [
      { reasoning: "Surveys/observational studies establish association only; causal claims need experiments or strong controls.", markCode: "A" },
    ],
    finalAnswer: "Headline overstates the evidence",
  }),
  tfQ({
    id: "bank-u12-design-s2-q6",
    difficulty: "core",
    stem: "Statistical control means researchers account for a known confounding variable, not ignore it.",
    answer: true,
    steps: [
      { reasoning: "Statistical control adjusts for confounders (e.g. regression, matching) so their effect is accounted for rather than ignored.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-design-s2-q7",
    difficulty: "core",
    stem: "What should you check first when evaluating a published report?",
    choices: [
      "Only how many people shared the article",
      "Its source, its design, and whether the analysis supports the conclusion",
      "Only whether the chart looks professional",
      "Only whether the headline sounds believable",
    ],
    correct: 1,
    steps: [
      { reasoning: "Evaluate source credibility, study design (experiment vs observational) and whether the analysis supports the claim.", markCode: "A" },
    ],
    finalAnswer: "Source, design, and whether analysis supports the conclusion",
  }),
];

/* ===== Concept 3: Graph literacy and model evaluation ===== */

const c3: Question[] = [
  mcqQ({
    id: "bank-u12-graph-s1-q1",
    difficulty: "core",
    stem: "An r² value of 0.60 means what?",
    choices: [
      "The model is 60% accurate on every prediction",
      "The correlation coefficient is 60",
      "The model explains 60% of the variation in the data",
      "60% of the data points fit the model exactly",
    ],
    correct: 2,
    steps: [
      { reasoning: "$r^2$ (coefficient of determination) is the proportion of variance in $y$ explained by the model.", markCode: "A" },
    ],
    finalAnswer: "Explains 60% of the variation",
  }),
  mcqQ({
    id: "bank-u12-graph-s1-q2",
    difficulty: "core",
    stem: "A linear model gives $r^2=0.85$ and an exponential model gives $r^2=0.55$ for the same data. Which fits better?",
    choices: ["Cannot be determined from r² alone", "Exponential", "They fit equally well", "Linear"],
    correct: 3,
    steps: [
      { reasoning: "Higher $r^2$ means more variance explained — the linear model fits better on this measure.", working: "$0.85>0.55$", markCode: "M" },
      { reasoning: "Linear model.", markCode: "A" },
    ],
    finalAnswer: "Linear",
    commonErrors: ["Thinking $r^2$ must be compared across different model families carefully — here same data, so direct comparison is valid."],
  }),
  tfQ({
    id: "bank-u12-graph-s1-q3",
    difficulty: "core",
    stem: "A truncated axis is fixed by starting the y-axis at zero.",
    answer: true,
    steps: [
      { reasoning: "Starting the axis at zero removes the exaggerated visual differences caused by a cropped baseline.", markCode: "A" },
    ],
  }),
  openQ({
    id: "bank-u12-graph-s1-q4",
    difficulty: "core",
    stem: "Match each misleading graph type to its fix: **Truncated axis**, **Misleading scale**, **3D distortion**, **Cherry-picked interval** — with fixes: (i) use consistent, evenly spaced intervals; (ii) start the axis at zero; (iii) use a flat 2D chart; (iv) show the full time range.",
    steps: [
      { reasoning: "Truncated axis $\\to$ start at zero; misleading scale $\\to$ consistent intervals; 3D distortion $\\to$ flat 2D; cherry-picked interval $\\to$ full time range.", working: "Truncated$\\to$(ii); Scale$\\to$(i); 3D$\\to$(iii); Cherry-picked$\\to$(iv)", markCode: "A" },
    ],
    finalAnswer: "Truncated axis = start at zero; misleading scale = consistent intervals; 3D distortion = flat 2D chart; cherry-picked interval = show full range",
  }),
  numQ({
    id: "bank-u12-graph-s1-q5",
    difficulty: "core",
    stem: "Two bars show values of 60 and 63. If the y-axis starts at 58, find the visual height ratio between the two bars.",
    answers: [{ answer: 2.5 }],
    steps: [
      { reasoning: "Visible heights are measured from the axis origin 58, not from 0.", working: "$\\frac{63-58}{60-58}=\\frac{5}{2}=2.5$", markCode: "M" },
      { reasoning: "The 63-bar looks 2.5 times taller — the truncation exaggerates a real 5% difference.", markCode: "A" },
    ],
    finalAnswer: "$2.5:1$",
    commonErrors: ["Comparing raw values $\\frac{63}{60}=1.05$ — that ignores the truncated axis."],
  }),
  numQ({
    id: "bank-u12-graph-s1-q6",
    difficulty: "foundation",
    stem: "Two bars show values of 60 and 63. Find the real percent difference between them.",
    answers: [{ answer: 5 }],
    steps: [
      { reasoning: "Percent difference relative to the base value.", working: "$\\frac{63-60}{60}\\times100=5\\%$", markCode: "M" },
      { reasoning: "Real difference is 5%.", markCode: "A" },
    ],
    finalAnswer: "$5\\%$",
  }),
  openQ({
    id: "bank-u12-graph-s2-q1",
    difficulty: "foundation",
    stem: "Match each sample-space representation to its description: **List**, **Two-way table**, **Tree diagram**, **Venn diagram** — with descriptions: (i) rows and columns crossing two categories; (ii) branching paths showing a sequence of choices; (iii) every outcome written out directly; (iv) overlapping circles showing relationships between sets.",
    steps: [
      { reasoning: "List = all outcomes written; two-way table = crossed categories; tree diagram = branching sequence; Venn = overlapping sets.", working: "List$\\to$(iii); Table$\\to$(i); Tree$\\to$(ii); Venn$\\to$(iv)", markCode: "A" },
    ],
    finalAnswer: "List = outcomes written out; two-way table = crossed categories; tree diagram = branching paths; Venn diagram = overlapping sets",
  }),
  mcqQ({
    id: "bank-u12-graph-s2-q2",
    difficulty: "foundation",
    stem: "Which sample space representation shows a sequence of choices as branching paths?",
    choices: ["A tree diagram", "A two-way table", "A list", "A Venn diagram"],
    correct: 0,
    steps: [
      { reasoning: "Tree diagrams display sequential choices as branches.", markCode: "A" },
    ],
    finalAnswer: "Tree diagram",
  }),
  mcqQ({
    id: "bank-u12-graph-s2-q3",
    difficulty: "core",
    stem: "A news site shows a bar chart of 'ice cream sales vs shark attacks' with both bars starting at 100. The most likely problem is:",
    choices: [
      "The data is fabricated",
      "A truncated axis exaggerates the visual difference",
      "Bar charts can't show two variables",
      "The colours are misleading",
    ],
    correct: 1,
    steps: [
      { reasoning: "Starting bars above zero stretches small differences into dramatic-looking ones — a truncated-axis distortion.", markCode: "A" },
    ],
    finalAnswer: "Truncated axis exaggeration",
  }),
  mcqQ({
    id: "bank-u12-graph-s2-q4",
    difficulty: "challenge",
    stem: "A chart uses a 3D perspective where bars in front look bigger than bars behind, and the front bar happens to represent the company's best quarter. This is an example of:",
    choices: [
      "Accurate data visualisation",
      "3D distortion used to exaggerate a favourable result",
      "A pie chart error",
      "Random variation",
    ],
    correct: 1,
    steps: [
      { reasoning: "3D perspective distorts perceived bar sizes — a classic misleading-graph technique.", markCode: "A" },
    ],
    finalAnswer: "3D distortion",
  }),
];

/* ===== Concept 4: Counting, probability and model identification ===== */

const c4: Question[] = [
  numQ({
    id: "bank-u12-count-s1-q1",
    difficulty: "core",
    stem: "6 runners compete in a race. Medals are awarded for 1st, 2nd, and 3rd place. How many different ways can the medals be awarded?",
    answers: [{ answer: 120 }],
    steps: [
      { reasoning: "Distinct positions mean order matters — use permutations.", working: "${}^6P_3=6\\times5\\times4=120$", markCode: "M" },
      { reasoning: "$120$ ways.", markCode: "A" },
    ],
    finalAnswer: "$120$",
  }),
  numQ({
    id: "bank-u12-count-s1-q2",
    difficulty: "foundation",
    stem: "A student picks an outfit from 4 shirts, 3 pairs of pants, and 2 hats. How many different outfits are possible?",
    answers: [{ answer: 24 }],
    steps: [
      { reasoning: "Multiplication principle: multiply the numbers of choices.", working: "$4\\times3\\times2=24$", markCode: "M" },
      { reasoning: "$24$ outfits.", markCode: "A" },
    ],
    finalAnswer: "$24$",
  }),
  mcqQ({
    id: "bank-u12-count-s1-q3",
    difficulty: "core",
    stem: "Which situation calls for a combination, not a permutation?",
    choices: [
      "Arranging 5 books in order on a shelf",
      "Assigning students to numbered seats",
      "Assigning 1st, 2nd, and 3rd place in a race",
      "Choosing 4 people for a committee, with no distinct roles",
    ],
    correct: 3,
    steps: [
      { reasoning: "Combinations apply when order does not matter — a committee has no ranked roles.", markCode: "A" },
    ],
    finalAnswer: "Committee selection",
  }),
  tfQ({
    id: "bank-u12-count-s1-q4",
    difficulty: "foundation",
    stem: "In a permutation, order matters.",
    answer: true,
    steps: [
      { reasoning: "Permutations count arrangements where order is significant; combinations count selections where it is not.", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-count-s1-q5",
    difficulty: "foundation",
    stem: "In a combination, order matters.",
    answer: false,
    steps: [
      { reasoning: "Combinations ignore order — $\\{a,b\\}=\\{b,a\\}$.", markCode: "A" },
    ],
  }),
  numQ({
    id: "bank-u12-count-s1-q6",
    difficulty: "core",
    stem: "200 raffle tickets are sold at $\\$2$ each. One ticket wins a $\\$300$ prize. Find the expected value of buying one ticket (in dollars).",
    answers: [{ answer: -0.5, tolerance: 0.01, unit: "$" }],
    steps: [
      { reasoning: "Net gain if win: $300-2=298$; loss if lose: $-2$. Probabilities $\\frac{1}{200}$ and $\\frac{199}{200}$.", working: "$E=\\frac{1}{200}(298)+\\frac{199}{200}(-2)=1.49-1.99=-0.50$", markCode: "M" },
      { reasoning: "Expected value is $-\\$0.50$ — on average you lose 50 cents per ticket.", markCode: "A" },
    ],
    finalAnswer: "$-\\$0.50$",
  }),
  numQ({
    id: "bank-u12-count-s2-q1",
    difficulty: "core",
    stem: "In a survey of 100 people cross-classified by residence and pet ownership: Apartment/Owns pet = 20, Apartment/No pet = 30, House/Owns pet = 45, House/No pet = 5. Find $P(\\text{owns a pet or lives in a house})$.",
    answers: [{ answer: 0.7, tolerance: 0.001 }],
    steps: [
      { reasoning: "Use inclusion–exclusion: $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ with pet $=65$, house $=50$, both $=45$.", working: "$\\frac{65+50-45}{100}=\\frac{70}{100}=0.70$", markCode: "M" },
      { reasoning: "$P=0.70$.", markCode: "A" },
    ],
    finalAnswer: "$0.70$",
  }),
  numQ({
    id: "bank-u12-count-s2-q2",
    difficulty: "foundation",
    stem: "Using the same table, find $P(\\text{lives in a house})$.",
    answers: [{ answer: 0.5 }],
    steps: [
      { reasoning: "House total is 50 out of 100.", working: "$P=\\frac{50}{100}=0.5$", markCode: "M" },
      { reasoning: "$P=0.5$.", markCode: "A" },
    ],
    finalAnswer: "$0.5$",
  }),
  mcqQ({
    id: "bank-u12-count-s2-q3",
    difficulty: "core",
    stem: "Using the table, is pet ownership independent of residence type?",
    choices: [
      "Yes, pet ownership and residence are unrelated",
      "No — $P(\\text{pet}|\\text{apartment})=0.4$ and $P(\\text{pet}|\\text{house})=0.9$ differ from overall $P(\\text{pet})=0.65$",
      "Yes, since every group has some pet owners",
      "Cannot be determined from a two-way table",
    ],
    correct: 1,
    steps: [
      { reasoning: "Independence requires equal conditional probabilities; $0.4\\neq0.9\\neq0.65$, so they are dependent.", working: "$P(\\text{pet}|\\text{apt})=\\frac{20}{50}=0.4$, $P(\\text{pet}|\\text{house})=\\frac{45}{50}=0.9$", markCode: "M" },
      { reasoning: "Not independent.", markCode: "A" },
    ],
    finalAnswer: "No — not independent",
  }),
  tfQ({
    id: "bank-u12-count-s2-q4",
    difficulty: "core",
    stem: "Two events are independent if $P(B|A)$ equals the overall $P(B)$.",
    answer: true,
    steps: [
      { reasoning: "This is the definition of independence: conditioning on $A$ doesn't change the probability of $B$.", markCode: "A" },
    ],
  }),
  tfQ({
    id: "bank-u12-count-s2-q5",
    difficulty: "core",
    stem: "Experimental probability from very few trials always exactly matches theoretical probability.",
    answer: false,
    steps: [
      { reasoning: "With few trials, experimental probability fluctuates around — and rarely equals — the theoretical value.", markCode: "A" },
    ],
  }),
  mcqQ({
    id: "bank-u12-count-s2-q6",
    difficulty: "core",
    stem: "As the number of workers on a fixed job increases, the time to finish decreases, with workers $\\times$ time constant. Which model fits?",
    choices: ["Rational (inverse proportion)", "Linear", "Quadratic", "Exponential"],
    correct: 0,
    steps: [
      { reasoning: "Constant product $xy=k$ indicates inverse proportion — a rational model.", markCode: "A" },
    ],
    finalAnswer: "Rational (inverse proportion)",
  }),
];

export const lesson124: Lesson = {
  id: "bank-u12-data-literacy",
  code: "12-4",
  title: "Data, Statistics & Probability Literacy",
  goal: "I CAN apply the empirical rule and z-scores, distinguish study types and sampling methods, evaluate claims of causation and misleading graphs, and solve counting, expected-value and two-way-table probability problems.",
  standards: ["Cross-curricular statistics literacy", "IB.AA.4.10"],
  vocabulary: [
    {
      term: "Empirical rule",
      definition: "For roughly normal data, about 68%, 95% and 99.7% of values lie within 1, 2 and 3 standard deviations of the mean.",
    },
    {
      term: "z-score",
      definition: "$z=\\frac{x-\\mu}{\\sigma}$ — how many standard deviations a value is from the mean.",
    },
    {
      term: "Confounding variable",
      definition: "A lurking variable that influences both the suspected cause and effect, creating a spurious association.",
    },
  ],
  concepts: [
    {
      id: "bank-u12-descriptive",
      title: "Descriptive statistics and the empirical rule",
      skill:
        "Use the empirical rule to estimate percentages within standard deviations, compute and interpret z-scores, and understand how outliers affect mean vs median.",
      lesson: {
        sections: [
          {
            heading: "The empirical rule",
            body: "For approximately normal data: 68% within $\\mu\\pm\\sigma$, 95% within $\\mu\\pm2\\sigma$, 99.7% within $\\mu\\pm3\\sigma$. It's approximate for non-normal shapes.",
          },
          {
            heading: "Z-scores and resistance",
            body: "$z=\\frac{x-\\mu}{\\sigma}$ standardises any value. The mean is sensitive to outliers; the median is resistant because it only uses the middle position.",
          },
        ],
        keyFormulas: [
          {
            name: "Empirical rule",
            statement: "$68\\%$ within $1\\sigma$, $95\\%$ within $2\\sigma$, $99.7\\%$ within $3\\sigma$",
          },
          {
            name: "Z-score",
            statement: "$z=\\frac{x-\\mu}{\\sigma}$",
          },
        ],
        workedExample: {
          problem: "Mean 60, SD 8 — what range holds about 68% of values?",
          solution: "$60\\pm8 \\Rightarrow 52\\text{ to }68$.",
        },
      },
      questions: c1,
    },
    {
      id: "bank-u12-study-design",
      title: "Study design, sampling and causation",
      skill:
        "Distinguish experiments, observational studies, surveys and censuses; identify sampling methods and their biases; evaluate causal claims, confounding and reverse causation.",
      lesson: {
        sections: [
          {
            heading: "Study types",
            body: "Experiments manipulate treatments with (ideally) random assignment — they can support causal claims. Observational studies and surveys record without manipulation — association only. A census covers the whole population.",
          },
          {
            heading: "Sampling and bias",
            body: "Stratified samples draw proportionally from subgroups; voluntary response and convenience samples overrepresent motivated or accessible people, causing undercoverage and response bias.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Random assignment to treatment and control groups — what kind of study?",
          solution: "An experiment — randomisation supports causal conclusions.",
        },
      },
      questions: c2,
    },
    {
      id: "bank-u12-graphs",
      title: "Graph literacy and model evaluation",
      skill:
        "Interpret $r^2$, recognise truncated axes, misleading scales, 3D distortion and cherry-picked intervals, and compute real vs visual differences.",
      lesson: {
        sections: [
          {
            heading: "Misleading graphs",
            body: "Truncated axes exaggerate differences (fix: start at zero); inconsistent scales mislead (fix: even intervals); 3D distorts perception (fix: flat 2D); cherry-picked intervals hide context (fix: show full range).",
          },
          {
            heading: "r² and model comparison",
            body: "$r^2$ is the proportion of variation explained — higher means better fit on the same data. Visual height ratios under a truncated axis differ from real percent differences.",
          },
        ],
        keyFormulas: [
          {
            name: "Coefficient of determination",
            statement: "$r^2$ = proportion of variance in $y$ explained by the model",
          },
        ],
        workedExample: {
          problem: "Bars of 60 and 63 with y-axis starting at 58 — visual ratio?",
          solution: "$\\frac{63-58}{60-58}=\\frac{5}{2}=2.5$, vs the real 5% difference.",
        },
      },
      questions: c3,
    },
    {
      id: "bank-u12-counting",
      title: "Counting, probability and model identification",
      skill:
        "Use permutations and combinations appropriately, compute expected value, read two-way tables for joint and conditional probabilities and independence, and identify rational models from constant products.",
      lesson: {
        sections: [
          {
            heading: "Permutations vs combinations",
            body: "Order matters $\\Rightarrow$ permutation ($nPr$); order doesn't $\\Rightarrow$ combination ($nCr$). Expected value $E=\\sum p_i x_i$ can be negative for unfair gambles.",
          },
          {
            heading: "Two-way tables",
            body: "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$; independence holds when conditional probabilities equal the marginal probability; a constant product $xy=k$ signals inverse proportion.",
          },
        ],
        keyFormulas: [
          {
            name: "Expected value",
            statement: "$E(X)=\\sum x_i p_i$",
          },
          {
            name: "Addition rule",
            statement: "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$",
          },
        ],
        workedExample: {
          problem: "200 tickets at $\\$2$, one $\\$300$ prize — EV?",
          solution: "$E=\\frac{1}{200}(298)+\\frac{199}{200}(-2)=-\\$0.50$.",
        },
      },
      questions: c4,
    },
  ],
};
