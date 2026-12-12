import type { Difficulty, Question } from "../../../types.ts";
import { manualQ } from "./numlib2.ts";

/* Local shorthand over manualQ: each step is {r: reasoning, w: working, c: mark code}. */
type St = { r: string; w?: string; c?: "M" | "A" | "B" | "R" };

const ev = (o: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: St[];
  finalAnswer: string;
  commonErrors?: string[];
}): Question =>
  manualQ({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem,
    steps: o.steps.map((s) => ({
      reasoning: s.r,
      working: s.w,
      code: s.c ?? "M",
    })),
    finalAnswer: o.finalAnswer,
    commonErrors: o.commonErrors,
  });

const ALIGN_ERRS = [
  "Not aligning the decimal points before adding or subtracting.",
  "Miscounting the number of decimal places when placing the answer.",
];

export const lesson = {
  id: "u8-decimals",
  unitId: "unit-8",
  title: "Decimals",
  description:
    "Decimals — place value, equivalent decimals, the four operations with decimals, rounding, estimation, decimal–fraction conversions and word problems.",
  questions: [
    /* ---------------- Foundation: place value and equivalent decimals ---------------- */
    ev({
      id: "bank-u8-u8-decimals-q01",
      difficulty: "foundation",
      stem: "Write $4.735$ in words.",
      steps: [
        {
          r: "Read the digits after the decimal point individually.",
          w: "$4.735 =$ four point seven three five (four and $735$ thousandths)",
          c: "A",
        },
      ],
      finalAnswer: "four point seven three five (four and $735$ thousandths)",
    }),
    ev({
      id: "bank-u8-u8-decimals-q02",
      difficulty: "foundation",
      stem: "What is the value of the digit $8$ in $6.284$?",
      steps: [
        {
          r: "The digit 8 is in the hundredths place.",
          w: "$8\\times0.01=0.08$",
          c: "M",
        },
        { r: "State the value.", w: "$0.08$", c: "A" },
      ],
      finalAnswer: "$0.08$",
    }),
    ev({
      id: "bank-u8-u8-decimals-q03",
      difficulty: "foundation",
      stem: "Write $9.063$ in expanded form.",
      steps: [
        {
          r: "Expand each digit by its place value.",
          w: "$9.063=9+0.06+0.003$",
          c: "A",
        },
      ],
      finalAnswer: "$9+0.06+0.003$",
    }),
    ev({
      id: "bank-u8-u8-decimals-q04",
      difficulty: "foundation",
      stem: "What digit is in the hundredths position of $12.586$?",
      steps: [
        {
          r: "The hundredths place is the second digit after the decimal point.",
          w: "$12.586$: tenths $=5$, hundredths $=8$, thousandths $=6$",
          c: "A",
        },
      ],
      finalAnswer: "8",
    }),
    ev({
      id: "bank-u8-u8-decimals-q05",
      difficulty: "foundation",
      stem: "Arrange in ascending order: $3.45$, $3.405$, $3.5$, $3.045$.",
      steps: [
        {
          r: "Compare digit by digit from the tenths place onward.",
          w: "$3.045<3.405<3.45<3.5$",
          c: "A",
        },
      ],
      finalAnswer: "$3.045,\\ 3.405,\\ 3.45,\\ 3.5$",
    }),
    ev({
      id: "bank-u8-u8-decimals-q06",
      difficulty: "foundation",
      stem: "Arrange in descending order: $0.89$, $0.809$, $0.98$, $0.908$.",
      steps: [
        {
          r: "Compare digit by digit from the tenths place onward.",
          w: "$0.98>0.908>0.89>0.809$",
          c: "A",
        },
      ],
      finalAnswer: "$0.98,\\ 0.908,\\ 0.89,\\ 0.809$",
    }),
    ev({
      id: "bank-u8-u8-decimals-q07",
      difficulty: "foundation",
      stem: "Write 7 tenths and 35 thousandths as a decimal.",
      steps: [
        {
          r: "7 tenths is $0.7$; 35 thousandths is $0.035$. Add them.",
          w: "$0.7+0.035=0.735$",
          c: "M",
        },
        { r: "State the decimal.", w: "$0.735$", c: "A" },
      ],
      finalAnswer: "$0.735$",
    }),
    ev({
      id: "bank-u8-u8-decimals-q08",
      difficulty: "foundation",
      stem: "How many thousandths are in $0.625$?",
      steps: [
        {
          r: "Count the digits after the decimal point: $0.625=625$ thousandths.",
          w: "625",
          c: "A",
        },
      ],
      finalAnswer: "625",
    }),
    ev({
      id: "bank-u8-u8-decimals-q09",
      difficulty: "foundation",
      stem: "Identify the greatest and smallest numbers: $5.06$, $5.6$, $5.006$, $5.66$.",
      steps: [
        {
          r: "Compare the tenths, then hundredths and thousandths digits.",
          w: "$5.006<5.06<5.6<5.66$",
          c: "M",
        },
        {
          r: "State the greatest and smallest.",
          w: "Greatest: $5.66$; smallest: $5.006$",
          c: "A",
        },
      ],
      finalAnswer: "Greatest $5.66$; smallest $5.006$",
    }),
    ev({
      id: "bank-u8-u8-decimals-q10",
      difficulty: "foundation",
      stem: "Write $0.0048$ in expanded form.",
      steps: [
        {
          r: "Expand each non-zero digit by its place value.",
          w: "$0.0048=0.004+0.0008$",
          c: "A",
        },
      ],
      finalAnswer: "$0.004+0.0008$",
    }),
    ev({
      id: "bank-u8-u8-decimals-q11",
      difficulty: "foundation",
      stem: "Write three decimals equivalent to $0.5$.",
      steps: [
        {
          r: "Append zeros after the last digit; trailing zeros do not change the value.",
          w: "$0.50,\\ 0.500,\\ 0.5000$",
          c: "A",
        },
      ],
      finalAnswer: "$0.50,\\ 0.500,\\ 0.5000$",
    }),
    ev({
      id: "bank-u8-u8-decimals-q12",
      difficulty: "foundation",
      stem: "Complete: $0.75=\\frac{?}{100}$.",
      steps: [
        {
          r: "Two decimal places means the denominator is $10^2=100$; move the digits into the numerator.",
          w: "$0.75=\\frac{75}{100}$",
          c: "M",
        },
        { r: "State the missing numerator.", w: "75", c: "A" },
      ],
      finalAnswer: "75",
    }),

    /* ---------------- Core: the four operations ---------------- */
    ev({
      id: "bank-u8-u8-decimals-q13",
      difficulty: "core",
      stem: "Evaluate $4.5+3.2$.",
      steps: [
        {
          r: "Align the decimal points and add column by column.",
          w: "$4.5+3.2=7.7$",
          c: "A",
        },
      ],
      finalAnswer: "7.7",
      commonErrors: ALIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-decimals-q14",
      difficulty: "core",
      stem: "Evaluate $12.75+6.34$.",
      steps: [
        {
          r: "Align decimal points and add each column, carrying where needed.",
          w: "$12.75+6.34=19.09$",
          c: "A",
        },
      ],
      finalAnswer: "19.09",
      commonErrors: ALIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-decimals-q15",
      difficulty: "core",
      stem: "Evaluate $0.625+0.275$.",
      steps: [
        {
          r: "Align decimal points and add.",
          w: "$0.625+0.275=0.900$",
          c: "A",
        },
      ],
      finalAnswer: "0.9",
      commonErrors: ALIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-decimals-q16",
      difficulty: "core",
      stem: "Evaluate $15.08+9.7$.",
      steps: [
        {
          r: "Write $9.7$ as $9.70$ so the decimal places line up, then add.",
          w: "$15.08+9.70=24.78$",
          c: "A",
        },
      ],
      finalAnswer: "24.78",
      commonErrors: ALIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-decimals-q17",
      difficulty: "core",
      stem: "Evaluate $8.5-3.2$.",
      steps: [
        {
          r: "Align the decimal points and subtract column by column.",
          w: "$8.5-3.2=5.3$",
          c: "A",
        },
      ],
      finalAnswer: "5.3",
      commonErrors: ALIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-decimals-q18",
      difficulty: "core",
      stem: "Evaluate $15.75-8.45$.",
      steps: [
        {
          r: "Align decimal points and subtract, borrowing where needed.",
          w: "$15.75-8.45=7.30$",
          c: "A",
        },
      ],
      finalAnswer: "7.3",
      commonErrors: ALIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-decimals-q19",
      difficulty: "core",
      stem: "Evaluate $10-6.875$.",
      steps: [
        {
          r: "Write $10$ as $10.000$ so the decimal places line up, then subtract.",
          w: "$10.000-6.875=3.125$",
          c: "A",
        },
      ],
      finalAnswer: "3.125",
      commonErrors: ALIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-decimals-q20",
      difficulty: "core",
      stem: "Evaluate $25.06-9.78$.",
      steps: [
        {
          r: "Align decimal points and subtract, borrowing across the decimal point.",
          w: "$25.06-9.78=15.28$",
          c: "A",
        },
      ],
      finalAnswer: "15.28",
      commonErrors: ALIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-decimals-q21",
      difficulty: "core",
      stem: "Evaluate $2.5\\times3$.",
      steps: [
        {
          r: "Multiply as whole numbers, then place the decimal point (1 decimal place).",
          w: "$25\\times3=75 \\Rightarrow 7.5$",
          c: "M",
        },
        { r: "State the product.", w: "$7.5$", c: "A" },
      ],
      finalAnswer: "7.5",
      commonErrors: ["Forgetting to count the decimal places in the factors."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q22",
      difficulty: "core",
      stem: "Evaluate $4.2\\times1.5$.",
      steps: [
        {
          r: "Multiply as whole numbers ($42\\times15$), then place the decimal point with 2 decimal places.",
          w: "$42\\times15=630 \\Rightarrow 6.30=6.3$",
          c: "M",
        },
        { r: "State the product.", w: "$6.3$", c: "A" },
      ],
      finalAnswer: "6.3",
      commonErrors: ["Forgetting to count the decimal places in the factors."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q23",
      difficulty: "core",
      stem: "Evaluate $0.6\\times0.8$.",
      steps: [
        {
          r: "Multiply as whole numbers ($6\\times8$), then place the decimal point with 2 decimal places.",
          w: "$6\\times8=48 \\Rightarrow 0.48$",
          c: "M",
        },
        { r: "State the product.", w: "$0.48$", c: "A" },
      ],
      finalAnswer: "0.48",
      commonErrors: [
        "Giving $48$ or $4.8$ instead of placing the decimal point correctly.",
      ],
    }),
    ev({
      id: "bank-u8-u8-decimals-q24",
      difficulty: "core",
      stem: "Evaluate $3.75\\times2.4$.",
      steps: [
        {
          r: "Multiply as whole numbers ($375\\times24$), then place the decimal point with 3 decimal places.",
          w: "$375\\times24=9000 \\Rightarrow 9.000=9$",
          c: "M",
        },
        { r: "State the product.", w: "$9$", c: "A" },
      ],
      finalAnswer: "9",
      commonErrors: ["Forgetting to count the decimal places in the factors."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q25",
      difficulty: "core",
      stem: "Evaluate $6.4\\div2$.",
      steps: [
        {
          r: "Divide as with whole numbers, keeping the decimal point aligned.",
          w: "$6.4\\div2=3.2$",
          c: "A",
        },
      ],
      finalAnswer: "3.2",
    }),
    ev({
      id: "bank-u8-u8-decimals-q26",
      difficulty: "core",
      stem: "Evaluate $8.4\\div0.7$.",
      steps: [
        {
          r: "Multiply both numbers by 10 to make the divisor a whole number.",
          w: "$8.4\\div0.7=84\\div7=12$",
          c: "M",
        },
        { r: "State the quotient.", w: "$12$", c: "A" },
      ],
      finalAnswer: "12",
      commonErrors: ["Dividing only one side by 10, giving $0.84\\div7$."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q27",
      difficulty: "core",
      stem: "Evaluate $5.25\\div1.5$.",
      steps: [
        {
          r: "Multiply both numbers by 100 to make the divisor a whole number.",
          w: "$5.25\\div1.5=525\\div150=3.5$",
          c: "M",
        },
        { r: "State the quotient.", w: "$3.5$", c: "A" },
      ],
      finalAnswer: "3.5",
      commonErrors: ["Dividing only one side by 100."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q28",
      difficulty: "core",
      stem: "Evaluate $0.84\\div0.12$.",
      steps: [
        {
          r: "Multiply both numbers by 100 to make the divisor a whole number.",
          w: "$0.84\\div0.12=84\\div12=7$",
          c: "M",
        },
        { r: "State the quotient.", w: "$7$", c: "A" },
      ],
      finalAnswer: "7",
      commonErrors: ["Dividing only one side by 100."],
    }),

    /* ---------------- Challenge: harder operations, BODMAS, rounding, word problems ---------------- */
    ev({
      id: "bank-u8-u8-decimals-q29",
      difficulty: "challenge",
      stem: "Evaluate $0.125\\times0.64$.",
      steps: [
        {
          r: "Multiply as whole numbers ($125\\times64$), then place the decimal point with 5 decimal places.",
          w: "$125\\times64=8000 \\Rightarrow 0.08000=0.08$",
          c: "M",
        },
        { r: "State the product.", w: "$0.08$", c: "A" },
      ],
      finalAnswer: "0.08",
      commonErrors: ["Miscounting the total number of decimal places."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q30",
      difficulty: "challenge",
      stem: "Evaluate $12.5\\times0.08$.",
      steps: [
        {
          r: "Multiply as whole numbers ($125\\times8$), then place the decimal point with 3 decimal places.",
          w: "$125\\times8=1000 \\Rightarrow 1.000=1$",
          c: "M",
        },
        { r: "State the product.", w: "$1$", c: "A" },
      ],
      finalAnswer: "1",
      commonErrors: ["Miscounting the total number of decimal places."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q31",
      difficulty: "challenge",
      stem: "Evaluate $12.375\\div2.5$.",
      steps: [
        {
          r: "Multiply both numbers by 1000 to make the divisor a whole number.",
          w: "$12.375\\div2.5=12375\\div2500=4.95$",
          c: "M",
        },
        { r: "State the quotient.", w: "$4.95$", c: "A" },
      ],
      finalAnswer: "4.95",
      commonErrors: [
        "Dividing only one side, or misplacing the decimal point in the quotient.",
      ],
    }),
    ev({
      id: "bank-u8-u8-decimals-q32",
      difficulty: "challenge",
      stem: "Evaluate $0.625\\div0.025$.",
      steps: [
        {
          r: "Multiply both numbers by 1000 to make the divisor a whole number.",
          w: "$0.625\\div0.025=625\\div25=25$",
          c: "M",
        },
        { r: "State the quotient.", w: "$25$", c: "A" },
      ],
      finalAnswer: "25",
      commonErrors: [
        "Dividing only one side, or misplacing the decimal point in the quotient.",
      ],
    }),
    ev({
      id: "bank-u8-u8-decimals-q33",
      difficulty: "challenge",
      stem: "Evaluate $4.5+2.5\\times3$.",
      steps: [
        {
          r: "Multiplication comes before addition (BODMAS).",
          w: "$2.5\\times3=7.5$",
          c: "M",
        },
        { r: "Add 4.5 to the product.", w: "$4.5+7.5=12$", c: "A" },
      ],
      finalAnswer: "12",
      commonErrors: ["Adding before multiplying: $4.5+2.5=7$, $7\\times3=21$."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q34",
      difficulty: "challenge",
      stem: "Evaluate $(8.4-3.6)\\div1.2$.",
      steps: [
        {
          r: "Evaluate the bracket first.",
          w: "$8.4-3.6=4.8$",
          c: "M",
        },
        {
          r: "Divide by 1.2 (multiply both sides by 10).",
          w: "$4.8\\div1.2=48\\div12=4$",
          c: "A",
        },
      ],
      finalAnswer: "4",
    }),
    ev({
      id: "bank-u8-u8-decimals-q35",
      difficulty: "challenge",
      stem: "Evaluate $20-(3.6\\times2.5+4.75)$.",
      steps: [
        {
          r: "Evaluate inside the bracket first: multiplication before addition.",
          w: "$3.6\\times2.5=9.00;\\quad 9.00+4.75=13.75$",
          c: "M",
        },
        { r: "Subtract the bracket from 20.", w: "$20-13.75=6.25$", c: "A" },
      ],
      finalAnswer: "6.25",
      commonErrors: ["Subtracting before evaluating the bracket."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q36",
      difficulty: "challenge",
      stem: "Evaluate $5.25+3.75\\div0.15$.",
      steps: [
        {
          r: "Division comes before addition (BODMAS).",
          w: "$3.75\\div0.15=375\\div15=25$",
          c: "M",
        },
        { r: "Add 5.25 to the quotient.", w: "$5.25+25=30.25$", c: "A" },
      ],
      finalAnswer: "30.25",
      commonErrors: ["Dividing after adding: $(5.25+3.75)\\div0.15$."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q37",
      difficulty: "challenge",
      stem: "Round $9.995$ to two decimal places.",
      steps: [
        {
          r: "Look at the third decimal digit: 5 means round the hundredths digit up.",
          w: "$9.99\\mathbf{5} \\Rightarrow 9.99+0.01=10.00$",
          c: "M",
        },
        { r: "State the rounded value.", w: "$10.00$", c: "A" },
      ],
      finalAnswer: "10.00",
      commonErrors: [
        "Writing $9.99$ or $10.0$ instead of keeping two decimal places.",
      ],
    }),
    ev({
      id: "bank-u8-u8-decimals-q38",
      difficulty: "challenge",
      stem: "Round $0.00876$ to two decimal places.",
      steps: [
        {
          r: "Look at the third decimal digit: $0.00\\mathbf{8}76$ rounds up the hundredths digit.",
          w: "$0.00876 \\approx 0.01$",
          c: "M",
        },
        { r: "State the rounded value.", w: "$0.01$", c: "A" },
      ],
      finalAnswer: "0.01",
      commonErrors: ["Rounding to $0.009$ instead of two decimal places."],
    }),
    ev({
      id: "bank-u8-u8-decimals-q39",
      difficulty: "challenge",
      stem: "Estimate $19.8\\times4.2$ by rounding each number to the nearest whole number.",
      steps: [
        {
          r: "Round $19.8$ to $20$ and $4.2$ to $4$, then multiply.",
          w: "$20\\times4=80$",
          c: "M",
        },
        { r: "State the estimate.", w: "80", c: "A" },
      ],
      finalAnswer: "80",
      commonErrors: [
        "Multiplying the unrounded numbers and giving the exact answer instead of an estimate.",
      ],
    }),
    ev({
      id: "bank-u8-u8-decimals-q40",
      difficulty: "challenge",
      stem: "A student buys 3 books costing KSh 125.50 each. Find the total cost.",
      steps: [
        {
          r: "Total cost is the price per book multiplied by the number of books.",
          w: "$125.50\\times3=376.50$",
          c: "M",
        },
        {
          r: "State the total cost.",
          w: "KSh 376.50",
          c: "A",
        },
      ],
      finalAnswer: "KSh 376.50",
    }),
    ev({
      id: "bank-u8-u8-decimals-q41",
      difficulty: "challenge",
      stem: "A rope measures 8.75 m. If 3.48 m is cut off, how much remains?",
      steps: [
        {
          r: "Subtract the length cut off from the original length.",
          w: "$8.75-3.48$",
          c: "M",
        },
        {
          r: "Align decimal points and subtract.",
          w: "$8.75-3.48=5.27$",
          c: "A",
        },
      ],
      finalAnswer: "5.27 m",
    }),
    ev({
      id: "bank-u8-u8-decimals-q42",
      difficulty: "challenge",
      stem: "A tank contains 45.75 litres of water. Another 18.625 litres are added. Find the new volume.",
      steps: [
        {
          r: "Add the added volume to the original volume, aligning decimal points.",
          w: "$45.75+18.625=45.750+18.625=64.375$",
          c: "M",
        },
        { r: "State the new volume.", w: "64.375 litres", c: "A" },
      ],
      finalAnswer: "64.375 litres",
    }),
  ],
};
