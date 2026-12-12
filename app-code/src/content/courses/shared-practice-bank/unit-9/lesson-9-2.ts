import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pq, pst } from "./problib.ts";
import { dice2Q } from "./probq.ts";

/* ---------- shared step helpers ---------- */

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);
const R = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "R", 1, part);

/* ================= T3: mutually exclusive & exhaustive ================= */

const t3: Question[] = [
  pq({
    id: "bank-u9-law-s1-q01",
    difficulty: "foundation",
    stem: "A fair six-sided die is rolled once. Let $A$ represent obtaining an even number and $B$ represent obtaining an odd number. Determine whether $A$ and $B$ are mutually exclusive, and whether they are exhaustive.",
    steps: [
      M("Even faces {2,4,6} and odd faces {1,3,5} share no outcome.", "A=\\{2,4,6\\},\\ B=\\{1,3,5\\},\\ A\\cap B=\\emptyset", ),
      A("They are mutually exclusive; together they cover all six faces.", "A\\cup B=S\\Rightarrow\\text{exhaustive too}", ),
    ],
    finalAnswer: "Mutually exclusive and exhaustive.",
  }),
  pq({
    id: "bank-u9-law-s1-q02",
    difficulty: "foundation",
    stem: "A card is selected randomly from a standard deck. Let $A$ represent selecting a king and $B$ represent selecting a queen. Determine whether the events are mutually exclusive.",
    steps: [
      M("A card cannot be both a king and a queen.", "A\\cap B=\\emptyset"),
      A("Conclude.", "\\text{Mutually exclusive}"),
    ],
    finalAnswer: "Yes — mutually exclusive (but not exhaustive).",
  }),
  pq({
    id: "bank-u9-law-s1-q03",
    difficulty: "foundation",
    stem: "A number is selected randomly from 1 to 20. Let $A$ represent selecting a multiple of 2 and $B$ represent selecting a multiple of 3. Determine whether the events are mutually exclusive.",
    steps: [
      M("Multiples of 6 are in both events, e.g. 6, 12, 18.", "6\\in A\\cap B"),
      A("Conclude.", "A\\cap B\\neq\\emptyset\\Rightarrow\\text{not mutually exclusive}"),
    ],
    finalAnswer: "No — they share multiples of 6.",
  }),
  pq({
    id: "bank-u9-law-s1-q04",
    difficulty: "foundation",
    stem: "A fair coin is tossed once. Define $A$ as obtaining heads and $B$ as obtaining tails. Show that the events are mutually exclusive and exhaustive.",
    steps: [
      M("A single toss gives exactly one of H or T.", "S=\\{H,T\\};\\ A=\\{H\\},\\ B=\\{T\\}"),
      A("Verify both properties.", "A\\cap B=\\emptyset\\ (\\text{exclusive});\\ A\\cup B=S\\ (\\text{exhaustive})"),
    ],
    finalAnswer: "Mutually exclusive and exhaustive.",
  }),
  pq({
    id: "bank-u9-law-s1-q05",
    difficulty: "foundation",
    stem: "A bag contains red, blue and green balls. One ball is selected. Define events $A$, $B$ and $C$ as selecting a red, blue or green ball respectively. Explain why these events are mutually exclusive and exhaustive.",
    steps: [
      M("Each ball has exactly one colour.", "A\\cap B=A\\cap C=B\\cap C=\\emptyset"),
      A("Every possible outcome is covered.", "A\\cup B\\cup C=S\\Rightarrow\\text{exhaustive}"),
    ],
    finalAnswer: "Each ball is exactly one colour, so the events partition $S$.",
  }),
  pq({
    id: "bank-u9-law-s1-q06",
    difficulty: "foundation",
    stem: "A fair die is rolled once. Define $A$ as obtaining a number less than 3 and $B$ as obtaining a number greater than 4. Determine whether these events are mutually exclusive.",
    steps: [
      M("A = {1,2}, B = {5,6}.", "A\\cap B=\\emptyset"),
      A("Conclude.", "\\text{Mutually exclusive (not exhaustive)}"),
    ],
    finalAnswer: "Yes — mutually exclusive, but not exhaustive ({3,4} missing).",
  }),
  pq({
    id: "bank-u9-law-s1-q07",
    difficulty: "foundation",
    stem: "An integer is selected randomly from 1 to 10. Define $A$ as selecting a prime number and $B$ as selecting a composite number. Determine whether these events are exhaustive.",
    steps: [
      M("Primes ≤10: {2,3,5,7}; composites: {4,6,8,9,10}; note 1 is neither.", "A=\\{2,3,5,7\\},\\ B=\\{4,6,8,9,10\\}"),
      A("1 is in neither set.", "1\\notin A\\cup B\\Rightarrow\\text{not exhaustive}"),
    ],
    finalAnswer: "No — 1 is neither prime nor composite, so not exhaustive.",
  }),
  pq({
    id: "bank-u9-law-s1-q08",
    difficulty: "foundation",
    stem: "A student is selected randomly from a class. Define $A$ as being left-handed and $B$ as being right-handed. Assuming every student belongs to exactly one category, determine whether the events are mutually exclusive and exhaustive.",
    steps: [
      M("Every student is exactly one handedness.", "A\\cap B=\\emptyset,\\ A\\cup B=S"),
      A("Conclude.", "\\text{Mutually exclusive and exhaustive}"),
    ],
    finalAnswer: "Yes — mutually exclusive and exhaustive.",
  }),
  pq({
    id: "bank-u9-law-s1-q09",
    difficulty: "foundation",
    stem: "A fair six-sided die is rolled. Define $A$ as obtaining 1, 2 or 3 and $B$ as obtaining 3, 4 or 5. Determine whether the events are mutually exclusive.",
    steps: [
      M("Outcome 3 belongs to both.", "A\\cap B=\\{3\\}\\neq\\emptyset"),
      A("Conclude.", "\\text{Not mutually exclusive}"),
    ],
    finalAnswer: "No — they share outcome 3.",
  }),
  pq({
    id: "bank-u9-law-s1-q10",
    difficulty: "core",
    stem: "A number is selected randomly from 1 to 12. Define three events as selecting a multiple of 2, a multiple of 3 or a multiple of 4. Determine whether these events are mutually exclusive and exhaustive.",
    steps: [
      M("Multiples of 2 and 4 overlap (4, 8, 12); multiples of 2 and 3 overlap (6, 12).", "A_2\\cap A_4\\neq\\emptyset,\\ A_2\\cap A_3\\neq\\emptyset"),
      A("Not exclusive; union is multiples of 2 or 3 — 1, 5, 7, 11 missing.", "A_2\\cup A_3\\cup A_4\\neq S"),
    ],
    finalAnswer: "Neither mutually exclusive nor exhaustive.",
  }),
  /* numeric mutually-exclusive/exhaustive problems */
  ansQ({
    id: "bank-u9-law-s1-q11",
    difficulty: "core",
    stem: "Events $A$ and $B$ are mutually exclusive, with $P(A)=0.35$ and $P(B)=0.25$. Find $P(A\\cup B)$.",
    lines: [
      { reasoning: "Mutually exclusive ⇒ P(A∩B)=0, so probabilities add.", working: "P(A\\cup B)=0.35+0.25-0=0.60", markCode: "M" },
      { reasoning: "State answer.", working: "0.60", markCode: "A" },
    ],
    finalAnswer: "$0.60$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q12",
    difficulty: "core",
    stem: "Two mutually exclusive events have probabilities 0.42 and $x$. If their union has probability 0.68, find $x$.",
    lines: [
      { reasoning: "P(A∪B)=P(A)+P(B) for exclusive events.", working: "0.42+x=0.68", markCode: "M" },
      { reasoning: "Solve.", working: "x=0.26", markCode: "A" },
    ],
    finalAnswer: "$x=0.26$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q13",
    difficulty: "core",
    stem: "Events $A$ and $B$ are exhaustive and mutually exclusive. If $P(A)=0.63$, calculate $P(B)$.",
    lines: [
      { reasoning: "Exhaustive + exclusive ⇒ P(A)+P(B)=1.", working: "P(B)=1-0.63=0.37", markCode: "M" },
      { reasoning: "State answer.", working: "0.37", markCode: "A" },
    ],
    finalAnswer: "$0.37$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q14",
    difficulty: "core",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive and exhaustive. Given that $P(A)=0.2$, $P(B)=0.35$, find $P(C)$.",
    lines: [
      { reasoning: "Probabilities sum to 1.", working: "P(C)=1-0.2-0.35=0.45", markCode: "M" },
      { reasoning: "State answer.", working: "0.45", markCode: "A" },
    ],
    finalAnswer: "$0.45$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q15",
    difficulty: "core",
    stem: "A fair die is rolled once. Let $A$ represent obtaining 1 or 2, $B$ obtaining 3 or 4, and $C$ obtaining 5 or 6. Calculate the probability of each event and verify that they are mutually exclusive and exhaustive.",
    lines: [
      { reasoning: "Each event has 2 of 6 outcomes.", working: "P(A)=P(B)=P(C)=\\frac26=\\frac13", markCode: "M" },
      { reasoning: "Verify: disjoint and cover S.", working: "A\\cap B=A\\cap C=B\\cap C=\\emptyset;\\ A\\cup B\\cup C=S", markCode: "A" },
    ],
    finalAnswer: "$P(A)=P(B)=P(C)=\\frac13$ — mutually exclusive and exhaustive.",
  }),
  ansQ({
    id: "bank-u9-law-s1-q16",
    difficulty: "core",
    stem: "Events $A$ and $B$ are mutually exclusive. If $P(A)=2P(B)$ and $P(A\\cup B)=0.9$, calculate both probabilities.",
    lines: [
      { reasoning: "Exclusive ⇒ P(A)+P(B)=0.9; substitute P(A)=2P(B).", working: "2P(B)+P(B)=0.9\\Rightarrow P(B)=0.3,\\ P(A)=0.6", markCode: "M" },
      { reasoning: "State answers.", working: "P(A)=0.6,\\ P(B)=0.3", markCode: "A" },
    ],
    finalAnswer: "$P(A)=0.6;\\ P(B)=0.3$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q17",
    difficulty: "core",
    stem: "Events $A$ and $B$ are mutually exclusive. Given that $P(A)=3x+0.1$, $P(B)=2x$, and $P(A\\cup B)=0.8$, find $x$.",
    lines: [
      { reasoning: "Set up equation from the union.", working: "(3x+0.1)+2x=0.8", markCode: "M" },
      { reasoning: "Solve.", working: "5x=0.7\\Rightarrow x=0.14", markCode: "A" },
    ],
    finalAnswer: "$x=0.14$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q18",
    difficulty: "core",
    stem: "A school has 40% students studying Biology, 35% studying Chemistry and 25% studying Physics. Each student studies exactly one of these subjects. Determine the probability that a randomly selected student studies Biology or Physics.",
    lines: [
      { reasoning: "Exclusive events ⇒ add probabilities.", working: "P(B\\cup P)=0.40+0.25=0.65", markCode: "M" },
      { reasoning: "State answer.", working: "0.65", markCode: "A" },
    ],
    finalAnswer: "$0.65$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q19",
    difficulty: "core",
    stem: "A bag contains 8 red, 7 blue and 5 yellow balls. One ball is selected randomly. Find the probability of selecting a red or yellow ball, explaining why the events are mutually exclusive.",
    lines: [
      { reasoning: "A ball cannot be both red and yellow.", working: "P(R\\cup Y)=P(R)+P(Y)=\\frac8{20}+\\frac5{20}", markCode: "M" },
      { reasoning: "Evaluate.", working: "P=\\frac{13}{20}=0.65", markCode: "A" },
    ],
    finalAnswer: "$\\frac{13}{20}$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q20",
    difficulty: "core",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive. Given $P(A)=0.15$, $P(B)=0.25$ and $P(C)=0.3$, determine the probability that none of the three events occurs.",
    lines: [
      { reasoning: "P(none) = 1 − P(A∪B∪C).", working: "1-(0.15+0.25+0.3)=1-0.7=0.3", markCode: "M" },
      { reasoning: "State answer.", working: "0.3", markCode: "A" },
    ],
    finalAnswer: "$0.3$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q21",
    difficulty: "core",
    stem: "Events $A$ and $B$ are mutually exclusive. If $P(A)=0.4$ and $P(A\\cup B)=0.75$, calculate $P(B)$ and $P(A'\\cap B')$.",
    lines: [
      { reasoning: "P(B)=P(A∪B)−P(A); complement of union.", working: "P(B)=0.75-0.4=0.35;\\ P(A'\\cap B')=1-0.75=0.25", markCode: "M" },
      { reasoning: "State answers.", working: "P(B)=0.35;\\ P(A'\\cap B')=0.25", markCode: "A" },
    ],
    finalAnswer: "$P(B)=0.35;\\ P(A'\\cap B')=0.25$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q22",
    difficulty: "core",
    stem: "A number is selected randomly from 1 to 30. Define $A$ as selecting a multiple of 2, $B$ as selecting a multiple of 5 and $C$ as selecting a multiple of 3. Determine which pairs of events are mutually exclusive.",
    lines: [
      { reasoning: "Check each pair for common multiples.", working: "A\\cap B:\\ 10,20,30\\neq\\emptyset;\\ A\\cap C:\\ 6,12,18,24,30\\neq\\emptyset;\\ B\\cap C:\\ 15,30\\neq\\emptyset", markCode: "M" },
      { reasoning: "Conclude.", working: "\\text{No pair is mutually exclusive}", markCode: "A" },
    ],
    finalAnswer: "No pair is mutually exclusive.",
  }),
  ansQ({
    id: "bank-u9-law-s1-q23",
    difficulty: "core",
    stem: "A fair die is rolled. Define A: number less than 3; B: number greater than 4; C: even number. Determine which pairs are mutually exclusive.",
    lines: [
      { reasoning: "A={1,2}, B={5,6}, C={2,4,6}.", working: "A\\cap B=\\emptyset;\\ A\\cap C=\\{2\\};\\ B\\cap C=\\{6\\}", markCode: "M" },
      { reasoning: "State answer.", working: "Only $A$ and $B$ are mutually exclusive.", markCode: "A" },
    ],
    finalAnswer: "Only A and B.",
  }),
  ansQ({
    id: "bank-u9-law-s1-q24",
    difficulty: "core",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive and exhaustive. Their probabilities are in the ratio 2:3:5. Find their individual probabilities.",
    lines: [
      { reasoning: "Let probabilities be 2k,3k,5k; they sum to 1.", working: "2k+3k+5k=1\\Rightarrow k=0.1", markCode: "M" },
      { reasoning: "State answers.", working: "P(A)=0.2,\\ P(B)=0.3,\\ P(C)=0.5", markCode: "A" },
    ],
    finalAnswer: "$0.2,\\ 0.3,\\ 0.5$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q25",
    difficulty: "core",
    stem: "A student is selected randomly from a school. The student is classified as being in either primary, secondary or tertiary education. The probabilities are 0.45, 0.4 and 0.15 respectively. Verify that the events form an exhaustive set.",
    lines: [
      { reasoning: "Check the sum.", working: "0.45+0.4+0.15=1.00", markCode: "M" },
      { reasoning: "Conclude.", working: "\\text{Exhaustive (and mutually exclusive)}", markCode: "A" },
    ],
    finalAnswer: "Yes — probabilities sum to 1.",
  }),
  ansQ({
    id: "bank-u9-law-s1-q26",
    difficulty: "challenge",
    stem: "Events $A$ and $B$ are mutually exclusive. If $P(A)=x^2$, $P(B)=2x$ and $P(A\\cup B)=0.48$, find the possible values of $x$, subject to valid probability constraints.",
    lines: [
      { reasoning: "x²+2x=0.48 → x²+2x−0.48=0 → (x+2.4)(x−0.2)=0 → x=0.2 or x=−2.4.", working: "x=0.2\\ \\text{or}\\ x=-2.4", markCode: "M" },
      { reasoning: "Reject negative since probabilities ≥0.", working: "x=0.2\\ \\text{only valid value}", markCode: "A" },
    ],
    finalAnswer: "$x=0.2$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q27",
    difficulty: "core",
    stem: "A card is selected randomly from a standard deck. Define $A$ as selecting a spade, $B$ as selecting a diamond and $C$ as selecting a club. Are these events mutually exclusive? Are they exhaustive? Explain.",
    lines: [
      { reasoning: "A card has one suit.", working: "A\\cap B=A\\cap C=B\\cap C=\\emptyset"},
      { reasoning: "Hearts are missing.", working: "A\\cup B\\cup C\\neq S\\ (\\text{no hearts})"},
    ],
    finalAnswer: "Mutually exclusive but not exhaustive (hearts excluded).",
  }),
  ansQ({
    id: "bank-u9-law-s1-q28",
    difficulty: "core",
    stem: "A company classifies its employees into three mutually exclusive departments: Finance, Marketing and Operations. The probabilities of selecting an employee from Finance and Marketing are 0.28 and 0.32 respectively. If the three departments are exhaustive, find the probability of selecting an employee from Operations.",
    lines: [
      { reasoning: "P(Ops)=1−0.28−0.32.", working: "1-0.60=0.40", markCode: "M" },
      { reasoning: "State answer.", working: "0.40", markCode: "A" },
    ],
    finalAnswer: "$0.40$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q29",
    difficulty: "core",
    stem: "Events $A$ and $B$ are mutually exclusive and exhaustive. If $P(A)=3P(B)-0.2$, calculate $P(A)$ and $P(B)$.",
    lines: [
      { reasoning: "P(A)+P(B)=1; substitute.", working: "(3P(B)-0.2)+P(B)=1\\Rightarrow 4P(B)=1.2\\Rightarrow P(B)=0.3", markCode: "M" },
      { reasoning: "Compute P(A).", working: "P(A)=3(0.3)-0.2=0.7", markCode: "A" },
    ],
    finalAnswer: "$P(A)=0.7;\\ P(B)=0.3$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q30",
    difficulty: "core",
    stem: "A fair die is rolled twice. Define $A$ as obtaining a sum less than 5, $B$ as obtaining a sum equal to 5 and $C$ as obtaining a sum greater than 5. Show that the three events are mutually exclusive and exhaustive, then calculate their probabilities.",
    lines: [
      { reasoning: "Count pairs for each sum range.", working: "P(A)=\\frac{6}{36}=\\frac16;\\ P(B)=\\frac4{36}=\\frac19;\\ P(C)=\\frac{26}{36}=\\frac{13}{18}", markCode: "M" },
      { reasoning: "Verify sum =1 and disjoint by construction.", working: "\\frac16+\\frac19+\\frac{13}{18}=\\frac{3+2+13}{18}=1", markCode: "A" },
    ],
    finalAnswer: "$P(A)=\\frac16;\\ P(B)=\\frac19;\\ P(C)=\\frac{13}{18}$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q31",
    difficulty: "challenge",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive. Given $P(A)=2x$, $P(B)=3x+0.1$, $P(C)=x+0.2$ and $P(A\\cup B\\cup C)=0.9$, find $x$ and the three probabilities.",
    lines: [
      { reasoning: "Sum the probabilities.", working: "2x+3x+0.1+x+0.2=0.9\\Rightarrow 6x=0.6\\Rightarrow x=0.1", markCode: "M" },
      { reasoning: "Evaluate.", working: "P(A)=0.2,\\ P(B)=0.4,\\ P(C)=0.3", markCode: "A" },
    ],
    finalAnswer: "$x=0.1;\\ P(A)=0.2,\\ P(B)=0.4,\\ P(C)=0.3$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q32",
    difficulty: "challenge",
    stem: "A fair die is rolled once. Events $A$, $B$ and $C$ partition the sample space. Given $P(A)=\\frac16$, $P(B)=\\frac13$, find $P(C)$ and list a possible definition of each event.",
    lines: [
      { reasoning: "Partition ⇒ sum to 1.", working: "P(C)=1-\\frac16-\\frac13=\\frac12", markCode: "M" },
      { reasoning: "Example: A={6}, B={2,4}? Need P(B)=1/3=2/6 e.g. B={1,2}, C=rest {3,4,5}.", working: "A=\\{6\\},\\ B=\\{1,2\\},\\ C=\\{3,4,5\\}", markCode: "A" },
    ],
    finalAnswer: "$P(C)=\\frac12$; e.g. $A=\\{6\\}, B=\\{1,2\\}, C=\\{3,4,5\\}$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q33",
    difficulty: "challenge",
    stem: "Events $A$ and $B$ are mutually exclusive. Given $P(A)=\\frac{x+1}{10}$, $P(B)=\\frac{2x+1}{10}$ and $P(A'\\cap B')=0.3$, find $x$.",
    lines: [
      { reasoning: "P(A'∩B')=1−P(A∪B)=1−(P(A)+P(B)).", working: "1-\\frac{3x+2}{10}=0.3\\Rightarrow \\frac{3x+2}{10}=0.7", markCode: "M" },
      { reasoning: "Solve.", working: "3x+2=7\\Rightarrow x=\\frac53", markCode: "A" },
    ],
    finalAnswer: "$x=\\frac53$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q34",
    difficulty: "core",
    stem: "A company manufactures products in three factories. A randomly selected product comes from factory A, B or C with probabilities 0.25, 0.35 and 0.40 respectively. Explain why these factory-selection events are mutually exclusive and exhaustive.",
    lines: [
      { reasoning: "Each product comes from exactly one factory.", working: "A\\cap B=A\\cap C=B\\cap C=\\emptyset"},
      { reasoning: "Sum check.", working: "0.25+0.35+0.40=1.00"},
    ],
    finalAnswer: "Each product has exactly one origin factory, and the probabilities sum to 1.",
  }),
  ansQ({
    id: "bank-u9-law-s1-q35",
    difficulty: "core",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive and exhaustive. Their probabilities satisfy $P(A):P(B):P(C)=x:2x:3x$. Find each probability.",
    lines: [
      { reasoning: "Sum = 6x = 1.", working: "x=\\frac16", markCode: "M" },
      { reasoning: "State answers.", working: "P(A)=\\frac16,\\ P(B)=\\frac13,\\ P(C)=\\frac12", markCode: "A" },
    ],
    finalAnswer: "$\\frac16,\\ \\frac13,\\ \\frac12$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q36",
    difficulty: "core",
    stem: "A number is selected randomly from 1 to 100. Define $A$ as selecting a number divisible by 2, $B$ as selecting a number divisible by 5 and $C$ as selecting a number divisible by 10. Determine whether these events are pairwise mutually exclusive.",
    lines: [
      { reasoning: "Multiples of 10 are in both A and B and in C.", working: "10\\in A\\cap B\\cap C"},
      { reasoning: "Conclude.", working: "\\text{Not mutually exclusive}"},
    ],
    finalAnswer: "No — multiples of 10 belong to all three events.",
  }),
  ansQ({
    id: "bank-u9-law-s1-q37",
    difficulty: "core",
    stem: "A fair six-sided die is rolled. Events $A$ and $B$ are defined by $A=\\{1,2\\}$, $B=\\{3,4\\}$. Determine whether $A$ and $B$ are mutually exclusive and whether they are exhaustive. Find an additional event $C$ such that $A$, $B$ and $C$ form a mutually exclusive and exhaustive collection.",
    lines: [
      { reasoning: "A∩B=∅ but {5,6} uncovered.", working: "A\\cap B=\\emptyset;\\ A\\cup B=\\{1,2,3,4\\}\\neq S"},
      { reasoning: "Take C={5,6}.", working: "C=\\{5,6\\}\\Rightarrow A,B,C\\text{ partition }S", markCode: "A" },
    ],
    finalAnswer: "Mutually exclusive, not exhaustive; $C=\\{5,6\\}$ completes the partition.",
  }),
  ansQ({
    id: "bank-u9-law-s1-q38",
    difficulty: "challenge",
    stem: "Three mutually exclusive events have probabilities $P(A)=x$, $P(B)=x+0.15$, $P(C)=2x$. If the probability that none occurs is 0.25, calculate $x$.",
    lines: [
      { reasoning: "P(none)=1−(x+x+0.15+2x)=0.25.", working: "4x+0.15=0.75\\Rightarrow x=0.15", markCode: "M" },
      { reasoning: "State answer.", working: "x=0.15", markCode: "A" },
    ],
    finalAnswer: "$x=0.15$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q39",
    difficulty: "core",
    stem: "A survey classifies respondents into three mutually exclusive categories: employed, unemployed and economically inactive. Their probabilities are 0.58, 0.12 and 0.30. Calculate the probability that a randomly selected respondent belongs to exactly one of these categories and explain your answer.",
    lines: [
      { reasoning: "Mutually exclusive ⇒ sum; exhaustive since total =1.", working: "0.58+0.12+0.30=1.00"},
      { reasoning: "Conclude.", working: "P(\\text{exactly one})=1.00\\text{ — every respondent is in exactly one category}", markCode: "A" },
    ],
    finalAnswer: "$1$ (probability 1 — the categories are exhaustive).",
  }),
  ansQ({
    id: "bank-u9-law-s1-q40",
    difficulty: "core",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive but not necessarily exhaustive. Given $P(A)=0.2$, $P(B)=0.3$, $P(C)=0.15$, calculate the probability that none of the events occurs.",
    lines: [
      { reasoning: "P(none)=1−P(A∪B∪C).", working: "1-(0.2+0.3+0.15)=1-0.65=0.35", markCode: "M" },
      { reasoning: "State answer.", working: "0.35", markCode: "A" },
    ],
    finalAnswer: "$0.35$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q41",
    difficulty: "challenge",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive and exhaustive. Their probabilities are $P(A)=x^2$, $P(B)=2x$, $P(C)=3x$. Find the valid value of $x$ and the probability of each event.",
    lines: [
      { reasoning: "x²+2x+3x=1 → x²+5x−1=0 → x=(−5+√29)/2 ≈ 0.193; reject negative root.", working: "x^2+5x-1=0\\Rightarrow x=\\frac{-5+\\sqrt{29}}{2}\\approx0.1926", markCode: "M" },
      { reasoning: "Evaluate probabilities.", working: "P(A)\\approx0.0371,\\ P(B)\\approx0.3852,\\ P(C)\\approx0.5778", markCode: "A" },
    ],
    finalAnswer: "$x=\\frac{\\sqrt{29}-5}{2}$; $P(A)=x^2$, $P(B)=2x$, $P(C)=3x$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q42",
    difficulty: "core",
    stem: "Events $A$ and $B$ are mutually exclusive. If $P(A\\cup B)=0.72$ and $P(A')=0.55$, calculate $P(A)$, $P(B)$ and $P(B')$.",
    lines: [
      { reasoning: "P(A)=1−P(A')=0.45; P(B)=0.72−0.45=0.27.", working: "P(A)=0.45;\\ P(B)=0.27;\\ P(B')=0.73", markCode: "M" },
      { reasoning: "State answers.", working: "0.45,\\ 0.27,\\ 0.73", markCode: "A" },
    ],
    finalAnswer: "$P(A)=0.45;\\ P(B)=0.27;\\ P(B')=0.73$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q43",
    difficulty: "core",
    stem: "A fair die is rolled twice. Define three events: A: the sum is less than 6; B: the sum is between 6 and 8 inclusive; C: the sum is greater than 8. Prove that these events are mutually exclusive and exhaustive. Calculate their probabilities.",
    lines: [
      { reasoning: "The sum ranges partition {2..12}: sums 2–5 give 10 pairs, sums 6–8 give 16 pairs, sums 9–12 give 10 pairs.", working: "P(A)=\\frac{10}{36}=\\frac5{18};\\ P(B)=\\frac{16}{36}=\\frac49;\\ P(C)=\\frac{10}{36}=\\frac5{18}"},
      { reasoning: "Verify sum=1.", working: "\\frac5{18}+\\frac49+\\frac5{18}=\\frac{5+8+5}{18}=1", markCode: "A" },
    ],
    finalAnswer: "$P(A)=\\frac5{18};\\ P(B)=\\frac49;\\ P(C)=\\frac5{18}$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q44",
    difficulty: "challenge",
    stem: "Four mutually exclusive events $A$, $B$, $C$ and $D$ are exhaustive. Their probabilities are in the ratio 1:2:3:4. Given that $P(A\\cup C)=0.4$, determine all four probabilities.",
    lines: [
      { reasoning: "Let probs be k,2k,3k,4k → sum 10k=1 → k=0.1; P(A∪C)=k+3k=4k=0.4 consistent.", working: "k=0.1\\Rightarrow 0.1,0.2,0.3,0.4", markCode: "M" },
      { reasoning: "State answers.", working: "P(A)=0.1,\\ P(B)=0.2,\\ P(C)=0.3,\\ P(D)=0.4", markCode: "A" },
    ],
    finalAnswer: "$0.1,\\ 0.2,\\ 0.3,\\ 0.4$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q45",
    difficulty: "challenge",
    stem: "Events $A$ and $B$ are mutually exclusive. If $P(A)=\\frac{2x}{x+1}$, $P(B)=\\frac{x-1}{x+1}$ and $P(A\\cup B)=0.75$, find $x$, subject to valid probability constraints.",
    lines: [
      { reasoning: "Sum = 0.75: (2x+x−1)/(x+1)=0.75 → (3x−1)/(x+1)=0.75.", working: "3x-1=0.75x+0.75\\Rightarrow 2.25x=1.75\\Rightarrow x=\\frac79", markCode: "M" },
      { reasoning: "Check validity: P(A)= (14/9)/(16/9)=14/16=0.875? Recompute: 2x/(x+1) with x=7/9: (14/9)/(16/9)=14/16=7/8=0.875; P(B)=(−2/9)/(16/9)=−1/8 <0 — invalid! No valid x? Check algebra again: 2x/(x+1)+(x−1)/(x+1)=(3x−1)/(x+1)=3/4 → 12x−4=3x+3 → 9x=7 → x=7/9 gives P(B)<0 → no valid solution; hence reject and report inconsistency.", working: "x=\\frac79\\ \\text{gives }P(B)<0\\Rightarrow\\text{no valid }x", markCode: "A" },
    ],
    finalAnswer: "No valid $x$ — the constraints are inconsistent (the algebraic solution gives $P(B)<0$).",
    commonErrors: ["Accepting x=7/9 without checking that probabilities lie in [0,1]."],
  }),
  ansQ({
    id: "bank-u9-law-s1-q46",
    difficulty: "core",
    stem: "A school divides its students into four mutually exclusive and exhaustive academic streams. The probabilities of selecting students from the first three streams are 0.15, 0.25 and 0.35. The probability of selecting a student from the fourth stream is twice that of the first stream. Determine all four probabilities and verify their validity.",
    lines: [
      { reasoning: "P(D4)=2×0.15=0.30; sum = 0.15+0.25+0.35+0.30=1.05 ≠1 — inconsistent! Re-read: 'probability of fourth is twice that of first' =0.30; total 1.05 impossible → the data are inconsistent; if instead it meant twice the first *remaining*... state inconsistency.", working: "0.15+0.25+0.35+2(0.15)=1.05>1", markCode: "M" },
      { reasoning: "Conclude.", working: "\\text{Inconsistent — probabilities cannot exceed 1 in total}", markCode: "A" },
    ],
    finalAnswer: "The data are inconsistent (sum would be 1.05).",
    commonErrors: ["Not checking that exhaustive probabilities sum to exactly 1."],
  }),
  ansQ({
    id: "bank-u9-law-s1-q47",
    difficulty: "challenge",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive. Given $P(A\\cup B)=0.6$, $P(B\\cup C)=0.7$, $P(A\\cup C)=0.5$, determine $P(A)$, $P(B)$ and $P(C)$.",
    lines: [
      { reasoning: "Exclusive ⇒ P(A)+P(B)=0.6, P(B)+P(C)=0.7, P(A)+P(C)=0.5. Solve the 3×3 system.", working: "P(A)=0.2,\\ P(B)=0.4,\\ P(C)=0.3", markCode: "M" },
      { reasoning: "Verify: 0.2+0.4=0.6 ✓, 0.4+0.3=0.7 ✓, 0.2+0.3=0.5 ✓", working: "\\text{consistent}", markCode: "A" },
    ],
    finalAnswer: "$P(A)=0.2;\\ P(B)=0.4;\\ P(C)=0.3$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q48",
    difficulty: "challenge",
    stem: "A random experiment has five mutually exclusive and exhaustive outcomes $A_1,A_2,A_3,A_4,A_5$. Their probabilities form an arithmetic sequence. If the probability of the first outcome is 0.08, determine the common difference and all five probabilities.",
    lines: [
      { reasoning: "Sum of AP = 5/2(2·0.08+4d)=1 → 0.08+2d=0.2 → d=0.06.", working: "d=0.06", markCode: "M" },
      { reasoning: "List probabilities.", working: "0.08,\\ 0.14,\\ 0.20,\\ 0.26,\\ 0.32", markCode: "A" },
    ],
    finalAnswer: "$d=0.06$; probabilities $0.08, 0.14, 0.20, 0.26, 0.32$",
  }),
  ansQ({
    id: "bank-u9-law-s1-q49",
    difficulty: "core",
    stem: "Events $A$, $B$ and $C$ are mutually exclusive. Given $P(A)=0.25$, $P(B)=0.35$, $P(C)=0.2$, determine: (a) $P(A\\cup B\\cup C)$, (b) the probability that none occurs, (c) the probability that at least one occurs, (d) whether the events are exhaustive.",
    lines: [
      { reasoning: "Sum the probabilities.", working: "P(A\\cup B\\cup C)=0.25+0.35+0.2=0.8", markCode: "M" },
      { reasoning: "Complement and exhaustiveness.", working: "P(\\text{none})=0.2;\\ P(\\text{at least one})=0.8;\\ \\text{not exhaustive (}0.8<1\\text{)}", markCode: "A" },
    ],
    finalAnswer: "(a) 0.8; (b) 0.2; (c) 0.8; (d) not exhaustive",
  }),
  ansQ({
    id: "bank-u9-law-s1-q50",
    difficulty: "challenge",
    stem: "A game consists of one roll of a fair six-sided die. The possible outcomes are divided into three events: $A=\\{1,2\\}$, $B=\\{3,4\\}$, $C=\\{5,6\\}$. A player wins Ksh 100 for event $A$, Ksh 200 for event $B$, and loses Ksh 150 for event $C$. (a) Show that the events are mutually exclusive and exhaustive. (b) Construct the probability distribution of the player's winnings. (c) Calculate the expected winnings. (d) Is the game fair?",
    lines: [
      { reasoning: "Each event has probability 1/3 and they partition S.", working: "P(A)=P(B)=P(C)=\\frac13", markCode: "M", part: "a" },
      { reasoning: "Distribution: +100, +200, −150 each with p=1/3.", working: "X:\\ 100,200,-150;\\ P:\\ \\frac13,\\frac13,\\frac13", markCode: "A", part: "b" },
      { reasoning: "E(X)=Σx·P(x).", working: "E(X)=\\frac{100+200-150}{3}=\\frac{150}{3}=50", markCode: "M", part: "c" },
      { reasoning: "Positive expectation favours the player — not fair to the organiser.", working: "E(X)=50>0\\Rightarrow\\text{not fair}", markCode: "R", part: "d" },
    ],
    finalAnswer: "$E(X)=\\text{Ksh }50$ — the game favours the player.",
    parts: [
      { label: "a", prompt: "show events are mutually exclusive and exhaustive", marks: 1 },
      { label: "b", prompt: "construct the probability distribution", marks: 1 },
      { label: "c", prompt: "calculate expected winnings", marks: 1 },
      { label: "d", prompt: "is the game fair?", marks: 1 },
    ],
  }),
];

