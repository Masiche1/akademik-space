import type { Lesson, Question } from "../../../types.ts";
import { tableFigure, withFigure } from "../figures.ts";
import { ftex, fadd, fmul, fr, type Frac } from "../quadlib.ts";
import { modelQuestion, natureQuestion, wordSingleQuestion } from "./syslib.ts";
import { openQuestion } from "../unit-6/alg6.ts";

/* ---------- helpers ---------- */

const pair =
  (a: string, b: string) =>
  (x: Frac, y: Frac): string =>
    `${a}${ftex(x)}; ${b}${ftex(y)}`;

const nums = (x: Frac, y: Frac): string =>
  `The numbers are ${ftex(x)} and ${ftex(y)}.`;

type W = {
  story: string;
  vars: string;
  eqs?: string[];
  single?: { eq: string; answer: string };
  fmt?: (x: Frac, y: Frac) => string;
  custom?: Question;
  diff?: "core" | "challenge";
};

function mw(set: number, q: number, w: W): Question {
  if (w.custom) return w.custom;
  if (w.single)
    return wordSingleQuestion({
      id: `bank-u7-mod-s${set}-q${String(q).padStart(2, "0")}`,
      difficulty: w.diff ?? "core",
      story: w.story,
      eq: w.single.eq,
      answer: w.single.answer,
    });
  return modelQuestion({
    id: `bank-u7-mod-s${set}-q${String(q).padStart(2, "0")}`,
    difficulty: w.diff ?? "core",
    story: w.story,
    varsTex: w.vars,
    eqs: w.eqs!,
    formatAnswer: w.fmt ?? ((x, y) => pair("", "")(x, y)),
  });
}

/* ================= SET 1 — two unknown numbers ================= */

const S1: W[] = [
  {
    story:
      "The sum of two numbers is 35. Their difference is 9. Find the two numbers.",
    vars: "x=\\text{first number},\\ y=\\text{second number}",
    eqs: ["x+y=35", "x-y=9"],
    fmt: nums,
  },
  {
    story:
      "The sum of two numbers is 48. One number is three times the other. Find the numbers.",
    vars: "x=\\text{first number},\\ y=\\text{second number}",
    eqs: ["x+y=48", "x-3y=0"],
    fmt: nums,
  },
  {
    story:
      "The difference between two numbers is 12. Their sum is 52. Find the numbers.",
    vars: "x=\\text{larger number},\\ y=\\text{smaller number}",
    eqs: ["x+y=52", "x-y=12"],
    fmt: nums,
  },
  {
    story:
      "Two numbers add up to 60. Twice the first number plus three times the second number equals 140. Find the numbers.",
    vars: "x=\\text{first number},\\ y=\\text{second number}",
    eqs: ["x+y=60", "2x+3y=140"],
    fmt: nums,
  },
  {
    story:
      "The sum of two numbers is 42. When the first number is doubled and the second is tripled, the result is 108. Find the numbers.",
    vars: "x=\\text{first number},\\ y=\\text{second number}",
    eqs: ["x+y=42", "2x+3y=108"],
    fmt: nums,
  },
  {
    story:
      "The sum of two numbers is 75. The larger number is 15 more than twice the smaller number. Find both numbers.",
    vars: "x=\\text{larger number},\\ y=\\text{smaller number}",
    eqs: ["x+y=75", "x-2y=15"],
    fmt: nums,
  },
  {
    story:
      "The sum of two numbers is 100. If 10 is added to the first and 5 is subtracted from the second, the resulting numbers are equal. Find the original numbers.",
    vars: "x=\\text{first number},\\ y=\\text{second number}",
    eqs: ["x+y=100", "x-y=-15"],
    fmt: nums,
  },
  {
    story:
      "The sum of three times one number and twice another is 46. Their difference is 4. Find the two numbers.",
    vars: "x=\\text{larger number},\\ y=\\text{smaller number}",
    eqs: ["3x+2y=46", "x-y=4"],
    fmt: nums,
  },
];

/* ================= SET 2 — age problems ================= */

const S2: W[] = [
  {
    story:
      "The sum of the ages of two siblings is 30 years. One is 6 years older than the other. Find their ages.",
    vars: "x=\\text{older sibling's age},\\ y=\\text{younger sibling's age}",
    eqs: ["x+y=30", "x-y=6"],
    fmt: pair("Older = ", "younger = "),
  },
  {
    story:
      "A father is four times as old as his son. Their combined age is 50 years. Find their ages.",
    vars: "x=\\text{father's age},\\ y=\\text{son's age}",
    eqs: ["x+y=50", "x-4y=0"],
    fmt: pair("Father = ", "son = "),
  },
  {
    story:
      "The sum of a mother's age and her daughter's age is 54 years. In 6 years, the mother will be twice as old as her daughter. Find their current ages.",
    vars: "x=\\text{mother's age},\\ y=\\text{daughter's age}",
    eqs: ["x+y=54", "x-2y=6"],
    fmt: pair("Mother = ", "daughter = "),
  },
  {
    story:
      "A father is 30 years older than his son. Five years ago, the father was four times as old as his son. Find their current ages.",
    vars: "x=\\text{father's age},\\ y=\\text{son's age}",
    eqs: ["x-y=30", "x-4y=-15"],
    fmt: pair("Father = ", "son = "),
  },
  {
    story:
      "The combined ages of three siblings are 45 years. The second is twice as old as the first, while the third is 5 years older than the second. Find their ages.",
    vars: "x=\\text{first sibling's age},\\ y=\\text{second sibling's age}",
    eqs: ["x+2y=40", "y-2x=0"],
    fmt: (x, y) =>
      `Ages are ${ftex(x)}, ${ftex(y)} and ${ftex(fadd(y, fr(5)))} years.`,
  },
  {
    story:
      "A grandfather is six times as old as his grandson. In 10 years, their combined ages will be 100 years. Find their present ages.",
    vars: "x=\\text{grandfather's age},\\ y=\\text{grandson's age}",
    eqs: ["x+y=80", "x-6y=0"],
    fmt: pair("Grandfather = ", "grandson = "),
  },
  {
    story:
      "A mother is three times as old as her daughter. Eight years ago, the mother was five times as old as her daughter. Find their current ages.",
    vars: "x=\\text{mother's age},\\ y=\\text{daughter's age}",
    eqs: ["x-3y=0", "x-5y=-32"],
    fmt: pair("Mother = ", "daughter = "),
  },
  {
    story:
      "The sum of the ages of two brothers is 40 years. Four years ago, the older brother was twice as old as the younger brother. Find their current ages.",
    vars: "x=\\text{older brother's age},\\ y=\\text{younger brother's age}",
    eqs: ["x+y=40", "x-2y=-4"],
    fmt: pair("Older = ", "younger = "),
  },
];

