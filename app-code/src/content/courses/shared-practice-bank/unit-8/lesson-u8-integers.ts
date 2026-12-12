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

const SIGN_ERRS = [
  "Adding the magnitudes when the signs are different (e.g. $-4+9=-13$).",
  "Forgetting that subtracting a negative is the same as adding a positive.",
];

export const lesson = {
  id: "u8-integers",
  unitId: "unit-8",
  title: "Integers",
  description:
    "Integers — recognising, ordering, comparing and operating on positive and negative integers, with absolute value, order of operations and word problems.",
  questions: [
    /* ---------------- Foundation: recognising and ordering ---------------- */
    ev({
      id: "bank-u8-u8-integers-q01",
      difficulty: "foundation",
      stem: "State whether each number is an integer: $-8$, $3.5$, $0$, $-12$, $\\frac{1}{4}$, $19$, $-6.0$, $\\sqrt{16}$, $\\sqrt{7}$, $-\\sqrt{25}$.",
      steps: [
        {
          r: "An integer is a whole number with no fractional part; evaluate any surds first.",
          w: "$\\sqrt{16}=4$ and $-\\sqrt{25}=-5$ are integers; $\\sqrt{7}$ is not.",
          c: "M",
        },
        {
          r: "List the integers and the non-integers separately.",
          w: "Integers: $-8, 0, -12, 19, -6.0, \\sqrt{16}, -\\sqrt{25}$; not integers: $3.5, \\frac{1}{4}, \\sqrt{7}$.",
          c: "A",
        },
      ],
      finalAnswer:
        "Integers: $-8, 0, -12, 19, -6.0, \\sqrt{16}, -\\sqrt{25}$; not integers: $3.5, \\frac{1}{4}, \\sqrt{7}$",
    }),
    ev({
      id: "bank-u8-u8-integers-q02",
      difficulty: "foundation",
      stem: "List all integers between $-5$ and $5$.",
      steps: [
        {
          r: "Count whole numbers strictly between $-5$ and $5$ on the number line.",
          w: "$-4, -3, -2, -1, 0, 1, 2, 3, 4$",
          c: "A",
        },
      ],
      finalAnswer: "$-4, -3, -2, -1, 0, 1, 2, 3, 4$",
    }),
    ev({
      id: "bank-u8-u8-integers-q03",
      difficulty: "foundation",
      stem: "How many integers are there from $-10$ to $10$, inclusive?",
      steps: [
        {
          r: "Count integers from $-10$ to $10$ including both endpoints.",
          w: "$10-(-10)+1=21$",
          c: "M",
        },
        {
          r: "State the count.",
          w: "21",
          c: "A",
        },
      ],
      finalAnswer: "21",
    }),
    ev({
      id: "bank-u8-u8-integers-q04",
      difficulty: "foundation",
      stem: "Write the integer immediately before $-15$ and the integer immediately after $-99$.",
      steps: [
        {
          r: "The integer before $-15$ is one less; the integer after $-99$ is one more.",
          w: "$-15-1=-16$;\\quad $-99+1=-98$",
          c: "M",
        },
        {
          r: "State both integers.",
          w: "$-16$ and $-98$",
          c: "A",
        },
      ],
      finalAnswer: "$-16$ and $-98$",
    }),
    ev({
      id: "bank-u8-u8-integers-q05",
      difficulty: "foundation",
      stem: "Which integer is neither positive nor negative?",
      steps: [
        {
          r: "Positive integers are greater than 0 and negative integers are less than 0; only zero is neither.",
          w: "$0$",
          c: "A",
        },
      ],
      finalAnswer: "0",
    }),
    ev({
      id: "bank-u8-u8-integers-q06",
      difficulty: "foundation",
      stem: "Identify the smallest integer among $-15$, $-8$, $0$, $7$, $-21$, $13$.",
      steps: [
        {
          r: "On the number line the smallest integer is the furthest to the left.",
          w: "$-21<-15<-8<0<7<13$",
          c: "M",
        },
        {
          r: "State the smallest integer.",
          w: "$-21$",
          c: "A",
        },
      ],
      finalAnswer: "$-21$",
    }),
    ev({
      id: "bank-u8-u8-integers-q07",
      difficulty: "foundation",
      stem: "Identify the greatest integer among $-17$, $-4$, $0$, $9$, $-2$, $6$.",
      steps: [
        {
          r: "The greatest integer is the furthest to the right on the number line.",
          w: "$-17<-4<-2<0<6<9$",
          c: "M",
        },
        {
          r: "State the greatest integer.",
          w: "$9$",
          c: "A",
        },
      ],
      finalAnswer: "9",
    }),
    ev({
      id: "bank-u8-u8-integers-q08",
      difficulty: "foundation",
      stem: "Insert $<$, $>$ or $=$: $-5\\ \\square\\ 3$;\\quad $-12\\ \\square\\ -8$;\\quad $0\\ \\square\\ -1$.",
      steps: [
        {
          r: "Every negative number is less than every positive number, and 0 is greater than any negative.",
          w: "$-5<3$;\\quad $-12<-8$;\\quad $0>-1$",
          c: "M",
        },
        {
          r: "Write the three symbols.",
          w: "$<,\\ <,\\ >$",
          c: "A",
        },
      ],
      finalAnswer: "$<,\\ <,\\ >$",
    }),
    ev({
      id: "bank-u8-u8-integers-q09",
      difficulty: "foundation",
      stem: "Arrange in ascending order: $4$, $-3$, $0$, $-8$, $6$.",
      steps: [
        {
          r: "Order from smallest (furthest left) to largest on the number line.",
          w: "$-8<-3<0<4<6$",
          c: "A",
        },
      ],
      finalAnswer: "$-8, -3, 0, 4, 6$",
    }),
    ev({
      id: "bank-u8-u8-integers-q10",
      difficulty: "foundation",
      stem: "Find $|-8|$ and the opposite of $-23$.",
      steps: [
        {
          r: "The absolute value is the distance from 0, so it is always non-negative; the opposite changes the sign.",
          w: "$|-8|=8$;\\quad opposite of $-23$ is $23$",
          c: "A",
        },
      ],
      finalAnswer: "$|-8|=8$; opposite of $-23$ is $23$",
    }),
    ev({
      id: "bank-u8-u8-integers-q11",
      difficulty: "foundation",
      stem: "Evaluate $|-12|+|-8|$.",
      steps: [
        {
          r: "Find each absolute value first, then add.",
          w: "$|-12|=12,\\ |-8|=8,\\ 12+8=20$",
          c: "M",
        },
        {
          r: "State the value.",
          w: "20",
          c: "A",
        },
      ],
      finalAnswer: "20",
    }),
    ev({
      id: "bank-u8-u8-integers-q12",
      difficulty: "foundation",
      stem: "Find the distance between $-8$ and $7$ on a number line.",
      steps: [
        {
          r: "Distance is the absolute difference between the two numbers.",
          w: "$|7-(-8)|=|7+8|=15$",
          c: "M",
        },
        {
          r: "State the distance.",
          w: "15",
          c: "A",
        },
      ],
      finalAnswer: "15",
    }),

    /* ---------------- Core: addition and subtraction ---------------- */
    ev({
      id: "bank-u8-u8-integers-q13",
      difficulty: "core",
      stem: "Evaluate $5+7$.",
      steps: [{ r: "Add two positive integers.", w: "$5+7=12$", c: "A" }],
      finalAnswer: "12",
    }),
    ev({
      id: "bank-u8-u8-integers-q14",
      difficulty: "core",
      stem: "Evaluate $-4+9$.",
      steps: [
        {
          r: "Different signs: subtract the smaller magnitude from the larger and keep the sign of the larger.",
          w: "$9-4=5$, sign of $9$ is positive $\\Rightarrow 5$",
          c: "M",
        },
        { r: "State the sum.", w: "$5$", c: "A" },
      ],
      finalAnswer: "5",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q15",
      difficulty: "core",
      stem: "Evaluate $8+(-13)$.",
      steps: [
        {
          r: "Different signs: subtract magnitudes and keep the sign of the larger magnitude.",
          w: "$13-8=5$, sign of $-13$ is negative $\\Rightarrow -5$",
          c: "M",
        },
        { r: "State the sum.", w: "$-5$", c: "A" },
      ],
      finalAnswer: "-5",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q16",
      difficulty: "core",
      stem: "Evaluate $-6+(-7)$.",
      steps: [
        {
          r: "Same signs: add the magnitudes and keep the common sign.",
          w: "$6+7=13$, both negative $\\Rightarrow -13$",
          c: "M",
        },
        { r: "State the sum.", w: "$-13$", c: "A" },
      ],
      finalAnswer: "-13",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q17",
      difficulty: "core",
      stem: "Evaluate $-15+20$.",
      steps: [
        {
          r: "Different signs: subtract magnitudes and keep the sign of the larger.",
          w: "$20-15=5$, sign of $20$ is positive $\\Rightarrow 5$",
          c: "M",
        },
        { r: "State the sum.", w: "$5$", c: "A" },
      ],
      finalAnswer: "5",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q18",
      difficulty: "core",
      stem: "Evaluate $17+(-25)$.",
      steps: [
        {
          r: "Different signs: subtract magnitudes and keep the sign of the larger.",
          w: "$25-17=8$, sign of $-25$ is negative $\\Rightarrow -8$",
          c: "M",
        },
        { r: "State the sum.", w: "$-8$", c: "A" },
      ],
      finalAnswer: "-8",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q19",
      difficulty: "core",
      stem: "Evaluate $-18+12$.",
      steps: [
        {
          r: "Different signs: subtract magnitudes and keep the sign of the larger.",
          w: "$18-12=6$, sign of $-18$ is negative $\\Rightarrow -6$",
          c: "M",
        },
        { r: "State the sum.", w: "$-6$", c: "A" },
      ],
      finalAnswer: "-6",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q20",
      difficulty: "core",
      stem: "Evaluate $-24+(-16)$.",
      steps: [
        {
          r: "Same signs: add magnitudes and keep the common sign.",
          w: "$24+16=40$, both negative $\\Rightarrow -40$",
          c: "M",
        },
        { r: "State the sum.", w: "$-40$", c: "A" },
      ],
      finalAnswer: "-40",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q21",
      difficulty: "core",
      stem: "Evaluate $6-12$.",
      steps: [
        {
          r: "Rewrite subtraction as addition of the opposite, then apply the sign rules.",
          w: "$6-12=6+(-12)$; different signs, $12-6=6$, sign of $-12$ $\\Rightarrow -6$",
          c: "M",
        },
        { r: "State the difference.", w: "$-6$", c: "A" },
      ],
      finalAnswer: "-6",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q22",
      difficulty: "core",
      stem: "Evaluate $-4-7$.",
      steps: [
        {
          r: "Rewrite as $-4+(-7)$: same signs, add magnitudes and keep the sign.",
          w: "$4+7=11$, both negative $\\Rightarrow -11$",
          c: "M",
        },
        { r: "State the difference.", w: "$-11$", c: "A" },
      ],
      finalAnswer: "-11",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q23",
      difficulty: "core",
      stem: "Evaluate $-9-(-3)$.",
      steps: [
        {
          r: "Subtracting a negative is the same as adding a positive: $-9-(-3)=-9+3$.",
          w: "$-9+3$: different signs, $9-3=6$, sign of $-9$ $\\Rightarrow -6$",
          c: "M",
        },
        { r: "State the difference.", w: "$-6$", c: "A" },
      ],
      finalAnswer: "-6",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q24",
      difficulty: "core",
      stem: "Evaluate $15-(-8)$.",
      steps: [
        {
          r: "Subtracting a negative adds a positive: $15-(-8)=15+8$.",
          w: "$15+8=23$",
          c: "M",
        },
        { r: "State the difference.", w: "$23$", c: "A" },
      ],
      finalAnswer: "23",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q25",
      difficulty: "core",
      stem: "Evaluate $-18-(-25)$.",
      steps: [
        {
          r: "Subtracting a negative adds a positive: $-18-(-25)=-18+25$.",
          w: "$-18+25$: different signs, $25-18=7$, sign of $25$ $\\Rightarrow 7$",
          c: "M",
        },
        { r: "State the difference.", w: "$7$", c: "A" },
      ],
      finalAnswer: "7",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q26",
      difficulty: "core",
      stem: "Evaluate $-45-(-60)$.",
      steps: [
        {
          r: "Subtracting a negative adds a positive: $-45-(-60)=-45+60$.",
          w: "$-45+60$: different signs, $60-45=15$, sign of $60$ $\\Rightarrow 15$",
          c: "M",
        },
        { r: "State the difference.", w: "$15$", c: "A" },
      ],
      finalAnswer: "15",
      commonErrors: SIGN_ERRS,
    }),
    ev({
      id: "bank-u8-u8-integers-q27",
      difficulty: "core",
      stem: "Evaluate $-9\\times(-4)$.",
      steps: [
        {
          r: "Two negatives multiply to give a positive.",
          w: "$9\\times4=36$, both negative $\\Rightarrow 36$",
          c: "M",
        },
        { r: "State the product.", w: "$36$", c: "A" },
      ],
      finalAnswer: "36",
      commonErrors: [
        "Giving a negative answer for the product of two negative integers.",
      ],
    }),
    ev({
      id: "bank-u8-u8-integers-q28",
      difficulty: "core",
      stem: "Evaluate $-12\\times5$.",
      steps: [
        {
          r: "One negative factor gives a negative product.",
          w: "$12\\times5=60$, one negative $\\Rightarrow -60$",
          c: "M",
        },
        { r: "State the product.", w: "$-60$", c: "A" },
      ],
      finalAnswer: "-60",
    }),
    ev({
      id: "bank-u8-u8-integers-q29",
      difficulty: "core",
      stem: "Evaluate $-24\\div6$.",
      steps: [
        {
          r: "One negative factor gives a negative quotient.",
          w: "$24\\div6=4$, one negative $\\Rightarrow -4$",
          c: "M",
        },
        { r: "State the quotient.", w: "$-4$", c: "A" },
      ],
      finalAnswer: "-4",
    }),
    ev({
      id: "bank-u8-u8-integers-q30",
      difficulty: "core",
      stem: "Evaluate $-48\\div(-8)$.",
      steps: [
        {
          r: "Two negatives give a positive quotient.",
          w: "$48\\div8=6$, both negative $\\Rightarrow 6$",
          c: "M",
        },
        { r: "State the quotient.", w: "$6$", c: "A" },
      ],
      finalAnswer: "6",
    }),

    /* ---------------- Challenge: mixed operations and word problems ---------------- */
    ev({
      id: "bank-u8-u8-integers-q31",
      difficulty: "challenge",
      stem: "Evaluate $15\\times(-6)$.",
      steps: [
        {
          r: "One negative factor gives a negative product.",
          w: "$15\\times6=90$, one negative $\\Rightarrow -90$",
          c: "M",
        },
        { r: "State the product.", w: "$-90$", c: "A" },
      ],
      finalAnswer: "-90",
    }),
    ev({
      id: "bank-u8-u8-integers-q32",
      difficulty: "challenge",
      stem: "Evaluate $-11\\times(-7)$.",
      steps: [
        {
          r: "Two negatives multiply to give a positive.",
          w: "$11\\times7=77$, both negative $\\Rightarrow 77$",
          c: "M",
        },
        { r: "State the product.", w: "$77$", c: "A" },
      ],
      finalAnswer: "77",
    }),
    ev({
      id: "bank-u8-u8-integers-q33",
      difficulty: "challenge",
      stem: "Evaluate $36\\div(-9)$.",
      steps: [
        {
          r: "One negative factor gives a negative quotient.",
          w: "$36\\div9=4$, one negative $\\Rightarrow -4$",
          c: "M",
        },
        { r: "State the quotient.", w: "$-4$", c: "A" },
      ],
      finalAnswer: "-4",
    }),
    ev({
      id: "bank-u8-u8-integers-q34",
      difficulty: "challenge",
      stem: "Evaluate $-144\\div(-12)$.",
      steps: [
        {
          r: "Two negatives give a positive quotient.",
          w: "$144\\div12=12$, both negative $\\Rightarrow 12$",
          c: "M",
        },
        { r: "State the quotient.", w: "$12$", c: "A" },
      ],
      finalAnswer: "12",
    }),
    ev({
      id: "bank-u8-u8-integers-q35",
      difficulty: "challenge",
      stem: "Evaluate $5+3\\times(-2)$.",
      steps: [
        {
          r: "Multiplication comes before addition (BODMAS).",
          w: "$3\\times(-2)=-6$",
          c: "M",
        },
        {
          r: "Add the product to 5.",
          w: "$5+(-6)=5-6=-1$",
          c: "A",
        },
      ],
      finalAnswer: "-1",
      commonErrors: ["Adding before multiplying: $5+3=8$, $8\\times(-2)=-16$."],
    }),
    ev({
      id: "bank-u8-u8-integers-q36",
      difficulty: "challenge",
      stem: "Evaluate $-6+18\\div3$.",
      steps: [
        {
          r: "Division comes before addition (BODMAS).",
          w: "$18\\div3=6$",
          c: "M",
        },
        {
          r: "Add the quotient to $-6$.",
          w: "$-6+6=0$",
          c: "A",
        },
      ],
      finalAnswer: "0",
      commonErrors: ["Adding before dividing: $(-6+18)\\div3=4$."],
    }),
    ev({
      id: "bank-u8-u8-integers-q37",
      difficulty: "challenge",
      stem: "Evaluate $-8\\times5+12$.",
      steps: [
        {
          r: "Multiplication comes before addition (BODMAS).",
          w: "$-8\\times5=-40$",
          c: "M",
        },
        {
          r: "Add 12 to the product.",
          w: "$-40+12=-28$",
          c: "A",
        },
      ],
      finalAnswer: "-28",
      commonErrors: ["Multiplying after adding: $(-8)\\times(5+12)=-136$."],
    }),
    ev({
      id: "bank-u8-u8-integers-q38",
      difficulty: "challenge",
      stem: "Evaluate $-5\\times(7-11)$.",
      steps: [
        {
          r: "Evaluate the bracket first.",
          w: "$7-11=-4$",
          c: "M",
        },
        {
          r: "Multiply by $-5$: one negative factor gives a negative product.",
          w: "$-5\\times(-4)=20$",
          c: "A",
        },
      ],
      finalAnswer: "20",
    }),
    ev({
      id: "bank-u8-u8-integers-q39",
      difficulty: "challenge",
      stem: "Evaluate $72\\div[-3\\times(-4)]$.",
      steps: [
        {
          r: "Evaluate the bracket first: two negatives give a positive product.",
          w: "$-3\\times(-4)=12$",
          c: "M",
        },
        {
          r: "Divide 72 by the bracket value.",
          w: "$72\\div12=6$",
          c: "A",
        },
      ],
      finalAnswer: "6",
    }),
    ev({
      id: "bank-u8-u8-integers-q40",
      difficulty: "challenge",
      stem: "Evaluate $-120\\div[5\\times(-3)]+17$.",
      steps: [
        {
          r: "Evaluate the bracket first.",
          w: "$5\\times(-3)=-15$",
          c: "M",
        },
        {
          r: "Divide, then add 17.",
          w: "$-120\\div(-15)=8;\\quad 8+17=25$",
          c: "A",
        },
      ],
      finalAnswer: "25",
      commonErrors: [
        "Adding before dividing: $-120\\div[5\\times(-3+17)]$ misapplies BODMAS.",
      ],
    }),
    ev({
      id: "bank-u8-u8-integers-q41",
      difficulty: "challenge",
      stem: "The temperature was $-4^\\circ\\text{C}$ in the morning and increased by $11^\\circ\\text{C}$. Find the new temperature.",
      steps: [
        {
          r: "An increase means adding $11$ to the starting temperature.",
          w: "$-4+11$",
          c: "M",
        },
        {
          r: "Different signs: subtract magnitudes, keep the sign of the larger.",
          w: "$11-4=7$, sign of $11$ positive $\\Rightarrow 7^\\circ\\text{C}$",
          c: "A",
        },
      ],
      finalAnswer: "$7^\\circ\\text{C}$",
    }),
    ev({
      id: "bank-u8-u8-integers-q42",
      difficulty: "challenge",
      stem: "A submarine is 120 m below sea level. It descends another 45 m. Represent its new position as an integer.",
      steps: [
        {
          r: "Below sea level is negative; descending further means subtracting 45.",
          w: "$-120-45=-165$",
          c: "M",
        },
        {
          r: "State the position.",
          w: "$-165$ m",
          c: "A",
        },
      ],
      finalAnswer: "$-165$ m",
    }),
    ev({
      id: "bank-u8-u8-integers-q43",
      difficulty: "challenge",
      stem: "A bank account has a balance of $-\\text{KSh }2{,}500$. A deposit of KSh 4,000 is made. Find the new balance.",
      steps: [
        {
          r: "A negative balance is a debt; a deposit adds to the balance.",
          w: "$-2500+4000$",
          c: "M",
        },
        {
          r: "Different signs: subtract magnitudes, keep the sign of the larger.",
          w: "$4000-2500=1500$, sign of $4000$ positive $\\Rightarrow \\text{KSh }1500$",
          c: "A",
        },
      ],
      finalAnswer: "KSh 1,500",
    }),
    ev({
      id: "bank-u8-u8-integers-q44",
      difficulty: "challenge",
      stem: "A person owes KSh 8,500 and repays KSh 3,750. Represent the remaining debt as an integer.",
      steps: [
        {
          r: "A debt is negative; repaying reduces the debt, so add 3,750.",
          w: "$-8500+3750$",
          c: "M",
        },
        {
          r: "Different signs: subtract magnitudes, keep the sign of the larger.",
          w: "$8500-3750=4750$, sign of $-8500$ negative $\\Rightarrow -4750$",
          c: "A",
        },
      ],
      finalAnswer: "$-\\text{KSh }4{,}750$ (a debt of KSh 4,750)",
    }),
  ],
};
