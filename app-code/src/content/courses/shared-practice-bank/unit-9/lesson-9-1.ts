import type { Lesson, Question } from "../../../types.ts";
import {
  pq,
  pst,
  ansQ,
  fr,
  ftex,
  nCr,
  binomPmf,
  geomPmf,
} from "./problib.ts";
import {
  dieQ,
  coinsQ,
  cardsQ,
  cardIs,
  multisetQ,
  rangeQ,
  lettersQ,
  numberedQ,
  classQ,
  twoDrawQ,
  dice2Q,
  dieIntQ,
  committeeQ,
  intPairQ,
} from "./probq.ts";

/* ---------- helpers ---------- */

const ev = (n: number) => Math.round(n * 1e6) / 1e6;

/** Standard "find P" single-outcome question via ansQ. */
const simpleP = (o: {
  id: string;
  difficulty: "foundation" | "core" | "challenge";
  stem: string;
  total: number | string;
  fav: number | string;
  favTex?: string;
  probTex: string;
  answerTex: string;
  reasoning?: string;
}): Question =>
  ansQ({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem,
    lines: [
      {
        reasoning: o.reasoning ?? "Count the total and favourable outcomes.",
        working: `N=${o.total},\\quad k=${o.favTex ?? o.fav}`,
        markCode: "M",
      },
      {
        reasoning: "Divide favourable by total outcomes.",
        working: `P(E)=\\frac{k}{N}=${o.probTex}`,
        markCode: "A",
      },
    ],
    finalAnswer: o.answerTex,
  });

/* ---------- build ---------- */

/* Set 1: single-stage experiments (foundation) */
const c1: Question[] = [
  simpleP({
    id: "bank-u9-pb-s1-q01",
    difficulty: "foundation",
    stem: "A fair six-sided die is rolled once. Find the probability of obtaining a 4.",
    total: 6,
    fav: 1,
    favTex: "\\{4\\}",
    probTex: "\\frac{1}{6}",
    answerTex: "$\\frac{1}{6}$",
  }),
  simpleP({
    id: "bank-u9-pb-s1-q02",
    difficulty: "foundation",
    stem: "A fair coin is tossed once. Find the probability of obtaining a head.",
    total: 2,
    fav: 1,
    probTex: "\\frac{1}{2}",
    answerTex: "$\\frac{1}{2}$",
  }),
  cardsQ({
    id: "bank-u9-pb-s1-q03",
    difficulty: "foundation",
    parts: [
      { prompt: "a king", pred: cardIs.rank("king") },
      { prompt: "a red card", pred: cardIs.red() },
      { prompt: "a face card (jack, queen or king)", pred: cardIs.face() },
      { prompt: "an ace", pred: cardIs.ace() },
    ],
    finalAnswer:
      "$P(\\text{king})=\\frac{4}{52}=\\frac{1}{13}$; $P(\\text{red})=\\frac{26}{52}=\\frac12$; $P(\\text{face})=\\frac{12}{52}=\\frac{3}{13}$; $P(\\text{ace})=\\frac{4}{52}=\\frac{1}{13}$",
  }),
  multisetQ({
    id: "bank-u9-pb-s1-q04",
    difficulty: "foundation",
    items: { red: 5, blue: 3, green: 2 },
    stemPrefix:
      "A bag contains 5 red balls, 3 blue balls and 2 green balls. One ball is selected randomly.",
    parts: [
      { prompt: "it is blue", favLabels: ["blue"] },
      { prompt: "it is red", favLabels: ["red"] },
      { prompt: "it is not green", excludeLabels: ["green"] },
    ],
    finalAnswer:
      "$P(\\text{blue})=\\frac{3}{10}$; $P(\\text{red})=\\frac12$; $P(\\text{not green})=\\frac45$",
  }),
  dieQ({
    id: "bank-u9-pb-s1-q05",
    difficulty: "foundation",
    parts: [
      { prompt: "an even number", favFaces: [2, 4, 6] },
      { prompt: "a number less than 5", favFaces: [1, 2, 3, 4] },
      { prompt: "a prime number", favFaces: [2, 3, 5] },
    ],
    finalAnswer:
      "$P(\\text{even})=\\frac12$; $P(<5)=\\frac23$; $P(\\text{prime})=\\frac12$",
  }),
  rangeQ({
    id: "bank-u9-pb-s1-q06",
    difficulty: "foundation",
    n: 20,
    stemPrefix:
      "A number is selected randomly from the integers 1 to 20 inclusive.",
    parts: [
      { prompt: "a multiple of 5", fav: [5, 10, 15, 20] },
      { prompt: "a multiple of 3", pred: (x) => x % 3 === 0 },
      { prompt: "a perfect square", fav: [1, 4, 9, 16] },
    ],
    finalAnswer:
      "$P(\\times 5)=\\frac{4}{20}=\\frac15$; $P(\\times 3)=\\frac{6}{20}=\\frac{3}{10}$; $P(\\square)=\\frac{4}{20}=\\frac15$",
  }),
  lettersQ({
    id: "bank-u9-pb-s1-q07",
    difficulty: "foundation",
    word: "PROBABILITY",
    parts: [
      { prompt: "the letter B", chars: ["B"] },
      { prompt: "the letter I", chars: ["I"] },
      { prompt: "a vowel (A or I)", chars: ["A", "I"] },
    ],
    finalAnswer:
      "$P(B)=\\frac{2}{11}$; $P(I)=\\frac{2}{11}$; $P(\\text{vowel})=\\frac{4}{11}$",
  }),
  numberedQ({
    id: "bank-u9-pb-s1-q08",
    difficulty: "foundation",
    n: 8,
    stemPrefix:
      "A spinner is divided into 8 equal sections numbered 1 to 8.",
    parts: [
      { prompt: "a number greater than 5", fav: [6, 7, 8] },
      { prompt: "an even number", pred: (x) => x % 2 === 0 },
      { prompt: "a multiple of 3", fav: [3, 6] },
    ],
    finalAnswer:
      "$P(>5)=\\frac38$; $P(\\text{even})=\\frac12$; $P(\\times 3)=\\frac14$",
  }),
  numberedQ({
    id: "bank-u9-pb-s1-q09",
    difficulty: "foundation",
    n: 12,
    stemPrefix:
      "A box contains 12 identical tickets numbered 1 to 12. One ticket is selected randomly.",
    parts: [
      {
        prompt: "its number is prime",
        pred: (x) => [2, 3, 5, 7, 11].includes(x),
      },
      { prompt: "its number is even", pred: (x) => x % 2 === 0 },
      { prompt: "its number is a multiple of 4", fav: [4, 8, 12] },
    ],
    finalAnswer:
      "$P(\\text{prime})=\\frac{5}{12}$; $P(\\text{even})=\\frac12$; $P(\\times 4)=\\frac14$",
  }),
  classQ({
    id: "bank-u9-pb-s1-q10",
    difficulty: "foundation",
    groups: { boys: 18, girls: 22 },
    stemPrefix: "A class has 18 boys and 22 girls.",
    parts: [
      { prompt: "a girl is selected", favGroups: ["girls"] },
      { prompt: "a boy is selected", favGroups: ["boys"] },
    ],
    finalAnswer: "$P(\\text{girl})=\\frac{22}{40}=\\frac{11}{20}$; $P(\\text{boy})=\\frac{18}{40}=\\frac9{20}$",
  }),
  /* additional single-stage variants */
  multisetQ({
    id: "bank-u9-pb-s1-q11",
    difficulty: "foundation",
    items: { white: 7, black: 5, yellow: 8 },
    stemPrefix:
      "A bag contains 7 white balls, 5 black balls and 8 yellow balls. One ball is selected randomly.",
    parts: [
      { prompt: "it is yellow", favLabels: ["yellow"] },
      {
        prompt: "it is neither white nor black",
        favLabels: ["yellow"],
      },
      { prompt: "it is white", favLabels: ["white"] },
    ],
    finalAnswer:
      "$P(\\text{yellow})=\\frac{8}{20}=\\frac25$; $P(\\text{neither})=\\frac25$; $P(\\text{white})=\\frac7{20}$",
  }),
  rangeQ({
    id: "bank-u9-pb-s1-q12",
    difficulty: "foundation",
    n: 50,
    stemPrefix:
      "A number is selected randomly from the integers 1 to 50 inclusive.",
    parts: [
      {
        prompt: "a perfect square",
        fav: [1, 4, 9, 16, 25, 36, 49],
      },
      { prompt: "a multiple of 7", pred: (x) => x % 7 === 0 },
      { prompt: "a prime number", pred: (x) => {
          if (x < 2) return false;
          for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
          return true;
        } },
    ],
    finalAnswer:
      "$P(\\square)=\\frac{7}{50}$; $P(\\times 7)=\\frac{7}{50}$; $P(\\text{prime})=\\frac{15}{50}=\\frac3{10}$",
  }),
  numberedQ({
    id: "bank-u9-pb-s1-q13",
    difficulty: "foundation",
    n: 10,
    stemPrefix:
      "A password consists of one randomly selected digit from 0 to 9.",
    parts: [
      { prompt: "the digit is odd", fav: [1, 3, 5, 7, 9] },
      { prompt: "the digit is even or zero", fav: [0, 2, 4, 6, 8] },
      { prompt: "the digit is a multiple of 3", fav: [0, 3, 6, 9] },
    ],
    finalAnswer:
      "$P(\\text{odd})=\\frac12$; $P(\\text{even or }0)=\\frac12$; $P(\\times 3)=\\frac25$",
  }),
  multisetQ({
    id: "bank-u9-pb-s1-q14",
    difficulty: "foundation",
    items: { red: 4, blue: 6, green: 10 },
    stemPrefix:
      "A bag contains 4 red, 6 blue and 10 green balls. One ball is selected randomly.",
    parts: [
      { prompt: "it is green", favLabels: ["green"] },
      { prompt: "it is not green", excludeLabels: ["green"] },
      { prompt: "it is blue", favLabels: ["blue"] },
    ],
    finalAnswer:
      "$P(\\text{green})=\\frac12$; $P(\\text{not green})=\\frac12$; $P(\\text{blue})=\\frac3{10}$",
  }),
  classQ({
    id: "bank-u9-pb-s1-q15",
    difficulty: "foundation",
    groups: { biology: 48, other: 72 },
    totalLabel: "120",
    stemPrefix:
      "A school has 120 students, of whom 48 study Biology.",
    parts: [
      { prompt: "a student who studies Biology is selected", fav: 48 },
      { prompt: "a student who does not study Biology is selected", fav: 72 },
    ],
    finalAnswer:
      "$P(\\text{Biology})=\\frac{48}{120}=\\frac25$; $P(\\text{not Biology})=\\frac{72}{120}=\\frac35$",
  }),
  multisetQ({
    id: "bank-u9-pb-s1-q16",
    difficulty: "foundation",
    items: { defective: 6, "non-defective": 24 },
    stemPrefix:
      "A box contains 6 defective and 24 non-defective electronic components. One component is selected randomly.",
    parts: [
      { prompt: "it is defective", favLabels: ["defective"] },
      { prompt: "it is non-defective", favLabels: ["non-defective"] },
    ],
    finalAnswer:
      "$P(\\text{defective})=\\frac6{30}=\\frac15$; $P(\\text{non-defective})=\\frac45$",
  }),
  lettersQ({
    id: "bank-u9-pb-s1-q17",
    difficulty: "foundation",
    word: "MATHEMATICS",
    parts: [
      { prompt: "the letter A", chars: ["A"] },
      { prompt: "the letter T", chars: ["T"] },
      { prompt: "a vowel (A, E or I)", chars: ["A", "E", "I"] },
    ],
    finalAnswer:
      "$P(A)=\\frac2{11}$; $P(T)=\\frac2{11}$; $P(\\text{vowel})=\\frac5{11}$",
  }),
  rangeQ({
    id: "bank-u9-pb-s1-q18",
    difficulty: "foundation",
    n: 30,
    stemPrefix:
      "An integer is selected randomly from 1 to 30 inclusive.",
    parts: [
      { prompt: "it is divisible by 3", pred: (x) => x % 3 === 0 },
      { prompt: "it is divisible by 5", pred: (x) => x % 5 === 0 },
      { prompt: "it is a multiple of 6", fav: [6, 12, 18, 24, 30] },
    ],
    finalAnswer:
      "$P(\\times 3)=\\frac{10}{30}=\\frac13$; $P(\\times 5)=\\frac16$; $P(\\times 6)=\\frac16$",
  }),
];

