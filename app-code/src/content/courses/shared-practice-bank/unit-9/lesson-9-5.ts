import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pq, pst } from "./problib.ts";
import { twoDrawQ, dice2Q } from "./probq.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);
const R = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "R", 1, part);

/* ================= T10 set 1-2: two-stage trees ================= */

const t10a: Question[] = [
  ansQ({
    id: "bank-u9-tree-s1-q01",
    difficulty: "foundation",
    stem: "A bag contains 4 red balls and 6 blue balls. One ball is selected at random. Find the probability of selecting a red ball, and draw the corresponding probability tree.",
    lines: [
      { reasoning: "Single draw: 4 favourable of 10.", working: "P(R)=\\frac4{10}=\\frac25", markCode: "M" },
      { reasoning: "State answer (tree has two branches R:4/10, B:6/10).", working: "P(R)=\\frac25;\\ P(B)=\\frac35", markCode: "A" },
    ],
    finalAnswer: "$P(R)=\\frac25$",
  }),
  ansQ({
    id: "bank-u9-tree-s1-q02",
    difficulty: "foundation",
    stem: "A fair coin is tossed twice. Find the probability of obtaining: (a) two heads; (b) exactly one head; (c) at least one head.",
    lines: [
      { reasoning: "(a) HH = (1/2)².", working: "P=\\frac14", markCode: "M", part: "a" },
      { reasoning: "(b) HT or TH = 2·(1/2)².", working: "P=\\frac14+\\frac14=\\frac12", markCode: "M", part: "b" },
      { reasoning: "(c) 1−P(TT).", working: "P=1-\\frac14=\\frac34", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 1/4; (b) 1/2; (c) 3/4",
    parts: [
      { label: "a", prompt: "two heads", marks: 1 },
      { label: "b", prompt: "exactly one head", marks: 1 },
      { label: "c", prompt: "at least one head", marks: 1 },
    ],
  }),
  twoDrawQ({
    id: "bank-u9-tree-s1-q03",
    difficulty: "foundation",
    items: { green: 5, black: 3 },
    replace: true,
    stemPrefix: "A box contains 5 green pens and 3 black pens. Two pens are selected with replacement.",
    parts: [
      { prompt: "both pens are green", first: ["green"], second: ["green"] },
      { prompt: "the pens are different colours", either: true, first: ["green"], second: ["black"] },
    ],
    finalAnswer: "$P(\\text{both green})=\\frac{25}{64}$; $P(\\text{different})=\\frac{15}{32}$",
  }),
  dice2Q({
    id: "bank-u9-tree-s1-q04",
    difficulty: "foundation",
    parts: [
      { prompt: "the sum is 7", pred: (a, b) => a + b === 7 },
      { prompt: "the product is 12", pred: (a, b) => a * b === 12 },
      { prompt: "both outcomes are even", pred: (a, b) => a % 2 === 0 && b % 2 === 0 },
    ],
    finalAnswer: "$P(\\text{sum }7)=\\frac6{36}$; $P(\\text{product }12)=\\frac4{36}$; $P(\\text{both even})=\\frac9{36}$",
  }),
  twoDrawQ({
    id: "bank-u9-tree-s1-q05",
    difficulty: "foundation",
    items: { red: 3, yellow: 7 },
    replace: true,
    stemPrefix: "A bag contains 3 red and 7 yellow counters. A counter is selected, its colour recorded, and it is replaced. A second counter is selected.",
    parts: [{ prompt: "the two counters are the same colour", same: true }],
    finalAnswer: "$P(\\text{same colour})=\\frac{58}{100}=\\frac{29}{50}$",
  }),
  ansQ({
    id: "bank-u9-tree-s1-q06",
    difficulty: "core",
    stem: "A student has a probability of 0.7 of passing Mathematics and 0.8 of passing Physics. Assuming the results are independent, find the probability that the student: (a) passes both; (b) passes exactly one; (c) fails both.",
    lines: [
      { reasoning: "(a) 0.7·0.8.", working: "P=0.56", markCode: "M", part: "a" },
      { reasoning: "(b) 0.7·0.2+0.3·0.8.", working: "P=0.14+0.24=0.38", markCode: "M", part: "b" },
      { reasoning: "(c) 0.3·0.2.", working: "P=0.06", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.56; (b) 0.38; (c) 0.06",
    parts: [
      { label: "a", prompt: "passes both", marks: 1 },
      { label: "b", prompt: "passes exactly one", marks: 1 },
      { label: "c", prompt: "fails both", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s1-q07",
    difficulty: "core",
    stem: "A machine produces an item that is defective with probability 0.04. Two items are selected independently. Find the probability that: (a) neither item is defective; (b) at least one item is defective.",
    lines: [
      { reasoning: "(a) 0.96².", working: "P=0.9216", markCode: "M", part: "a" },
      { reasoning: "(b) 1−0.96².", working: "P=1-0.9216=0.0784", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) 0.9216; (b) 0.0784",
    parts: [
      { label: "a", prompt: "neither defective", marks: 1 },
      { label: "b", prompt: "at least one defective", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s1-q08",
    difficulty: "foundation",
    stem: "A weather forecast predicts a probability of 0.6 of rain on Saturday and 0.4 of rain on Sunday. Assuming independence, calculate the probability that it rains on: (a) both days; (b) exactly one day.",
    lines: [
      { reasoning: "(a) 0.6·0.4.", working: "P=0.24", markCode: "M", part: "a" },
      { reasoning: "(b) 0.6·0.6+0.4·0.4.", working: "P=0.36+0.16=0.52", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) 0.24; (b) 0.52",
    parts: [
      { label: "a", prompt: "both days", marks: 1 },
      { label: "b", prompt: "exactly one day", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s1-q09",
    difficulty: "core",
    stem: "A fair coin is tossed three times. Find the probability of obtaining: (a) three heads; (b) exactly two heads; (c) at least one tail.",
    lines: [
      { reasoning: "(a) (1/2)³.", working: "P=\\frac18", markCode: "M", part: "a" },
      { reasoning: "(b) C(3,2)(1/2)³.", working: "P=\\frac38", markCode: "M", part: "b" },
      { reasoning: "(c) 1−(1/2)³.", working: "P=\\frac78", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 1/8; (b) 3/8; (c) 7/8",
    parts: [
      { label: "a", prompt: "three heads", marks: 1 },
      { label: "b", prompt: "exactly two heads", marks: 1 },
      { label: "c", prompt: "at least one tail", marks: 1 },
    ],
  }),
  twoDrawQ({
    id: "bank-u9-tree-s1-q10",
    difficulty: "foundation",
    items: { white: 2, black: 5 },
    replace: true,
    stemPrefix: "A bag contains 2 white balls and 5 black balls. Two balls are selected with replacement.",
    parts: [{ prompt: "the two balls have different colours", either: true, first: ["white"], second: ["black"] }],
    finalAnswer: "$P(\\text{different colours})=\\frac{20}{49}$",
  }),
  twoDrawQ({
    id: "bank-u9-tree-s2-q11",
    difficulty: "core",
    items: { red: 5, blue: 4 },
    replace: false,
    stemPrefix: "A bag contains 5 red balls and 4 blue balls. Two balls are selected without replacement.",
    parts: [
      { prompt: "both balls are red", first: ["red"], second: ["red"] },
      { prompt: "the balls are different colours", either: true, first: ["red"], second: ["blue"] },
    ],
    finalAnswer: "$P(\\text{both red})=\\frac5{18}$; $P(\\text{different})=\\frac59$",
  }),
  ansQ({
    id: "bank-u9-tree-s2-q12",
    difficulty: "core",
    stem: "A box contains 6 green and 4 yellow counters. Two counters are selected without replacement. Find the probability of selecting at least one yellow counter.",
    lines: [
      { reasoning: "Complement: both green = (6/10)(5/9)=1/3.", working: "P(\\text{both green})=\\frac6{10}\\times\\frac59=\\frac13", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one yellow})=1-\\frac13=\\frac23", markCode: "A" },
    ],
    finalAnswer: "$\\frac23$",
  }),
  twoDrawQ({
    id: "bank-u9-tree-s2-q13",
    difficulty: "core",
    items: { boy: 12, girl: 18 },
    replace: false,
    stemPrefix: "A class contains 12 boys and 18 girls. Two students are selected at random without replacement.",
    parts: [
      { prompt: "both students are girls", first: ["girl"], second: ["girl"] },
      { prompt: "one boy and one girl are selected", either: true, first: ["boy"], second: ["girl"] },
    ],
    finalAnswer: "$P(\\text{both girls})=\\frac{51}{145}$; $P(\\text{one each})=\\frac{72}{145}$",
  }),
  twoDrawQ({
    id: "bank-u9-tree-s2-q14",
    difficulty: "core",
    items: { white: 3, black: 4, red: 5 },
    replace: false,
    stemPrefix: "A bag contains 3 white, 4 black, and 5 red balls. Two balls are selected without replacement.",
    parts: [{ prompt: "both balls are of the same colour", same: true }],
    finalAnswer: "$P(\\text{same colour})=\\frac{19}{66}$",
  }),
  ansQ({
    id: "bank-u9-tree-s2-q15",
    difficulty: "core",
    stem: "A box contains 8 working batteries and 2 defective batteries. Two batteries are selected without replacement. Find the probability that at least one is defective.",
    lines: [
      { reasoning: "Complement: both working = (8/10)(7/9)=28/45.", working: "P(\\text{both working})=\\frac8{10}\\times\\frac79=\\frac{28}{45}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-\\frac{28}{45}=\\frac{17}{45}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{17}{45}$",
  }),
  ansQ({
    id: "bank-u9-tree-s2-q16",
    difficulty: "core",
    stem: "A card is selected from a standard deck of 52 cards and is not replaced. A second card is then selected. Find the probability that: (a) both cards are hearts; (b) one card is red and the other is black.",
    lines: [
      { reasoning: "(a) 13/52·12/51.", working: "P=\\frac1{17}", markCode: "M", part: "a" },
      { reasoning: "(b) ordered pairs red→black + black→red = 2·26·26/(52·51).", working: "P=\\frac{26}{51}", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) 1/17; (b) 26/51",
    parts: [
      { label: "a", prompt: "both hearts", marks: 1 },
      { label: "b", prompt: "one red and one black", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s2-q17",
    difficulty: "core",
    stem: "A bag contains 7 red counters and 5 blue counters. Three counters are selected without replacement. Find the probability that all three are red.",
    lines: [
      { reasoning: "(7/12)(6/11)(5/10).", working: "P=\\frac7{12}\\times\\frac6{11}\\times\\frac12=\\frac7{44}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac7{44}", markCode: "A" },
    ],
    finalAnswer: "$\\frac7{44}$",
  }),
  ansQ({
    id: "bank-u9-tree-s2-q18",
    difficulty: "core",
    stem: "A committee has 5 men and 7 women. Two members are selected randomly without replacement. Find the probability that the selection includes at least one woman.",
    lines: [
      { reasoning: "Complement: both men = (5/12)(4/11)=5/33.", working: "P(\\text{both men})=\\frac5{12}\\times\\frac4{11}=\\frac5{33}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-\\frac5{33}=\\frac{28}{33}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{28}{33}$",
  }),
  twoDrawQ({
    id: "bank-u9-tree-s2-q19",
    difficulty: "core",
    items: { faulty: 4, good: 16 },
    replace: false,
    stemPrefix: "A box contains 4 faulty and 16 non-faulty components. Two components are selected without replacement.",
    parts: [
      { prompt: "both components are faulty", first: ["faulty"], second: ["faulty"] },
      { prompt: "exactly one component is faulty", either: true, first: ["faulty"], second: ["good"] },
    ],
    finalAnswer: "$P(\\text{both faulty})=\\frac3{95}$; $P(\\text{exactly one})=\\frac{16}{95}$",
  }),
  ansQ({
    id: "bank-u9-tree-s2-q20",
    difficulty: "core",
    stem: "A bag contains 5 red, 3 blue, and 2 green balls. Two balls are selected without replacement. Find the probability that the second ball is green.",
    lines: [
      { reasoning: "By symmetry of random ordering, P(second green)=2/10.", working: "P=\\frac2{10}=\\frac15", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac15", markCode: "A" },
    ],
    finalAnswer: "$\\frac15$",
  }),
];

/* ================= T10 set 3-5: conditional trees / Bayes ================= */

const t10b: Question[] = [
  ansQ({
    id: "bank-u9-tree-s3-q21",
    difficulty: "core",
    stem: "A factory uses two machines, $M_1$ and $M_2$. Machine $M_1$ produces 60% of the items, while $M_2$ produces 40%. The probability of a defective item from $M_1$ is 0.03 and from $M_2$ is 0.05. Draw a tree diagram and find the probability that a randomly selected item is defective.",
    lines: [
      { reasoning: "P(D)=P(D|M1)P(M1)+P(D|M2)P(M2)=0.03·0.6+0.05·0.4.", working: "0.018+0.02=0.038", markCode: "M" },
      { reasoning: "State answer.", working: "0.038", markCode: "A" },
    ],
    finalAnswer: "$0.038$",
  }),
  ansQ({
    id: "bank-u9-tree-s3-q22",
    difficulty: "core",
    stem: "A student travels to school by bus with probability 0.7 and by train with probability 0.3. The probability of arriving late by bus is 0.1, while the probability of arriving late by train is 0.2. Find the probability that the student arrives late.",
    lines: [
      { reasoning: "P(late)=0.1·0.7+0.2·0.3.", working: "0.07+0.06=0.13", markCode: "M" },
      { reasoning: "State answer.", working: "0.13", markCode: "A" },
    ],
    finalAnswer: "$0.13$",
  }),
  ansQ({
    id: "bank-u9-tree-s3-q23",
    difficulty: "core",
    stem: "A company has two suppliers, $A$ and $B$. Supplier $A$ provides 70% of its products and supplier $B$ provides 30%. The probability of a defective product from $A$ is 0.02 and from $B$ is 0.06. Find the probability that a randomly selected product is: (a) defective; (b) non-defective.",
    lines: [
      { reasoning: "(a) P(D)=0.02·0.7+0.06·0.3=0.014+0.018.", working: "P=0.032", markCode: "M", part: "a" },
      { reasoning: "(b) complement of part (a).", working: "P=1-0.032=0.968", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) 0.032; (b) 0.968",
    parts: [
      { label: "a", prompt: "defective", marks: 1 },
      { label: "b", prompt: "non-defective", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s3-q24",
    difficulty: "core",
    stem: "A weather model predicts that it will rain on a given day with probability 0.3. If it rains, the probability of heavy traffic is 0.8. If it does not rain, the probability of heavy traffic is 0.2. Find the probability of heavy traffic.",
    lines: [
      { reasoning: "P(T)=0.8·0.3+0.2·0.7.", working: "0.24+0.14=0.38", markCode: "M" },
      { reasoning: "State answer.", working: "0.38", markCode: "A" },
    ],
    finalAnswer: "$0.38$",
  }),
  ansQ({
    id: "bank-u9-tree-s3-q25",
    difficulty: "core",
    stem: "A student can reach school using either route $A$ or route $B$. The student uses route $A$ with probability 0.65 and route $B$ with probability 0.35. The probability of being late using route $A$ is 0.08 and using route $B$ is 0.15. Find the probability that the student: (a) arrives late; (b) arrives on time.",
    lines: [
      { reasoning: "(a) 0.08·0.65+0.15·0.35=0.052+0.0525.", working: "P=0.1045", markCode: "M", part: "a" },
      { reasoning: "(b) complement of part (a).", working: "P=1-0.1045=0.8955", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) 0.1045; (b) 0.8955",
    parts: [
      { label: "a", prompt: "arrives late", marks: 1 },
      { label: "b", prompt: "arrives on time", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s3-q26",
    difficulty: "challenge",
    stem: "A medical test has a probability of 0.95 of giving a positive result when a person has a disease. It has a probability of 0.08 of giving a positive result when a person does not have the disease. The probability that a randomly selected person has the disease is 0.02. (a) Find the probability that a person tests positive. (b) Find the probability that a person who tests positive actually has the disease.",
    lines: [
      { reasoning: "(a) P(+)=0.95·0.02+0.08·0.98=0.019+0.0784=0.0974.", working: "0.0974", markCode: "M", part: "a" },
      { reasoning: "(b) Bayes: 0.019/0.0974.", working: "P(D\\mid +)=\\frac{0.019}{0.0974}\\approx0.195", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.0974; (b) ≈0.195",
    parts: [
      { label: "a", prompt: "tests positive", marks: 1 },
      { label: "b", prompt: "positive ⇒ has disease", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s3-q27",
    difficulty: "core",
    stem: "A company manufactures products in two factories. Factory $A$ produces 55% of the products and Factory $B$ produces 45%. The probability that a product from Factory $A$ passes inspection is 0.96, while the corresponding probability for Factory $B$ is 0.92. Find the probability that a randomly selected product passes inspection.",
    lines: [
      { reasoning: "P(pass)=0.96·0.55+0.92·0.45=0.528+0.414.", working: "0.942", markCode: "M" },
      { reasoning: "State answer.", working: "0.942", markCode: "A" },
    ],
    finalAnswer: "$0.942$",
  }),
  ansQ({
    id: "bank-u9-tree-s3-q28",
    difficulty: "core",
    stem: "A football team wins a match with probability 0.6. If it wins, the probability that it scores more than two goals is 0.7. If it does not win, the probability that it scores more than two goals is 0.2. Find the probability that the team scores more than two goals.",
    lines: [
      { reasoning: "P(>2)=0.7·0.6+0.2·0.4=0.42+0.08.", working: "0.50", markCode: "M" },
      { reasoning: "State answer.", working: "0.5", markCode: "A" },
    ],
    finalAnswer: "$0.5$",
  }),
  ansQ({
    id: "bank-u9-tree-s3-q29",
    difficulty: "core",
    stem: "A bank classifies customers as low-risk or high-risk. The probability that a customer is low-risk is 0.75. The probability that a low-risk customer defaults on a loan is 0.02, while the probability that a high-risk customer defaults is 0.15. If the probability of a customer being high-risk is 0.25, find the probability that a randomly selected customer defaults on a loan.",
    lines: [
      { reasoning: "P(default)=0.02·0.75+0.15·0.25=0.015+0.0375.", working: "0.0525", markCode: "M" },
      { reasoning: "State answer.", working: "0.0525", markCode: "A" },
    ],
    finalAnswer: "$0.0525$",
  }),
  ansQ({
    id: "bank-u9-tree-s3-q30",
    difficulty: "core",
    stem: "A product is selected from one of three factories $A$, $B$, and $C$, which produce 40%, 35%, and 25% of total production respectively. Their defect probabilities are 0.02, 0.04, and 0.06 respectively. Find the probability that a randomly selected product is defective.",
    lines: [
      { reasoning: "P(D)=0.02·0.4+0.04·0.35+0.06·0.25=0.008+0.014+0.015.", working: "0.037", markCode: "M" },
      { reasoning: "State answer.", working: "0.037", markCode: "A" },
    ],
    finalAnswer: "$0.037$",
  }),
  ansQ({
    id: "bank-u9-tree-s4-q31",
    difficulty: "challenge",
    stem: "A disease affects 3% of a population. A medical test has a sensitivity of 96% and a specificity of 92%. A randomly selected person is tested. (a) Find the probability of a positive result. (b) Find the probability that a person who tests positive has the disease.",
    lines: [
      { reasoning: "(a) P(+)=0.96·0.03+0.08·0.97=0.0288+0.0776=0.1064.", working: "0.1064", markCode: "M", part: "a" },
      { reasoning: "(b) Bayes: 0.0288/0.1064.", working: "P=\\frac{0.0288}{0.1064}\\approx0.271", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.1064; (b) ≈0.271",
    parts: [
      { label: "a", prompt: "positive result", marks: 1 },
      { label: "b", prompt: "positive ⇒ disease", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s4-q32",
    difficulty: "challenge",
    stem: "A company receives components from three suppliers. Supplier $A$ provides 50%, supplier $B$ provides 30%, and supplier $C$ provides 20% of all components. Their respective defect rates are 1%, 3%, and 5%. (a) Find the probability that a randomly selected component is defective. (b) Given that a component is defective, find the probability that it came from supplier $A$.",
    lines: [
      { reasoning: "(a) P(D)=0.01·0.5+0.03·0.3+0.05·0.2=0.005+0.009+0.01=0.024.", working: "0.024", markCode: "M", part: "a" },
      { reasoning: "(b) Bayes: 0.005/0.024.", working: "P(A\\mid D)=\\frac{0.005}{0.024}=\\frac5{24}\\approx0.208", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.024; (b) ≈0.208",
    parts: [
      { label: "a", prompt: "defective", marks: 1 },
      { label: "b", prompt: "defective from A", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s4-q33",
    difficulty: "challenge",
    stem: "A student takes two examinations. The probability of passing the first examination is 0.8. The probability of passing the second examination is 0.7 if the student passes the first, and 0.5 if the student fails the first. Find the probability that the student: (a) passes both; (b) passes exactly one; (c) fails both.",
    lines: [
      { reasoning: "(a) 0.8·0.7=0.56.", working: "P=0.56", markCode: "M", part: "a" },
      { reasoning: "(b) 0.8·0.3+0.2·0.7=0.24+0.14.", working: "P=0.38", markCode: "M", part: "b" },
      { reasoning: "(c) 0.2·0.5.", working: "P=0.10", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 0.56; (b) 0.38; (c) 0.10",
    parts: [
      { label: "a", prompt: "passes both", marks: 1 },
      { label: "b", prompt: "passes exactly one", marks: 1 },
      { label: "c", prompt: "fails both", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s4-q34",
    difficulty: "challenge",
    stem: "A company has two production lines, $A$ and $B$. Line $A$ produces 65% of all items. The probability of an item being defective is 0.04 for line $A$ and 0.07 for line $B$. An item is selected at random. Find the probability that it is defective.",
    lines: [
      { reasoning: "P(D)=0.04·0.65+0.07·0.35=0.026+0.0245.", working: "0.0505", markCode: "M" },
      { reasoning: "State answer.", working: "0.0505", markCode: "A" },
    ],
    finalAnswer: "$0.0505$",
  }),
  ansQ({
    id: "bank-u9-tree-s4-q35",
    difficulty: "challenge",
    stem: "A football team plays two matches. The probability of winning the first match is 0.65. If the team wins the first match, the probability of winning the second is 0.75. If it loses the first match, the probability of winning the second is 0.4. Find the probability that the team wins: (a) both matches; (b) exactly one match.",
    lines: [
      { reasoning: "(a) 0.65·0.75.", working: "P=0.4875", markCode: "M", part: "a" },
      { reasoning: "(b) 0.65·0.25+0.35·0.4=0.1625+0.14.", working: "P=0.3025", markCode: "M", part: "b" },
    ],
    finalAnswer: "(a) 0.4875; (b) 0.3025",
    parts: [
      { label: "a", prompt: "both matches", marks: 1 },
      { label: "b", prompt: "exactly one match", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s4-q36",
    difficulty: "challenge",
    stem: "A box contains 4 red and 6 blue balls. Two balls are selected without replacement. If the first ball is red, a third ball is added to the box, and if the first ball is blue, no ball is added. Find the probability that the second ball is red.",
    lines: [
      { reasoning: "If first red, a ball is added making 5R+6B → P(R2|R1)=5/11; if first blue, 4R+5B → P(R2|B1)=4/9. Total probability.", working: "\\frac4{10}\\times\\frac5{11}+\\frac6{10}\\times\\frac49=\\frac{74}{165}\\approx0.448", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{74}{165}\\approx0.448", markCode: "A" },
    ],
    finalAnswer: "$\\frac{74}{165}\\approx0.448$",
    commonErrors: ["Forgetting that the added ball changes the second-draw probabilities."],
  }),
  ansQ({
    id: "bank-u9-tree-s4-q37",
    difficulty: "challenge",
    stem: "A medical screening programme tests a population in which 4% of people have a particular condition. The test gives a positive result for 98% of people with the condition and a negative result for 95% of people without it. (a) Find the probability of a positive result. (b) Find the probability that a person who tests positive has the condition.",
    lines: [
      { reasoning: "(a) P(+)=0.98·0.04+0.05·0.96=0.0392+0.048=0.0872.", working: "0.0872", markCode: "M", part: "a" },
      { reasoning: "(b) Bayes: 0.0392/0.0872.", working: "P=\\frac{0.0392}{0.0872}=\\frac{49}{109}\\approx0.450", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.0872; (b) ≈0.450",
    parts: [
      { label: "a", prompt: "positive result", marks: 1 },
      { label: "b", prompt: "positive ⇒ condition", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s4-q38",
    difficulty: "challenge",
    stem: "A manufacturer uses two machines, $A$ and $B$. Machine $A$ produces 70% of the output and machine $B$ produces 30%. The probability that an item from $A$ is defective is 0.02. The probability that an item from $B$ is defective is 0.05. Two items are selected independently from the total output. Find the probability that both items are defective.",
    lines: [
      { reasoning: "Overall defect prob p=0.02·0.7+0.05·0.3=0.014+0.015=0.029; both defective = p².", working: "0.029^2=0.000841", markCode: "M" },
      { reasoning: "State answer.", working: "0.000841", markCode: "A" },
    ],
    finalAnswer: "$0.000841$",
  }),
  ansQ({
    id: "bank-u9-tree-s4-q39",
    difficulty: "challenge",
    stem: "A student answers a multiple-choice question correctly with probability 0.75. If the student answers the first question correctly, the probability of answering the second correctly is 0.9. If the student answers the first question incorrectly, the probability of answering the second correctly is 0.5. Find the probability that the student answers both questions correctly.",
    lines: [
      { reasoning: "P(both)=0.75·0.9=0.675 (first correct branch only).", working: "0.75\\times0.9=0.675", markCode: "M" },
      { reasoning: "State answer.", working: "0.675", markCode: "A" },
    ],
    finalAnswer: "$0.675$",
  }),
  ansQ({
    id: "bank-u9-tree-s4-q40",
    difficulty: "challenge",
    stem: "A company receives 60% of its orders from online customers and 40% from in-store customers. The probability of an order being returned is 0.08 for online customers and 0.03 for in-store customers. Two orders are selected independently. Find the probability that exactly one order is returned.",
    lines: [
      { reasoning: "P(return)=0.08·0.6+0.03·0.4=0.048+0.012=0.06; exactly one=2·0.06·0.94.", working: "2\\times0.06\\times0.94=0.1128", markCode: "M" },
      { reasoning: "State answer.", working: "0.1128", markCode: "A" },
    ],
    finalAnswer: "$0.1128$",
  }),
  ansQ({
    id: "bank-u9-tree-s5-q41",
    difficulty: "challenge",
    stem: "A medical condition affects 2% of a population. A test has sensitivity 97% and specificity 94%. (a) Find the probability of a positive result. (b) Find the probability that a person who tests positive has the condition.",
    lines: [
      { reasoning: "(a) P(+)=0.97·0.02+0.06·0.98=0.0194+0.0588=0.0782.", working: "0.0782", markCode: "M", part: "a" },
      { reasoning: "(b) Bayes: 0.0194/0.0782.", working: "P=\\frac{0.0194}{0.0782}\\approx0.248", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.0782; (b) ≈0.248",
    parts: [
      { label: "a", prompt: "positive result", marks: 1 },
      { label: "b", prompt: "positive ⇒ condition", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s5-q42",
    difficulty: "challenge",
    stem: "A factory operates three machines $A$, $B$, and $C$, producing 45%, 35%, and 20% of all items respectively. Their defect rates are 2%, 4%, and 7%. (a) Find the probability that an item is defective. (b) Given that an item is defective, find the probability that it came from machine $B$.",
    lines: [
      { reasoning: "(a) P(D)=0.02·0.45+0.04·0.35+0.07·0.2=0.009+0.014+0.014=0.037.", working: "0.037", markCode: "M", part: "a" },
      { reasoning: "(b) Bayes: 0.014/0.037.", working: "P(B\\mid D)=\\frac{0.014}{0.037}\\approx0.378", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.037; (b) ≈0.378",
    parts: [
      { label: "a", prompt: "defective", marks: 1 },
      { label: "b", prompt: "defective from B", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-tree-s5-q43",
    difficulty: "challenge",
    stem: "A student sits three examinations. The probability of passing the first is 0.8. The probability of passing the second is 0.9 if the first is passed, and 0.6 otherwise. The probability of passing the third is 0.85 if both previous examinations are passed, 0.7 if exactly one is passed, and 0.4 if both are failed. Find the probability that the student passes all three examinations.",
    lines: [
      { reasoning: "P(pass all)=P(F1 pass)·P(F2 pass|F1)·P(F3 pass|both)=0.8·0.9·0.85.", working: "0.8\\times0.9\\times0.85=0.612", markCode: "M" },
      { reasoning: "State answer.", working: "0.612", markCode: "A" },
    ],
    finalAnswer: "$0.612$",
  }),
  ansQ({
    id: "bank-u9-tree-s5-q44",
    difficulty: "challenge",
    stem: "A company manufactures products at factories $A$, $B$, and $C$. Their production proportions are 0.5, 0.3, and 0.2 respectively. The probabilities of a product being defective are 0.02, 0.05, and 0.08 respectively. A product is selected and found to be defective. Find the probability that it came from factory $A$.",
    lines: [
      { reasoning: "P(D)=0.5·0.02+0.3·0.05+0.2·0.08=0.01+0.015+0.016=0.041; Bayes: 0.01/0.041.", working: "P(A\\mid D)=\\frac{0.01}{0.041}\\approx0.244", markCode: "M" },
      { reasoning: "State answer.", working: "\\approx0.244", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.244$",
  }),
  ansQ({
    id: "bank-u9-tree-s5-q45",
    difficulty: "challenge",
    stem: "A bag contains 5 red and 4 blue balls. Two balls are selected without replacement. If both balls are red, one blue ball is added to the bag. If both balls are blue, one red ball is added. If the balls are of different colours, no ball is added. A third ball is then selected. Find the probability that the third ball is red.",
    lines: [
      { reasoning: "Case RR (P=(5/9)(4/8)=5/18): bag becomes 5R+5B → P(R3|RR)=1/2. Case BB (P=(4/9)(3/8)=1/6): bag becomes 6R+3B → P=2/3. Case mixed (P=5/9): 4R+3B remain → P=4/7. Total: (5/18)(1/2)+(1/6)(2/3)+(5/9)(4/7).", working: "\\frac5{36}+\\frac19+\\frac{20}{63}=\\frac{143}{252}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{143}{252}\\approx0.568", markCode: "A" },
    ],
    finalAnswer: "$\\frac{143}{252}\\approx0.568$",
    commonErrors: ["Ignoring the ball added after the first two draws when computing the third-draw probability."],
  }),
  ansQ({
    id: "bank-u9-tree-s5-q46",
    difficulty: "challenge",
    stem: "A company uses two suppliers, $A$ and $B$, to provide components. Supplier $A$ provides 60% of components and supplier $B$ provides 40%. The probability of a defective component is 0.03 from $A$ and 0.06 from $B$. A component is tested. If it is defective, it is replaced by a component from the same supplier. Find the probability that a randomly selected (replacement) component is defective.",
    lines: [
      { reasoning: "P(component defective)=0.03·0.6+0.06·0.4=0.018+0.024=0.042; defective components are replaced by same-supplier draws — overall rate unchanged at 0.042.", working: "0.042", markCode: "M" },
      { reasoning: "State answer.", working: "0.042", markCode: "A" },
    ],
    finalAnswer: "$0.042$",
  }),
  ansQ({
    id: "bank-u9-tree-s5-q47",
    difficulty: "challenge",
    stem: "A population is screened for two independent medical conditions, $A$ and $B$. The probabilities of having the conditions are 0.04 and 0.06 respectively. A test for condition $A$ has sensitivity 0.95 and specificity 0.98. A test for condition $B$ has sensitivity 0.9 and specificity 0.96. Find the probability that a randomly selected person tests positive for both conditions.",
    lines: [
      { reasoning: "P(+A)=0.95·0.04+0.02·0.96=0.038+0.0192=0.0572; P(+B)=0.9·0.06+0.04·0.94=0.054+0.0376=0.0916; independent → product.", working: "0.0572\\times0.0916=0.00524", markCode: "M" },
      { reasoning: "State answer.", working: "0.00524", markCode: "A" },
    ],
    finalAnswer: "$0.00524$",
  }),
  ansQ({
    id: "bank-u9-tree-s5-q48",
    difficulty: "challenge",
    stem: "A basketball player takes three free throws. The probability of scoring the first is 0.8. If the first is scored, the probability of scoring the second is 0.85; otherwise, it is 0.65. If both first and second throws are scored, the probability of scoring the third is 0.9. If exactly one of the first two is scored, the probability of scoring the third is 0.7, and if neither is scored it is 0.5. Find the probability that the player scores all three free throws.",
    lines: [
      { reasoning: "P(SSS)=0.8·0.85·0.9=0.612.", working: "0.8\\times0.85\\times0.9=0.612", markCode: "M" },
      { reasoning: "State answer.", working: "0.612", markCode: "A" },
    ],
    finalAnswer: "$0.612$",
  }),
  ansQ({
    id: "bank-u9-tree-s5-q49",
    difficulty: "challenge",
    stem: "A company receives products from three suppliers $A$, $B$, and $C$, which supply 50%, 30%, and 20% respectively. The defect probabilities are 0.02, 0.04, and 0.08. A product is selected randomly and tested. If it is defective, it is tested again using an independent test with sensitivity 0.9. Find the probability that a product is defective and confirmed defective on the second test.",
    lines: [
      { reasoning: "P(D)=0.02·0.5+0.04·0.3+0.08·0.2=0.01+0.012+0.016=0.038; confirmed=0.038·0.9.", working: "0.038\\times0.9=0.0342", markCode: "M" },
      { reasoning: "State answer.", working: "0.0342", markCode: "A" },
    ],
    finalAnswer: "$0.0342$",
  }),
  ansQ({
    id: "bank-u9-tree-s5-q50",
    difficulty: "challenge",
    stem: "A medical condition affects 5% of a population. Two independent diagnostic tests are used. Test $A$ has sensitivity 96% and specificity 94%. Test $B$ has sensitivity 92% and specificity 97%. Both tests are administered to a randomly selected person. Find: (a) the probability that both tests give a positive result; (b) the probability that at least one test gives a positive result.",
    lines: [
      { reasoning: "P(+A)=0.96·0.05+0.06·0.95=0.048+0.057=0.105; P(+B)=0.92·0.05+0.03·0.95=0.046+0.0285=0.0745.", working: "0.105;\\ 0.0745", markCode: "M", part: "a" },
      { reasoning: "(a) both positive=0.105·0.0745=0.00782; (b) at least one=1−(1−0.105)(1−0.0745)=1−0.895·0.9255=0.1717.", working: "(a)\\ 0.00782;\\ (b)\\ 0.1717", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) ≈0.00782; (b) ≈0.172",
    parts: [
      { label: "a", prompt: "both positive", marks: 1 },
      { label: "b", prompt: "at least one positive", marks: 1 },
    ],
  }),
];

export const lesson95: Lesson = {
  id: "bank-u9-prob-trees",
  code: "9-5",
  title: "Probability Trees and Conditional Branching",
  goal: "I CAN construct and evaluate probability trees for multi-stage experiments, including sampling without replacement and conditional (Bayes-type) branching.",
  standards: ["AI.AHL.4.10", "AA.AHL.4.10"],
  vocabulary: [
    {
      term: "Probability tree",
      definition: "A diagram whose branches carry conditional probabilities; path probabilities multiply along branches.",
    },
    {
      term: "Conditional branching",
      definition: "Second-stage probabilities that depend on the first outcome (e.g. machine → defect).",
    },
  ],
  concepts: [
    {
      id: "bank-u9-tree-basic",
      title: "Two-stage probability trees",
      skill:
        "Multiply along branches and add across paths for two-stage experiments with and without replacement.",
      lesson: {
        sections: [
          {
            heading: "Building the tree",
            body: "Stage-1 branches carry the first-draw probabilities; stage-2 branches carry conditional probabilities (which change after a draw without replacement).",
          },
          {
            heading: "Path rule",
            body: "P(a path) = product of branch probabilities; P(event) = sum of the probabilities of all paths giving that event.",
          },
        ],
        keyFormulas: [
          {
            name: "Path rule",
            statement: "$P(\\text{path})=\\prod P(\\text{branch})$; $P(E)=\\sum_{\\text{paths}\\subseteq E}P(\\text{path})$.",
          },
        ],
        workedExample: {
          problem:
            "Bag: 5 red, 4 blue; two draws without replacement. Find P(both red).",
          solution: "$\\frac59\\times\\frac48=\\frac29$.",
        },
      },
      questions: t10a,
    },
    {
      id: "bank-u9-tree-bayes",
      title: "Conditional trees and Bayes problems",
      skill:
        "Evaluate trees where stage 2 is a test/defect outcome, and reverse the conditioning with Bayes' rule.",
      lesson: {
        sections: [
          {
            heading: "Source → outcome trees",
            body: "Machines/suppliers/customers form stage 1; defect/pass/test-positive forms stage 2. Total probability sums the two (or three) root-to-leaf paths.",
          },
          {
            heading: "Reversing the tree (Bayes)",
            body: "'Given defective, which machine?' = $\\frac{P(\\text{defect}\\mid\\text{machine})P(\\text{machine})}{P(\\text{defect})}$ — the numerator is the machine's share of all defects.",
          },
        ],
        keyFormulas: [
          {
            name: "Total probability",
            statement: "$P(E)=\\sum_i P(E\\mid S_i)P(S_i)$.",
          },
          {
            name: "Bayes",
            statement: "$P(S_i\\mid E)=\\dfrac{P(E\\mid S_i)P(S_i)}{P(E)}$.",
          },
        ],
        workedExample: {
          problem:
            "Machine A: 60% of output, defect rate 3%; Machine B: 40%, defect rate 5%. Find P(defective).",
          solution: "$0.03(0.6)+0.05(0.4)=0.038$.",
        },
      },
      questions: t10b,
    },
  ],
};