/* ================= SET 3 — shopping and prices ================= */

const S3: W[] = [
  {
    story:
      "Two pens and three pencils cost Ksh 110. Three pens and two pencils cost Ksh 140. Find the price of each item.",
    vars: "x=\\text{price of a pen (Ksh)},\\ y=\\text{price of a pencil (Ksh)}",
    eqs: ["2x+3y=110", "3x+2y=140"],
    fmt: pair("A pen costs Ksh ", "; a pencil costs Ksh "),
  },
  {
    story:
      "Three notebooks and two rulers cost Ksh 190. Two notebooks and four rulers cost Ksh 180. Find the price of each item.",
    vars: "x=\\text{price of a notebook (Ksh)},\\ y=\\text{price of a ruler (Ksh)}",
    eqs: ["3x+2y=190", "2x+4y=180"],
    fmt: pair("A notebook costs Ksh ", "; a ruler costs Ksh "),
  },
  {
    story:
      "A shop sells adult and child tickets. Two adult tickets and three child tickets cost Ksh 1,300. Three adult tickets and two child tickets cost Ksh 1,700. Find the price of each ticket.",
    vars: "x=\\text{adult ticket price (Ksh)},\\ y=\\text{child ticket price (Ksh)}",
    eqs: ["2x+3y=1300", "3x+2y=1700"],
    fmt: pair("An adult ticket costs Ksh ", "; a child ticket costs Ksh "),
  },
  {
    story:
      "A customer buys 4 kg of apples and 3 kg of oranges for Ksh 1,100. Another customer buys 2 kg of apples and 5 kg of oranges for Ksh 1,000. Find the price per kilogram of each fruit.",
    vars: "x=\\text{price of apples per kg (Ksh)},\\ y=\\text{price of oranges per kg (Ksh)}",
    eqs: ["4x+3y=1100", "2x+5y=1000"],
    fmt: pair("Apples cost Ksh ", " per kg; oranges cost Ksh "),
  },
  {
    story:
      "Three shirts and two trousers cost Ksh 5,500. Two shirts and three trousers cost Ksh 6,000. Find the price of a shirt and a pair of trousers.",
    vars: "x=\\text{price of a shirt (Ksh)},\\ y=\\text{price of trousers (Ksh)}",
    eqs: ["3x+2y=5500", "2x+3y=6000"],
    fmt: pair("A shirt costs Ksh ", "; trousers cost Ksh "),
  },
  {
    story:
      "A stationery shop sells exercise books and textbooks. Five exercise books and two textbooks cost Ksh 1,100. Three exercise books and four textbooks cost Ksh 1,500. Find the price of each.",
    vars: "x=\\text{price of an exercise book (Ksh)},\\ y=\\text{price of a textbook (Ksh)}",
    eqs: ["5x+2y=1100", "3x+4y=1500"],
    fmt: pair("An exercise book costs Ksh ", "; a textbook costs Ksh "),
  },
  {
    story:
      "A customer buys 3 adult meals and 2 children's meals for Ksh 2,100. Two adult meals and 4 children's meals cost Ksh 2,000. Find the cost of each meal.",
    vars: "x=\\text{price of an adult meal (Ksh)},\\ y=\\text{price of a children's meal (Ksh)}",
    eqs: ["3x+2y=2100", "2x+4y=2000"],
    fmt: pair("An adult meal costs Ksh ", "; a children's meal costs Ksh "),
  },
  {
    story:
      "A shop sells two types of rice. A customer buys 4 kg of type A and 3 kg of type B for Ksh 1,160. Another buys 2 kg of type A and 5 kg of type B for Ksh 1,240. Find the price per kilogram of each type.",
    vars: "x=\\text{price of type A per kg (Ksh)},\\ y=\\text{price of type B per kg (Ksh)}",
    eqs: ["4x+3y=1160", "2x+5y=1240"],
    fmt: pair("Type A costs Ksh ", " per kg; type B costs Ksh "),
  },
];

/* ================= SET 4 — geometry ================= */