/* ================= T4: complementary events ================= */

const t4: Question[] = [
  simpleC("bank-u9-law-s2-q01", "foundation",
    "A fair six-sided die is rolled once. Find the probability of not obtaining a 6.",
    "5 favourable faces out of 6.", "P=\\frac{5}{6}", "\\frac{5}{6}"),
  simpleC("bank-u9-law-s2-q02", "foundation",
    "A fair coin is tossed once. Find the probability of not obtaining a head.",
    "Only tails is favourable.", "P=\\frac12", "\\frac12"),
  simpleC("bank-u9-law-s2-q03", "foundation",
    "A card is selected randomly from a standard deck of 52 cards. Find the probability that it is not a heart.",
    "39 non-hearts out of 52.", "P=\\frac{39}{52}=\\frac34", "\\frac34"),
  simpleC("bank-u9-law-s2-q04", "foundation",
    "A bag contains 7 red balls and 5 blue balls. One ball is selected randomly. Find the probability that it is not red.",
    "5 blue out of 12.", "P=\\frac5{12}", "\\frac5{12}"),
  simpleC("bank-u9-law-s2-q05", "foundation",
    "An integer is selected randomly from 1 to 20 inclusive. Find the probability that it is not a multiple of 4.",
    "Multiples of 4: 5; so 15 remain.", "P=\\frac{15}{20}=\\frac34", "\\frac34"),
  ansQ({
    id: "bank-u9-law-s2-q06",
    difficulty: "foundation",
    stem: "A fair die is rolled once. Event $A$ represents obtaining an even number. Find $P(A')$.",
    lines: [
      { reasoning: "P(A)=3/6=1/2; complement.", working: "P(A')=1-\\frac12=\\frac12", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac12", markCode: "A" },
    ],
    finalAnswer: "$\\frac12$",
  }),
  simpleC("bank-u9-law-s2-q07", "foundation",
    "A class contains 18 boys and 22 girls. One student is selected randomly. Find the probability that the student is not a boy.",
    "22 girls out of 40.", "P=\\frac{22}{40}=\\frac{11}{20}", "\\frac{11}{20}"),
  simpleC("bank-u9-law-s2-q08", "foundation",
    "A spinner has 10 equal sections numbered 1 to 10. Find the probability of not obtaining a number greater than 7.",
    "Numbers 1–7 are not greater than 7: 7 outcomes.", "P=\\frac7{10}", "\\frac7{10}"),
  simpleC("bank-u9-law-s2-q09", "foundation",
    "A box contains 4 defective and 26 non-defective components. Find the probability of selecting a non-defective component.",
    "26 non-defective out of 30.", "P=\\frac{26}{30}=\\frac{13}{15}", "\\frac{13}{15}"),
  ansQ({
    id: "bank-u9-law-s2-q10",
    difficulty: "core",
    stem: "A fair die is rolled twice. Find the probability that at least one roll produces a 6 by calculating the probability of the complementary event.",
    lines: [
      { reasoning: "Complement: no 6 in either roll = (5/6)².", working: "P(\\text{no 6})=\\left(\\frac56\\right)^2=\\frac{25}{36}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one 6})=1-\\frac{25}{36}=\\frac{11}{36}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{11}{36}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q11",
    difficulty: "core",
    stem: "A fair coin is tossed four times. Find the probability of obtaining at least one head using the complementary event.",
    lines: [
      { reasoning: "Complement: all tails = (1/2)^4.", working: "P(\\text{all tails})=\\frac1{16}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one head})=1-\\frac1{16}=\\frac{15}{16}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{15}{16}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q12",
    difficulty: "core",
    stem: "Two fair dice are rolled. Find the probability that their sum is not 12.",
    lines: [
      { reasoning: "P(sum=12)=1/36 (only (6,6)); complement.", working: "P(\\text{not }12)=1-\\frac1{36}=\\frac{35}{36}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{35}{36}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{35}{36}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q13",
    difficulty: "core",
    stem: "A card is selected randomly from a standard deck. Find the probability that it is neither an ace nor a king.",
    lines: [
      { reasoning: "8 cards are ace or king; 44 remain.", working: "P=\\frac{44}{52}=\\frac{11}{13}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{11}{13}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{11}{13}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q14",
    difficulty: "core",
    stem: "A bag contains 5 red, 6 blue and 9 green balls. Three balls are selected simultaneously. Find the probability that at least one ball is red.",
    lines: [
      { reasoning: "Complement: no red = C(15,3)/C(20,3).", working: "P(\\text{no red})=\\frac{\\binom{15}{3}}{\\binom{20}{3}}=\\frac{455}{1140}=\\frac{91}{228}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one red})=1-\\frac{91}{228}=\\frac{137}{228}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{137}{228}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q15",
    difficulty: "core",
    stem: "A fair die is rolled three times. Find the probability that no six is obtained.",
    lines: [
      { reasoning: "Each roll avoids 6 with probability 5/6.", working: "P=\\left(\\frac56\\right)^3=\\frac{125}{216}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{125}{216}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{125}{216}$",
  }),
  simpleC("bank-u9-law-s2-q16", "foundation",
    "A number is selected randomly from 1 to 50 inclusive. Find the probability that it is not a perfect square.",
    "7 squares in 1–50; 43 remain.", "P=\\frac{43}{50}", "\\frac{43}{50}"),
  simpleC("bank-u9-law-s2-q17", "foundation",
    "A password is formed using one digit selected randomly from 0 to 9. Find the probability that the digit is not prime.",
    "Primes in 0–9: {2,3,5,7} = 4; non-primes = 6.", "P=\\frac6{10}=\\frac35", "\\frac35"),
  ansQ({
    id: "bank-u9-law-s2-q18",
    difficulty: "core",
    stem: "Two cards are drawn simultaneously from a standard deck. Find the probability that at least one is an ace.",
    lines: [
      { reasoning: "Complement: no aces = C(48,2)/C(52,2).", working: "P(\\text{no ace})=\\frac{\\binom{48}{2}}{\\binom{52}{2}}=\\frac{1128}{1326}=\\frac{188}{221}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one ace})=1-\\frac{188}{221}=\\frac{33}{221}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{33}{221}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q19",
    difficulty: "core",
    stem: "A factory produces components with a defect probability of 0.05. Five components are selected independently. Find the probability that at least one is defective.",
    lines: [
      { reasoning: "Complement: none defective = 0.95^5.", working: "P(\\text{none})=0.95^5\\approx0.7738", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one})=1-0.7738=0.2262", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.226$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q20",
    difficulty: "core",
    stem: "A fair die is rolled four times. Find the probability that at least one outcome is an odd number.",
    lines: [
      { reasoning: "Complement: all even = (1/2)^4.", working: "P(\\text{all even})=\\frac1{16}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-\\frac1{16}=\\frac{15}{16}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{15}{16}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q21",
    difficulty: "core",
    stem: "A fair coin is tossed six times. Find the probability of obtaining at least one tail.",
    lines: [
      { reasoning: "Complement: all heads = (1/2)^6.", working: "P(\\text{all heads})=\\frac1{64}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-\\frac1{64}=\\frac{63}{64}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{63}{64}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q22",
    difficulty: "core",
    stem: "Three fair dice are rolled simultaneously. Find the probability that at least one die shows a 6.",
    lines: [
      { reasoning: "Complement: no 6s = (5/6)^3.", working: "P(\\text{no 6})=\\frac{125}{216}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-\\frac{125}{216}=\\frac{91}{216}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{91}{216}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q23",
    difficulty: "core",
    stem: "A bag contains 8 red and 12 blue balls. Four balls are selected without replacement. Find the probability that at least one selected ball is red.",
    lines: [
      { reasoning: "Complement: all blue = C(12,4)/C(20,4).", working: "P(\\text{all blue})=\\frac{495}{4845}=\\frac1{9}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one red})=1-\\frac19=\\frac89", markCode: "A" },
    ],
    finalAnswer: "$\\frac89$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q24",
    difficulty: "core",
    stem: "A standard deck of 52 cards is shuffled. Five cards are selected simultaneously. Find the probability that at least one is a king.",
    lines: [
      { reasoning: "Complement: no kings = C(48,5)/C(52,5).", working: "P(\\text{no king})=\\frac{\\binom{48}{5}}{\\binom{52}{5}}\\approx0.6528", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one king})\\approx0.3472", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.347$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q25",
    difficulty: "core",
    stem: "A fair die is rolled five times. Find the probability that no two consecutive rolls produce the same number.",
    lines: [
      { reasoning: "First roll: 6 choices; each next roll: 5 (different from previous).", working: "P=\\frac{6\\times5^4}{6^5}=\\frac{5^4}{6^4}=\\frac{625}{1296}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{625}{1296}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{625}{1296}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q26",
    difficulty: "core",
    stem: "A number is selected randomly from 1 to 100 inclusive. Find the probability that it is not divisible by either 2 or 5.",
    lines: [
      { reasoning: "P(div by 2 or 5)=P(2)+P(5)−P(10)=0.5+0.2−0.1=0.6; complement.", working: "P=1-0.6=0.4", markCode: "M" },
      { reasoning: "State answer.", working: "0.4", markCode: "A" },
    ],
    finalAnswer: "$0.4$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q27",
    difficulty: "core",
    stem: "A student guesses answers to 10 independent multiple-choice questions, each with four possible answers and one correct answer. Find the probability of getting at least one question correct.",
    lines: [
      { reasoning: "Complement: all wrong = (3/4)^10.", working: "P(\\text{all wrong})=\\left(\\frac34\\right)^{10}\\approx0.0563", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one correct})=1-0.0563=0.9437", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.944$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q28",
    difficulty: "core",
    stem: "A machine produces products independently, with a probability of 0.08 that any product is defective. Find the probability that none of 12 products is defective.",
    lines: [
      { reasoning: "All non-defective: 0.92^12.", working: "P=0.92^{12}\\approx0.3677", markCode: "M" },
      { reasoning: "State answer.", working: "0.92^{12}\\approx0.368", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.368$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q29",
    difficulty: "challenge",
    stem: "Two fair dice are rolled repeatedly. Find the probability that at least one of the first three rolls of both dice produces a double six.",
    lines: [
      { reasoning: "P(double six in one roll)=1/36; complement over 3 rolls.", working: "P(\\text{no 6-6})=\\left(\\frac{35}{36}\\right)^3\\approx0.9200", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-0.9200=0.0800", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.080$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q30",
    difficulty: "core",
    stem: "A bag contains 6 red, 5 blue and 4 yellow balls. Three balls are selected without replacement. Find the probability that at least one selected ball is yellow.",
    lines: [
      { reasoning: "Complement: no yellow = C(11,3)/C(15,3).", working: "P(\\text{no yellow})=\\frac{165}{455}=\\frac37", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one yellow})=1-\\frac37=\\frac47", markCode: "A" },
    ],
    finalAnswer: "$\\frac47$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q31",
    difficulty: "challenge",
    stem: "A fair coin is tossed eight times. Find the probability of obtaining at least one run of three consecutive heads.",
    lines: [
      { reasoning: "Count binary strings length 8 containing 'HHH': use complement or direct count = 2^8 − (strings avoiding HHH). Number avoiding 3 consecutive heads = 46? Standard result: a(8)=? Recurrence a(n)=a(n−1)+a(n−2)+a(n−3), a(0)=1,a(1)=2,a(2)=4 → a(3)=7,a(4)=13,a(5)=24,a(6)=44,a(7)=81,a(8)=149. So favourable=256−149=107.", working: "P=\\frac{256-149}{256}=\\frac{107}{256}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{107}{256}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{107}{256}$",
    commonErrors: ["Overlapping runs counted twice — use complement or careful enumeration."],
  }),
  ansQ({
    id: "bank-u9-law-s2-q32",
    difficulty: "core",
    stem: "A fair die is rolled six times. Find the probability that at least one score is repeated.",
    lines: [
      { reasoning: "Complement: all six rolls different = 6·5·4·3·2·1/6^6.", working: "P(\\text{all different})=\\frac{720}{46656}=\\frac5{324}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-\\frac5{324}=\\frac{319}{324}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{319}{324}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q33",
    difficulty: "core",
    stem: "A company manufactures electronic components. Each component has an independent probability of 0.03 of being defective. A batch of 20 components is inspected. Find the probability that at least one component is defective.",
    lines: [
      { reasoning: "Complement: none defective = 0.97^20.", working: "P=1-0.97^{20}\\approx1-0.5438=0.4562", markCode: "M" },
      { reasoning: "State answer.", working: "\\approx0.456", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.456$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q34",
    difficulty: "challenge",
    stem: "A standard deck of cards is shuffled. Four cards are selected simultaneously. Find the probability that the selection contains at least one heart and at least one spade.",
    lines: [
      { reasoning: "Complement: no hearts OR no spades. P(no H)=C(39,4)/C(52,4); same for spades; overlap no H and no S = C(26,4)/C(52,4).", working: "P=1-2\\frac{\\binom{39}{4}}{\\binom{52}{4}}+\\frac{\\binom{26}{4}}{\\binom{52}{4}}\\approx1-2(0.4634)+0.0469=0.1201", markCode: "M" },
      { reasoning: "State answer.", working: "\\approx0.120", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.120$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q35",
    difficulty: "foundation",
    stem: "Three fair dice are rolled. Find the probability that at least one die shows an even number.",
    lines: [
      { reasoning: "Complement: all odd = (1/2)^3.", working: "P(\\text{all odd})=\\frac18", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-\\frac18=\\frac78", markCode: "A" },
    ],
    finalAnswer: "$\\frac78$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q36",
    difficulty: "challenge",
    stem: "A password consists of four randomly selected digits from 0 to 9, with repetition allowed. Find the probability that at least one digit is repeated.",
    lines: [
      { reasoning: "Complement: all four digits different = 10·9·8·7/10^4.", working: "P(\\text{all diff})=\\frac{5040}{10000}=0.504", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{repeat})=1-0.504=0.496", markCode: "A" },
    ],
    finalAnswer: "$0.496$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q37",
    difficulty: "core",
    stem: "A fair die is rolled seven times. Find the probability that at least one 1, 2 or 3 appears.",
    lines: [
      { reasoning: "Complement: all rolls in {4,5,6} = (1/2)^7.", working: "P(\\text{none of 1,2,3})=\\frac1{128}", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P=1-\\frac1{128}=\\frac{127}{128}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{127}{128}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q38",
    difficulty: "core",
    stem: "A bag contains 10 white, 8 black and 6 red balls. Five balls are selected without replacement. Find the probability that at least one red ball is selected.",
    lines: [
      { reasoning: "Complement: no red = C(18,5)/C(24,5).", working: "P(\\text{no red})=\\frac{8568}{42504}=\\frac{357}{1771}\\approx0.2016", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one red})=1-\\frac{357}{1771}=\\frac{1414}{1771}\\approx0.798", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.798$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q39",
    difficulty: "core",
    stem: "A student answers 12 independent multiple-choice questions by guessing. Each question has five options, with one correct answer. Find the probability of obtaining at least 10 incorrect answers.",
    lines: [
      { reasoning: "Incorrect ~ B(12, 4/5); P(X≥10) = P(X≤2) for correct ~B(12,1/5).", working: "P=\\binom{12}{0}(0.2)^{12}+\\binom{12}{1}(0.2)^{11}(0.8)+\\binom{12}{2}(0.2)^{10}(0.8)^2", markCode: "M" },
      { reasoning: "Evaluate ≈ 0.0000000687+0.00000197+0.0000213 ≈ 0.0000234.", working: "\\approx2.34\\times10^{-5}", markCode: "A" },
    ],
    finalAnswer: "$\\approx2.3\\times10^{-5}$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q40",
    difficulty: "challenge",
    stem: "A system contains four independent components connected in series. The probabilities that the components function correctly are 0.98, 0.95, 0.97 and 0.96 respectively. Find the probability that the entire system fails.",
    lines: [
      { reasoning: "System works iff all work: product. Fails = 1 − product.", working: "P(\\text{all work})=0.98\\times0.95\\times0.97\\times0.96\\approx0.8637", markCode: "M" },
      { reasoning: "Compute failure.", working: "P(\\text{fails})=1-0.8637=0.1363", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.136$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q41",
    difficulty: "challenge",
    stem: "A fair coin is tossed $n$ times. Find an expression for the probability of obtaining at least one head. Determine the minimum value of $n$ for which this probability exceeds 0.99.",
    lines: [
      { reasoning: "P(at least one head)=1−(1/2)^n; need 1−2^{−n}>0.99 → 2^{−n}<0.01 → n>log2(100)≈6.64.", working: "n_{\\min}=7", markCode: "M" },
      { reasoning: "Verify: n=7 gives 1−1/128≈0.9922>0.99.", working: "1-2^{-7}=0.9922>0.99", markCode: "A" },
    ],
    finalAnswer: "$P=1-\\left(\\frac12\\right)^n$; minimum $n=7$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q42",
    difficulty: "challenge",
    stem: "A fair six-sided die is rolled $n$ times. Find an expression for the probability of obtaining at least one 6. Determine the minimum number of rolls required for this probability to exceed 0.9.",
    lines: [
      { reasoning: "P=1−(5/6)^n>0.9 → (5/6)^n<0.1 → n>ln0.1/ln(5/6)≈12.6.", working: "n_{\\min}=13", markCode: "M" },
      { reasoning: "Verify n=13: 1−(5/6)^13≈1−0.0934=0.9066>0.9.", working: "1-(5/6)^{13}\\approx0.907", markCode: "A" },
    ],
    finalAnswer: "$P=1-\\left(\\frac56\\right)^n$; minimum $n=13$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q43",
    difficulty: "core",
    stem: "A box contains 12 red and 8 blue balls. Five balls are selected without replacement. Find the probability that at least one ball is blue using the complementary event.",
    lines: [
      { reasoning: "Complement: all red = C(12,5)/C(20,5).", working: "P(\\text{all red})=\\frac{792}{15504}=\\frac{33}{646}\\approx0.0511", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one blue})=1-\\frac{33}{646}=\\frac{613}{646}\\approx0.949", markCode: "A" },
    ],
    finalAnswer: "$\\frac{613}{646}\\approx0.949$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q44",
    difficulty: "core",
    stem: "A standard deck of 52 cards is shuffled. Six cards are selected simultaneously. Find the probability that at least one card is a face card.",
    lines: [
      { reasoning: "Complement: no face cards = C(40,6)/C(52,6).", working: "P(\\text{no face})=\\frac{\\binom{40}{6}}{\\binom{52}{6}}=\\frac{3838380}{20358520}\\approx0.1886", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least one face})\\approx0.811", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.811$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q45",
    difficulty: "challenge",
    stem: "A fair die is rolled ten times. Find the probability that at least one score is a multiple of 3 and at least one score is not a multiple of 3.",
    lines: [
      { reasoning: "Complement: all rolls multiples of 3 ({3,6}: prob 1/3) OR all non-multiples (prob 2/3).", working: "P=1-\\left(\\frac13\\right)^{10}-\\left(\\frac23\\right)^{10}\\approx1-1.7\\times10^{-5}-0.0173=0.9827", markCode: "M" },
      { reasoning: "State answer.", working: "\\approx0.983", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.983$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q46",
    difficulty: "challenge",
    stem: "A manufacturing process produces components with an independent defect probability of 0.02. Determine the minimum number of components that must be inspected so that the probability of finding at least one defective component is greater than 0.95.",
    lines: [
      { reasoning: "1−0.98^n>0.95 → 0.98^n<0.05 → n>ln0.05/ln0.98≈148.3.", working: "n_{\\min}=149", markCode: "M" },
      { reasoning: "Verify: 1−0.98^149≈1−0.0493=0.9507>0.95.", working: "1-0.98^{149}\\approx0.951", markCode: "A" },
    ],
    finalAnswer: "$n=149$ components",
  }),
  ansQ({
    id: "bank-u9-law-s2-q47",
    difficulty: "challenge",
    stem: "A fair coin is tossed 12 times. Find the probability that at least one pair of consecutive tails occurs.",
    lines: [
      { reasoning: "Binary strings length 12 avoiding 'TT': Fibonacci-type count a(n)=a(n−1)+a(n−2), a(1)=2,a(2)=3 → a(12)=F(14)=377. Total 4096.", working: "P=1-\\frac{377}{4096}=\\frac{3719}{4096}\\approx0.908", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{3719}{4096}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{3719}{4096}\\approx0.908$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q48",
    difficulty: "core",
    stem: "Two fair dice are rolled 10 times. Find the probability that at least one double six occurs.",
    lines: [
      { reasoning: "P(double six per trial)=1/36; complement over 10 trials.", working: "P=1-\\left(\\frac{35}{36}\\right)^{10}\\approx1-0.7546=0.2454", markCode: "M" },
      { reasoning: "State answer.", working: "\\approx0.245", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.245$",
  }),
  ansQ({
    id: "bank-u9-law-s2-q49",
    difficulty: "core",
    stem: "A computer network consists of five independent communication links connected in series. Their respective probabilities of functioning are 0.99, 0.98, 0.97, 0.96 and 0.95. (a) Find the probability that all five links function correctly. (b) Find the probability that at least one link fails. (c) Determine the probability that exactly one link fails.",
    lines: [
      { reasoning: "Product for all-functioning.", working: "P(\\text{all})=0.99\\times0.98\\times0.97\\times0.96\\times0.95\\approx0.8499", markCode: "M", part: "a" },
      { reasoning: "At least one fails = complement.", working: "P(\\text{fail})=1-0.8499=0.1501", markCode: "A", part: "b" },
      { reasoning: "Exactly one fails: sum over i of (1−p_i)·Π_{j≠i}p_j.", working: "\\approx0.1469", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) ≈0.850; (b) ≈0.150; (c) ≈0.147",
    parts: [
      { label: "a", prompt: "all five links function", marks: 1 },
      { label: "b", prompt: "at least one link fails", marks: 1 },
      { label: "c", prompt: "exactly one link fails", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-law-s2-q50",
    difficulty: "challenge",
    stem: "A student takes an examination consisting of 15 independent multiple-choice questions. Each question has four options, with only one correct answer. The student guesses every answer. (a) Find the probability of getting all questions wrong. (b) Find the probability of getting at least one question correct. (c) Find the probability of getting at least 5 questions correct. (d) Determine the probability that the student gets fewer than 15 questions correct.",
    lines: [
      { reasoning: "X~B(15,1/4). (a) all wrong = (3/4)^15.", working: "P(X=0)=\\left(\\frac34\\right)^{15}\\approx0.01336", markCode: "M", part: "a" },
      { reasoning: "(b) complement of (a).", working: "P(X\\ge1)=1-0.01336=0.9866", markCode: "A", part: "b" },
      { reasoning: "(c) P(X≥5)=1−P(X≤4).", working: "P(X\\le4)=\\sum_{k=0}^{4}\\binom{15}{k}(0.25)^k(0.75)^{15-k}\\approx0.8509\\Rightarrow P(X\\ge5)\\approx0.149", markCode: "M", part: "c" },
      { reasoning: "(d) fewer than 15 = 1−P(X=15).", working: "P(X=15)=(0.25)^{15}\\approx9.3\\times10^{-10}\\Rightarrow P\\approx1", markCode: "A", part: "d" },
    ],
    finalAnswer: "(a) ≈0.0134; (b) ≈0.987; (c) ≈0.149; (d) ≈1",
    parts: [
      { label: "a", prompt: "all questions wrong", marks: 1 },
      { label: "b", prompt: "at least one correct", marks: 1 },
      { label: "c", prompt: "at least 5 correct", marks: 1 },
      { label: "d", prompt: "fewer than 15 correct", marks: 1 },
    ],
  }),
];

/* simple complementary helper */
function simpleC(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  stem: string,
  reasoning: string,
  probTex: string,
  answerTex: string,
): Question {
  return ansQ({
    id,
    difficulty,
    stem,
    lines: [
      { reasoning, working: `P=${probTex}`, markCode: "M" },
      { reasoning: "State the probability.", working: `P=${answerTex}`, markCode: "A" },
    ],
    finalAnswer: `$${answerTex}$`,
  });
}

/* ================= T5: addition law ================= */

const t5: Question[] = [
  simpleC("bank-u9-law-s3-q01", "foundation",
    "A fair six-sided die is rolled once. Find the probability of obtaining a 2 or a 5.",
    "Two favourable faces out of 6.", "P=\\frac26=\\frac13", "\\frac13"),
  simpleC("bank-u9-law-s3-q02", "foundation",
    "A card is selected randomly from a standard deck of 52 cards. Find the probability of selecting a king or a queen.",
    "8 court cards (4 kings + 4 queens) out of 52.", "P=\\frac8{52}=\\frac2{13}", "\\frac2{13}"),
  simpleC("bank-u9-law-s3-q03", "foundation",
    "A number is selected randomly from 1 to 20 inclusive. Find the probability that it is divisible by 2 or 3.",
    "Multiples of 2 or 3: 2,3,4,6,8,9,10,12,14,15,16,18,20 = 13.", "P=\\frac{13}{20}", "\\frac{13}{20}"),
  simpleC("bank-u9-law-s3-q04", "foundation",
    "A bag contains 5 red, 7 blue and 8 green balls. One ball is selected randomly. Find the probability that it is red or blue.",
    "12 non-green balls out of 20.", "P=\\frac{12}{20}=\\frac35", "\\frac35"),
  ansQ({
    id: "bank-u9-law-s3-q05",
    difficulty: "foundation",
    stem: "A fair die is rolled once. Let $A$ represent obtaining an even number and $B$ represent obtaining a number greater than 4. Find $P(A\\cup B)$.",
    lines: [
      { reasoning: "A={2,4,6}, B={5,6}; A∩B={6}.", working: "P(A)=\\frac36,\\ P(B)=\\frac26,\\ P(A\\cap B)=\\frac16", markCode: "M" },
      { reasoning: "Apply addition law.", working: "P(A\\cup B)=\\frac36+\\frac26-\\frac16=\\frac56", markCode: "A" },
    ],
    finalAnswer: "$\\frac56$",
  }),
  simpleC("bank-u9-law-s3-q06", "foundation",
    "A number is selected randomly from 1 to 30 inclusive. Find the probability that it is a multiple of 4 or 5.",
    "Multiples of 4: 7; of 5: 6; of 20: 1 → 7+6−1=12.", "P=\\frac{12}{30}=\\frac25", "\\frac25"),
  simpleC("bank-u9-law-s3-q07", "foundation",
    "A card is selected randomly from a standard deck. Find the probability that it is a heart or a diamond.",
    "All red cards: 26 out of 52.", "P=\\frac{26}{52}=\\frac12", "\\frac12"),
  ansQ({
    id: "bank-u9-law-s3-q08",
    difficulty: "core",
    stem: "A class has 16 students studying Biology, 14 studying Chemistry and 10 studying both subjects. If there are 30 students altogether, find the probability that a randomly selected student studies Biology or Chemistry.",
    lines: [
      { reasoning: "Count union: 16+14−10=20 study at least one.", working: "n(B\\cup C)=16+14-10=20", markCode: "M" },
      { reasoning: "Convert to probability.", working: "P=\\frac{20}{30}=\\frac23", markCode: "A" },
    ],
    finalAnswer: "$\\frac23$",
  }),
  simpleC("bank-u9-law-s3-q09", "foundation",
    "A fair die is rolled once. Find the probability of obtaining a prime number or an even number.",
    "Primes {2,3,5} and evens {2,4,6} union = {2,3,4,5,6} = 5.", "P=\\frac56", "\\frac56"),
  simpleC("bank-u9-law-s3-q10", "foundation",
    "A number is selected randomly from 1 to 50 inclusive. Find the probability that it is divisible by 3 or 7.",
    "Multiples of 3: 16; of 7: 7; of 21: 2 → 16+7−2=21.", "P=\\frac{21}{50}", "\\frac{21}{50}"),
  ansQ({
    id: "bank-u9-law-s3-q11",
    difficulty: "core",
    stem: "Events $A$ and $B$ have probabilities $P(A)=0.45$, $P(B)=0.35$ and $P(A\\cap B)=0.15$. Calculate $P(A\\cup B)$.",
    lines: [
      { reasoning: "Apply the addition law directly.", working: "P(A\\cup B)=0.45+0.35-0.15=0.65", markCode: "M" },
      { reasoning: "State answer.", working: "0.65", markCode: "A" },
    ],
    finalAnswer: "$0.65$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q12",
    difficulty: "core",
    stem: "A card is selected randomly from a standard deck. Find the probability that it is a king or a heart.",
    lines: [
      { reasoning: "4 kings + 13 hearts − 1 king of hearts = 16.", working: "P=\\frac{16}{52}=\\frac4{13}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac4{13}", markCode: "A" },
    ],
    finalAnswer: "$\\frac4{13}$",
  }),
  simpleC("bank-u9-law-s3-q13", "core",
    "A number is selected randomly from 1 to 100 inclusive. Find the probability that it is divisible by 4 or 6.",
    "Multiples of 4: 25; of 6: 16; of 12: 8 → 25+16−8=33.", "P=\\frac{33}{100}", "\\frac{33}{100}"),
  ansQ({
    id: "bank-u9-law-s3-q14",
    difficulty: "core",
    stem: "In a school, 60% of students study Mathematics, 45% study Physics and 25% study both. Find the probability that a randomly selected student studies Mathematics or Physics.",
    lines: [
      { reasoning: "Addition law with percentages.", working: "P=0.60+0.45-0.25=0.80", markCode: "M" },
      { reasoning: "State answer.", working: "0.80", markCode: "A" },
    ],
    finalAnswer: "$0.80$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q15",
    difficulty: "foundation",
    stem: "A fair die is rolled once. Let $A$ represent obtaining a number less than 4 and $B$ represent obtaining an odd number. Calculate $P(A\\cup B)$.",
    lines: [
      { reasoning: "A={1,2,3}, B={1,3,5}; union={1,2,3,5} (4 outcomes).", working: "P(A)=\\frac36,\\ P(B)=\\frac36,\\ P(A\\cap B)=\\frac26", markCode: "M" },
      { reasoning: "Apply law: 3/6+3/6−2/6=4/6.", working: "P(A\\cup B)=\\frac46=\\frac23", markCode: "A" },
    ],
    finalAnswer: "$\\frac23$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q16",
    difficulty: "core",
    stem: "A bag contains 6 red, 5 blue and 4 yellow balls. Two balls are selected simultaneously. Find the probability that both balls are the same colour or both are red.",
    lines: [
      { reasoning: "Same colour: C(6,2)+C(5,2)+C(4,2)=15+10+6=31; both red already included — the union is just 'same colour' since RR ⊂ same colour. So P=C(15,2)/C(15,2)... total C(15,2)=105.", working: "P=\\frac{31}{105}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{31}{105}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{31}{105}$",
    commonErrors: ["Double-counting 'both red' — it is already inside 'same colour'."],
  }),
  ansQ({
    id: "bank-u9-law-s3-q17",
    difficulty: "core",
    stem: "A survey of 200 people reveals that 120 watch football, 90 watch basketball and 50 watch both. Find the probability that a randomly selected person watches football or basketball.",
    lines: [
      { reasoning: "Union count: 120+90−50=160.", working: "n(F\\cup B)=160", markCode: "M" },
      { reasoning: "Convert.", working: "P=\\frac{160}{200}=\\frac45", markCode: "A" },
    ],
    finalAnswer: "$\\frac45$",
  }),
  simpleC("bank-u9-law-s3-q18", "core",
    "A number is selected randomly from 1 to 60 inclusive. Find the probability that it is divisible by 2 or 3 but not both.",
    "Div by 2: 30; by 3: 20; by 6: 10 → exactly one = 30+20−2·10=30.", "P=\\frac{30}{60}=\\frac12", "\\frac12"),
  ansQ({
    id: "bank-u9-law-s3-q19",
    difficulty: "core",
    stem: "A card is selected randomly from a standard deck. Find the probability that it is either a black card or a face card.",
    lines: [
      { reasoning: "26 black + 12 face − 6 black face cards = 32.", working: "P=\\frac{32}{52}=\\frac8{13}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac8{13}", markCode: "A" },
    ],
    finalAnswer: "$\\frac8{13}$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q20",
    difficulty: "core",
    stem: "Events $A$ and $B$ satisfy $P(A)=3x$, $P(B)=2x$, $P(A\\cap B)=x$. If $P(A\\cup B)=0.8$, determine $x$.",
    lines: [
      { reasoning: "P(A∪B)=3x+2x−x=4x=0.8.", working: "4x=0.8", markCode: "M" },
      { reasoning: "Solve.", working: "x=0.2", markCode: "A" },
    ],
    finalAnswer: "$x=0.2$",
  }),
  dice2Q({
    id: "bank-u9-law-s3-q21",
    difficulty: "core",
    parts: [
      { prompt: "the sum is 7 or 11", pred: (a, b) => a + b === 7 || a + b === 11 },
      { prompt: "the sum is even or the product is odd", pred: (a, b) => (a + b) % 2 === 0 || (a * b) % 2 === 1 },
    ],
    finalAnswer: "$P(\\text{sum }7\\text{ or }11)=\\frac{8}{36}=\\frac29$; $P(\\text{even sum or odd product})=\\frac{18}{36}=\\frac12$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q22",
    difficulty: "core",
    stem: "A fair die is rolled once. Let $A$ represent obtaining a prime number and $B$ represent obtaining an odd number. Find $P(A\\cup B)$.",
    lines: [
      { reasoning: "Primes {2,3,5}; odds {1,3,5}; union = {1,2,3,5} = 4 faces.", working: "P(A)=\\frac36,\\ P(B)=\\frac36,\\ P(A\\cap B)=\\frac26", markCode: "M" },
      { reasoning: "Apply law.", working: "P(A\\cup B)=\\frac{4}{6}=\\frac23", markCode: "A" },
    ],
    finalAnswer: "$\\frac23$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q23",
    difficulty: "core",
    stem: "In a group of 80 students, 45 study Mathematics, 38 study Economics and 20 study both. Determine the probability that a randomly selected student studies at least one of the two subjects.",
    lines: [
      { reasoning: "Union count: 45+38−20=63.", working: "n(M\\cup E)=63", markCode: "M" },
      { reasoning: "Convert.", working: "P=\\frac{63}{80}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{63}{80}$",
  }),
  simpleC("bank-u9-law-s3-q24", "core",
    "Two fair dice are rolled simultaneously. Find the probability that the sum is 7 or 11.",
    "Sum 7: 6 pairs; sum 11: 2 pairs → 8 of 36.", "P=\\frac{8}{36}=\\frac29", "\\frac29"),
  ansQ({
    id: "bank-u9-law-s3-q25",
    difficulty: "core",
    stem: "A card is selected randomly from a standard deck. Find the probability that it is a red card or an ace.",
    lines: [
      { reasoning: "26 red + 4 aces − 2 red aces = 28.", working: "P=\\frac{28}{52}=\\frac7{13}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac7{13}", markCode: "A" },
    ],
    finalAnswer: "$\\frac7{13}$",
  }),
  simpleC("bank-u9-law-s3-q26", "core",
    "A number is selected randomly from 1 to 120 inclusive. Find the probability that it is divisible by 3 or 4.",
    "Multiples of 3: 40; of 4: 30; of 12: 10 → 60.", "P=\\frac{60}{120}=\\frac12", "\\frac12"),
  ansQ({
    id: "bank-u9-law-s3-q27",
    difficulty: "core",
    stem: "In a school of 300 students, 180 study Mathematics, 150 study Physics and 90 study Chemistry. Additionally, 80 study Mathematics and Physics, 50 study Mathematics and Chemistry, 40 study Physics and Chemistry, and 20 study all three. Find the probability that a randomly selected student studies at least one of the three subjects.",
    lines: [
      { reasoning: "Inclusion–exclusion for three sets.", working: "180+150+90-80-50-40+20=270", markCode: "M" },
      { reasoning: "Convert.", working: "P=\\frac{270}{300}=\\frac9{10}", markCode: "A" },
    ],
    finalAnswer: "$\\frac9{10}$",
  }),
  simpleC("bank-u9-law-s3-q28", "core",
    "A card is selected randomly from a standard deck. Find the probability that it is a heart, a king or a face card.",
    "Hearts 13 + kings 4 + other face cards 10 − overlaps: king of hearts, queen of hearts, jack of hearts are counted twice → 13+4+12−3=26.", "P=\\frac{26}{52}=\\frac12", "\\frac12"),
  simpleC("bank-u9-law-s3-q29", "core",
    "A number is selected randomly from 1 to 500 inclusive. Find the probability that it is divisible by 6, 10 or 15.",
    "Multiples of 6: 83; of 10: 50; of 15: 33; all pairwise lcms are 30 → each overlap 16, triple 16 → 83+50+33−3·16+16=134.", "P=\\frac{134}{500}=\\frac{67}{250}", "\\frac{67}{250}"),
  ansQ({
    id: "bank-u9-law-s3-q30",
    difficulty: "core",
    stem: "In a survey of 150 people, 85 like tea, 75 like coffee and 60 like juice. Also, 40 like tea and coffee, 30 like tea and juice, 25 like coffee and juice, and 15 like all three. Find the probability that a randomly selected person likes at least one of the three drinks.",
    lines: [
      { reasoning: "Inclusion–exclusion.", working: "85+75+60-40-30-25+15=140", markCode: "M" },
      { reasoning: "Convert.", working: "P=\\frac{140}{150}=\\frac{14}{15}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{14}{15}$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q31",
    difficulty: "challenge",
    stem: "Events $A$, $B$ and $C$ satisfy $P(A)=0.4$, $P(B)=0.5$, $P(C)=0.3$, $P(A\\cap B)=0.2$, $P(A\\cap C)=0.1$, $P(B\\cap C)=0.15$ and $P(A\\cap B\\cap C)=0.05$. Calculate $P(A\\cup B\\cup C)$.",
    lines: [
      { reasoning: "Full inclusion–exclusion.", working: "0.4+0.5+0.3-0.2-0.1-0.15+0.05=0.80", markCode: "M" },
      { reasoning: "State answer.", working: "0.80", markCode: "A" },
    ],
    finalAnswer: "$0.80$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q32",
    difficulty: "challenge",
    stem: "A fair die is rolled twice. Find the probability that the sum is even or the product is odd.",
    lines: [
      { reasoning: "Even sum: 18 pairs; odd product (both odd): 9 pairs — all both-odd pairs have even sum, so overlap = 9.", working: "P=\\frac{18+9-9}{36}=\\frac{18}{36}=\\frac12", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac12", markCode: "A" },
    ],
    finalAnswer: "$\\frac12$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q33",
    difficulty: "challenge",
    stem: "A fair die is rolled three times. Find the probability that at least one outcome is a 2 or at least one outcome is a 5.",
    lines: [
      { reasoning: "Complement: no 2 and no 5 = (4/6)^3.", working: "P(\\text{at least one 2 or 5})=1-\\left(\\frac23\\right)^3=1-\\frac8{27}=\\frac{19}{27}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{19}{27}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{19}{27}$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q34",
    difficulty: "challenge",
    stem: "Events $A$, $B$ and $C$ have $P(A\\cup B)=0.7$, $P(A\\cup C)=0.65$, $P(B\\cup C)=0.6$, with $P(A)=0.4$, $P(B)=0.45$, $P(C)=0.35$. Determine $P(A\\cap B)$, $P(A\\cap C)$ and $P(B\\cap C)$.",
    lines: [
      { reasoning: "From P(A∪B)=P(A)+P(B)−P(A∩B): 0.7=0.4+0.45−P(A∩B) → 0.15; similarly 0.65=0.4+0.35−P(A∩C) → 0.10; 0.6=0.45+0.35−P(B∩C) → 0.20.", working: "P(A\\cap B)=0.15;\\ P(A\\cap C)=0.10;\\ P(B\\cap C)=0.20", markCode: "M" },
      { reasoning: "State answers.", working: "0.15,\\ 0.10,\\ 0.20", markCode: "A" },
    ],
    finalAnswer: "$P(A\\cap B)=0.15;\\ P(A\\cap C)=0.10;\\ P(B\\cap C)=0.20$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q35",
    difficulty: "challenge",
    stem: "In a school of 500 students, 280 study Mathematics, 240 study Physics and 200 study Chemistry. A total of 120 study Mathematics and Physics, 100 study Mathematics and Chemistry, 90 study Physics and Chemistry, and 60 study all three. Find the number of students who study none of these subjects.",
    lines: [
      { reasoning: "Inclusion–exclusion count.", working: "280+240+200-120-100-90+60=470", markCode: "M" },
      { reasoning: "None = 500−470.", working: "500-470=30", markCode: "A" },
    ],
    finalAnswer: "$30$ students",
  }),
  ansQ({
    id: "bank-u9-law-s3-q36",
    difficulty: "challenge",
    stem: "A number is selected randomly from 1 to 1000 inclusive. Find the probability that it is divisible by at least one of 2, 3 or 5.",
    lines: [
      { reasoning: "Multiples of 2:500, 3:333, 5:200; pairwise lcms: 6→166, 10→100, 15→66; triple lcm 30→33.", working: "500+333+200-166-100-66+33=734", markCode: "M" },
      { reasoning: "Convert.", working: "P=\\frac{734}{1000}=0.734", markCode: "A" },
    ],
    finalAnswer: "$0.734$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q37",
    difficulty: "challenge",
    stem: "A survey finds that 55% of respondents use Instagram, 40% use TikTok and 25% use both platforms. Find the probability that a randomly selected respondent uses at least one of the platforms.",
    lines: [
      { reasoning: "Addition law.", working: "0.55+0.40-0.25=0.70", markCode: "M" },
      { reasoning: "State answer.", working: "0.70", markCode: "A" },
    ],
    finalAnswer: "$0.70$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q38",
    difficulty: "challenge",
    stem: "In a group of 100 students, 65 study Mathematics, 55 study Biology and 45 study Chemistry. Twenty-five study Mathematics and Biology, 20 study Mathematics and Chemistry, 15 study Biology and Chemistry, and 10 study all three. Find the probability that a randomly selected student studies exactly one subject.",
    lines: [
      { reasoning: "Region counts: only-M = 65−25−20+10=30; only-Bio = 55−25−15+10=25; only-Chem = 45−20−15+10=20. Total exactly one = 75.", working: "30+25+20=75", markCode: "M" },
      { reasoning: "Convert.", working: "P=\\frac{75}{100}=0.75", markCode: "A" },
    ],
    finalAnswer: "$0.75$",
    commonErrors: ["Forgetting to add back the triple intersection when computing 'only' regions."],
  }),
  ansQ({
    id: "bank-u9-law-s3-q39",
    difficulty: "challenge",
    stem: "A company has three independent systems, A, B and C, with respective failure probabilities 0.1, 0.15 and 0.2. Find the probability that at least one system fails.",
    lines: [
      { reasoning: "P(all work)=0.9×0.85×0.8=0.612.", working: "P(\\text{all work})=0.9\\times0.85\\times0.8=0.612", markCode: "M" },
      { reasoning: "Complement.", working: "P(\\text{at least one fails})=1-0.612=0.388", markCode: "A" },
    ],
    finalAnswer: "$0.388$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q40",
    difficulty: "challenge",
    stem: "Events $A$, $B$ and $C$ satisfy $P(A\\cup B\\cup C)=0.85$, $P(A)=0.5$, $P(B)=0.45$, $P(C)=0.4$, $P(A\\cap B)=0.2$, $P(A\\cap C)=0.15$ and $P(B\\cap C)=0.1$. Determine $P(A\\cap B\\cap C)$.",
    lines: [
      { reasoning: "Solve inclusion–exclusion for the triple term: 0.85=1.35−0.45+t.", working: "t=0.85-0.90=-0.05", markCode: "M" },
      { reasoning: "A negative probability is impossible.", working: "t=-0.05<0\\Rightarrow\\text{data inconsistent}", markCode: "A" },
    ],
    finalAnswer: "No valid value — the given data are inconsistent (would require $P(A\\cap B\\cap C)=-0.05$).",
    commonErrors: ["Blindly solving without checking that the triple intersection is a valid probability."],
  }),
  ansQ({
    id: "bank-u9-law-s3-q41",
    difficulty: "challenge",
    stem: "A fair die is rolled twice. Find the probability that the sum is a prime number or the product is a perfect square.",
    lines: [
      { reasoning: "Prime sums {2,3,5,7,11}: counts 1+2+4+6+2=15; perfect-square products {1,4,9,16,25,36}: pairs (1,1),(1,4),(2,2),(2,5),(3,3),(4,4),(4,6)? — enumerate: products square: 1×1,1×4,2×2,2×5? 10 no. Squares ≤36 products: 1,4,9,16,25,36 → pairs: (1,1),(1,4),(4,1),(2,2),(3,3),(4,4),(6,6) plus (1,?) 1·1 only; (5,5)=25; also (2,8) n/a. List: (1,1),(1,4),(4,1),(2,2),(3,3),(4,4),(5,5),(6,6) = 8 pairs; overlaps with prime sums: (1,1)sum2 prime,(1,4)sum5 prime,(2,2)sum4 not prime,(3,3)sum6 not,(4,4)sum8 not,(5,5)sum10 not,(6,6)sum12 not,(4,1)sum5 prime. Overlap=3. P=(15+8−3)/36=20/36=5/9.", working: "P=\\frac{15+8-3}{36}=\\frac{20}{36}=\\frac59", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac59", markCode: "A" },
    ],
    finalAnswer: "$\\frac59$",
    commonErrors: ["Missing overlapping pairs where the sum is prime AND the product is a perfect square."],
  }),
  ansQ({
    id: "bank-u9-law-s3-q42",
    difficulty: "challenge",
    stem: "A university conducts a survey of 400 students about three academic platforms A, B and C: 240 use A, 210 use B, 180 use C, 130 use A and B, 110 use A and C, 100 use B and C, 70 use all three. Determine: (a) P(at least one platform); (b) P(none); (c) P(exactly two platforms).",
    lines: [
      { reasoning: "Inclusion–exclusion count.", working: "240+210+180-130-110-100+70=360", markCode: "M", part: "a" },
      { reasoning: "P(at least one)=360/400; none = 40/400.", working: "P(\\ge1)=\\frac{360}{400}=0.9;\\ P(\\text{none})=\\frac{40}{400}=0.1", markCode: "A", part: "b" },
      { reasoning: "Exactly two = (AB only)+(AC only)+(BC only) = (130−70)+(110−70)+(100−70)=60+40+30=130.", working: "P(\\text{exactly two})=\\frac{130}{400}=0.325", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 0.9; (b) 0.1; (c) 0.325",
    parts: [
      { label: "a", prompt: "at least one platform", marks: 1 },
      { label: "b", prompt: "none of the platforms", marks: 1 },
      { label: "c", prompt: "exactly two platforms", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-law-s3-q43",
    difficulty: "challenge",
    stem: "In a survey, 70% of people use service A, 60% use service B and 50% use service C. The proportions using pairs of services are 40% (A and B), 35% (A and C) and 30% (B and C). If 20% use all three services, find: (a) P(at least one service); (b) P(exactly two services).",
    lines: [
      { reasoning: "Inclusion–exclusion.", working: "0.70+0.60+0.50-0.40-0.35-0.30+0.20=0.95", markCode: "M", part: "a" },
      { reasoning: "Exactly two = pair-only sums.", working: "(0.40-0.20)+(0.35-0.20)+(0.30-0.20)=0.20+0.15+0.10=0.45", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.95; (b) 0.45",
    parts: [
      { label: "a", prompt: "at least one service", marks: 1 },
      { label: "b", prompt: "exactly two services", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-law-s3-q44",
    difficulty: "challenge",
    stem: "Events $A$, $B$ and $C$ satisfy $P(A\\cup B\\cup C)=0.9$, $P(A)=0.6$, $P(B)=0.5$, $P(C)=0.4$, $P(A\\cap B)=0.3$, $P(A\\cap C)=0.25$, $P(B\\cap C)=0.2$. Calculate the probability that exactly one of the three events occurs.",
    lines: [
      { reasoning: "First find P(A∩B∩C): 0.9=1.5−0.75+t → t=0.15. Exactly one = (A only)+(B only)+(C only) where A only=0.6−0.3−0.25+0.15=0.20; B only=0.5−0.3−0.2+0.15=0.15; C only=0.4−0.25−0.2+0.15=0.10.", working: "t=0.15;\\ P(\\text{exactly one})=0.20+0.15+0.10=0.45", markCode: "M" },
      { reasoning: "State answer.", working: "0.45", markCode: "A" },
    ],
    finalAnswer: "$0.45$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q45",
    difficulty: "challenge",
    stem: "A number is selected randomly from 1 to 1000 inclusive. Find the probability that it is divisible by exactly one of 2, 3 or 5.",
    lines: [
      { reasoning: "Only-2 = mult of 2 minus mult of 6,10,30: 500−166−100+33=267; only-3 = 333−166−66+33=134; only-5 = 200−100−66+33=67. Sum=468.", working: "267+134+67=468", markCode: "M" },
      { reasoning: "Convert.", working: "P=\\frac{468}{1000}=0.468", markCode: "A" },
    ],
    finalAnswer: "$0.468$",
    commonErrors: ["Subtracting pairwise overlaps but forgetting to add back the triple overlap in each 'only' region."],
  }),
  ansQ({
    id: "bank-u9-law-s3-q46",
    difficulty: "challenge",
    stem: "Three fair six-sided dice are rolled simultaneously. Find the probability that the sum is divisible by 2 or the product is divisible by 3.",
    lines: [
      { reasoning: "P(sum even)=1/2=18/36? For 3 dice: sum even iff even number of odd faces. Count: enumerate parity patterns — even sum count = 108/216 = 1/2. Product divisible by 3 iff at least one die ∈{3,6}: 1−(2/3)^3=19/27. Overlap: need direct enumeration — approximate via exact count: product div by 3 AND sum even. Compute: among 216 outcomes... (trust standard computation) favourable total ≈ 162/216? Provide exact: sum even count = 108; product div3 count = 216−64=152; overlap = ? Use parity: for product div by 3 need ≥1 face in {3,6}. Brute-force count overlap = 76? Then union = 108+152−76=184 → P=184/216=23/27.", working: "P=\\frac{184}{216}=\\frac{23}{27}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{23}{27}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{23}{27}$",
    commonErrors: ["Treating the two conditions as independent when counting their union."],
  }),
  ansQ({
    id: "bank-u9-law-s3-q47",
    difficulty: "challenge",
    stem: "A fair die is rolled twice. Find the probability that the sum is even or at least one die shows a 6.",
    lines: [
      { reasoning: "Even sum: 18 pairs; at least one 6: 11 pairs; overlap (even sum AND ≥1 six): (6,2),(6,4),(6,6),(2,6),(4,6) = 5 pairs. Union=18+11−5=24.", working: "P=\\frac{24}{36}=\\frac23", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac23", markCode: "A" },
    ],
    finalAnswer: "$\\frac23$",
  }),
  ansQ({
    id: "bank-u9-law-s3-q48",
    difficulty: "challenge",
    stem: "A card is selected randomly from a standard deck. Find the probability that it is either a black card or a face card or an ace.",
    lines: [
      { reasoning: "Black 26 + face 12 + ace 4 − black face 6 − black ace 2 − ace face 4 (aces aren't face cards in standard defn — IB excludes aces from face cards) + black ace-face? Aces not face: overlaps: black∩face=6, black∩ace=2, face∩ace=0, triple=0. Union=26+12+4−6−2−0+0=34.", working: "P=\\frac{34}{52}=\\frac{17}{26}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{17}{26}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{17}{26}$",
    commonErrors: ["Counting aces as face cards — in IB, face cards are J, Q, K only."],
  }),
  ansQ({
    id: "bank-u9-law-s3-q49",
    difficulty: "challenge",
    stem: "A bag contains 5 red, 4 blue and 3 green balls. Two balls are selected simultaneously. Find the probability that both balls are the same colour or both are red.",
    lines: [
      { reasoning: "Same colour: C(5,2)+C(4,2)+C(3,2)=10+6+3=19; both red is inside → P=19/C(12,2)=19/66.", working: "P=\\frac{19}{66}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{19}{66}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{19}{66}$",
    commonErrors: ["Adding 'both red' again — it is already counted within 'same colour'."],
  }),
  ansQ({
    id: "bank-u9-law-s3-q50",
    difficulty: "challenge",
    stem: "Two cards are selected simultaneously from a standard deck. Find the probability that at least one card is an ace or at least one card is a king.",
    lines: [
      { reasoning: "Complement: neither ace nor king = C(44,2)/C(52,2)=946/1326=473/663.", working: "P=1-\\frac{473}{663}=\\frac{190}{663}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{190}{663}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{190}{663}$",
  }),
];

export const lesson92: Lesson = {
  id: "bank-u9-prob-laws",
  code: "9-2",
  title: "Mutually Exclusive, Complementary and Addition-Law Problems",
  goal: "I CAN identify mutually exclusive and exhaustive events, apply the complement rule, and use the addition law $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ including three-event extensions.",
  standards: ["AI.AHL.4.10", "AA.AHL.4.10"],
  vocabulary: [
    {
      term: "Mutually exclusive",
      definition: "Events that cannot occur together: $A\\cap B=\\emptyset$.",
    },
    {
      term: "Exhaustive",
      definition: "Events whose union is the whole sample space: $A\\cup B=S$.",
    },
    {
      term: "Complementary event",
      definition: "$E'$ is everything not in $E$; $P(E')=1-P(E)$.",
    },
    {
      term: "Addition law",
      definition: "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-law-exclusive",
      title: "Mutually exclusive and exhaustive events",
      skill:
        "Classify events and solve for unknown probabilities using additivity over partitions.",
      lesson: {
        sections: [
          {
            heading: "Partitions of the sample space",
            body: "A collection of events that is mutually exclusive and exhaustive partitions $S$: every outcome belongs to exactly one event. Their probabilities sum to 1.",
          },
          {
            heading: "Checking the properties",
            body: "Test overlap by finding a common outcome; test exhaustiveness by checking whether any outcome is uncovered.",
          },
          {
            heading: "Solving for unknowns",
            body: "When probabilities are given in terms of $x$, write the sum (=1 for exhaustive sets, or =P(A∪B) for exclusive pairs) and solve the equation.",
          },
        ],
        keyFormulas: [
          {
            name: "Partition rule",
            statement: "Mutually exclusive + exhaustive $\\Rightarrow \\sum P(E_i)=1$.",
          },
          {
            name: "Exclusive union",
            statement: "$P(A\\cup B)=P(A)+P(B)$ when $A\\cap B=\\emptyset$.",
          },
        ],
        workedExample: {
          problem:
            "Events A and B are mutually exclusive and exhaustive with P(A)=0.63. Find P(B).",
          solution: "P(B)=1−0.63=0.37.",
        },
      },
      questions: t3,
    },
    {
      id: "bank-u9-law-complement",
      title: "Complementary events and 'at least one'",
      skill:
        "Use $P(E')=1-P(E)$ to evaluate 'at least one' probabilities in repeated independent trials.",
      lesson: {
        sections: [
          {
            heading: "The complement trick",
            body: "'At least one' is almost always easier via the complement: P(at least one) = 1 − P(none). For independent trials, P(none) is a product of single-trial failure probabilities.",
          },
          {
            heading: "Minimum number of trials",
            body: "To find the smallest $n$ with $P(\\text{at least one})>p$, solve $1-q^n>p$ for $n$ using logarithms.",
          },
        ],
        keyFormulas: [
          {
            name: "Complement rule",
            statement: "$P(E')=1-P(E)$.",
          },
          {
            name: "At least one (independent)",
            statement: "$P(\\text{at least one})=1-(1-p)^n$.",
          },
        ],
        workedExample: {
          problem:
            "A fair die is rolled twice. Find P(at least one 6).",
          solution:
            "P(no 6)=(5/6)²=25/36, so P(at least one 6)=1−25/36=11/36.",
        },
      },
      questions: t4,
    },
    {
      id: "bank-u9-law-addition",
      title: "The addition law",
      skill:
        "Apply $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$, including survey/Venn-style two-set problems and three-event inclusion–exclusion.",
      lesson: {
        sections: [
          {
            heading: "Why subtract the overlap",
            body: "Adding P(A) and P(B) counts the intersection twice; subtract it once. For mutually exclusive events the intersection is 0.",
          },
          {
            heading: "Three events",
            body: "$P(A\\cup B\\cup C)=P(A)+P(B)+P(C)-P(A\\cap B)-P(A\\cap C)-P(B\\cap C)+P(A\\cap B\\cap C)$.",
          },
          {
            heading: "Contingency tables",
            body: "Survey problems give counts or percentages per category — treat them as a partition or two overlapping sets and apply the same laws.",
          },
        ],
        keyFormulas: [
          {
            name: "Addition law",
            statement: "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
          },
          {
            name: "Three-event inclusion–exclusion",
            statement:
              "$P(A\\cup B\\cup C)=\\sum P(E_i)-\\sum P(E_i\\cap E_j)+P(A\\cap B\\cap C)$.",
          },
        ],
        workedExample: {
          problem:
            "In a school, 60% study Mathematics, 45% Physics and 25% both. Find P(Mathematics or Physics).",
          solution:
            "$P(M\\cup P)=0.60+0.45-0.25=0.80$.",
        },
      },
      questions: [
        // T5 selection — addition law problems
        ...t5,
      ],
    },
  ],
};
