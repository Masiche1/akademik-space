import type { Lesson, Question } from "../../../types.ts";
import { ansQ, pst, countPartsQ } from "./problib.ts";
import { committeeQ } from "./probq.ts";

const M = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "M", 1, part);
const A = (reasoning: string, working: string, part?: string) =>
  pst(reasoning, working, "A", 1, part);

/* ================= T11 set 1-2: selection ================= */

const t11a: Question[] = [
  ansQ({
    id: "bank-u9-perm-s1-q01",
    difficulty: "foundation",
    stem: "A committee of 3 students is selected from a group of 8 students. How many different committees can be formed?",
    lines: [
      { reasoning: "Order does not matter: use C(8,3).", working: "\\binom83=\\frac{8\\times7\\times6}{3\\times2\\times1}=56", markCode: "M" },
      { reasoning: "State answer.", working: "56", markCode: "A" },
    ],
    finalAnswer: "$56$ committees",
  }),
  ansQ({
    id: "bank-u9-perm-s1-q02",
    difficulty: "foundation",
    stem: "A school has 6 boys and 5 girls. A team of 4 students is selected. Find the number of ways to select the team if: (a) there are no restrictions; (b) all four students are girls; (c) exactly two students are boys.",
    lines: [
      { reasoning: "(a) C(11,4).", working: "\\binom{11}4=330", markCode: "M", part: "a" },
      { reasoning: "(b) C(5,4).", working: "\\binom54=5", markCode: "M", part: "b" },
      { reasoning: "(c) C(6,2)·C(5,2).", working: "\\binom62\\binom52=15\\times10=150", markCode: "M", part: "c" },
    ],
    finalAnswer: "(a) 330; (b) 5; (c) 150",
    parts: [
      { label: "a", prompt: "no restrictions", marks: 1 },
      { label: "b", prompt: "all four are girls", marks: 1 },
      { label: "c", prompt: "exactly two are boys", marks: 1 },
    ],
    commonErrors: ["Using permutations when the order of selection does not matter."],
  }),
  committeeQ({
    id: "bank-u9-perm-s1-q03",
    difficulty: "foundation",
    groups: { red: 5, blue: 4 },
    size: 3,
    itemNoun: "balls",
    stemPrefix: "A bag contains 5 red and 4 blue balls. Three balls are selected simultaneously.",
    parts: [{ prompt: "exactly two balls are red", pick: { red: 2, blue: 1 } }],
    finalAnswer: "$P=\\frac{40}{84}=\\frac{10}{21}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s1-q04",
    difficulty: "foundation",
    groups: { heart: 13, other: 39 },
    size: 5,
    itemNoun: "cards",
    stemPrefix: "Five cards are selected at random from a standard deck of 52 cards.",
    parts: [{ prompt: "all five cards are hearts", pick: { heart: 5, other: 0 } }],
    finalAnswer: "$P=\\frac{\\binom{13}5}{\\binom{52}5}=\\frac{33}{66640}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s1-q05",
    difficulty: "foundation",
    groups: { woman: 6, man: 7 },
    size: 3,
    itemNoun: "people",
    stemPrefix: "A group contains 7 men and 6 women. Three people are selected at random.",
    parts: [{ prompt: "all three are women", pick: { woman: 3, man: 0 } }],
    finalAnswer: "$P=\\frac{\\binom63}{\\binom{13}3}=\\frac{10}{143}$",
  }),
  ansQ({
    id: "bank-u9-perm-s1-q06",
    difficulty: "foundation",
    stem: "A password consists of 3 distinct digits selected from 0 to 9. How many different passwords can be formed if the first digit cannot be zero?",
    lines: [
      { reasoning: "First digit: 9 choices (1-9); remaining two digits: P(9,2).", working: "9\\times9\\times8=648", markCode: "M" },
      { reasoning: "State answer.", working: "648", markCode: "A" },
    ],
    finalAnswer: "$648$",
    commonErrors: ["Allowing the first digit to be zero."],
  }),
  committeeQ({
    id: "bank-u9-perm-s1-q07",
    difficulty: "core",
    groups: { defective: 6, good: 14 },
    size: 4,
    itemNoun: "components",
    stemPrefix: "A box contains 6 defective and 14 non-defective components. Four components are selected at random.",
    parts: [{ prompt: "exactly one is defective", pick: { defective: 1, good: 3 } }],
    finalAnswer: "$P=\\frac{\\binom61\\binom{14}3}{\\binom{20}4}=\\frac{728}{1615}$",
  }),
  ansQ({
    id: "bank-u9-perm-s1-q08",
    difficulty: "foundation",
    stem: "A class has 12 students. Three students are selected randomly to represent the class. Find the probability that a particular student is selected.",
    lines: [
      { reasoning: "The particular student is included in C(11,2) of the C(12,3) committees.", working: "P=\\frac{\\binom{11}2}{\\binom{12}3}=\\frac{55}{220}=\\frac14", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac14", markCode: "A" },
    ],
    finalAnswer: "$\\frac14$",
  }),
  committeeQ({
    id: "bank-u9-perm-s1-q09",
    difficulty: "core",
    groups: { ace: 4, other: 48 },
    size: 5,
    itemNoun: "cards",
    stemPrefix: "A standard deck of cards is shuffled and five cards are selected at random.",
    parts: [{ prompt: "exactly two are aces", pick: { ace: 2, other: 3 } }],
    finalAnswer: "$P=\\frac{\\binom42\\binom{48}3}{\\binom{52}5}=\\frac{2162}{54145}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s1-q10",
    difficulty: "core",
    groups: { green: 4, yellow: 5, red: 3 },
    size: 3,
    itemNoun: "counters",
    stemPrefix: "A bag contains 4 green, 5 yellow, and 3 red counters. Three counters are selected simultaneously.",
    parts: [{ prompt: "all three have different colours", fav: 60, favTex: "4\\times5\\times3=60" }],
    finalAnswer: "$P=\\frac{60}{220}=\\frac3{11}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s2-q11",
    difficulty: "core",
    groups: { man: 7, woman: 8 },
    size: 5,
    itemNoun: "people",
    stemPrefix: "A committee of 5 people is selected from 7 men and 8 women.",
    parts: [{ prompt: "the committee contains exactly 3 women", pick: { woman: 3, man: 2 } }],
    finalAnswer: "$P=\\frac{\\binom83\\binom72}{\\binom{15}5}=\\frac{56}{143}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s2-q12",
    difficulty: "challenge",
    groups: { spade: 13, heart: 13, diamond: 13, club: 13 },
    size: 5,
    itemNoun: "cards",
    stemPrefix: "A standard deck of 52 cards is shuffled and five cards are selected at random.",
    parts: [
      { prompt: "all five cards are of the same suit", fav: 5148, favTex: "4\\binom{13}5=5148" },
      { prompt: "exactly three cards are kings", fav: 4512, favTex: "\\binom43\\binom{48}2=4512" },
      { prompt: "exactly two cards are red", fav: 845000, favTex: "\\binom{26}2\\binom{26}3=845000" },
    ],
    finalAnswer: "$P(\\text{same suit})=\\frac{33}{16660}$; $P(\\text{three kings})=\\frac{94}{54145}$; $P(\\text{two red})=\\frac{1625}{4998}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s2-q13",
    difficulty: "core",
    groups: { red: 8, blue: 7 },
    size: 5,
    itemNoun: "balls",
    stemPrefix: "A box contains 8 red and 7 blue balls. Five balls are selected simultaneously.",
    parts: [{ prompt: "at least three are red", atLeast: { red: 3 } }],
    finalAnswer: "$P=\\frac{\\binom83\\binom72+\\binom84\\binom71+\\binom85\\binom70}{\\binom{15}5}=\\frac{82}{143}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s2-q14",
    difficulty: "challenge",
    groups: { boy: 6, girl: 4 },
    size: 4,
    itemNoun: "students",
    stemPrefix: "A group of 10 students consists of 6 boys and 4 girls. Four students are selected randomly.",
    parts: [
      { prompt: "exactly two are girls", pick: { girl: 2, boy: 2 } },
      { prompt: "at least one is a girl", atLeast: { girl: 1 } },
      { prompt: "more boys than girls are selected", atLeast: { boy: 3 } },
    ],
    finalAnswer: "$P(\\text{two girls})=\\frac37$; $P(\\text{at least one girl})=\\frac{13}{14}$; $P(\\text{more boys})=\\frac{19}{42}$",
  }),
  ansQ({
    id: "bank-u9-perm-s2-q15",
    difficulty: "foundation",
    stem: "A lottery requires a player to select 6 numbers from 1 to 49. Find the number of possible selections.",
    lines: [
      { reasoning: "Order does not matter.", working: "\\binom{49}6=13\\,983\\,816", markCode: "M" },
      { reasoning: "State answer.", working: "13\\,983\\,816", markCode: "A" },
    ],
    finalAnswer: "$13\\,983\\,816$",
  }),
  ansQ({
    id: "bank-u9-perm-s2-q16",
    difficulty: "core",
    stem: "From a group of 12 people, a committee of 4 is selected. Find the probability that two particular people are both included.",
    lines: [
      { reasoning: "Both included: choose the remaining 2 from the other 10 people.", working: "P=\\frac{\\binom{10}2}{\\binom{12}4}=\\frac{45}{495}=\\frac1{11}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac1{11}", markCode: "A" },
    ],
    finalAnswer: "$\\frac1{11}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s2-q17",
    difficulty: "core",
    groups: { white: 5, black: 4, red: 6 },
    size: 4,
    itemNoun: "balls",
    stemPrefix: "A bag contains 5 white, 4 black, and 6 red balls. Four balls are selected simultaneously.",
    parts: [{ prompt: "exactly two are white and two are red", fav: 90, favTex: "\\binom52\\binom62=90" }],
    finalAnswer: "$P=\\frac{90}{1365}=\\frac{10}{91}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s2-q18",
    difficulty: "core",
    groups: { boy: 8, girl: 7 },
    size: 5,
    itemNoun: "students",
    stemPrefix: "A class has 15 students, including 8 boys and 7 girls. Five students are selected randomly.",
    parts: [{ prompt: "the selection contains at least 3 boys", atLeast: { boy: 3 } }],
    finalAnswer: "$P=\\frac{\\binom83\\binom72+\\binom84\\binom71+\\binom85\\binom70}{\\binom{15}5}=\\frac{82}{143}$",
  }),
  committeeQ({
    id: "bank-u9-perm-s2-q19",
    difficulty: "core",
    groups: { king: 4, other: 48 },
    size: 5,
    itemNoun: "cards",
    stemPrefix: "A standard deck of 52 cards is shuffled and five cards are selected.",
    parts: [
      { prompt: "exactly one king", pick: { king: 1, other: 4 } },
      { prompt: "at least one king", atLeast: { king: 1 } },
      { prompt: "no kings", pick: { king: 0, other: 5 } },
    ],
    finalAnswer: "$P(\\text{one king})=\\frac{778320}{2598960}\\approx0.300$; $P(\\text{at least one king})=\\frac{886656}{2598960}\\approx0.341$; $P(\\text{no kings})=\\frac{1712304}{2598960}\\approx0.659$",
  }),
  committeeQ({
    id: "bank-u9-perm-s2-q20",
    difficulty: "core",
    groups: { man: 9, woman: 6 },
    size: 5,
    itemNoun: "people",
    stemPrefix: "A group of 9 men and 6 women is available for selection. A team of 5 is formed randomly.",
    parts: [{ prompt: "the team contains at least two women", atLeast: { woman: 2 } }],
    finalAnswer: "$P=\\frac{2121}{3003}=\\frac{101}{143}$",
  }),
];

/* ================= T11 set 3: arrangements ================= */

const t11b: Question[] = [
  ansQ({
    id: "bank-u9-perm-s3-q21",
    difficulty: "core",
    stem: "Eight students are standing in a line. Find the probability that two particular students stand next to each other.",
    lines: [
      { reasoning: "Treat the pair as a block: 2·7! arrangements out of 8!.", working: "P=\\frac{2\\cdot7!}{8!}=\\frac14", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac14", markCode: "A" },
    ],
    finalAnswer: "$\\frac14$",
  }),
  ansQ({
    id: "bank-u9-perm-s3-q22",
    difficulty: "core",
    stem: "Seven people are seated randomly around a circular table. Find the probability that two particular people sit next to each other.",
    lines: [
      { reasoning: "Circular arrangements: (7−1)! total; glue the pair → 5!·2 favourable.", working: "P=\\frac{2\\cdot5!}{6!}=\\frac13", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac13", markCode: "A" },
    ],
    finalAnswer: "$\\frac13$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s3-q23",
    difficulty: "core",
    stem: "A five-digit number is formed using the digits 1, 2, 3, 4, 5, 6, 7, 8, without repetition. Find the probability that the number is: (a) even; (b) greater than 50,000; (c) divisible by 5.",
    total: "P(8,5)=6720",
    parts: [
      { prompt: "even", fav: 3360, favTex: "4\\times P(7,4)=3360" },
      { prompt: "greater than 50,000", fav: 3360, favTex: "4\\times P(7,4)=3360" },
      { prompt: "divisible by 5", fav: 840, favTex: "P(7,4)=840" },
    ],
    finalAnswer: "(a) 1/2; (b) 1/2; (c) 1/8",
  }),
  committeeQ({
    id: "bank-u9-perm-s3-q24",
    difficulty: "core",
    groups: { man: 6, woman: 7 },
    size: 5,
    itemNoun: "people",
    stemPrefix: "A committee of 5 is selected from 6 men and 7 women.",
    parts: [
      { prompt: "the committee has exactly 3 men", pick: { man: 3, woman: 2 } },
      { prompt: "the committee has at least 2 men and at least 2 women", fav: 945, favTex: "945" },
    ],
    finalAnswer: "$P(\\text{three men})=\\frac{140}{429}$; $P(\\text{at least 2 and 2})=\\frac{105}{143}$",
  }),
  ansQ({
    id: "bank-u9-perm-s3-q25",
    difficulty: "core",
    stem: "Ten different books are arranged randomly on a shelf. Find the probability that three particular books are together.",
    lines: [
      { reasoning: "Glue the three books into a block: 8!·3! arrangements out of 10!.", working: "P=\\frac{8!\\times3!}{10!}=\\frac6{90}=\\frac1{15}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac1{15}", markCode: "A" },
    ],
    finalAnswer: "$\\frac1{15}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s3-q26",
    difficulty: "core",
    stem: "A group of 8 people is arranged in a line. Find the probability that: (a) two particular people stand together; (b) two particular people stand at opposite ends; (c) two particular people do not stand together.",
    total: "8!=40320",
    parts: [
      { prompt: "stand together", fav: 10080, favTex: "2\\times7!=10080" },
      { prompt: "stand at opposite ends", fav: 1440, favTex: "2\\times6!=1440" },
      { prompt: "do not stand together", fav: 30240, favTex: "40320-10080=30240" },
    ],
    finalAnswer: "(a) 1/4; (b) 1/28; (c) 3/4",
  }),
  countPartsQ({
    id: "bank-u9-perm-s3-q27",
    difficulty: "challenge",
    stem: "A password consists of 4 distinct letters selected from the 26 letters of the alphabet. Find the probability that the password contains exactly two vowels, where the vowels are A, E, I, O, U.",
    total: "P(26,4)=358800",
    parts: [{ prompt: "exactly two vowels", fav: 50400, favTex: "\\binom52\\binom{21}2\\times4!=50400" }],
    finalAnswer: "$P=\\frac{42}{299}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s3-q28",
    difficulty: "core",
    stem: "A box contains 5 red, 4 blue, and 3 green balls. Four balls are selected simultaneously. Find the probability that at least one ball of each colour is selected.",
    total: "C(12,4)=495",
    parts: [{ prompt: "at least one of each colour", fav: 270, favTex: "3\\binom52\\binom41\\binom31\\text{-type}=270" }],
    finalAnswer: "$P=\\frac{270}{495}=\\frac6{11}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s3-q29",
    difficulty: "challenge",
    stem: "A group of 10 students consists of 6 boys and 4 girls. The students are arranged randomly in a line. Find the probability that no two girls stand next to each other.",
    total: "10!=3628800",
    parts: [{ prompt: "no two girls adjacent", fav: 604800, favTex: "6!\\times P(7,4)=604800" }],
    finalAnswer: "$P=\\frac{604800}{3628800}=\\frac16$",
  }),
  committeeQ({
    id: "bank-u9-perm-s3-q30",
    difficulty: "core",
    groups: { man: 8, woman: 7 },
    size: 6,
    itemNoun: "people",
    stemPrefix: "A team of 6 is selected from 8 men and 7 women.",
    parts: [{ prompt: "the team contains more women than men", atLeast: { woman: 4 } }],
    finalAnswer: "$P=\\frac{1155}{5005}=\\frac3{13}$",
  }),
];

/* ================= T11 set 4-5: advanced ================= */

const t11c: Question[] = [
  countPartsQ({
    id: "bank-u9-perm-s4-q31",
    difficulty: "challenge",
    stem: "A standard deck of 52 cards is shuffled and five cards are selected. Find the probability of obtaining a full house, consisting of three cards of one rank and two cards of another rank.",
    total: "C(52,5)=2598960",
    parts: [{ prompt: "a full house", fav: 3744, favTex: "13\\binom{12}1\\binom43\\binom42=3744" }],
    finalAnswer: "$P=\\frac{3744}{2598960}=\\frac6{4165}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s4-q32",
    difficulty: "challenge",
    stem: "A standard deck of 52 cards is shuffled and five cards are selected. Find the probability of obtaining: (a) a flush — five cards of the same suit but not a straight flush; (b) a straight — five consecutive ranks but not a straight flush.",
    total: "C(52,5)=2598960",
    parts: [
      { prompt: "a flush", fav: 5108, favTex: "4\\binom{13}5-40=5108" },
      { prompt: "a straight", fav: 10200, favTex: "10\\times4^5-40=10200" },
    ],
    finalAnswer: "(a) 1277/649740; (b) 5/1274",
  }),
  ansQ({
    id: "bank-u9-perm-s4-q33",
    difficulty: "challenge",
    stem: "A committee of 6 is selected from 8 men and 7 women. Two particular men refuse to serve together. Find the probability that a randomly selected committee does not contain both men.",
    lines: [
      { reasoning: "Bad committees: both men included → choose 4 from remaining 13. P(good)=1−C(13,4)/C(15,6).", working: "P=1-\\frac{715}{5005}=\\frac67", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac67", markCode: "A" },
    ],
    finalAnswer: "$\\frac67$",
    commonErrors: ["Forgetting that the two men themselves are excluded from the remaining pool."],
  }),
  countPartsQ({
    id: "bank-u9-perm-s4-q34",
    difficulty: "challenge",
    stem: "Twelve people are arranged randomly in a line. Find the probability that: (a) three particular people stand consecutively; (b) two particular people are separated by exactly two positions; (c) two particular people occupy the first and last positions.",
    total: "12!=479001600",
    parts: [
      { prompt: "three particular people consecutive", fav: 21772800, favTex: "3!\\times10!=21772800" },
      { prompt: "separated by exactly two positions", fav: 653184000, favTex: "18\\times10!=653184000" },
      { prompt: "first and last positions", fav: 7257600, favTex: "2\\times10!=7257600" },
    ],
    finalAnswer: "(a) 1/22; (b) 3/22; (c) 1/66",
  }),
  countPartsQ({
    id: "bank-u9-perm-s4-q35",
    difficulty: "challenge",
    stem: "A box contains 7 defective and 13 non-defective components. A sample of 6 is selected randomly. Find the probability that the sample contains: (a) exactly two defective components; (b) at most two defective components; (c) more non-defective than defective components.",
    total: "C(20,6)=38760",
    parts: [
      { prompt: "exactly two defective", fav: 15015, favTex: "\\binom72\\binom{13}4=15015" },
      { prompt: "at most two defective", fav: 25740, favTex: "\\binom{13}6+\\binom71\\binom{13}5+\\binom72\\binom{13}4=25740" },
      { prompt: "more non-defective than defective", fav: 25740, favTex: "same as (b)" },
    ],
    finalAnswer: "(a) 1001/2584; (b) 429/646; (c) 429/646",
  }),
  committeeQ({
    id: "bank-u9-perm-s4-q36",
    difficulty: "core",
    groups: { math: 10, physics: 8 },
    size: 5,
    itemNoun: "students",
    stemPrefix: "A school has 10 mathematics students and 8 physics students. A team of 5 is selected from the 18 students.",
    parts: [{ prompt: "the team contains at least one student from each subject", fav: 8260, favTex: "\\binom{18}5-\\binom{10}5-\\binom85=8260" }],
    finalAnswer: "$P=\\frac{8260}{8568}=\\frac{295}{306}$",
  }),
  ansQ({
    id: "bank-u9-perm-s4-q37",
    difficulty: "challenge",
    stem: "A set of 8 different mathematics books and 5 different physics books is arranged randomly on a shelf. Find the probability that all the mathematics books are together.",
    lines: [
      { reasoning: "Glue the 8 math books into one block: 6!·8! arrangements out of 13!.", working: "P=\\frac{6!\\times8!}{13!}=\\frac{2}{429}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{2}{429}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{2}{429}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s4-q38",
    difficulty: "challenge",
    stem: "A group of 6 men and 5 women is arranged randomly in a line. Find the probability that no two women stand next to each other.",
    total: "11!=39916800",
    parts: [{ prompt: "no two women adjacent", fav: 1814400, favTex: "6!\\times P(7,5)=1814400" }],
    finalAnswer: "$P=\\frac{1814400}{39916800}=\\frac1{22}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s4-q39",
    difficulty: "challenge",
    stem: "A lottery involves selecting 5 numbers from 1 to 40. Find the probability that exactly two selected numbers are consecutive.",
    total: "C(40,5)=658008",
    parts: [{ prompt: "exactly one consecutive pair", fav: 235620, favTex: "235620" }],
    finalAnswer: "$P=\\frac{235620}{658008}=\\frac{6545}{18278}$",
    commonErrors: ["Counting subsets with two or more consecutive pairs, or forgetting that 'exactly two consecutive' means exactly one adjacent pair."],
  }),
  ansQ({
    id: "bank-u9-perm-s4-q40",
    difficulty: "challenge",
    stem: "A committee of 5 is selected from 7 men and 6 women. One particular man must be included, while two particular women must not both be selected. Find the probability that a randomly selected committee satisfies these conditions.",
    lines: [
      { reasoning: "Fix the required man: choose 4 from remaining 12 → C(12,4)=495 total. Forbidden: both women included → C(10,2)=45. Valid = 495−45=450.", working: "P=\\frac{450}{495}=\\frac{10}{11}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac{10}{11}", markCode: "A" },
    ],
    finalAnswer: "$\\frac{10}{11}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s4-q41",
    difficulty: "challenge",
    stem: "A standard deck of 52 cards is shuffled and 7 cards are selected. Find the probability that the hand contains exactly three cards of one rank, two cards of another rank, and two cards of a third rank.",
    total: "C(52,7)=133784560",
    parts: [{ prompt: "3+2+2 ranks", fav: 123552, favTex: "13\\binom43\\binom{12}2\\binom42^2=123552" }],
    finalAnswer: "$P=\\frac{123552}{133784560}=\\frac{594}{643195}$",
  }),
  ansQ({
    id: "bank-u9-perm-s5-q42",
    difficulty: "challenge",
    stem: "Ten people, including 4 married couples, are arranged randomly in a line. Find the probability that no married couple stands next to each other.",
    lines: [
      { reasoning: "Inclusion–exclusion over the 4 couples: sum (−1)^k·P(10−k,k)·(10−k)! for k=0..4 = 138240 valid arrangements out of 10!.", working: "P=\\frac{138240}{3628800}=\\frac4{105}", markCode: "M" },
      { reasoning: "State answer.", working: "\\frac4{105}", markCode: "A" },
    ],
    finalAnswer: "$\\frac4{105}$",
    commonErrors: ["Trying to place couples one at a time without accounting for arrangements where three or more couples are adjacent."],
  }),
  ansQ({
    id: "bank-u9-perm-s5-q43",
    difficulty: "challenge",
    stem: "A committee of 6 is selected from 8 men and 8 women. Two particular men must be selected, while two particular women cannot both be selected. Find the number of possible committees satisfying these conditions.",
    lines: [
      { reasoning: "Fix the two men; choose 4 more from the remaining 14 people (6 men + 8 women): C(14,4)=1001. Subtract cases where both forbidden women appear: C(12,2)=66.", working: "1001-66=935", markCode: "M" },
      { reasoning: "State answer.", working: "935", markCode: "A" },
    ],
    finalAnswer: "$935$ committees",
  }),
  countPartsQ({
    id: "bank-u9-perm-s5-q44",
    difficulty: "challenge",
    stem: "A box contains 6 red, 5 blue, and 4 green balls. Five balls are selected simultaneously. Find the probability that: (a) exactly two are red; (b) at least one is blue; (c) no two selected balls have the same colour.",
    total: "C(15,5)=3003",
    parts: [
      { prompt: "exactly two are red", fav: 1260, favTex: "\\binom62\\binom93=1260" },
      { prompt: "at least one is blue", fav: 2541, favTex: "3003-\\binom{11}5=2541" },
      { prompt: "no two have the same colour", fav: 0, favTex: "0" },
    ],
    finalAnswer: "(a) 60/143; (b) 11/13; (c) 0",
  }),
  countPartsQ({
    id: "bank-u9-perm-s5-q45",
    difficulty: "challenge",
    stem: "A group of 12 students consists of 7 boys and 5 girls. Five students are selected and arranged in a line. Find the probability that exactly three boys and two girls are selected and no two girls are adjacent.",
    total: "P(12,5)=95040",
    parts: [{ prompt: "3 boys, 2 girls, girls separated", fav: 25200, favTex: "\\binom73\\binom52\\times72=25200" }],
    finalAnswer: "$P=\\frac{25200}{95040}=\\frac{35}{132}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s5-q46",
    difficulty: "challenge",
    stem: "A 6-digit number is formed by arranging the digits 0, 1, 2, 3, 4, 5, 6, 7, without repetition. Find the probability that the number is divisible by 5.",
    total: "P(8,6)=20160",
    parts: [{ prompt: "divisible by 5", fav: 4680, favTex: "P(7,5)+P(7,5)-P(6,4)=4680" }],
    finalAnswer: "$P=\\frac{4680}{20160}=\\frac{13}{56}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s5-q47",
    difficulty: "challenge",
    stem: "A standard deck of 52 cards is shuffled and five cards are selected. Find the probability that the hand contains exactly one pair — two cards of one rank and three cards of three different other ranks.",
    total: "C(52,5)=2598960",
    parts: [{ prompt: "exactly one pair", fav: 1098240, favTex: "13\\binom42\\binom{12}3\\times4^3=1098240" }],
    finalAnswer: "$P=\\frac{1098240}{2598960}=\\frac{352}{833}$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s5-q48",
    difficulty: "challenge",
    stem: "Eight people, including three particular individuals A, B, and C, are seated randomly around a circular table. Find the probability that: (a) A, B, and C sit consecutively; (b) no two of A, B, and C sit next to each other.",
    total: "7!=5040",
    parts: [
      { prompt: "A, B, C consecutive", fav: 720, favTex: "5!\\times3!=720" },
      { prompt: "no two of A,B,C adjacent", fav: 1440, favTex: "4!\\times P(5,3)=1440" },
    ],
    finalAnswer: "(a) 1/7; (b) 2/7",
  }),
  committeeQ({
    id: "bank-u9-perm-s5-q49",
    difficulty: "challenge",
    groups: { man: 8, woman: 7 },
    size: 6,
    itemNoun: "people",
    stemPrefix: "A group of 15 people consists of 8 men and 7 women. A committee of 6 is selected.",
    parts: [
      { prompt: "the committee has more women than men", atLeast: { woman: 4 } },
      { prompt: "the committee has at least 2 men and at least 2 women", fav: 4410, favTex: "5005-175-420=4410" },
      { prompt: "two particular people are not both selected", fav: 4290, favTex: "5005-\\binom{13}4=4290" },
    ],
    finalAnswer: "$P(\\text{more women})=\\frac3{13}$; $P(\\text{at least 2 and 2})=\\frac{126}{143}$; $P(\\text{not both})=\\frac67$",
  }),
  countPartsQ({
    id: "bank-u9-perm-s5-q50",
    difficulty: "challenge",
    stem: "A standard deck of 52 cards is shuffled and 5 cards are selected. Find the probability that the hand contains: (a) exactly two pairs; (b) a full house; (c) four of a kind; (d) at least one card from each of the four suits.",
    total: "C(52,5)=2598960",
    parts: [
      { prompt: "exactly two pairs", fav: 2808, favTex: "\\binom{13}2\\binom42^2=2808" },
      { prompt: "a full house", fav: 3744, favTex: "13\\binom{12}1\\binom43\\binom42=3744" },
      { prompt: "four of a kind", fav: 624, favTex: "13\\binom44\\times48=624" },
      { prompt: "at least one card per suit", fav: 685464, favTex: "IE=685464" },
    ],
    finalAnswer: "(a) 9/8330; (b) 6/4165; (c) 1/4165; (d) 2197/8330",
  }),
];

export const lesson96: Lesson = {
  id: "bank-u9-perm-comb",
  code: "9-6",
  title: "Permutations and Combinations in Probability",
  goal: "I CAN count outcomes using permutations and combinations and compute probabilities of selection events.",
  standards: ["AI.AHL.4.11", "AA.AHL.4.11"],
  vocabulary: [
    {
      term: "Permutation",
      definition: "$nPr=\\frac{n!}{(n-r)!}$ — arrangements where order matters.",
    },
    {
      term: "Combination",
      definition: "$\\binom nr=\\frac{n!}{r!(n-r)!}$ — selections where order does not matter.",
    },
  ],
  concepts: [
    {
      id: "bank-u9-perm-selection",
      title: "Counting selections",
      skill:
        "Use combinations to count committees, hands and samples, multiplying counts across independent groups.",
      lesson: {
        sections: [
          {
            heading: "Order matters or not?",
            body: "Arrangements in a line, passwords and ordered draws use permutations $nPr$. Committees, card hands and simultaneous draws use combinations $\\binom nr$ — divide by $r!$ when order is irrelevant.",
          },
          {
            heading: "Grouped selections",
            body: "Selecting $k_1$ from group 1, $k_2$ from group 2, etc. multiplies: $\\binom{n_1}{k_1}\\binom{n_2}{k_2}\\cdots$. Probability is favourable count over $\\binom N k$.",
          },
        ],
        keyFormulas: [
          {
            name: "Combination",
            statement: "$\\binom nr=\\frac{n!}{r!(n-r)!}$, $\\quad P(E)=\\frac{\\text{favourable}}{\\binom Nk}$.",
          },
        ],
        workedExample: {
          problem:
            "A committee of 5 is chosen from 7 men and 8 women. P(exactly 3 women)?",
          solution: "$\\frac{\\binom83\\binom72}{\\binom{15}5}=\\frac{1960}{3003}=\\frac{280}{429}$.",
        },
      },
      questions: t11a,
    },
    {
      id: "bank-u9-perm-arrange",
      title: "Permutations and arrangements",
      skill:
        "Count linear and circular arrangements, digit/letter constraints, and 'together/not together' conditions.",
      lesson: {
        sections: [
          {
            heading: "Arrangements",
            body: "$n$ distinct objects in a line: $n!$; circular: $(n-1)!$. For $r$ objects from $n$: $nPr$.",
          },
          {
            heading: "Block and gap methods",
            body: "'Together' → glue items into one block ($2!$ internal orders). 'Not together' → arrange the others first, then insert into gaps.",
          },
        ],
        keyFormulas: [
          {
            name: "Permutation",
            statement: "$nPr=\\frac{n!}{(n-r)!}$; circular arrangements: $(n-1)!$.",
          },
        ],
        workedExample: {
          problem:
            "8 students stand in a line; P(two particular students adjacent)?",
          solution: "$\\frac{2\\cdot7!}{8!}=\\frac14$.",
        },
      },
      questions: t11b,
    },
    {
      id: "bank-u9-perm-advanced",
      title: "Advanced selection problems",
      skill:
        "Handle card hands, restricted committees and constrained arrangements with inclusion–exclusion and conditional counting.",
      lesson: {
        sections: [
          {
            heading: "Card hands",
            body: "Poker hands: choose ranks then suits, e.g. full house $=13\\cdot\\binom{12}{1}\\binom43\\binom42$ ways out of $\\binom{52}5$.",
          },
          {
            heading: "Restricted committees",
            body: "'A and B cannot both serve' → subtract the forbidden count from the total; 'must include X' → fix X and choose the rest.",
          },
        ],
        keyFormulas: [
          {
            name: "Full house",
            statement: "$13\\cdot12\\cdot\\binom43\\binom42$ hands out of $\\binom{52}5$.",
          },
        ],
        workedExample: {
          problem:
            "Committee of 6 from 8 men and 7 women; two particular men refuse to serve together. P(valid committee)?",
          solution: "$1-\\frac{\\binom{13}4}{\\binom{15}6}=1-\\frac{715}{5005}=\\frac67$.",
        },
      },
      questions: t11c,
    },
  ],
};