const S4: W[] = [
  {
    story:
      "The perimeter of a rectangle is 50 cm. Its length is 5 cm greater than its width. Find its dimensions.",
    vars: "x=\\text{length (cm)},\\ y=\\text{width (cm)}",
    eqs: ["x+y=25", "x-y=5"],
    fmt: (x, y) => `Length = ${ftex(x)} cm; width = ${ftex(y)} cm.`,
  },
  {
    story:
      "The perimeter of a rectangle is 72 cm. Its length is twice its width. Find its dimensions.",
    vars: "x=\\text{length (cm)},\\ y=\\text{width (cm)}",
    eqs: ["x+y=36", "x-2y=0"],
    fmt: (x, y) => `Length = ${ftex(x)} cm; width = ${ftex(y)} cm.`,
  },
  {
    story:
      "The length of a rectangle is 3 cm more than twice its width. Its perimeter is 66 cm. Find its dimensions.",
    vars: "x=\\text{length (cm)},\\ y=\\text{width (cm)}",
    eqs: ["x+y=33", "x-2y=3"],
    fmt: (x, y) => `Length = ${ftex(x)} cm; width = ${ftex(y)} cm.`,
  },
  {
    story:
      "The sum of the lengths of two sides of a triangle is 25 cm. One side is 5 cm longer than the other. Find their lengths.",
    vars: "x=\\text{longer side (cm)},\\ y=\\text{shorter side (cm)}",
    eqs: ["x+y=25", "x-y=5"],
    fmt: (x, y) => `The sides are ${ftex(x)} cm and ${ftex(y)} cm.`,
  },
  {
    story:
      "Two angles are supplementary. The larger angle is 30° more than twice the smaller angle. Find both angles.",
    vars: "x=\\text{smaller angle},\\ y=\\text{larger angle}",
    eqs: ["x+y=180", "y-2x=30"],
    fmt: (x, y) => `The angles are ${ftex(x)}° and ${ftex(y)}°.`,
  },
  {
    story:
      "Two angles on a straight line are in the ratio $2:3$. Find the angles.",
    vars: "x=\\text{first angle},\\ y=\\text{second angle}",
    eqs: ["x+y=180", "3x-2y=0"],
    fmt: (x, y) => `The angles are ${ftex(x)}° and ${ftex(y)}°.`,
  },
  {
    story:
      "The angles of a triangle are $x$, $y$ and $z$. The third angle is 20° more than the first, while the second angle is twice the first. Find all three angles.",
    vars: "x=\\text{first angle},\\ y=\\text{second angle}",
    eqs: ["2x+y=160", "y-2x=0"],
    fmt: (x, y) =>
      `The angles are ${ftex(x)}°, ${ftex(y)}° and ${ftex(fadd(x, fr(20)))}°.`,
  },
  {
    story:
      "The length and width of a rectangle add up to 28 cm. The length is 4 cm more than the width. Find its area.",
    vars: "x=\\text{length (cm)},\\ y=\\text{width (cm)}",
    eqs: ["x+y=28", "x-y=4"],
    fmt: (x, y) => `Area = ${ftex(fmul(x, y))} cm^2.`,
  },
];

/* ================= SET 5 — speed and distance ================= */

const S5: W[] = [
  {
    story:
      "Two cars travel in the same direction. Car A travels at 80 km/h and Car B at 60 km/h. After 3 hours, how much farther has Car A travelled?",
    vars: "",
    single: { eq: "80*3-60*3=d", answer: "60 km" },
  },
  {
    story:
      "Two cyclists travel towards each other from towns 150 km apart. Their speeds are 20 km/h and 30 km/h. How long will they take to meet?",
    vars: "",
    single: { eq: "(20+30)*t=150", answer: "3 hours" },
  },
  {
    story:
      "A car travels a certain distance at 60 km/h and returns along the same route at 40 km/h. The total journey takes 5 hours. Find the one-way distance.",
    vars: "x=\\text{hours travelling at 60 km/h},\\ y=\\text{hours returning at 40 km/h}",
    eqs: ["x+y=5", "60x-40y=0"],
    fmt: (x) => `Distance = ${ftex(fmul(x, fr(60)))} km.`,
  },
  {
    story:
      "Two trains travel towards each other from stations 300 km apart. One travels at 80 km/h and the other at 70 km/h. Find the time taken to meet.",
    vars: "",
    single: { eq: "(80+70)*t=300", answer: "2 hours" },
  },
  {
    story:
      "A boat travels downstream at 24 km/h and upstream at 16 km/h. Find the speed of the boat in still water and the speed of the current.",
    vars: "x=\\text{boat speed in still water (km/h)},\\ y=\\text{current speed (km/h)}",
    eqs: ["x+y=24", "x-y=16"],
    fmt: pair("Boat = ", "current = "),
  },
  {
    story:
      "Two vehicles cover the same distance. Vehicle A travels at 60 km/h and Vehicle B at 80 km/h. Vehicle A takes 1 hour longer. Find the distance travelled.",
    vars: "x=\\text{time for vehicle A (h)},\\ y=\\text{time for vehicle B (h)}",
    eqs: ["x-y=1", "60x-80y=0"],
    fmt: (x) => `Distance = ${ftex(fmul(x, fr(60)))} km.`,
  },
  {
    story:
      "A person walks to a destination at 4 km/h and returns along the same route at 6 km/h. The total journey takes 5 hours. Find the one-way distance.",
    vars: "x=\\text{hours walking},\\ y=\\text{hours returning}",
    eqs: ["x+y=5", "4x-6y=0"],
    fmt: (x) => `Distance = ${ftex(fmul(x, fr(4)))} km.`,
  },
  {
    story:
      "Two runners start from opposite ends of a 400 m track and run towards each other. Their speeds are 6 m/s and 4 m/s. How long will they take to meet?",
    vars: "",
    single: { eq: "(6+4)*t=400", answer: "40 seconds" },
  },
];

/* ================= SET 6 — mixtures and quantities ================= */