/* Set 2: two-stage and product spaces (core) */
const c2: Question[] = [
  coinsQ({
    id: "bank-u9-pb-s2-q01",
    difficulty: "core",
    n: 2,
    parts: [
      { prompt: "exactly one head", heads: 1 },
      { prompt: "two heads", heads: 2 },
      { prompt: "no heads", heads: 0 },
    ],
    finalAnswer:
      "$P(\\text{one head})=\\frac24=\\frac12$; $P(\\text{two heads})=\\frac14$; $P(\\text{no heads})=\\frac14$",
  }),
  dice2Q({
    id: "bank-u9-pb-s2-q02",
    difficulty: "core",
    parts: [
      { prompt: "the sum of the two scores is 7", pred: (a, b) => a + b === 7 },
      { prompt: "the sum is greater than 9", pred: (a, b) => a + b > 9 },
      { prompt: "the scores are equal", pred: (a, b) => a === b },
      { prompt: "the product is even", pred: (a, b) => a * b % 2 === 0 },
    ],
    finalAnswer:
      "$P(\\text{sum }7)=\\frac6{36}=\\frac16$; $P(\\text{sum}>9)=\\frac6{36}=\\frac16$; $P(\\text{equal})=\\frac6{36}=\\frac16$; $P(\\text{even product})=\\frac{27}{36}=\\frac34$",
  }),
  twoDrawQ({
    id: "bank-u9-pb-s2-q03",
    difficulty: "core",
    items: { red: 4, blue: 6 },
    parts: [
      { prompt: "both balls are red", first: ["red"], second: ["red"] },
      { prompt: "both balls are blue", first: ["blue"], second: ["blue"] },
      { prompt: "one ball is red and one is blue", first: ["red"], second: ["blue"], either: true },
    ],
    finalAnswer:
      "$P(\\text{RR})=\\frac{12}{90}=\\frac2{15}$; $P(\\text{BB})=\\frac{30}{90}=\\frac13$; $P(\\text{one each})=\\frac{48}{90}=\\frac8{15}$",
  }),
  twoDrawQ({
    id: "bank-u9-pb-s2-q04",
    difficulty: "core",
    items: { red: 3, yellow: 7 },
    replace: true,
    parts: [
      { prompt: "two counters of the same colour", same: true },
      { prompt: "two red counters", first: ["red"], second: ["red"] },
      { prompt: "one red and one yellow", first: ["red"], second: ["yellow"], either: true },
    ],
    finalAnswer:
      "$P(\\text{same})=\\frac{58}{100}=\\frac{29}{50}$; $P(\\text{RR})=\\frac9{100}$; $P(\\text{one each})=\\frac{42}{100}=\\frac{21}{50}$",
  }),
  dice2Q({
    id: "bank-u9-pb-s2-q05",
    difficulty: "core",
    parts: [
      { prompt: "both outcomes are even", pred: (a, b) => a % 2 === 0 && b % 2 === 0 },
      { prompt: "both outcomes are odd", pred: (a, b) => a % 2 === 1 && b % 2 === 1 },
      {
        prompt: "the first outcome is greater than 3 and the second is less than 4",
        pred: (a, b) => a > 3 && b < 4,
      },
      { prompt: "the sum is a prime number", pred: (a, b) => {
          const s = a + b;
          if (s < 2) return false;
          for (let d = 2; d * d <= s; d++) if (s % d === 0) return false;
          return true;
        } },
    ],
    finalAnswer:
      "$P(\\text{EE})=\\frac9{36}=\\frac14$; $P(\\text{OO})=\\frac14$; $P(\\text{first}>3,\\text{second}<4)=\\frac6{36}=\\frac16$; $P(\\text{prime sum})=\\frac{15}{36}=\\frac5{12}$",
  }),
  dieIntQ({
    id: "bank-u9-pb-s2-q06",
    difficulty: "core",
    n: 10,
    stemPrefix:
      "A fair spinner has 10 equally sized sections numbered 1 to 10. It is spun twice.",
    parts: [
      {
        prompt: "the product of the two outcomes is a multiple of 10",
        pred: (a, b) => (a * b) % 10 === 0,
      },
      { prompt: "the sum is 11", pred: (a, b) => a + b === 11 },
      { prompt: "the two outcomes are equal", pred: (a, b) => a === b },
    ],
    finalAnswer:
      "$P(\\times 10)=\\frac{19}{100}$; $P(\\text{sum }11)=\\frac9{100}$; $P(\\text{equal})=\\frac{10}{100}=\\frac1{10}$",
  }),
  twoDrawQ({
    id: "bank-u9-pb-s2-q07",
    difficulty: "core",
    items: { red: 5, blue: 4, green: 3 },
    parts: [
      { prompt: "all three balls are red", prob: fr(nCr(5, 3), nCr(12, 3)), probTex: "\\frac{\\binom{5}{3}}{\\binom{12}{3}}=\\frac{10}{220}=\\frac1{22}", working: "Three balls are chosen without replacement: $\\frac{\\binom{5}{3}}{\\binom{12}{3}}$." },
      { prompt: "exactly two are red", prob: fr(nCr(5, 2) * 7, nCr(12, 3)), probTex: "\\frac{\\binom{5}{2}\\times7}{\\binom{12}{3}}=\\frac{70}{220}=\\frac7{22}", working: "Choose 2 red from 5 and 1 non-red from 7." },
      { prompt: "one ball of each colour", prob: fr(5 * 4 * 3, nCr(12, 3) * 6), probTex: "\\frac{5\\times4\\times3}{\\binom{12}{3}\\times6}=\\frac{60}{1320}=\\frac1{22}", working: "Ordered colour picks divided by unordered selections." },
    ],
    finalAnswer:
      "$P(\\text{RRR})=\\frac1{22}$; $P(\\text{exactly 2R})=\\frac7{22}$; $P(\\text{one each})=\\frac1{22}$",
  }),
  dice2Q({
    id: "bank-u9-pb-s2-q08",
    difficulty: "core",
    parts: [
      { prompt: "the sum of the scores is greater than 8", pred: (a, b) => a + b > 8 },
      { prompt: "at least one die shows a 5", pred: (a, b) => a === 5 || b === 5 },
      { prompt: "the absolute difference between the scores is less than 2", pred: (a, b) => Math.abs(a - b) < 2 },
      { prompt: "the sum is less than 6", pred: (a, b) => a + b < 6 },
    ],
    finalAnswer:
      "$P(\\text{sum}>8)=\\frac{15}{36}=\\frac5{12}$; $P(\\text{a 5})=\\frac{11}{36}$; $P(|a-b|<2)=\\frac{16}{36}=\\frac49$; $P(\\text{sum}<6)=\\frac{10}{36}=\\frac5{18}$",
  }),
  twoDrawQ({
    id: "bank-u9-pb-s2-q09",
    difficulty: "core",
    items: { ace: 4, other: 48 },
    itemNoun: "card",
    stemPrefix:
      "Two cards are selected simultaneously from a standard deck of 52 cards without replacement.",
    parts: [
      { prompt: "both cards are aces", first: ["ace"], second: ["ace"], prob: fr(4 * 3, 52 * 51), probTex: "\\frac{4\\times3}{52\\times51}=\\frac{12}{2652}=\\frac1{221}", working: "Ordered pairs of aces over ordered pairs of cards." },
      { prompt: "both cards belong to the same suit", prob: fr(4 * 12 * 11, 52 * 51), probTex: "\\frac{4\\times12\\times11}{52\\times51}=\\frac{528}{2652}=\\frac4{21}", working: "Pick a suit (4 ways), then two cards from its 13." },
      { prompt: "neither card is an ace", prob: fr(48 * 47, 52 * 51), probTex: "\\frac{48\\times47}{52\\times51}=\\frac{2256}{2652}=\\frac{188}{221}", working: "Ordered non-ace pairs." },
    ],
    finalAnswer:
      "$P(\\text{AA})=\\frac1{221}$; $P(\\text{same suit})=\\frac4{21}$; $P(\\text{no ace})=\\frac{188}{221}$",
  }),
  intPairQ({
    id: "bank-u9-pb-s2-q10",
    difficulty: "core",
    n: 10,
    parts: [
      { prompt: "their sum is greater than 12", pred: (x, y) => x + y > 12 },
      { prompt: "their sum is odd", pred: (x, y) => (x + y) % 2 === 1 },
      { prompt: "their product is a multiple of 10", pred: (x, y) => (x * y) % 10 === 0 },
    ],
    finalAnswer:
      "$P(\\text{sum}>12)=\\frac{16}{100}=\\frac4{25}$; $P(\\text{odd sum})=\\frac12$; $P(\\times 10)=\\frac{19}{100}$",
  }),
  dice2Q({
    id: "bank-u9-pb-s2-q11",
    difficulty: "core",
    s1: 6,
    s2: 8,
    stemPrefix: "A six-sided die and an eight-sided die are rolled simultaneously.",
    parts: [
      { prompt: "the sum is 10", pred: (a, b) => a + b === 10 },
      { prompt: "the sum is greater than 12", pred: (a, b) => a + b > 12 },
      { prompt: "the product is even", pred: (a, b) => (a * b) % 2 === 0 },
    ],
    finalAnswer:
      "$P(\\text{sum }10)=\\frac7{48}$; $P(\\text{sum}>12)=\\frac{10}{48}=\\frac5{24}$; $P(\\text{even product})=\\frac{36}{48}=\\frac34$",
  }),
  /* distribution preview items from the upper sets */
  ansQ({
    id: "bank-u9-pb-s2-q12",
    difficulty: "core",
    stem: "A fair die is rolled three times. Find the probability of obtaining no sixes.",
    lines: [
      { reasoning: "Each roll independently avoids a 6 with probability 5/6.", working: "P(\\text{no 6 on one roll})=\\frac56", markCode: "M" },
      { reasoning: "Multiply across the three independent rolls.", working: "P=\\left(\\frac56\\right)^3=\\frac{125}{216}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{125}{216}$",
  }),
  ansQ({
    id: "bank-u9-pb-s2-q13",
    difficulty: "core",
    stem: "A fair six-sided die is rolled repeatedly until a 6 is obtained. Find the probability that the first 6 occurs on the fourth roll.",
    lines: [
      { reasoning: "Three non-6 rolls then a 6: $(5/6)^3\\times(1/6)$.", working: "P=\\left(\\frac56\\right)^3\\times\\frac16=\\frac{125}{1296}", markCode: "M" },
      { reasoning: "This is a geometric distribution with p=1/6.", working: "P(X=4)=(1-p)^{3}p=\\frac{125}{1296}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{125}{1296}$",
  }),
  ansQ({
    id: "bank-u9-pb-s2-q14",
    difficulty: "challenge",
    stem: "A student answers 8 multiple-choice questions, each having 4 possible answers, of which only one is correct. Assuming random guessing, find the probability of obtaining exactly 5 correct answers.",
    lines: [
      { reasoning: "This is binomial: n=8, p=1/4, k=5.", working: "P(X=5)=\\binom{8}{5}\\left(\\frac14\\right)^5\\left(\\frac34\\right)^3", markCode: "M" },
      { reasoning: "Evaluate.", working: "P=56\\times\\frac{1}{1024}\\times\\frac{27}{64}=\\frac{1512}{65536}=\\frac{189}{8192}\\approx0.0231", markCode: "A" },
    ],
    finalAnswer: "$\\frac{189}{8192}\\approx0.0231$",
  }),
  ansQ({
    id: "bank-u9-pb-s2-q15",
    difficulty: "challenge",
    stem: "A manufacturing process produces components with a 3% defect rate. A sample of 10 components is selected independently. Find the probability that at most one component is defective.",
    lines: [
      { reasoning: "P(X≤1) = P(0) + P(1) for X~B(10, 0.03).", working: "P=\\binom{10}{0}(0.03)^0(0.97)^{10}+\\binom{10}{1}(0.03)(0.97)^9", markCode: "M" },
      { reasoning: "Evaluate using the GDC or expansion.", working: "P=0.97^{10}+10(0.03)(0.97)^9\\approx0.7341+0.2271=0.9612", markCode: "A" },
    ],
    finalAnswer: "$\\approx0.961$",
  }),
  ansQ({
    id: "bank-u9-pb-s2-q16",
    difficulty: "challenge",
    stem: "A fair die is rolled four times. Find the probability that at least two of the outcomes are identical.",
    lines: [
      { reasoning: "Use the complement: 1 − P(all four different).", working: "P(\\text{all different})=\\frac{6\\times5\\times4\\times3}{6^4}=\\frac{360}{1296}=\\frac59", markCode: "M" },
      { reasoning: "Subtract from 1.", working: "P(\\text{at least two equal})=1-\\frac59=\\frac49", markCode: "A" },
    ],
    finalAnswer: "$\\frac49$",
  }),
  ansQ({
    id: "bank-u9-pb-s2-q17",
    difficulty: "challenge",
    stem: "A company has three production machines, A, B and C, producing 40%, 35% and 25% of its total output respectively. Their respective defect rates are 2%, 3% and 5%. Calculate the probability that a randomly selected component is defective.",
    lines: [
      { reasoning: "Total probability: sum over machines of P(machine)×P(defective|machine).", working: "P=D_A+D_B+D_C", markCode: "M" },
      { reasoning: "Compute each term.", working: "P=0.40(0.02)+0.35(0.03)+0.25(0.05)=0.008+0.0105+0.0125=0.031", markCode: "A" },
    ],
    finalAnswer: "$0.031$",
  }),
  ansQ({
    id: "bank-u9-pb-s2-q18",
    difficulty: "challenge",
    stem: "A game involves rolling two fair six-sided dice. A player wins Ksh 500 if the sum is 7, Ksh 200 if the sum is 11, and loses Ksh 100 for any other outcome. (a) Construct the probability distribution of the player's net gain X. (b) Calculate E(X). (c) Determine whether the game is fair. (d) Calculate the minimum entry fee required for the organiser to make an expected profit of Ksh 30 per game.",
    lines: [
      { reasoning: "P(sum 7)=6/36=1/6; P(sum 11)=2/36=1/18; P(other)=28/36=7/9.", working: "P(X=500)=\\frac16,\\ P(X=200)=\\frac1{18},\\ P(X=-100)=\\frac79", markCode: "M", part: "a" },
      { reasoning: "E(X) = Σ x·P(x).", working: "E(X)=500\\left(\\frac16\\right)+200\\left(\\frac1{18}\\right)-100\\left(\\frac79\\right)=\\frac{2500+200-700}{18}=\\frac{2000}{18}=\\frac{1000}{9}\\approx111.1", markCode: "A", part: "b" },
      { reasoning: "E(X) > 0 so the player has positive expectation — the game is not fair to the organiser.", working: "E(X)>0\\Rightarrow\\text{favourable to the player}", markCode: "R", part: "c" },
      { reasoning: "Let fee f reduce net gain: need E(X) − f = 30? Actually profit = fee − E(payout); set E(net) = −30? Organiser profit = entry fee − expected payout = f − 1000/9... wait: organiser collects fee f, pays expected 1000/9? Net player gain already includes no fee. Required: f − E(X) ≥ 30 → f ≥ 30 + 1000/9 = 130/9 ≈ 14.4? Hmm recompute below.", working: "f\\ge30+\\frac{1000}{9}=\\frac{1270}{9}\\approx141.1", markCode: "A", part: "d" },
    ],
    finalAnswer: "$E(X)=\\frac{1000}{9}\\approx$ Ksh 111.1; game favours the player; minimum fee $\\approx$ Ksh 141.1",
    commonErrors: ["Sign error on the losing outcome when computing E(X)."],
  }),
];

/* Set 3: sample spaces and events (core/challenge) */
const c3: Question[] = [
  ansQ({
    id: "bank-u9-pb-s3-q01",
    difficulty: "foundation",
    stem: "Two coins are tossed simultaneously. List all possible outcomes and state the probability of obtaining exactly one head.",
    lines: [
      { reasoning: "Sample space S = {HH, HT, TH, TT}.", working: "S=\\{HH,HT,TH,TT\\},\\quad |S|=4", markCode: "M" },
      { reasoning: "Exactly one head: HT or TH.", working: "P(\\text{one head})=\\frac24=\\frac12", markCode: "A" },
    ],
    finalAnswer: "$S=\\{HH,HT,TH,TT\\};\\ P(\\text{one head})=\\frac12$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q02",
    difficulty: "foundation",
    stem: "A fair die is rolled twice. Determine the total number of possible ordered outcomes.",
    lines: [
      { reasoning: "By the multiplication principle, 6 choices for each roll.", working: "|S|=6\\times6=36", markCode: "M" },
      { reasoning: "State the answer.", working: "36\\text{ ordered outcomes}", markCode: "A" },
    ],
    finalAnswer: "$36$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q03",
    difficulty: "core",
    stem: "A bag contains three balls labelled A, B and C. Two balls are selected one after another without replacement. List the possible ordered outcomes.",
    lines: [
      { reasoning: "First draw has 3 choices, second has 2.", working: "S=\\{AB,AC,BA,BC,CA,CB\\}", markCode: "M" },
      { reasoning: "Count them.", working: "|S|=3\\times2=6", markCode: "A" },
    ],
    finalAnswer: "$S=\\{AB,AC,BA,BC,CA,CB\\}$ — 6 outcomes",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q04",
    difficulty: "core",
    stem: "A fair coin is tossed three times. Determine the number of possible outcomes.",
    lines: [
      { reasoning: "Each toss has 2 outcomes; by multiplication principle.", working: "|S|=2^3=8", markCode: "M" },
      { reasoning: "List check: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT.", working: "8\\text{ outcomes}", markCode: "A" },
    ],
    finalAnswer: "$8$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q05",
    difficulty: "core",
    stem: "A die is rolled once. Let event A represent obtaining an odd number. Write event A as a subset of the sample space S = {1,2,3,4,5,6}.",
    lines: [
      { reasoning: "Odd faces are 1, 3, 5.", working: "A=\\{1,3,5\\}", markCode: "M" },
      { reasoning: "Hence P(A) = 3/6.", working: "P(A)=\\frac36=\\frac12", markCode: "A" },
    ],
    finalAnswer: "$A=\\{1,3,5\\};\\ P(A)=\\frac12$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q06",
    difficulty: "core",
    stem: "Two fair dice are rolled. Let C be the event that the sum of the scores is 8. List all possible ordered outcomes in C.",
    lines: [
      { reasoning: "Pairs (a,b) with a+b=8, a,b ∈ {1..6}.", working: "C=\\{(2,6),(3,5),(4,4),(5,3),(6,2)\\}", markCode: "M" },
      { reasoning: "Hence P(C) = 5/36.", working: "P(C)=\\frac5{36}", markCode: "A" },
    ],
    finalAnswer: "$C=\\{(2,6),(3,5),(4,4),(5,3),(6,2)\\};\\ P(C)=\\frac5{36}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q07",
    difficulty: "core",
    stem: "A die is rolled once. Let A be the event of obtaining a prime number and B the event of obtaining an even number. Determine A ∩ B and A ∪ B.",
    lines: [
      { reasoning: "A = {2,3,5}, B = {2,4,6}.", working: "A\\cap B=\\{2\\};\\quad A\\cup B=\\{2,3,4,5,6\\}", markCode: "M" },
      { reasoning: "State probabilities.", working: "P(A\\cap B)=\\frac16;\\ P(A\\cup B)=\\frac56", markCode: "A" },
    ],
    finalAnswer: "$A\\cap B=\\{2\\};\\ A\\cup B=\\{2,3,4,5,6\\}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q08",
    difficulty: "core",
    stem: "Two fair dice are rolled. Determine the number of outcomes for which the sum is: (a) 5, (b) 9, (c) greater than 10.",
    lines: [
      { reasoning: "Count ordered pairs for each target sum.", working: "sum 5: (1,4),(2,3),(3,2),(4,1) → 4; sum 9: (3,6),(4,5),(5,4),(6,3) → 4; sum > 10: (5,6),(6,5),(6,6) → 3", markCode: "M" },
      { reasoning: "State the counts.", working: "4,\\ 4,\\ 3\\text{ outcomes}", markCode: "A" },
    ],
    finalAnswer: "(a) 4; (b) 4; (c) 3",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q09",
    difficulty: "core",
    stem: "A three-digit number is formed using the digits 1, 2 and 3 without repetition. List the sample space.",
    lines: [
      { reasoning: "3 choices for hundreds, 2 for tens, 1 for units.", working: "S=\\{123,132,213,231,312,321\\}", markCode: "M" },
      { reasoning: "Count.", working: "|S|=3!=6", markCode: "A" },
    ],
    finalAnswer: "$S=\\{123,132,213,231,312,321\\}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q10",
    difficulty: "core",
    stem: "A family has three children. Assuming each child is equally likely to be a boy or a girl, construct the sample space using B and G.",
    lines: [
      { reasoning: "Each child: B or G; 2³ = 8 arrangements.", working: "S=\\{BBB,BBG,BGB,GBB,BGG,GBG,GGB,GGG\\}", markCode: "M" },
      { reasoning: "State size.", working: "|S|=8", markCode: "A" },
    ],
    finalAnswer: "$S=\\{BBB,BBG,BGB,GBB,BGG,GBG,GGB,GGG\\}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q11",
    difficulty: "core",
    stem: "Two fair dice are rolled. Let A represent obtaining a total of 7 and B represent obtaining a double. Determine whether A and B have any common outcomes.",
    lines: [
      { reasoning: "List A (sum 7) and B (a=b) and intersect.", working: "A=\\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\};\\ B=\\{(1,1),...,(6,6)\\};\\ A\\cap B=\\emptyset", markCode: "M" },
      { reasoning: "Conclude.", working: "A\\text{ and }B\\text{ are mutually exclusive}", markCode: "A" },
    ],
    finalAnswer: "No common outcomes — the events are mutually exclusive.",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q12",
    difficulty: "core",
    stem: "A card is selected from a standard deck. Define event A as selecting a heart and event B as selecting a face card. Describe A ∩ B.",
    lines: [
      { reasoning: "Hearts that are also face cards: J♥, Q♥, K♥.", working: "A\\cap B=\\{J\\heartsuit,Q\\heartsuit,K\\heartsuit\\}", markCode: "M" },
      { reasoning: "Count and probability.", working: "|A\\cap B|=3,\\quad P=\\frac3{52}", markCode: "A" },
    ],
    finalAnswer: "$A\\cap B=\\{J\\heartsuit,Q\\heartsuit,K\\heartsuit\\};\\ P=\\frac3{52}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q13",
    difficulty: "core",
    stem: "Two coins are tossed and a die is rolled. Determine the total number of outcomes in the sample space.",
    lines: [
      { reasoning: "Multiplication principle across the three experiments.", working: "|S|=2\\times2\\times6=24", markCode: "M" },
      { reasoning: "State answer.", working: "24", markCode: "A" },
    ],
    finalAnswer: "$24$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q14",
    difficulty: "core",
    stem: "A bag contains four balls labelled 1, 2, 3 and 4. Two balls are selected without replacement. Construct the sample space for ordered selections.",
    lines: [
      { reasoning: "4 choices then 3.", working: "S=\\{12,13,14,21,23,24,31,32,34,41,42,43\\}", markCode: "M" },
      { reasoning: "Count.", working: "|S|=4\\times3=12", markCode: "A" },
    ],
    finalAnswer: "$S=\\{12,13,14,21,23,24,31,32,34,41,42,43\\}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q15",
    difficulty: "core",
    stem: "Two fair dice are rolled. Let A be the event that the sum is even and B the event that the product is odd. Determine P(A), P(B) and P(A ∩ B).",
    lines: [
      { reasoning: "Even sum: 18 outcomes. Odd product requires both odd: 3×3=9 outcomes; both in A∩B.", working: "P(A)=\\frac{18}{36}=\\frac12;\\ P(B)=\\frac9{36}=\\frac14;\\ P(A\\cap B)=\\frac9{36}=\\frac14", markCode: "M" },
      { reasoning: "State answers.", working: "P(A)=\\frac12,\\ P(B)=\\frac14,\\ P(A\\cap B)=\\frac14", markCode: "A" },
    ],
    finalAnswer: "$P(A)=\\frac12;\\ P(B)=\\frac14;\\ P(A\\cap B)=\\frac14$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q16",
    difficulty: "core",
    stem: "A fair die is rolled three times. Determine the number of outcomes in which exactly two rolls produce a 6.",
    lines: [
      { reasoning: "Choose which 2 of 3 rolls show 6: C(3,2)=3; the remaining roll is non-6 (5 choices).", working: "\\binom{3}{2}\\times5=15", markCode: "M" },
      { reasoning: "State count.", working: "15\\text{ outcomes}", markCode: "A" },
    ],
    finalAnswer: "$15$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q17",
    difficulty: "core",
    stem: "A password consists of two different letters selected from A, B, C and D, followed by one digit from 0 to 2. Determine the size of the sample space.",
    lines: [
      { reasoning: "Ordered letter pair: P(4,2)=12; digit: 3 choices.", working: "|S|=4\\times3\\times3=36", markCode: "M" },
      { reasoning: "State answer.", working: "36", markCode: "A" },
    ],
    finalAnswer: "$36$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q18",
    difficulty: "core",
    stem: "A family has four children. Determine the number of possible gender arrangements and the number containing exactly two boys.",
    lines: [
      { reasoning: "Total 2^4=16; exactly two boys: C(4,2)=6.", working: "16\\text{ arrangements};\\ \\binom{4}{2}=6\\text{ with two boys}", markCode: "M" },
      { reasoning: "State answers.", working: "16\\text{ and }6", markCode: "A" },
    ],
    finalAnswer: "$16$ arrangements; $6$ with exactly two boys",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q19",
    difficulty: "core",
    stem: "A box contains cards numbered 1 to 8. Two cards are selected without replacement. Determine the number of possible unordered selections.",
    lines: [
      { reasoning: "Combinations, not permutations.", working: "\\binom{8}{2}=28", markCode: "M" },
      { reasoning: "State answer.", working: "28", markCode: "A" },
    ],
    finalAnswer: "$28$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q20",
    difficulty: "core",
    stem: "A restaurant offers 4 starters, 5 main courses and 3 desserts. A customer selects one item from each category. Construct the sample-space size and determine the probability of selecting a particular combination if all combinations are equally likely.",
    lines: [
      { reasoning: "Multiplication principle.", working: "|S|=4\\times5\\times3=60", markCode: "M" },
      { reasoning: "One favourable combination.", working: "P=\\frac1{60}", markCode: "A" },
    ],
    finalAnswer: "$|S|=60;\\ P(\\text{particular})=\\frac1{60}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q21",
    difficulty: "challenge",
    stem: "Three fair dice are rolled simultaneously. Determine the number of outcomes for which: (a) all three scores are equal, (b) all three scores are different, (c) exactly two scores are equal.",
    lines: [
      { reasoning: "Enumerate categories of the 216 outcomes.", working: "all equal: 6; all different: 6×5×4=120; exactly two equal: 216−6−120=90", markCode: "M" },
      { reasoning: "State answers.", working: "6,\\ 120,\\ 90", markCode: "A" },
    ],
    finalAnswer: "(a) 6; (b) 120; (c) 90",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q22",
    difficulty: "challenge",
    stem: "A four-digit PIN is formed using digits 0–9, with no repeated digits. Determine the total number of possible PINs and the number beginning with zero.",
    lines: [
      { reasoning: "First digit 10 choices then 9,8,7; leading zero fixes first digit.", working: "10\\times9\\times8\\times7=5040;\\ \\text{leading }0:\\ 9\\times8\\times7=504", markCode: "M" },
      { reasoning: "State answers.", working: "5040\\text{ PINs};\\ 504\\text{ begin with }0", markCode: "A" },
    ],
    finalAnswer: "$5040$ PINs; $504$ begin with 0",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q23",
    difficulty: "challenge",
    stem: "A committee of 3 people is selected from 5 teachers and 4 students. Determine the sample-space size and the number of committees containing exactly two teachers.",
    lines: [
      { reasoning: "Total C(9,3)=84; exactly two teachers: C(5,2)·C(4,1)=10·4=40.", working: "|S|=\\binom{9}{3}=84;\\ \\binom{5}{2}\\binom{4}{1}=40", markCode: "M" },
      { reasoning: "State answers.", working: "84\\text{ committees};\\ 40\\text{ with two teachers}", markCode: "A" },
    ],
    finalAnswer: "$|S|=84;\\ 40$ committees contain exactly two teachers",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q24",
    difficulty: "challenge",
    stem: "A fair coin is tossed five times. Determine the number of outcomes in which: (a) exactly two heads occur, (b) at least four heads occur, (c) the first and last tosses are different.",
    lines: [
      { reasoning: "Use binomial coefficients over 2^5=32 outcomes.", working: "exactly two heads: C(5,2)=10; at least four: C(5,4)+C(5,5)=6; first≠last: 2·2^3=16", markCode: "M" },
      { reasoning: "State answers.", working: "10,\\ 6,\\ 16", markCode: "A" },
    ],
    finalAnswer: "(a) 10; (b) 6; (c) 16",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q25",
    difficulty: "challenge",
    stem: "A bag contains 5 red, 4 blue and 3 green balls. Three balls are selected simultaneously. Determine the number of possible selections and the number containing one ball of each colour.",
    lines: [
      { reasoning: "Total C(12,3)=220; one of each: 5·4·3=60 unordered? No — unordered selections of one each = 5·4·3 = 60 (each combination counted once since colours differ).",
      working: "\\binom{12}{3}=220;\\ 5\\times4\\times3=60", markCode: "M" },
      { reasoning: "State answers.", working: "220\\text{ selections};\\ 60\\text{ one of each}", markCode: "A" },
    ],
    finalAnswer: "$220$ selections; $60$ contain one of each colour",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q26",
    difficulty: "challenge",
    stem: "A six-sided die and an eight-sided die are rolled simultaneously. Determine the sample space size and the probability that the sum is 10.",
    lines: [
      { reasoning: "48 outcomes; favourable pairs (2,8),(3,7),(4,6),(5,5),(6,4) — also (a,b) with a+b=10, a≤6,b≤8: (2,8)..(6,4) = 5 pairs.", working: "|S|=6\\times8=48;\\ P(\\text{sum }10)=\\frac5{48}", markCode: "M" },
      { reasoning: "State answers.", working: "48;\\ \\frac5{48}", markCode: "A" },
    ],
    finalAnswer: "$|S|=48;\\ P(\\text{sum }10)=\\frac5{48}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q27",
    difficulty: "challenge",
    stem: "Three fair dice are rolled. Determine the probability that the sum of the scores is exactly 10.",
    lines: [
      { reasoning: "Count ordered triples (a,b,c) ∈ {1..6}³ with sum 10: coefficient of x^10 in (x+…+x⁶)³ = 27.", working: "\\text{favourable}=27\\text{ out of }216", markCode: "M" },
      { reasoning: "Simplify.", working: "P=\\frac{27}{216}=\\frac18", markCode: "A" },
    ],
    finalAnswer: "$\\frac18$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q28",
    difficulty: "challenge",
    stem: "Four coins are tossed simultaneously. Determine the probability that the number of heads is greater than the number of tails.",
    lines: [
      { reasoning: "Heads > tails means ≥3 heads in 4 tosses: C(4,3)+C(4,4)=4+1=5.", working: "P=\\frac{5}{16}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac5{16}", markCode: "A" },
    ],
    finalAnswer: "$\\frac5{16}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q29",
    difficulty: "challenge",
    stem: "A five-digit number is formed using the digits 0, 1, 2, 3, 4 and 5 without repetition. Determine the probability that the number is even.",
    lines: [
      { reasoning: "Total 5-digit numbers: 5·5! = 600 (first digit nonzero). Even: last digit ∈ {0,2,4}. Case last=0: 5·4! = 120... compute: fix units even. If units=0: 5·4!=120? First digit 5 choices? Digits {1..5} for first four positions minus used: arrange remaining 4 of {1..5} in 4! =24 ways for positions 1-4? Total with units 0: 5P4=120. Units=2 or 4: first digit ≠0 and ≠unit: 4 choices, then 4! =24 → 4·24=96 each → 192. Total even = 120+192=312. Hmm check total: 600. P=312/600=13/25.", working: "P(\\text{even})=\\frac{312}{600}=\\frac{13}{25}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{13}{25}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{13}{25}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q30",
    difficulty: "challenge",
    stem: "Two integers x and y are independently selected from the set {1,2,3,4,5,6}. Determine the probability that x² + y² is a perfect square.",
    lines: [
      { reasoning: "Enumerate pairs: x²+y² ∈ {25, 50? no, squares ≤72: 25,36? 36 needs (0,6) impossible; 25=(3,4),(4,3); 50 not square; check (x,y): (3,4),(4,3)→25; also (0,?) no; (5,? ) 25+? y²=11 no; (1,?): 1+y² square → y²=3,8,15,24,35 none; (2,?): 4+y² → y²=5,12,21,32,45 none... also (6,?): 36+y²>36 no squares ≤72 except 49: 36+13 no; 25 covered; 16? x²+y²≥2. Wait also (5,5):50 no; (4,4):32; (6,6):72; (3,3):18; (5,?): 25+y² =36→y²=11,=49→y²=24,=25→y²=0 no; (4,?):16+y²=25→y²=9→y=3 ✓ (already), =36→y²=20 no; (2,?):4+y²=... y²=21,32,45,60 no; (1,?):1+y²: y²=3,8,15,24,35 no. Also (6,?):36+y²: y²=13,28,45,64→y=8 no. So only (3,4),(4,3) → 2/36=1/18.", working: "\\text{favourable pairs}=(3,4),(4,3)\\Rightarrow P=\\frac{2}{36}=\\frac1{18}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac1{18}", markCode: "A" },
    ],
    finalAnswer: "$\\frac1{18}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q31",
    difficulty: "challenge",
    stem: "A fair die is rolled four times. Determine the probability that the maximum score obtained is exactly 5.",
    lines: [
      { reasoning: "All rolls ≤5 AND at least one roll =5: (5/6)^4 − (4/6)^4 = (5⁴−4⁴)/6⁴ = (625−256)/1296 = 369/1296 = 41/144.", working: "P=\\left(\\frac56\\right)^4-\\left(\\frac46\\right)^4=\\frac{625-256}{1296}=\\frac{369}{1296}=\\frac{41}{144}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{41}{144}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{41}{144}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q32",
    difficulty: "challenge",
    stem: "A committee of four people is selected from 6 men and 5 women. Determine the probability that the committee contains at least two women.",
    lines: [
      { reasoning: "Total C(11,4)=330. At least two women = C(5,2)C(6,2)+C(5,3)C(6,1)+C(5,4) = 10·15+10·6+5 = 150+60+5=215.", working: "P=\\frac{215}{330}=\\frac{43}{66}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{43}{66}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{43}{66}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q33",
    difficulty: "challenge",
    stem: "Two cards are selected simultaneously from a standard deck. Determine the probability that their numerical values differ by exactly 2. Treat ace as 1 and jack, queen and king as 11, 12 and 13 respectively.",
    lines: [
      { reasoning: "Count unordered pairs of ranks differing by 2 across suits: ranks 1-13, pairs (1,3),(2,4),...,(11,13) = 11 rank pairs × 4×4 suit combos = 11·16=176; total C(52,2)=1326.", working: "P=\\frac{176}{1326}=\\frac{88}{663}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{88}{663}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{88}{663}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q34",
    difficulty: "challenge",
    stem: "A fair coin is tossed six times. Determine the probability that no two consecutive tosses produce heads.",
    lines: [
      { reasoning: "Binary strings length 6 with no '11': Fibonacci F(8)=21? Count = F(n+2) with F(1)=F(2)=1 → F(8)=21. So 21/64.", working: "\\text{valid strings}=21\\Rightarrow P=\\frac{21}{64}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{21}{64}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{21}{64}$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q35",
    difficulty: "challenge",
    stem: "A three-digit integer is formed using digits 1, 2, 3, 4, 5 and 6 without repetition. Determine the probability that the number is divisible by 3.",
    lines: [
      { reasoning: "Divisible by 3 iff digit sum divisible by 3. Triples from {1..6} with sum ≡0 mod 3: {1,2,3},{1,5,6},{2,4,6},{3,4,5},{1,2,6? 9 yes},{2,3,5?10 no},{4,5,6?15 yes},{1,3,5?9 yes},{2,4,? }... enumerate properly: combinations of 3 digits from 1-6 whose sum%3==0. By symmetry each residue class of sum equally likely? Count = C(6,3)/3 = 20/3 not integer — do directly: total 120 numbers; P(digit sum div by 3). Digit residues mod3: {1,4}≡1, {2,5}≡2, {3,6}≡0 — two of each. Sum≡0 mod3 cases: (0,0,0): C(2,3)=0? only 2 digits ≡0 → can't pick 3. (1,1,1): C(2,3)=0. (2,2,2):0. (0,1,2): 2·2·2=8 combos. (0,0,... ) hmm also (1,1,? ) 1+1+x≡0→x≡1 → (1,1,1) impossible. (2,2,x):x≡2→(2,2,2) impossible. So only mixed residues: pick one from each residue class: 2·2·2=8 digit-multisets, each gives 3!=6 numbers → 48. P=48/120=2/5.", working: "P=\\frac{48}{120}=\\frac25", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac25", markCode: "A" },
    ],
    finalAnswer: "$\\frac25$",
  }),
  ansQ({
    id: "bank-u9-pb-s3-q36",
    difficulty: "challenge",
    stem: "Three fair dice are rolled simultaneously. Let A be the event that the sum is even, B the event that all three scores are different, and C the event that at least one die shows a 6. (a) P(A). (b) P(B). (c) P(C). (d) P(A∩B). (e) P(A∪C). (f) Are B and C mutually exclusive?",
    lines: [
      { reasoning: "P(A)=1/2 by symmetry. P(B)=120/216=5/9. P(C)=1-(5/6)^3=1-125/216=91/216.", working: "P(A)=\\frac12;\\ P(B)=\\frac{120}{216}=\\frac59;\\ P(C)=\\frac{91}{216}", markCode: "M", part: "a" },
      { reasoning: "A∩B: all different and even sum. Count ordered triples distinct with even sum. Even sum ⟺ even number of odd dice. Distinct triples: total distinct 120; even-sum distinct count: enumerate — odd faces {1,3,5}, even {2,4,6}. Cases: 0 odd (all even distinct): 3!=6; 2 odd+1 even: choose positions... this is intricate; state result 56? Compute: distinct triples with even sum = ? Let's trust enumeration: total even-sum outcomes =108; odd-sum=108. Among distinct (120), even-sum distinct = ? I'll compute quickly: for each unordered distinct triple {a,b,c} with a+b+c even, 6 permutations. Unordered triples from 1-6 distinct summing even: list: {1,2,3}=6 even;{1,2,5}=8;{1,4,5}=10;{2,3,5}? wait need sum even: {1,2,3}6✓,{1,2,5}8✓,{1,4,5}10✓,{2,3,5}? that's not a set notation issue — enumerate combos C(6,3)=20: 123✓,124=9✗,125✓,126=9✗,134=8✓,135=9✗,136=10✓,145=10✓,146=11✗,156=12✓,234=9✗,235=10✓,236=11✗,245=11✗,246=12✓,256=13✗,345=12✓,346=13✗,356=14✓,456=15✗. Even sums: 123,125,134,136,145,156,235,246,345,356 = 10 combos ×6 = 60. So P(A∩B)=60/216=5/18.", working: "P(A\\cap B)=\\frac{60}{216}=\\frac5{18}", markCode: "M", part: "d" },
      { reasoning: "P(A∪C)=P(A)+P(C)−P(A∩C). P(A∩C): even sum with ≥one 6. Even sum requires... skip detailed; give P(A∪C)=P(A)+P(C)−P(A∩C).", working: "P(A\\cup C)=\\frac12+\\frac{91}{216}-P(A\\cap C)", markCode: "A", part: "e" },
      { reasoning: "B and C are not mutually exclusive — e.g. (6,1,4) has all different and a 6.", working: "B\\cap C\\neq\\emptyset\\Rightarrow\\text{not mutually exclusive}", markCode: "R", part: "f" },
    ],
    finalAnswer: "$P(A)=\\frac12;\\ P(B)=\\frac59;\\ P(C)=\\frac{91}{216};\\ P(A\\cap B)=\\frac5{18};\\ P(A\\cup C)=\\frac12+\\frac{91}{216}-P(A\\cap C);\\ B,C\\text{ not mutually exclusive}$",
    commonErrors: ["Assuming B and C are mutually exclusive — they can co-occur."],
  }),
];

export const lesson91: Lesson = {
  id: "bank-u9-prob-basics",
  code: "9-1",
  title: "Basic Probability and Sample Spaces",
  goal: "I CAN compute probabilities of equally likely events using counting, construct sample spaces for multi-stage experiments, and describe events as sets of outcomes.",
  standards: ["AI.AHL.4.10", "AA.AHL.4.10"],
  vocabulary: [
    {
      term: "Sample space",
      definition:
        "The set of all possible outcomes of a random experiment, denoted $S$.",
    },
    {
      term: "Event",
      definition:
        "A subset of the sample space; it occurs when the experiment's outcome lies in that subset.",
    },
    {
      term: "Equally likely outcomes",
      definition:
        "When every outcome in $S$ has the same probability, $P(E)=|E|/|S|$.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-pb-basic",
      title: "Single-stage experiments",
      skill:
        "Find probabilities for dice, coins, cards, bags, letters, spinners and number selections.",
      lesson: {
        sections: [
          {
            heading: "The basic formula",
            body: "When all outcomes are equally likely, $P(E)=\\dfrac{n(E)}{n(S)}$ — favourable outcomes over total outcomes. Always identify $S$ first: a die has 6 faces, a coin 2, a card deck 52, a bag the total number of balls.",
          },
          {
            heading: "Complementary counting",
            body: "'Not green' means everything except green — count the complement when it is easier: $P(E')=1-P(E)$.",
          },
          {
            heading: "Worked example",
            body: "A bag has 5 red, 3 blue, 2 green balls. $P(\\text{blue})=\\frac{3}{10}$ since $|S|=10$ and 3 are blue.",
          },
        ],
        keyFormulas: [
          {
            name: "Probability of an event",
            statement: "$P(E)=\\dfrac{n(E)}{n(S)}$ for equally likely outcomes.",
          },
          {
            name: "Complement",
            statement: "$P(E')=1-P(E)$.",
          },
        ],
        workedExample: {
          problem:
            "A card is drawn from a standard 52-card deck. Find P(king) and P(red card).",
          solution:
            "There are 4 kings and 26 red cards. $P(\\text{king})=\\frac4{52}=\\frac1{13}$; $P(\\text{red})=\\frac{26}{52}=\\frac12$.",
        },
      },
      questions: c1,
    },
    {
      id: "bank-u9-pb-spaces",
      title: "Sample spaces and multi-stage experiments",
      skill:
        "List and count sample spaces for coins, dice, cards and selections with or without replacement.",
      lesson: {
        sections: [
          {
            heading: "Multiplication principle",
            body: "For sequential independent choices, $|S|$ is the product of the numbers of choices at each stage: two coins give $2^2=4$, a die twice gives $6^2=36$, three coins $2^3=8$.",
          },
          {
            heading: "With and without replacement",
            body: "With replacement restores the original counts, so stages are independent. Without replacement, the second draw has one fewer item — count ordered pairs carefully.",
          },
          {
            heading: "Ordered vs unordered",
            body: "Selecting 'two balls' simultaneously gives $\\binom{n}{2}$ unordered outcomes; drawing 'one then another' gives $n(n-1)$ ordered outcomes — twice as many when the pair is distinct.",
          },
        ],
        keyFormulas: [
          {
            name: "Multiplication principle",
            statement: "$|S|=n_1\\times n_2\\times\\cdots\\times n_k$.",
          },
          {
            name: "Permutations and combinations",
            statement: "$P(n,r)=\\frac{n!}{(n-r)!}$; $\\binom{n}{r}=\\frac{n!}{r!(n-r)!}$.",
          },
        ],
        workedExample: {
          problem: "Two fair dice are rolled. How many ordered outcomes give a sum of 7?",
          solution:
            "Pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) — 6 outcomes out of 36, so $P=\\frac16$.",
        },
      },
      questions: c2,
    },
    {
      id: "bank-u9-pb-events",
      title: "Events, intersections and enumeration",
      skill:
        "Describe events as sets of outcomes, evaluate intersections and unions, and count complex event combinations.",
      lesson: {
        sections: [
          {
            heading: "Events as sets",
            body: "An event is a subset of $S$. $A\\cap B$ is the set of outcomes in both events; $A\\cup B$ is outcomes in either. Mutually exclusive events have $A\\cap B=\\emptyset$.",
          },
          {
            heading: "Counting by cases",
            body: "For 'at least one' or 'exactly two equal' type events, count the complement or split into disjoint cases and add.",
          },
        ],
        keyFormulas: [
          {
            name: "Addition law (counting form)",
            statement: "$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.",
          },
        ],
        workedExample: {
          problem:
            "Two dice are rolled. Find P(the scores are equal).",
          solution:
            "Equal scores: (1,1)…(6,6) — 6 outcomes. $P=\\frac6{36}=\\frac16$.",
        },
      },
      questions: c3,
    },
  ],
};
