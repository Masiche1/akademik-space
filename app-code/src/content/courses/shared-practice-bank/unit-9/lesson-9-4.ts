import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pq, pst } from "./problib.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);
const R = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "R", 1, part);

function calc(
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

/* ================= T9: Venn diagrams ================= */

const t9: Question[] = [
  ansQ({
    id: "bank-u9-venn-s1-q01",
    difficulty: "foundation",
    stem: "In a class of 30 students, 18 study Mathematics, 12 study Physics, and 5 study both subjects. Find the probability that a randomly selected student studies: (a) Mathematics only; (b) Physics only; (c) at least one of the two subjects; (d) neither subject.",
    lines: [
      { reasoning: "M only=18−5=13 of 30.", working: "\\frac{13}{30}", markCode: "M", part: "a" },
      { reasoning: "P only=12−5=7 of 30.", working: "\\frac7{30}", markCode: "A", part: "b" },
      { reasoning: "At least one = 13+7+5=25 of 30.", working: "\\frac{25}{30}=\\frac56", markCode: "A", part: "c" },
      { reasoning: "Neither = 30−25=5 of 30.", working: "\\frac5{30}=\\frac16", markCode: "A", part: "d" },
    ],
    finalAnswer: "(a) 13/30; (b) 7/30; (c) 5/6; (d) 1/6",
    parts: [
      { label: "a", prompt: "Mathematics only", marks: 1 },
      { label: "b", prompt: "Physics only", marks: 1 },
      { label: "c", prompt: "at least one subject", marks: 1 },
      { label: "d", prompt: "neither subject", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s1-q02",
    difficulty: "foundation",
    stem: "Let $A$ and $B$ be two events such that $P(A)=0.6$, $P(B)=0.4$, and $P(A\\cap B)=0.2$. Find: (a) $P(A\\cap B')$; (b) $P(A'\\cap B)$; (c) $P(A'\\cap B')$; (d) $P(A\\cup B)$.",
    lines: [
      { reasoning: "P(A∩B')=0.6−0.2.", working: "0.4", markCode: "M", part: "a" },
      { reasoning: "P(A'∩B)=0.4−0.2.", working: "0.2", markCode: "A", part: "b" },
      { reasoning: "P(A'∩B')=1−P(A∪B)=1−0.8.", working: "0.2", markCode: "A", part: "c" },
      { reasoning: "P(A∪B)=0.6+0.4−0.2.", working: "0.8", markCode: "A", part: "d" },
    ],
    finalAnswer: "(a) 0.4; (b) 0.2; (c) 0.2; (d) 0.8",
    parts: [
      { label: "a", prompt: "P(A∩B')", marks: 1 },
      { label: "b", prompt: "P(A'∩B)", marks: 1 },
      { label: "c", prompt: "P(A'∩B')", marks: 1 },
      { label: "d", prompt: "P(A∪B)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s1-q03",
    difficulty: "foundation",
    stem: "In a group of 40 students, 25 play football, 16 play basketball, and 9 play both. Find the number who play: (a) football only; (b) basketball only; (c) at least one sport; (d) neither sport.",
    lines: [
      { reasoning: "F only=25−9.", working: "16", markCode: "M", part: "a" },
      { reasoning: "B only=16−9.", working: "7", markCode: "A", part: "b" },
      { reasoning: "At least one=25+16−9.", working: "32", markCode: "A", part: "c" },
      { reasoning: "Neither=40−32.", working: "8", markCode: "A", part: "d" },
    ],
    finalAnswer: "(a) 16; (b) 7; (c) 32; (d) 8",
    parts: [
      { label: "a", prompt: "football only", marks: 1 },
      { label: "b", prompt: "basketball only", marks: 1 },
      { label: "c", prompt: "at least one sport", marks: 1 },
      { label: "d", prompt: "neither sport", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s1-q04",
    difficulty: "foundation",
    stem: "Given $P(A)=0.7$, $P(B)=0.5$, and $P(A\\cup B)=0.9$, calculate $P(A\\cap B)$.",
    lines: [
      { reasoning: "Rearrange addition law.", working: "P(A\\cap B)=0.7+0.5-0.9=0.3", markCode: "M" },
      { reasoning: "State answer.", working: "0.3", markCode: "A" },
    ],
    finalAnswer: "$0.3$",
  }),
  ansQ({
    id: "bank-u9-venn-s1-q05",
    difficulty: "foundation",
    stem: "A survey of 50 people shows that 32 like tea, 28 like coffee, and 15 like both. Find the probability that a randomly selected person: (a) likes tea only; (b) likes coffee only; (c) likes neither drink.",
    lines: [
      { reasoning: "Tea only=32−15.", working: "\\frac{17}{50}", markCode: "M", part: "a" },
      { reasoning: "Coffee only=28−15.", working: "\\frac{13}{50}", markCode: "A", part: "b" },
      { reasoning: "Neither=50−(17+13+15)=5.", working: "\\frac5{50}=\\frac1{10}", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 17/50; (b) 13/50; (c) 1/10",
    parts: [
      { label: "a", prompt: "tea only", marks: 1 },
      { label: "b", prompt: "coffee only", marks: 1 },
      { label: "c", prompt: "neither", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s1-q06",
    difficulty: "core",
    stem: "In a Venn diagram, $P(A\\cap B)=0.15$, $P(A\\cap B')=0.25$, $P(A'\\cap B)=0.35$. Find: (a) $P(A)$; (b) $P(B)$; (c) $P(A\\cup B)$; (d) $P(A'\\cap B')$.",
    lines: [
      { reasoning: "P(A)=P(A∩B)+P(A∩B')=0.15+0.25.", working: "0.4", markCode: "M", part: "a" },
      { reasoning: "P(B)=P(A∩B)+P(A'∩B)=0.15+0.35.", working: "0.5", markCode: "A", part: "b" },
      { reasoning: "P(A∪B)=0.15+0.25+0.35.", working: "0.75", markCode: "A", part: "c" },
      { reasoning: "P(A'∩B')=1−0.75.", working: "0.25", markCode: "A", part: "d" },
    ],
    finalAnswer: "(a) 0.4; (b) 0.5; (c) 0.75; (d) 0.25",
    parts: [
      { label: "a", prompt: "P(A)", marks: 1 },
      { label: "b", prompt: "P(B)", marks: 1 },
      { label: "c", prompt: "P(A∪B)", marks: 1 },
      { label: "d", prompt: "P(A'∩B')", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s1-q07",
    difficulty: "core",
    stem: "Given $P(A)=0.45$, $P(B)=0.55$, and $P(A\\cap B)=0.3$, find the probability that exactly one of $A$ or $B$ occurs.",
    lines: [
      { reasoning: "Exactly one = P(A)+P(B)−2P(A∩B).", working: "0.45+0.55-0.6=0.4", markCode: "M" },
      { reasoning: "State answer.", working: "0.4", markCode: "A" },
    ],
    finalAnswer: "$0.4$",
  }),
  calc("bank-u9-venn-s1-q08", "core",
    "A school has 100 students. 60 study Biology, 45 study Chemistry, and 25 study both. Find the probability that a student selected at random studies neither subject.",
    "Neither = 100−(60+45−25)=20.",
    "\\frac{20}{100}=0.2", "0.2"),
  ansQ({
    id: "bank-u9-venn-s1-q09",
    difficulty: "core",
    stem: "Given $P(A\\cup B)=0.8$, $P(A)=0.5$, and $P(A\\cap B)=0.2$, calculate $P(B)$.",
    lines: [
      { reasoning: "P(B)=P(A∪B)−P(A)+P(A∩B).", working: "0.8-0.5+0.2=0.5", markCode: "M" },
      { reasoning: "State answer.", working: "0.5", markCode: "A" },
    ],
    finalAnswer: "$0.5$",
  }),
  ansQ({
    id: "bank-u9-venn-s1-q10",
    difficulty: "core",
    stem: "Two events $A$ and $B$ have probabilities $0.3$ and $0.6$, respectively. If they are mutually exclusive, find: (a) $P(A\\cup B)$; (b) $P(A'\\cap B')$.",
    lines: [
      { reasoning: "(a) exclusive ⇒ add.", working: "0.9", markCode: "M", part: "a" },
      { reasoning: "(b) complement of union.", working: "0.1", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.9; (b) 0.1",
    parts: [
      { label: "a", prompt: "P(A∪B)", marks: 1 },
      { label: "b", prompt: "P(A'∩B')", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s2-q11",
    difficulty: "core",
    stem: "In a survey of 80 students, 42 study French, 35 study German, and 18 study both. Determine the number of students who study: (a) French only; (b) German only; (c) neither language.",
    lines: [
      { reasoning: "F only=42−18.", working: "24", markCode: "M", part: "a" },
      { reasoning: "G only=35−18.", working: "17", markCode: "A", part: "b" },
      { reasoning: "Neither=80−(24+17+18)=80−59.", working: "21", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 24; (b) 17; (c) 21",
    parts: [
      { label: "a", prompt: "French only", marks: 1 },
      { label: "b", prompt: "German only", marks: 1 },
      { label: "c", prompt: "neither", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s2-q12",
    difficulty: "core",
    stem: "In a group of 120 people, 65 own a laptop, 58 own a tablet, and 30 own both. Calculate the probability that a randomly selected person owns: (a) a laptop only; (b) a tablet only; (c) neither device.",
    lines: [
      { reasoning: "Laptop only=65−30 → P=35/120.", working: "\\frac{35}{120}=\\frac7{24}", markCode: "M", part: "a" },
      { reasoning: "Tablet only=58−30 → P=28/120.", working: "\\frac{28}{120}=\\frac7{30}", markCode: "A", part: "b" },
      { reasoning: "Neither=120−(35+28+30)=120−93 → P=27/120.", working: "\\frac{27}{120}=\\frac9{40}", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 7/24; (b) 7/30; (c) 9/40",
    parts: [
      { label: "a", prompt: "laptop only", marks: 1 },
      { label: "b", prompt: "tablet only", marks: 1 },
      { label: "c", prompt: "neither", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s2-q13",
    difficulty: "core",
    stem: "Let $A$ and $B$ be events with $P(A)=0.65$, $P(B)=0.55$, and $P(A\\cup B)=0.85$. Find: (a) $P(A\\cap B)$; (b) $P(A\\cap B')$; (c) $P(A'\\cap B)$; (d) $P(A'\\cap B')$.",
    lines: [
      { reasoning: "P(A∩B)=0.65+0.55−0.85.", working: "0.35", markCode: "M", part: "a" },
      { reasoning: "P(A∩B')=0.65−0.35.", working: "0.3", markCode: "A", part: "b" },
      { reasoning: "P(A'∩B)=0.55−0.35.", working: "0.2", markCode: "A", part: "c" },
      { reasoning: "P(A'∩B')=1−0.85.", working: "0.15", markCode: "A", part: "d" },
    ],
    finalAnswer: "(a) 0.35; (b) 0.3; (c) 0.2; (d) 0.15",
    parts: [
      { label: "a", prompt: "P(A∩B)", marks: 1 },
      { label: "b", prompt: "P(A∩B')", marks: 1 },
      { label: "c", prompt: "P(A'∩B)", marks: 1 },
      { label: "d", prompt: "P(A'∩B')", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s2-q14",
    difficulty: "core",
    stem: "A survey of 200 households finds that 110 have a television subscription, 95 have an internet subscription, and 70 have both. Find the number of households that have: (a) television only; (b) internet only; (c) neither subscription.",
    lines: [
      { reasoning: "TV only=110−70.", working: "40", markCode: "M", part: "a" },
      { reasoning: "Internet only=95−70.", working: "25", markCode: "A", part: "b" },
      { reasoning: "Neither=200−(40+25+70)=200−135.", working: "65", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 40; (b) 25; (c) 65",
    parts: [
      { label: "a", prompt: "television only", marks: 1 },
      { label: "b", prompt: "internet only", marks: 1 },
      { label: "c", prompt: "neither", marks: 1 },
    ],
  }),
  calc("bank-u9-venn-s2-q15", "core",
    "In a class, 70% of students study Mathematics, 60% study Economics, and 45% study both. Find the probability that a randomly selected student studies Mathematics or Economics, but not both.",
    "Exactly one = 0.7+0.6−2(0.45).",
    "0.7+0.6-0.9=0.4", "0.4"),
  ansQ({
    id: "bank-u9-venn-s2-q16",
    difficulty: "challenge",
    stem: "Given $P(A\\cap B')=0.28$, $P(A'\\cap B)=0.32$, and $P(A'\\cap B')=0.18$, find: (a) $P(A\\cap B)$; (b) $P(A)$; (c) $P(B)$; (d) $P(A\\cup B)$.",
    lines: [
      { reasoning: "P(A∩B)=1−0.28−0.32−0.18.", working: "0.22", markCode: "M", part: "a" },
      { reasoning: "P(A)=0.28+0.22.", working: "0.5", markCode: "A", part: "b" },
      { reasoning: "P(B)=0.32+0.22.", working: "0.54", markCode: "A", part: "c" },
      { reasoning: "P(A∪B)=1−0.18.", working: "0.82", markCode: "A", part: "d" },
    ],
    finalAnswer: "(a) 0.22; (b) 0.5; (c) 0.54; (d) 0.82",
    parts: [
      { label: "a", prompt: "P(A∩B)", marks: 1 },
      { label: "b", prompt: "P(A)", marks: 1 },
      { label: "c", prompt: "P(B)", marks: 1 },
      { label: "d", prompt: "P(A∪B)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s2-q17",
    difficulty: "core",
    stem: "In a group of 150 students, 85 study Chemistry, 75 study Biology, and 40 study both. Find the probability that a randomly selected student studies Biology, given that they study Chemistry.",
    lines: [
      { reasoning: "P(Bio|Chem)=40/85.", working: "\\frac{40}{85}=\\frac8{17}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac8{17}", markCode: "A" },
    ],
    finalAnswer: "$\\frac8{17}$",
  }),
  ansQ({
    id: "bank-u9-venn-s2-q18",
    difficulty: "core",
    stem: "Let $A$ and $B$ be events such that $P(A)=0.4$, $P(B)=0.7$, and $P(A\\cap B')=0.15$. Calculate: (a) $P(A\\cap B)$; (b) $P(B\\mid A)$.",
    lines: [
      { reasoning: "P(A∩B)=0.4−0.15.", working: "0.25", markCode: "M", part: "a" },
      { reasoning: "P(B|A)=0.25/0.4.", working: "0.625", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.25; (b) 0.625",
    parts: [
      { label: "a", prompt: "P(A∩B)", marks: 1 },
      { label: "b", prompt: "P(B|A)", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s2-q19",
    difficulty: "core",
    stem: "A school survey shows that 55% of students play football, 40% play volleyball, and 20% play neither. Find the probability that a randomly selected student plays both sports.",
    lines: [
      { reasoning: "Union=0.8=0.55+0.40−P(both) → P(both)=0.15.", working: "0.55+0.40-x=0.8\\Rightarrow x=0.15", markCode: "M" },
      { reasoning: "State answer.", working: "0.15", markCode: "A" },
    ],
    finalAnswer: "$0.15$",
  }),
  ansQ({
    id: "bank-u9-venn-s2-q20",
    difficulty: "challenge",
    stem: "Given $P(A\\cup B)=0.92$, $P(A\\cap B')=0.31$, and $P(A'\\cap B)=0.42$, determine all four regions of the Venn diagram.",
    lines: [
      { reasoning: "A∩B=0.92−0.31−0.42=0.19; neither=1−0.92=0.08.", working: "A\\cap B=0.19;\\ A'\\cap B'=0.08", markCode: "M" },
      { reasoning: "State all regions.", working: "P(A\\cap B')=0.31,\\ P(A\\cap B)=0.19,\\ P(A'\\cap B)=0.42,\\ P(A'\\cap B')=0.08", markCode: "A" },
    ],
    finalAnswer: "0.31, 0.19, 0.42, 0.08",
  }),
  ansQ({
    id: "bank-u9-venn-s3-q21",
    difficulty: "core",
    stem: "In a group of 100 students, 50 study Mathematics, 45 study Physics, and 40 study Chemistry. Also, 20 study Mathematics and Physics, 18 study Mathematics and Chemistry, 15 study Physics and Chemistry, and 8 study all three subjects. Find the number who study: (a) Mathematics only; (b) Physics only; (c) Chemistry only; (d) exactly two subjects; (e) none of the subjects.",
    lines: [
      { reasoning: "M only=50−20−18+8.", working: "20", markCode: "M", part: "a" },
      { reasoning: "P only=45−20−15+8.", working: "18", markCode: "A", part: "b" },
      { reasoning: "C only=40−18−15+8.", working: "15", markCode: "A", part: "c" },
      { reasoning: "Exactly two=(20−8)+(18−8)+(15−8)=12+10+7.", working: "29", markCode: "M", part: "d" },
      { reasoning: "Union=20+18+15+29+8=90 → none=100−90.", working: "10", markCode: "A", part: "e" },
    ],
    finalAnswer: "(a) 20; (b) 18; (c) 15; (d) 29; (e) 10",
    parts: [
      { label: "a", prompt: "Mathematics only", marks: 1 },
      { label: "b", prompt: "Physics only", marks: 1 },
      { label: "c", prompt: "Chemistry only", marks: 1 },
      { label: "d", prompt: "exactly two subjects", marks: 1 },
      { label: "e", prompt: "none", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s3-q22",
    difficulty: "challenge",
    stem: "Let $A$, $B$, and $C$ be events with $P(A)=0.5$, $P(B)=0.4$, $P(C)=0.3$, $P(A\\cap B)=0.2$, $P(A\\cap C)=0.15$, $P(B\\cap C)=0.1$, and $P(A\\cap B\\cap C)=0.05$. Find $P(A\\cup B\\cup C)$.",
    lines: [
      { reasoning: "Inclusion–exclusion.", working: "0.5+0.4+0.3-0.2-0.15-0.1+0.05=0.8", markCode: "M" },
      { reasoning: "State answer.", working: "0.8", markCode: "A" },
    ],
    finalAnswer: "$0.8$",
  }),
  ansQ({
    id: "bank-u9-venn-s3-q23",
    difficulty: "core",
    stem: "In a survey of 150 people, 80 like football, 65 like basketball, and 60 like tennis. Also, 35 like football and basketball, 30 like football and tennis, 25 like basketball and tennis, and 15 like all three. Find the number who like: (a) football only; (b) basketball only; (c) tennis only; (d) exactly two sports; (e) none of the sports.",
    lines: [
      { reasoning: "FB only=80−35−30+15.", working: "30", markCode: "M", part: "a" },
      { reasoning: "BB only=65−35−25+15.", working: "20", markCode: "A", part: "b" },
      { reasoning: "T only=60−30−25+15.", working: "20", markCode: "A", part: "c" },
      { reasoning: "Exactly two=(35−15)+(30−15)+(25−15)=20+15+10.", working: "45", markCode: "M", part: "d" },
      { reasoning: "Union=30+20+20+45+15=130 → none=150−130.", working: "20", markCode: "A", part: "e" },
    ],
    finalAnswer: "(a) 30; (b) 20; (c) 20; (d) 45; (e) 20",
    parts: [
      { label: "a", prompt: "football only", marks: 1 },
      { label: "b", prompt: "basketball only", marks: 1 },
      { label: "c", prompt: "tennis only", marks: 1 },
      { label: "d", prompt: "exactly two sports", marks: 1 },
      { label: "e", prompt: "none", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s3-q24",
    difficulty: "challenge",
    stem: "Three events $A$, $B$, and $C$ have $P(A)=0.6$, $P(B)=0.5$, $P(C)=0.4$, $P(A\\cap B)=0.25$, $P(A\\cap C)=0.2$, $P(B\\cap C)=0.15$, and $P(A\\cap B\\cap C)=0.1$. Find the probability of each Venn region.",
    lines: [
      { reasoning: "ABC=0.1; AB only=0.25−0.1=0.15; AC only=0.2−0.1=0.1; BC only=0.15−0.1=0.05; A only=0.6−0.25−0.2+0.1=0.25; B only=0.5−0.25−0.15+0.1=0.2; C only=0.4−0.2−0.15+0.1=0.15; none=1−(0.25+0.2+0.15+0.15+0.1+0.05+0.1)=1−1.0=0.", working: "0.25,0.2,0.15,0.15,0.1,0.05,0.1,0", markCode: "M" },
      { reasoning: "State answer.", working: "regions sum to 1", markCode: "A" },
    ],
    finalAnswer: "A only 0.25; B only 0.2; C only 0.15; AB 0.15; AC 0.1; BC 0.05; ABC 0.1; none 0",
  }),
  ansQ({
    id: "bank-u9-venn-s3-q25",
    difficulty: "core",
    stem: "In a school of 200 students, 120 study Mathematics, 100 study Physics, and 90 study Chemistry. Of these, 60 study Mathematics and Physics, 50 study Mathematics and Chemistry, 45 study Physics and Chemistry, and 30 study all three. Find the number who study exactly two subjects.",
    lines: [
      { reasoning: "Exactly two=(60−30)+(50−30)+(45−30)=30+20+15.", working: "65", markCode: "M" },
      { reasoning: "State answer.", working: "65", markCode: "A" },
    ],
    finalAnswer: "$65$ students",
  }),
  ansQ({
    id: "bank-u9-venn-s3-q26",
    difficulty: "challenge",
    stem: "Let $A$, $B$, and $C$ be events such that $P(A)=0.5$, $P(B)=0.45$, $P(C)=0.4$, $P(A\\cap B)=0.2$, $P(A\\cap C)=0.15$, $P(B\\cap C)=0.12$, and $P(A\\cup B\\cup C)=0.85$. Find $P(A\\cap B\\cap C)$ and $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "t = 0.85−(0.5+0.45+0.4−0.2−0.15−0.12)=0.85−1.38=−0.53?? Recompute: sum singles=1.35, pairs=0.47 → 0.85=1.35−0.47+t → t=−0.03 — impossible; data inconsistent.", working: "t=-0.03\\ \\text{(impossible)}", markCode: "M" },
      { reasoning: "Conclude.", working: "\\text{No valid solution — inconsistent data}", markCode: "A" },
    ],
    finalAnswer: "No valid solution — the data are inconsistent (would require a negative triple intersection).",
    commonErrors: ["Not checking that inclusion–exclusion yields a feasible triple intersection."],
  }),
  ansQ({
    id: "bank-u9-venn-s3-q27",
    difficulty: "core",
    stem: "In a group of 300 people, 180 use social media platform $A$, 150 use platform $B$, and 120 use platform $C$. Also, 90 use $A$ and $B$, 75 use $A$ and $C$, 60 use $B$ and $C$, and 40 use all three. Determine the number who use: (a) at least one platform; (b) none of the platforms; (c) exactly two platforms.",
    lines: [
      { reasoning: "Union=180+150+120−90−75−60+40.", working: "265", markCode: "M", part: "a" },
      { reasoning: "(b) none=300−265.", working: "35", markCode: "A", part: "b" },
      { reasoning: "(c) exactly two=(90−40)+(75−40)+(60−40)=50+35+20.", working: "105", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 265; (b) 35; (c) 105",
    parts: [
      { label: "a", prompt: "at least one platform", marks: 1 },
      { label: "b", prompt: "none", marks: 1 },
      { label: "c", prompt: "exactly two platforms", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s3-q28",
    difficulty: "challenge",
    stem: "Let $A$, $B$, and $C$ be events such that $P(A)=0.6$, $P(B)=0.5$, $P(C)=0.4$, $P(A\\cap B)=0.3$, $P(A\\cap C)=0.24$, $P(B\\cap C)=0.2$, and $P(A\\cap B\\cap C)=0.12$. Find $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "Union=0.6+0.5+0.4−0.3−0.24−0.2+0.12=0.88; none=0.12.", working: "1-0.88=0.12", markCode: "M" },
      { reasoning: "State answer.", working: "0.12", markCode: "A" },
    ],
    finalAnswer: "$0.12$",
  }),
  ansQ({
    id: "bank-u9-venn-s3-q29",
    difficulty: "core",
    stem: "A survey of 240 students shows that 130 study Mathematics, 110 study Biology, and 100 study Chemistry. The numbers studying each pair are 60, 55, and 50 respectively, while 25 study all three. Find the probability that a randomly selected student studies: (a) at least one subject; (b) none of the subjects; (c) exactly one subject.",
    lines: [
      { reasoning: "Union=130+110+100−60−55−50+25 → P=union/240.", working: "\\frac{200}{240}=\\frac56", markCode: "M", part: "a" },
      { reasoning: "(b) none=240−200 → P=40/240.", working: "\\frac{40}{240}=\\frac16", markCode: "A", part: "b" },
      { reasoning: "(c) M only=130−60−55+25=40; Bio only=110−60−50+25=25; Chem only=100−55−50+25=20 → 85/240.", working: "\\frac{85}{240}=\\frac{17}{48}", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 5/6; (b) 1/6; (c) 17/48",
    parts: [
      { label: "a", prompt: "at least one subject", marks: 1 },
      { label: "b", prompt: "none", marks: 1 },
      { label: "c", prompt: "exactly one subject", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s3-q30",
    difficulty: "challenge",
    stem: "Given three events $A$, $B$, and $C$ with $P(A)=0.5$, $P(B)=0.4$, $P(C)=0.3$, $P(A\\cap B)=0.2$, $P(A\\cap C)=0.15$, $P(B\\cap C)=0.12$, $P(A\\cap B\\cap C)=0.06$, determine $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "Union=0.5+0.4+0.3−0.2−0.15−0.12+0.06=0.79; none=0.21.", working: "1-0.79=0.21", markCode: "M" },
      { reasoning: "State answer.", working: "0.21", markCode: "A" },
    ],
    finalAnswer: "$0.21$",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q31",
    difficulty: "core",
    stem: "A university survey of 500 students finds that 280 study Mathematics, 240 study Physics, and 200 study Computer Science. A total of 130 study Mathematics and Physics, 110 study Mathematics and Computer Science, and 90 study Physics and Computer Science. If 60 study all three subjects, find: (a) the probability that a student studies at least one subject; (b) the probability that a student studies none of the subjects.",
    lines: [
      { reasoning: "Union=280+240+200−130−110−90+60=450 → P=450/500.", working: "\\frac{450}{500}=0.9", markCode: "M", part: "a" },
      { reasoning: "(b) none = 50/500.", working: "\\frac{50}{500}=0.1", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.9; (b) 0.1",
    parts: [
      { label: "a", prompt: "at least one subject", marks: 1 },
      { label: "b", prompt: "none", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s4-q32",
    difficulty: "challenge",
    stem: "In a population, the probabilities of three events are $P(A)=0.5$, $P(B)=0.4$, $P(C)=0.3$, with $P(A\\cap B)=0.2$, $P(A\\cap C)=0.15$, $P(B\\cap C)=0.1$, and $P(A\\cap B\\cap C)=0.05$. Find the probability that exactly two of the events occur.",
    lines: [
      { reasoning: "Exactly two=(0.2−0.05)+(0.15−0.05)+(0.1−0.05)=0.15+0.10+0.05.", working: "0.30", markCode: "M" },
      { reasoning: "State answer.", working: "0.30", markCode: "A" },
    ],
    finalAnswer: "$0.30$",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q33",
    difficulty: "core",
    stem: "A survey of 400 households records ownership of three devices: smartphones, tablets, and laptops. The results show that 320 own smartphones, 240 own tablets, and 200 own laptops. Also, 190 own smartphones and tablets, 160 own smartphones and laptops, 130 own tablets and laptops, and 100 own all three. Find: (a) the number owning none of the devices; (b) the probability that a household owns at least one device; (c) the number owning exactly two devices.",
    lines: [
      { reasoning: "Union=320+240+200−190−160−130+100=380 → none=400−380.", working: "400-380=20", markCode: "M", part: "a" },
      { reasoning: "(b) P(at least one)=380/400.", working: "\\frac{380}{400}=0.95", markCode: "A", part: "b" },
      { reasoning: "(c) exactly two=(190−100)+(160−100)+(130−100)=90+60+30.", working: "180", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 20; (b) 0.95; (c) 180",
    parts: [
      { label: "a", prompt: "none of the devices", marks: 1 },
      { label: "b", prompt: "at least one device", marks: 1 },
      { label: "c", prompt: "exactly two devices", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s4-q34",
    difficulty: "challenge",
    stem: "Events $A$, $B$, and $C$ satisfy $P(A)=0.55$, $P(B)=0.45$, $P(C)=0.35$, $P(A\\cap B)=0.25$, $P(A\\cap C)=0.18$, $P(B\\cap C)=0.15$, and $P(A\\cap B\\cap C)=0.08$. Find: (a) $P(A\\cup B\\cup C)$; (b) the probability that exactly one event occurs.",
    lines: [
      { reasoning: "Union=0.55+0.45+0.35−0.25−0.18−0.15+0.08=0.85.", working: "0.85", markCode: "M", part: "a" },
      { reasoning: "(b) exactly one: A only=0.55−0.25−0.18+0.08=0.20; B only=0.45−0.25−0.15+0.08=0.13; C only=0.35−0.18−0.15+0.08=0.10 → 0.43.", working: "0.20+0.13+0.10=0.43", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.85; (b) 0.43",
    parts: [
      { label: "a", prompt: "P(A∪B∪C)", marks: 1 },
      { label: "b", prompt: "exactly one event", marks: 1 },
    ],
  }),
  calc("bank-u9-venn-s4-q35", "core",
    "In a school, 65% of students study French, 55% study Spanish, and 40% study German. Also, 30% study French and Spanish, 25% study French and German, and 20% study Spanish and German. If 12% study all three languages, find the percentage who study exactly one language.",
    "F only=65−30−25+12=22; S only=55−30−20+12=17; G only=40−25−20+12=7 → 46%.",
    "22+17+7=46", "46\\%"),
  ansQ({
    id: "bank-u9-venn-s4-q36",
    difficulty: "core",
    stem: "A company has 1,000 employees. Of these, 600 use software $A$, 550 use software $B$, and 450 use software $C$. A total of 350 use $A$ and $B$, 280 use $A$ and $C$, 250 use $B$ and $C$, and 180 use all three. Find the number who use at least two software packages.",
    lines: [
      { reasoning: "At least two=(350−180)+(280−180)+(250−180)+180=170+100+70+180.", working: "520", markCode: "M" },
      { reasoning: "State answer.", working: "520", markCode: "A" },
    ],
    finalAnswer: "$520$ employees",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q37",
    difficulty: "challenge",
    stem: "Let $A$, $B$, and $C$ be events with $P(A)=0.6$, $P(B)=0.5$, $P(C)=0.4$, $P(A\\cap B)=0.3$, $P(A\\cap C)=0.24$, $P(B\\cap C)=0.2$, and $P(A\\cap B\\cap C)=0.12$. Find $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "Union=0.6+0.5+0.4−0.3−0.24−0.2+0.12=0.88; none=0.12.", working: "1-0.88=0.12", markCode: "M" },
      { reasoning: "State answer.", working: "0.12", markCode: "A" },
    ],
    finalAnswer: "$0.12$",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q38",
    difficulty: "core",
    stem: "A survey of 300 people shows that 170 watch channel $A$, 150 watch channel $B$, and 130 watch channel $C$. A total of 80 watch $A$ and $B$, 70 watch $A$ and $C$, 65 watch $B$ and $C$, and 40 watch all three. Find the probability that a person who watches channel $A$ also watches channel $B$.",
    lines: [
      { reasoning: "P(B|A)=80/170.", working: "\\frac{80}{170}=\\frac8{17}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac8{17}", markCode: "A" },
    ],
    finalAnswer: "$\\frac8{17}$",
  }),
  calc("bank-u9-venn-s4-q39", "core",
    "In a group of 250 students, 140 study Mathematics, 130 study Economics, and 120 study Business Studies. The number studying Mathematics and Economics is 70, Mathematics and Business Studies is 65, and Economics and Business Studies is 60. If 35 study all three, determine the number studying none of the three subjects.",
    "Union=140+130+120−70−65−60+35=230 → none=20.",
    "250-230=20", "20"),
  ansQ({
    id: "bank-u9-venn-s4-q40",
    difficulty: "challenge",
    stem: "Events $A$, $B$, and $C$ are such that $P(A)=0.6$, $P(B)=0.5$, $P(C)=0.45$, $P(A\\cap B)=0.3$, $P(A\\cap C)=0.27$, $P(B\\cap C)=0.225$, and $P(A\\cap B\\cap C)=0.15$. Find $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "Union=0.6+0.5+0.45−0.3−0.27−0.225+0.15=0.905; none=0.095.", working: "1-0.905=0.095", markCode: "M" },
      { reasoning: "State answer.", working: "0.095", markCode: "A" },
    ],
    finalAnswer: "$0.095$",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q41",
    difficulty: "challenge",
    stem: "Three events $A$, $B$, and $C$ satisfy $P(A)=0.7$, $P(B)=0.6$, $P(C)=0.5$, $P(A\\cap B)=0.45$, $P(A\\cap C)=0.35$, $P(B\\cap C)=0.3$, and $P(A\\cap B\\cap C)=0.25$. Find: (a) $P(A\\cup B\\cup C)$; (b) $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "Union=0.7+0.6+0.5−0.45−0.35−0.3+0.25=0.95.", working: "0.95", markCode: "M", part: "a" },
      { reasoning: "(b) 1−0.95=0.05.", working: "0.05", markCode: "A", part: "b" },
    ],
    finalAnswer: "(a) 0.95; (b) 0.05",
    parts: [
      { label: "a", prompt: "P(A∪B∪C)", marks: 1 },
      { label: "b", prompt: "P(A'∩B'∩C')", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s4-q42",
    difficulty: "challenge",
    stem: "In a survey of 500 people, 280 read newspaper $A$, 250 read newspaper $B$, and 220 read newspaper $C$. A total of 150 read $A$ and $B$, 130 read $A$ and $C$, and 120 read $B$ and $C$. If 70 read none of the newspapers, find the number who read all three newspapers.",
    lines: [
      { reasoning: "Union=430 → 500−70=430. Solve 280+250+220−150−130−120+t=430 → 750−400+t=430 → t=80.", working: "t=80", markCode: "M" },
      { reasoning: "State answer.", working: "80", markCode: "A" },
    ],
    finalAnswer: "$80$ people",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q43",
    difficulty: "challenge",
    stem: "Events $A$, $B$, and $C$ satisfy $P(A)=0.55$, $P(B)=0.5$, $P(C)=0.4$, $P(A\\cap B)=0.3$, $P(A\\cap C)=0.22$, $P(B\\cap C)=0.2$, and $P(A\\cap B\\cap C)=0.1$. Find the probability that exactly two of the events occur.",
    lines: [
      { reasoning: "Exactly two=(0.3−0.1)+(0.22−0.1)+(0.2−0.1)=0.2+0.12+0.1.", working: "0.42", markCode: "M" },
      { reasoning: "State answer.", working: "0.42", markCode: "A" },
    ],
    finalAnswer: "$0.42$",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q44",
    difficulty: "challenge",
    stem: "In a population, $P(A)=0.7$, $P(B)=0.65$, and $P(C)=0.6$. Suppose $P(A\\cap B)=0.5$, $P(A\\cap C)=0.45$, $P(B\\cap C)=0.4$, and $P(A\\cap B\\cap C)=0.35$. Find $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "Union=0.7+0.65+0.6−0.5−0.45−0.4+0.35=0.95; none=0.05.", working: "1-0.95=0.05", markCode: "M" },
      { reasoning: "State answer.", working: "0.05", markCode: "A" },
    ],
    finalAnswer: "$0.05$",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q45",
    difficulty: "challenge",
    stem: "A school has 600 students. 350 study Mathematics, 300 study Physics, and 280 study Chemistry. The number studying Mathematics and Physics is 180, Mathematics and Chemistry is 160, and Physics and Chemistry is 150. Find the minimum number of students who must study all three subjects.",
    lines: [
      { reasoning: "Feasibility: pairwise-only regions need 180−t≥0, 160−t≥0, 150−t≥0 → t≤150; 'M only'=350−180−160+t=10+t≥0. There is no positive lower bound, so t=0 is feasible.", working: "t_{\\min}=0", markCode: "M" },
      { reasoning: "State answer.", working: "0", markCode: "A" },
    ],
    finalAnswer: "$0$ — the data are consistent with no student studying all three (e.g. pairwise overlaps can be explained by students studying exactly two subjects).",
    commonErrors: ["Assuming the triple intersection must be positive without checking feasibility."],
  }),
  ansQ({
    id: "bank-u9-venn-s4-q46",
    difficulty: "challenge",
    stem: "Let $A$, $B$, and $C$ be events with $P(A)=0.5$, $P(B)=0.45$, $P(C)=0.4$, $P(A\\cap B)=0.25$, $P(A\\cap C)=0.2$, $P(B\\cap C)=0.18$, and $P(A\\cap B\\cap C)=0.1$. Find $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "Union=0.5+0.45+0.4−0.25−0.2−0.18+0.1=0.82; none=0.18.", working: "1-0.82=0.18", markCode: "M" },
      { reasoning: "State answer.", working: "0.18", markCode: "A" },
    ],
    finalAnswer: "$0.18$",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q47",
    difficulty: "challenge",
    stem: "In a group of 400 students, 220 study Mathematics, 200 study Physics, and 180 study Chemistry. At least one subject is studied by 350 students. If 100 study Mathematics and Physics, 90 study Mathematics and Chemistry, and 80 study Physics and Chemistry, find the number who study all three subjects.",
    lines: [
      { reasoning: "Union = 220+200+180−100−90−80+t = 330+t; set equal to 350.", working: "330+t=350\\Rightarrow t=20", markCode: "M" },
      { reasoning: "State answer.", working: "20", markCode: "A" },
    ],
    finalAnswer: "$20$ students",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q48",
    difficulty: "challenge",
    stem: "Let $A$, $B$, and $C$ be events. Given $P(A)=0.6$, $P(B)=0.5$, $P(C)=0.4$, $P(A\\cap B)=0.3$, $P(A\\cap C)=0.24$, $P(B\\cap C)=0.2$, and $P(A\\cap B\\cap C)=0.12$, find the probability of each of the eight Venn regions.",
    lines: [
      { reasoning: "ABC=0.12; AB only=0.18; AC only=0.12; BC only=0.08; A only=0.6−0.3−0.24+0.12=0.18; B only=0.5−0.3−0.2+0.12=0.12; C only=0.4−0.24−0.2+0.12=0.08; none=1−(0.18+0.12+0.08+0.18+0.12+0.08+0.12)=1−0.88=0.12.", working: "0.18,0.12,0.08,0.18,0.12,0.08,0.12,0.12", markCode: "M" },
      { reasoning: "State answer.", working: "sum=1", markCode: "A" },
    ],
    finalAnswer: "A only 0.18; B only 0.12; C only 0.08; AB 0.18; AC 0.12; BC 0.08; ABC 0.12; none 0.12",
  }),
  ansQ({
    id: "bank-u9-venn-s4-q49",
    difficulty: "challenge",
    stem: "Three events $A$, $B$, and $C$ satisfy $P(A)=0.55$, $P(B)=0.5$, $P(C)=0.45$, $P(A\\cap B)=0.3$, $P(A\\cap C)=0.25$, $P(B\\cap C)=0.22$, and $P(A\\cap B\\cap C)=0.15$. Find: (a) $P(A\\cup B\\cup C)$; (b) the probability that exactly two events occur; (c) $P(A'\\cap B'\\cap C')$.",
    lines: [
      { reasoning: "Union=0.55+0.5+0.45−0.3−0.25−0.22+0.15=0.88.", working: "0.88", markCode: "M", part: "a" },
      { reasoning: "(b) exactly two=(0.3−0.15)+(0.25−0.15)+(0.22−0.15)=0.15+0.10+0.07=0.32; (c) 1−0.88=0.12.", working: "0.32;\\ 0.12", markCode: "A", part: "b" },
      { reasoning: "(c) none.", working: "0.12", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 0.88; (b) 0.32; (c) 0.12",
    parts: [
      { label: "a", prompt: "P(A∪B∪C)", marks: 1 },
      { label: "b", prompt: "exactly two events", marks: 1 },
      { label: "c", prompt: "none", marks: 1 },
    ],
  }),
  ansQ({
    id: "bank-u9-venn-s4-q50",
    difficulty: "challenge",
    stem: "A university conducts a survey of 1,000 students to determine participation in three activities: debating, music, and sports. The results show that 520 participate in debating, 480 in music, and 450 in sports. A total of 250 participate in debating and music, 220 in debating and sports, and 200 in music and sports. If 150 participate in all three activities, find: (a) the number participating in at least one activity; (b) the number participating in none; (c) the number participating in exactly one activity.",
    lines: [
      { reasoning: "Union=520+480+450−250−220−200+150.", working: "930", markCode: "M", part: "a" },
      { reasoning: "(b) none=1000−930.", working: "70", markCode: "A", part: "b" },
      { reasoning: "(c) D only=520−250−220+150=200; M only=480−250−200+150=180; S only=450−220−200+150=180 → 560.", working: "200+180+180=560", markCode: "A", part: "c" },
    ],
    finalAnswer: "(a) 930; (b) 70; (c) 560",
    parts: [
      { label: "a", prompt: "at least one activity", marks: 1 },
      { label: "b", prompt: "none", marks: 1 },
      { label: "c", prompt: "exactly one activity", marks: 1 },
    ],
  }),
];

export const lesson94: Lesson = {
  id: "bank-u9-prob-venn",
  code: "9-4",
  title: "Venn Diagrams and Three-Event Probability",
  goal: "I CAN partition a sample space into Venn regions, apply inclusion–exclusion for three events, and compute probabilities of 'only', 'exactly two', 'at least one' and 'none' regions.",
  standards: ["AI.AHL.4.10", "AA.AHL.4.10"],
  vocabulary: [
    {
      term: "Venn region",
      definition: "A disjoint cell of the diagram: e.g. $A\\cap B'$ is '$A$ only'.",
    },
    {
      term: "Inclusion–exclusion",
      definition: "$P(A\\cup B\\cup C)=\\sum P(E_i)-\\sum P(E_i\\cap E_j)+P(A\\cap B\\cap C)$.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-venn-two",
      title: "Two-set Venn diagrams",
      skill:
        "Fill the four regions of a two-set Venn diagram from marginal and intersection data.",
      lesson: {
        sections: [
          {
            heading: "Four regions",
            body: "A two-set Venn diagram has four disjoint regions: $A$ only, $B$ only, $A\\cap B$, and neither. Region probabilities sum to 1.",
          },
          {
            heading: "Region arithmetic",
            body: "$P(A\\text{ only})=P(A)-P(A\\cap B)$; $P(\\text{neither})=1-P(A\\cup B)$; 'exactly one' = sum of the two 'only' regions.",
          },
        ],
        keyFormulas: [
          {
            name: "Region formulas",
            statement:
              "$P(A\\cap B')=P(A)-P(A\\cap B)$; $P(A'\\cap B')=1-P(A\\cup B)$.",
          },
        ],
        workedExample: {
          problem:
            "P(A)=0.6, P(B)=0.4, P(A∩B)=0.2. Find P(A'∩B').",
          solution:
            "$P(A\\cup B)=0.8$, so $P(A'\\cap B')=0.2$.",
        },
      },
      questions: [...t9.slice(0, 20)],
    },
    {
      id: "bank-u9-venn-three",
      title: "Three-set Venn diagrams",
      skill:
        "Decompose three overlapping sets into eight regions using inclusion–exclusion and 'exactly k' counts.",
      lesson: {
        sections: [
          {
            heading: "Eight regions",
            body: "Three sets produce 8 disjoint regions. The central region is $A\\cap B\\cap C$; pairwise intersections include it, so 'exactly two' regions subtract it.",
          },
          {
            heading: "Inclusion–exclusion",
            body: "$P(A\\cup B\\cup C)=P(A)+P(B)+P(C)-P(A\\cap B)-P(A\\cap C)-P(B\\cap C)+P(A\\cap B\\cap C)$ — add back the centre once since it was subtracted three times.",
          },
          {
            heading: "Exactly-k regions",
            body: "'Exactly two' = $(P(A\\cap B)-P(A\\cap B\\cap C))+(P(A\\cap C)-P(ABC))+(P(B\\cap C)-P(ABC))$.",
          },
        ],
        keyFormulas: [
          {
            name: "Three-set union",
            statement:
              "$P(A\\cup B\\cup C)=\\sum P(E_i)-\\sum P(E_i\\cap E_j)+P(A\\cap B\\cap C)$.",
          },
        ],
        workedExample: {
          problem:
            "150 people: 80 like football, 65 basketball, 60 tennis; pairs 35, 30, 25; all three 15. Find the number liking exactly two sports.",
          solution:
            "$(35-15)+(30-15)+(25-15)=45$.",
        },
      },
      questions: [...t9.slice(20)],
    },
  ],
};