const S6: W[] = [
  {
    story:
      "A shop mixes two types of tea. Type A costs Ksh 400 per kg and Type B costs Ksh 600 per kg. The shop mixes 10 kg of tea costing Ksh 4,800 altogether. Find the quantity of each type.",
    vars: "x=\\text{kg of type A},\\ y=\\text{kg of type B}",
    eqs: ["x+y=10", "400x+600y=4800"],
    fmt: (x, y) => `${ftex(x)} kg of type A and ${ftex(y)} kg of type B.`,
  },
  {
    story:
      "A container holds 20 litres of a mixture of milk and water. There are 4 litres more milk than water. Find the quantity of each.",
    vars: "x=\\text{litres of milk},\\ y=\\text{litres of water}",
    eqs: ["x+y=20", "x-y=4"],
    fmt: pair("Milk = ", "water = "),
  },
  {
    story:
      "A student obtains 70 marks in two examinations, each out of 100. The first score is 10 marks higher than the second. Find the two scores.",
    vars: "x=\\text{first score},\\ y=\\text{second score}",
    eqs: ["x+y=70", "x-y=10"],
    fmt: (x, y) => `The scores are ${ftex(x)} and ${ftex(y)} marks.`,
  },
  {
    story:
      "A shopkeeper mixes two grades of coffee worth Ksh 500 and Ksh 800 per kg to obtain 20 kg of coffee worth Ksh 650 per kg. Find the quantity of each grade.",
    vars: "x=\\text{kg of the Ksh 500 grade},\\ y=\\text{kg of the Ksh 800 grade}",
    eqs: ["x+y=20", "500x+800y=13000"],
    fmt: (x, y) => `${ftex(x)} kg and ${ftex(y)} kg.`,
  },
  {
    story:
      "A solution contains acid and water. The total volume is 30 litres. The amount of acid is twice the amount of water. Find the quantities.",
    vars: "x=\\text{litres of acid},\\ y=\\text{litres of water}",
    eqs: ["x+y=30", "x-2y=0"],
    fmt: pair("Acid = ", "water = "),
  },
  {
    story:
      "A school has 400 students. The number of boys is 40 more than the number of girls. Find the number of boys and girls.",
    vars: "x=\\text{number of boys},\\ y=\\text{number of girls}",
    eqs: ["x+y=400", "x-y=40"],
    fmt: pair("Boys = ", "girls = "),
  },
  {
    story:
      "A company has 64 employees. The number of male employees is 10 more than twice the number of female employees. Find the number of employees in each group.",
    vars: "x=\\text{male employees},\\ y=\\text{female employees}",
    eqs: ["x+y=64", "x-2y=10"],
    fmt: pair("Male = ", "female = "),
  },
  {
    story:
      "A trader invests Ksh 20,000 in two accounts. One account earns 5% annual interest and the other earns 8%. The total annual interest is Ksh 1,300. Find the amount invested in each account.",
    vars: "x=\\text{amount in the 5\\% account},\\ y=\\text{amount in the 8\\% account}",
    eqs: ["x+y=20000", "0.05x+0.08y=1300"],
    fmt: pair("5\\% account = Ksh ", "; 8\\% account = Ksh "),
  },
];

/* ================= SET 7 — work and production ================= */

const S7: W[] = [
  {
    story:
      "A factory produces tables and chairs. It manufactures 40 items altogether. Each table requires 4 hours and each chair requires 2 hours. The total production time is 120 hours. Find the number of tables and chairs.",
    vars: "x=\\text{number of tables},\\ y=\\text{number of chairs}",
    eqs: ["x+y=40", "4x+2y=120"],
    fmt: (x, y) => `${ftex(x)} tables and ${ftex(y)} chairs.`,
  },
  {
    story:
      "A company produces two types of products. Product A requires 3 kg of material and Product B requires 5 kg. A total of 70 products are manufactured using 290 kg of material. Find the quantity of each product.",
    vars: "x=\\text{units of product A},\\ y=\\text{units of product B}",
    eqs: ["x+y=70", "3x+5y=290"],
    fmt: (x, y) => `${ftex(x)} units of A and ${ftex(y)} units of B.`,
  },
  {
    story:
      "Two machines produce 500 items altogether. Machine A produces 20 more items than Machine B. Find the output of each machine.",
    vars: "x=\\text{output of machine A},\\ y=\\text{output of machine B}",
    eqs: ["x+y=500", "x-y=20"],
    fmt: pair("Machine A = ", "machine B = "),
  },
  {
    story:
      "A factory uses two production lines. Line A produces 30 items per hour and Line B produces 20 items per hour. Together they operate for a combined 20 machine-hours and produce 500 items. Find the number of hours each line operates.",
    vars: "x=\\text{hours of line A},\\ y=\\text{hours of line B}",
    eqs: ["x+y=20", "30x+20y=500"],
    fmt: pair("Line A = ", "line B = "),
  },
  {
    story:
      "A school purchases 30 computers and printers. A computer costs Ksh 50,000 and a printer costs Ksh 15,000. The total purchase cost is Ksh 870,000. Find the number of computers and printers.",
    vars: "x=\\text{number of computers},\\ y=\\text{number of printers}",
    eqs: ["x+y=30", "50000x+15000y=870000"],
    fmt: (x, y) => `${ftex(x)} computers and ${ftex(y)} printers.`,
  },
  {
    story:
      "Two workers complete a task together in 6 hours. Worker A takes 5 hours less than Worker B to complete the task alone. Find the individual completion times.",
    vars: "",
    custom: openQuestion({
      id: "bank-u7-mod-s7-q06",
      difficulty: "challenge",
      stem: "Two workers complete a task together in 6 hours. Worker A takes 5 hours less than Worker B to complete the task alone. Find the individual completion times.",
      steps: [
        {
          reasoning:
            "Let Worker A take $x$ hours alone; Worker B takes $x+5$ hours. Their combined rate is $\\frac1x+\\frac{1}{x+5}$ jobs per hour.",
          working: "\\frac1x+\\frac{1}{x+5}=\\frac16",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "Multiply through by $6x(x+5)$ and simplify.",
          working: "6(x+5)+6x=x(x+5)\\Rightarrow x^2-7x-30=0",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "Factorise and take the positive root.",
          working: "(x-10)(x+3)=0\\Rightarrow x=10",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "State both times.",
          working: "x=10,\\ x+5=15\\ \\text{hours}",
          markCode: "A",
          marks: 1,
        },
      ],
      finalAnswer: "Worker A = 10 hours; Worker B = 15 hours",
    }),
  },
  {
    story:
      "A farmer keeps chickens and goats. There are 50 animals altogether and 140 legs. Find the number of each animal.",
    vars: "x=\\text{number of chickens},\\ y=\\text{number of goats}",
    eqs: ["x+y=50", "2x+4y=140"],
    fmt: (x, y) => `${ftex(x)} chickens and ${ftex(y)} goats.`,
  },
  {
    story:
      "A warehouse stores two sizes of boxes. Small boxes occupy 2 cubic metres each and large boxes occupy 5 cubic metres each. There are 40 boxes occupying 125 cubic metres. Find the number of each type.",
    vars: "x=\\text{number of small boxes},\\ y=\\text{number of large boxes}",
    eqs: ["x+y=40", "2x+5y=125"],
    fmt: (x, y) => `${ftex(x)} small and ${ftex(y)} large boxes.`,
  },
];

/* ================= SET 8 — business ================= */

const S8: W[] = [
  {
    story:
      "A company has fixed costs of Ksh 10,000 and variable costs of Ksh 200 per unit. Another company has fixed costs of Ksh 15,000 and variable costs of Ksh 100 per unit. Determine the production quantity at which their total costs are equal.",
    vars: "",
    single: { eq: "10000+200x=15000+100x", answer: "50 units" },
  },
  {
    story:
      "A business sells two products. The total revenue from selling 10 units of Product A and 5 units of Product B is Ksh 15,000. Revenue from 5 units of A and 10 units of B is Ksh 12,000. Find the selling price per unit of each product.",
    vars: "x=\\text{price of product A (Ksh)},\\ y=\\text{price of product B (Ksh)}",
    eqs: ["2x+y=3000", "x+2y=2400"],
    fmt: pair("Product A = Ksh ", "; product B = Ksh "),
  },
  {
    story:
      "A business earns Ksh 500 per unit sold. Its fixed costs are Ksh 10,000 and variable costs are Ksh 200 per unit. Determine the number of units needed to break even.",
    vars: "",
    single: {
      eq: "500x=10000+200x",
      answer:
        "$x=\\frac{100}{3}$ units; 34 whole units are needed to cover costs",
    },
  },
  {
    story:
      "Two mobile service providers offer different pricing plans: Plan A charges Ksh 200 monthly and Ksh 3 per minute; Plan B charges Ksh 100 monthly and Ksh 5 per minute. Find the usage level at which both plans cost the same.",
    vars: "",
    single: { eq: "200+3x=100+5x", answer: "50 minutes" },
  },
  {
    story:
      "A trader buys two types of goods. The first costs Ksh 100 per item and the second Ksh 150 per item. The trader buys 40 items for Ksh 5,000. Find the number of each type.",
    vars: "x=\\text{number of first-type items},\\ y=\\text{number of second-type items}",
    eqs: ["x+y=40", "100x+150y=5000"],
    fmt: (x, y) => `${ftex(x)} and ${ftex(y)} items.`,
  },
  {
    story:
      "A company sells two subscription packages. The basic package costs Ksh 500 per month and the premium package costs Ksh 1,000 per month. The company has 100 subscribers and earns Ksh 70,000 monthly. Find the number of subscribers on each package.",
    vars: "x=\\text{basic subscribers},\\ y=\\text{premium subscribers}",
    eqs: ["x+y=100", "500x+1000y=70000"],
    fmt: pair("Basic = ", "premium = "),
  },
  {
    story:
      "A business sells two products. The first generates a profit of Ksh 50 per unit and the second generates Ksh 80 per unit. The business sells 100 units and earns a total profit of Ksh 6,500. Find the number of each product sold.",
    vars: "x=\\text{units of product 1},\\ y=\\text{units of product 2}",
    eqs: ["x+y=100", "50x+80y=6500"],
    fmt: (x, y) => `${ftex(x)} units of product 1 and ${ftex(y)} of product 2.`,
  },
  {
    story:
      "A company produces two products. The revenue function is $R=500x+800y$, while the total production cost is $C=300x+400y+10,000$. If the company sells 50 units of Product A and 25 units of Product B, calculate its revenue, cost and profit.",
    vars: "",
    custom: openQuestion({
      id: "bank-u7-mod-s8-q08",
      difficulty: "core",
      stem: "A company produces two products. The revenue function is $R=500x+800y$, while the total production cost is $C=300x+400y+10,000$. If the company sells 50 units of Product A and 25 units of Product B, calculate its revenue, cost and profit.",
      steps: [
        {
          reasoning: "Substitute $x=50$, $y=25$ into the revenue function.",
          working: "R=500(50)+800(25)=45000",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "Substitute into the cost function.",
          working: "C=300(50)+400(25)+10000=35000",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "Profit is revenue minus cost.",
          working: "P=R-C=45000-35000=10000",
          markCode: "A",
          marks: 1,
        },
      ],
      finalAnswer:
        "Revenue = Ksh 45,000; cost = Ksh 35,000; profit = Ksh 10,000",
    }),
  },
];

/* ================= SET 9 — examination style ================= */

const S9: W[] = [
  {
    story:
      "A two-digit number has digits whose sum is 11. The number is 27 greater than the number obtained by reversing its digits. Find the original number.",
    vars: "x=\\text{tens digit},\\ y=\\text{units digit}",
    eqs: ["x+y=11", "9x-9y=27"],
    fmt: (x, y) => `The number is ${ftex(fadd(fmul(x, fr(10)), y))}.`,
  },
  {
    story:
      "A shop sells two types of tickets. A family buys 3 adult tickets and 2 child tickets for Ksh 1,900. Another family buys 2 adult tickets and 4 child tickets for Ksh 2,000. Find the price of each ticket.",
    vars: "x=\\text{adult ticket price (Ksh)},\\ y=\\text{child ticket price (Ksh)}",
    eqs: ["3x+2y=1900", "2x+4y=2000"],
    fmt: pair("Adult = Ksh ", "; child = Ksh "),
  },
  {
    story:
      "A rectangle has a perimeter of 64 cm. If its length is reduced by 4 cm and its width is increased by 6 cm, it becomes a square. Find its original dimensions.",
    vars: "x=\\text{original length (cm)},\\ y=\\text{original width (cm)}",
    eqs: ["x+y=32", "x-y=10"],
    fmt: (x, y) => `Length = ${ftex(x)} cm; width = ${ftex(y)} cm.`,
  },
  {
    story:
      "A farmer sells eggs in trays and individual eggs. A customer buys 4 trays and 12 individual eggs for Ksh 1,320. Another buys 2 trays and 18 individual eggs for Ksh 840. Find the price of a tray and an individual egg.",
    vars: "x=\\text{price of a tray (Ksh)},\\ y=\\text{price of an egg (Ksh)}",
    eqs: ["x+3y=330", "x+9y=420"],
    fmt: pair("A tray costs Ksh ", "; an egg costs Ksh "),
  },
  {
    story:
      "Two buses leave different towns at the same time and travel towards each other. The towns are 360 km apart. One bus travels 20 km/h faster than the other. They meet after 3 hours. Find their speeds.",
    vars: "",
    single: {
      eq: "3*(2v+20)=360",
      answer: "Slower = 50 km/h; faster = 70 km/h",
    },
  },
  {
    story:
      "A school organizes a trip using buses and minibuses. A total of 12 vehicles transport 360 learners. Each bus carries 40 learners, while each minibus carries 20 learners. Find the number of buses and minibuses.",
    vars: "x=\\text{number of buses},\\ y=\\text{number of minibuses}",
    eqs: ["x+y=12", "40x+20y=360"],
    fmt: pair("Buses = ", "; minibuses = "),
  },
  {
    story:
      "A trader buys 30 items consisting of shirts and trousers. Each shirt costs Ksh 800 and each pair of trousers costs Ksh 1,200. The total purchase cost is Ksh 30,000. Find the number of each item.",
    vars: "x=\\text{number of shirts},\\ y=\\text{number of pairs of trousers}",
    eqs: ["x+y=30", "800x+1200y=30000"],
    fmt: (x, y) => `${ftex(x)} shirts and ${ftex(y)} pairs of trousers.`,
  },
  {
    story:
      "A company has two branches. Branch A has 20 more employees than Branch B. If 10 employees move from Branch A to Branch B, both branches will have the same number of employees. Find their original employee numbers.",
    vars: "",
    custom: openQuestion({
      id: "bank-u7-mod-s9-q08",
      difficulty: "challenge",
      stem: "A company has two branches. Branch A has 20 more employees than Branch B. If 10 employees move from Branch A to Branch B, both branches will have the same number of employees. Form a system of equations and determine the original employee numbers.",
      steps: [
        {
          reasoning: "Let $x$ and $y$ be the employees in branches A and B.",
          working: "x-y=20",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning:
            "After 10 move: $x-10=y+10$, i.e. $x-y=20$ — the same equation. The system is dependent.",
          working: "x-10=y+10\\Rightarrow x-y=20\\ (\\text{identical})",
          markCode: "R",
          marks: 1,
        },
        {
          reasoning:
            "A single independent equation in two unknowns cannot determine both numbers uniquely; infinitely many pairs satisfy it (e.g. $x=50$, $y=30$).",
          working: "\\text{Infinitely many solutions}",
          markCode: "A",
          marks: 1,
        },
      ],
      finalAnswer:
        "Infinitely many solutions — the original numbers cannot be determined uniquely (only that A has 20 more than B).",
    }),
  },
];

/* ================= SET 10 — advanced ================= */

const S10: W[] = [
  {
    story:
      "A company produces two products, A and B. Product A generates Ksh 300 profit per unit and Product B generates Ksh 500 profit per unit. The company sells 100 units and makes Ksh 38,000 profit. Formulate a system of equations and determine the quantity of each product sold.",
    vars: "x=\\text{units of product A},\\ y=\\text{units of product B}",
    eqs: ["x+y=100", "300x+500y=38000"],
    fmt: (x, y) => `${ftex(x)} units of A and ${ftex(y)} units of B.`,
    diff: "challenge",
  },
  {
    story:
      "A school organizes an excursion. The total cost of hiring buses is shared equally among the learners. With 10 more learners, each learner pays Ksh 100 less; with 10 fewer learners, each learner pays Ksh 150 more. Determine the original number of learners and the total cost.",
    vars: "",
    custom: openQuestion({
      id: "bank-u7-mod-s10-q02",
      difficulty: "challenge",
      stem: "A school excursion cost $C$ is shared equally among $n$ learners. With 10 more learners each pays Ksh 100 less; with 10 fewer each pays Ksh 150 more. Formulate the equations and determine $n$ and $C$.",
      steps: [
        {
          reasoning:
            "Write the two cost-per-learner equations: $\\frac{C}{n+10}=\\frac{C}{n}-100$ and $\\frac{C}{n-10}=\\frac{C}{n}+150$.",
          working:
            "\\frac{C}{n+10}=\\frac{C}{n}-100,\\quad \\frac{C}{n-10}=\\frac{C}{n}+150",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning:
            "Clear denominators: the first gives $C=10n(n+10)$, the second gives $C=15n(n-10)$.",
          working: "C=10n(n+10)=15n(n-10)",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "Solve for $n$ (taking $n>0$), then find $C$.",
          working: "10(n+10)=15(n-10)\\Rightarrow n=50,\\ C=30000",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "Check: $30000/50=600$, $30000/60=500$, $30000/40=750$.",
          working: "600-500=100,\\ 750-600=150\\ \\checkmark",
          markCode: "A",
          marks: 1,
        },
      ],
      finalAnswer: "$n=50$ learners; total cost = Ksh 30,000",
    }),
  },
  {
    story:
      "A two-digit number has digits that add up to 12. When the digits are reversed, the new number is 18 less than the original number. Find the original number.",
    vars: "x=\\text{tens digit},\\ y=\\text{units digit}",
    eqs: ["x+y=12", "9x-9y=18"],
    fmt: (x, y) => `The number is ${ftex(fadd(fmul(x, fr(10)), y))}.`,
    diff: "challenge",
  },
  {
    story:
      "A company manufactures two products. Product A requires 2 hours of labour and 3 units of raw material. Product B requires 4 hours of labour and 2 units of raw material. The company has 40 labour hours and 30 units of raw material available, and wants to produce 25 products in total. Formulate a system of equations and determine how many of each can be manufactured if all resources are used.",
    vars: "",
    custom: openQuestion({
      id: "bank-u7-mod-s10-q04",
      difficulty: "challenge",
      stem: "A company manufactures two products. Product A requires 2 hours of labour and 3 units of raw material; Product B requires 4 hours of labour and 2 units of raw material. The company has 40 labour hours, 30 units of raw material and wants 25 products in total. Formulate the system and determine the production quantities.",
      steps: [
        {
          reasoning:
            "The three conditions give $x+y=25$, $2x+4y=40$ and $3x+2y=30$ — three equations in two unknowns.",
          working: "x+y=25,\\quad 2x+4y=40,\\quad 3x+2y=30",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning:
            "Solve the labour and material equations: $x+2y=20$ and $3x+2y=30$ give $x=5$, $y=7.5$.",
          working: "x=5,\\ y=7.5",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning:
            "Check against the total: $5+7.5=12.5\\neq25$. The three conditions are mutually inconsistent — no production plan satisfies all of them simultaneously.",
          working: "5+7.5=12.5\\neq25\\Rightarrow\\text{inconsistent}",
          markCode: "R",
          marks: 1,
        },
        {
          reasoning: "State the conclusion.",
          working: "\\text{No solution satisfies all three constraints.}",
          markCode: "A",
          marks: 1,
        },
      ],
      finalAnswer:
        "The system is inconsistent: using all labour and material gives 12.5 products, not 25 — the constraints need revision.",
    }),
  },
  {
    story:
      "A water tank contains a mixture of two solutions. Solution A contains 20% salt and Solution B contains 50% salt. The final mixture is 30 litres containing 30% salt. Find the volume of each solution.",
    vars: "x=\\text{litres of solution A},\\ y=\\text{litres of solution B}",
    eqs: ["x+y=30", "0.2x+0.5y=9"],
    fmt: (x, y) => `${ftex(x)} litres of A and ${ftex(y)} litres of B.`,
    diff: "challenge",
  },
  {
    story:
      "A business has two branches. Branch A's monthly revenue is Ksh 200,000 more than Branch B's. Their combined revenue is Ksh 1,400,000. Find the revenue of each branch.",
    vars: "x=\\text{Branch A revenue (Ksh)},\\ y=\\text{Branch B revenue (Ksh)}",
    eqs: ["x+y=1400000", "x-y=200000"],
    fmt: pair("Branch A = Ksh ", "; branch B = Ksh "),
    diff: "challenge",
  },
  {
    story:
      "A cyclist travels from town A to town B at a certain speed and returns at a speed 5 km/h faster. The distance between the towns is 60 km. The total journey takes 5.5 hours. Formulate equations to determine the two speeds.",
    vars: "",
    custom: openQuestion({
      id: "bank-u7-mod-s10-q07",
      difficulty: "challenge",
      stem: "A cyclist travels 60 km at speed $v$ km/h and returns at $v+5$ km/h. The total journey takes 5.5 hours. Formulate the equation and determine the two speeds.",
      steps: [
        {
          reasoning:
            "Time = distance ÷ speed, so $\\frac{60}{v}+\\frac{60}{v+5}=5.5$.",
          working: "\\frac{60}{v}+\\frac{60}{v+5}=5.5",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning:
            "Multiply by $2v(v+5)$ to clear denominators: $120(v+5)+120v=11v(v+5)$, i.e. $11v^2-185v-600=0$.",
          working: "11v^2-185v-600=0",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning:
            "Solve the quadratic (positive root): $v=\\frac{185+\\sqrt{60625}}{22}\\approx19.60$ km/h; the return speed is $v+5\\approx24.60$ km/h.",
          working: "v\\approx19.60,\\quad v+5\\approx24.60",
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "State the speeds.",
          working:
            "\\text{Speeds } \\approx 19.60 \\text{ and } 24.60 \\text{ km/h}",
          markCode: "A",
          marks: 1,
        },
      ],
      finalAnswer: "Speeds approximately 19.60 km/h and 24.60 km/h",
    }),
  },
  {
    story:
      "A manufacturer sells two products. Product A requires 2 hours of labour and Product B requires 3 hours. The company has 60 labour hours available. It wants to produce 25 products in total. Formulate a system of equations and determine the number of each product.",
    vars: "x=\\text{units of product A},\\ y=\\text{units of product B}",
    eqs: ["x+y=25", "2x+3y=60"],
    fmt: (x, y) => `${ftex(x)} units of A and ${ftex(y)} units of B.`,
    diff: "challenge",
  },
];

/* ================= assemble ================= */

function buildSet(set: number, items: W[]): Question[] {
  return items.map((w, i) => mw(set, i + 1, w));
}

const c1: Question[] = [
  ...buildSet(1, S1),
  ...buildSet(2, S2),
  ...buildSet(3, S3),
];
const c2: Question[] = [
  ...buildSet(4, S4),
  ...buildSet(5, S5),
  ...buildSet(6, S6),
];
const c3: Question[] = [
  ...buildSet(7, S7),
  ...buildSet(8, S8),
  ...buildSet(9, S9),
  ...buildSet(10, S10),
];

/* ---------- lesson content ---------- */

const modLesson = {
  sections: [
    {
      heading: "The modelling cycle",
      figure: tableFigure(
        [
          {
            title: "Pen and pencil problem",
            columns: ["Stage", "Result"],
            rows: [
              ["Variables", "$x$ = pen price, $y$ = pencil price"],
              ["Equations", "$2x+3y=110$, $3x+2y=140$"],
              ["Solution", "$x=40$, $y=10$"],
              ["Check", "$2(40)+3(10)=110$ ✓"],
            ],
          },
        ],
        "Each stage of the modelling cycle produces one row.",
      ),
      body: "Solving a word problem with simultaneous equations has five stages: identify the unknowns, define variables, translate each piece of information into an equation, solve the system, and interpret the answer back in context. Marks are usually awarded for the equations, not just the final numbers.",
    },
    {
      heading: "Choosing variables",
      body: "Let $x$ and $y$ be the two unknown quantities. One equation usually comes from a total (sum, total cost, total count); the second comes from a rate, ratio or comparison (per-unit cost, 'twice as many', '5 more than').",
    },
    {
      heading: "Common structures",
      body: "Shopping problems give cost equations like $ax+by=C$. Age problems need care with 'in $n$ years' — add $n$ to BOTH ages. Speed problems use distance = speed × time; when two journeys cover the same distance, equate the times or distances. Mixture problems combine a total-quantity equation with a weighted-sum equation.",
    },
    {
      heading: "Checking the model",
      body: "Always verify: does the answer satisfy BOTH original equations, and is it sensible (positive counts, realistic prices)? If a problem seems to give too little information, the system may be dependent — say so rather than forcing an answer.",
    },
  ],
  keyFormulas: [
    {
      name: "Two-unknown model",
      statement:
        "One equation from a total ($x+y=T$ or $ax+by=C$); one from a relationship ($x=ky+c$ or a weighted sum).",
    },
    {
      name: "Age problems",
      statement:
        "Current ages $x,y$; ages in $n$ years are $x+n$ and $y+n$ — apply the relationship to the shifted ages.",
    },
    {
      name: "Mixture / concentration",
      statement:
        "Total quantity equation plus a weighted-value equation, e.g. $0.2x+0.5y=0.3(x+y)$.",
    },
  ],
  workedExample: {
    problem:
      "Two pens and three pencils cost Ksh 110; three pens and two pencils cost Ksh 140. Find each price.",
    solution:
      "Let $x$ = pen price, $y$ = pencil price. Then $2x+3y=110$ and $3x+2y=140$. Solving gives $x=40$, $y=10$: a pen costs Ksh 40, a pencil Ksh 10. Check: $2(40)+3(10)=110$ ✓.",
    figure: tableFigure(
      [
        {
          title: "Verification of $x=40$, $y=10$",
          columns: ["Equation", "Substitution", "Value"],
          rows: [
            ["$2x+3y=110$", "$2(40)+3(10)$", "$110$"],
            ["$3x+2y=140$", "$3(40)+2(10)$", "$140$"],
          ],
        },
      ],
      "The candidate prices satisfy both equations.",
    ),
  },
};

const eqStep = (
  reasoning: string,
  working: string,
  markCode: "M" | "A" | "R",
  marks = 1,
) => ({
  reasoning,
  working,
  markCode,
  marks,
});

c1.push(
  withFigure(
    openQuestion({
      id: "bank-u7-mod-fig-q01",
      difficulty: "foundation",
      stem: "The table shows the solution of $2x+3y=110$ and $3x+2y=140$ being checked. State the price of a pen and of a pencil.",
      steps: [
        eqStep(
          "Read the substituted values: $x=40$ and $y=10$.",
          "x=40,\\ y=10",
          "M",
        ),
        eqStep(
          "Interpret in context: $x$ is the pen price, $y$ the pencil price.",
          "Pen = Ksh 40, pencil = Ksh 10",
          "A",
        ),
      ],
      finalAnswer: "Pen = Ksh 40; pencil = Ksh 10",
      commonErrors: [
        "Swapping the variables — check which equation each value was defined for.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Verification of the solution",
          columns: ["Equation", "Substitution", "Value"],
          rows: [
            ["$2x+3y=110$", "$2(40)+3(10)$", "$110$"],
            ["$3x+2y=140$", "$3(40)+2(10)$", "$140$"],
          ],
        },
      ],
      "$x=40$, $y=10$ satisfies both equations.",
    ),
  ),
);

c3.push(
  withFigure(
    openQuestion({
      id: "bank-u7-mod-fig-q02",
      difficulty: "challenge",
      stem: "A father and son have ages summing to 60, and the father is three times as old as his son. The table shows candidate ages being checked. Find their current ages.",
      steps: [
        eqStep(
          "Model: $x+y=60$ and $x=3y$ (father = 3 × son).",
          "x+y=60,\\ x=3y",
          "M",
        ),
        eqStep(
          "Substitute: $3y+y=60$, so $y=20$ and $x=60-20=40$.",
          "x=40,\\ y=20",
          "A",
        ),
      ],
      finalAnswer: "Father = 40 years; son = 20 years",
      commonErrors: [
        "Writing $x+y=60$ with $x=3y$ but solving for the wrong variable — check which age is which.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Age check: father 40, son 20",
          columns: ["Check", "Father", "Son"],
          rows: [
            ["Sum", "$40+20=60$", "✓"],
            ["Ratio", "$40=3\\times20$", "✓"],
          ],
        },
      ],
      "Both conditions hold for ages 40 and 20.",
    ),
  ),
);

export const lesson75: Lesson = {
  id: "bank-u7-modelling",
  code: "7-5",
  title: "Modelling Systems from Word Problems",
  goal: "I CAN translate real-world situations into systems of linear equations, define variables, solve the system and interpret the answer in context.",
  standards: ["HSA-CED.A.1", "HSA-REI.B.3", "HSA-REI.D.10"],
  vocabulary: [
    {
      term: "Mathematical model",
      definition:
        "A set of equations that represents a real situation; solving the model answers the question the situation poses.",
    },
    {
      term: "Break-even point",
      definition:
        "The quantity at which total revenue equals total cost — below it a business makes a loss, above it a profit.",
    },
    {
      term: "Dependent system in context",
      definition:
        "When the information given reduces to a single independent equation, the unknowns cannot be uniquely determined.",
    },
  ],
  concepts: [
    {
      id: "bank-u7-mod-numbers-ages",
      title: "Numbers, ages and prices",
      skill:
        "Build systems from sums, differences, comparisons, age relationships and shopping totals.",
      lesson: modLesson,
      questions: c1,
    },
    {
      id: "bank-u7-mod-measure-travel",
      title: "Geometry, speed and mixtures",
      skill:
        "Model perimeter, angles, distance-speed-time and mixture problems as linear systems.",
      lesson: modLesson,
      questions: c2,
    },
    {
      id: "bank-u7-mod-advanced",
      title: "Production, business and examination challenges",
      skill:
        "Handle resource constraints, revenue and break-even models, multi-step exam problems and recognise when a system is underdetermined or inconsistent.",
      lesson: modLesson,
      questions: c3,
    },
  ],
};
