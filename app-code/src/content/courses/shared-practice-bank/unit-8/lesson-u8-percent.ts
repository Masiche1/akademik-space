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

const PCT_ERRS = [
  "Dividing by 100 twice or forgetting to convert the percentage to a decimal/fraction.",
  "Using the new value instead of the original value as the base for percentage change.",
];

export const lesson = {
  id: "u8-percent",
  unitId: "unit-8",
  title: "Percentages",
  description:
    "Percentages — finding a percentage of an amount, percentage increase and decrease, reverse percentages, successive percentage changes, profit and loss, and percentage word problems.",
  questions: [
    /* ---------------- Foundation: percentage of an amount ---------------- */
    ev({
      id: "bank-u8-u8-percent-q01",
      difficulty: "foundation",
      stem: "Find $15\\%$ of 240.",
      steps: [
        {
          r: "Convert the percentage to a decimal and multiply by the amount.",
          w: "$0.15\\times240=36$",
          c: "M",
        },
        { r: "State the answer.", w: "36", c: "A" },
      ],
      finalAnswer: "36",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q02",
      difficulty: "foundation",
      stem: "Calculate $32\\%$ of 750.",
      steps: [
        {
          r: "Convert the percentage to a decimal and multiply by the amount.",
          w: "$0.32\\times750=240$",
          c: "M",
        },
        { r: "State the answer.", w: "240", c: "A" },
      ],
      finalAnswer: "240",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q03",
      difficulty: "foundation",
      stem: "Find $7.5\\%$ of 640.",
      steps: [
        {
          r: "Convert the percentage to a decimal and multiply by the amount.",
          w: "$0.075\\times640=48$",
          c: "M",
        },
        { r: "State the answer.", w: "48", c: "A" },
      ],
      finalAnswer: "48",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q04",
      difficulty: "foundation",
      stem: "Calculate $0.8\\%$ of 5,000.",
      steps: [
        {
          r: "Convert the percentage to a decimal and multiply by the amount.",
          w: "$0.008\\times5000=40$",
          c: "M",
        },
        { r: "State the answer.", w: "40", c: "A" },
      ],
      finalAnswer: "40",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q05",
      difficulty: "foundation",
      stem: "Find $30\\%$ of 150.",
      steps: [
        {
          r: "Convert the percentage to a decimal and multiply by the amount.",
          w: "$0.30\\times150=45$",
          c: "M",
        },
        { r: "State the answer.", w: "45", c: "A" },
      ],
      finalAnswer: "45",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q06",
      difficulty: "foundation",
      stem: "Find $65\\%$ of 80.",
      steps: [
        {
          r: "Convert the percentage to a decimal and multiply by the amount.",
          w: "$0.65\\times80=52$",
          c: "M",
        },
        { r: "State the answer.", w: "52", c: "A" },
      ],
      finalAnswer: "52",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q07",
      difficulty: "foundation",
      stem: "Find $12.5\\%$ of 64.",
      steps: [
        {
          r: "Convert the percentage to a decimal and multiply by the amount.",
          w: "$0.125\\times64=8$",
          c: "M",
        },
        { r: "State the answer.", w: "8", c: "A" },
      ],
      finalAnswer: "8",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q08",
      difficulty: "foundation",
      stem: "Calculate $150\\%$ of 46.",
      steps: [
        {
          r: "Convert the percentage to a decimal and multiply by the amount.",
          w: "$1.50\\times46=69$",
          c: "M",
        },
        { r: "State the answer.", w: "69", c: "A" },
      ],
      finalAnswer: "69",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q09",
      difficulty: "foundation",
      stem: "What percentage of 480 is 96?",
      steps: [
        {
          r: "Divide the part by the whole and multiply by 100.",
          w: "$\\frac{96}{480}\\times100=20\\%$",
          c: "M",
        },
        { r: "State the percentage.", w: "$20\\%$", c: "A" },
      ],
      finalAnswer: "$20\\%$",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q10",
      difficulty: "foundation",
      stem: "What percentage of 1,250 is 375?",
      steps: [
        {
          r: "Divide the part by the whole and multiply by 100.",
          w: "$\\frac{375}{1250}\\times100=30\\%$",
          c: "M",
        },
        { r: "State the percentage.", w: "$30\\%$", c: "A" },
      ],
      finalAnswer: "$30\\%$",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q11",
      difficulty: "foundation",
      stem: "84 is 12% of what number?",
      steps: [
        {
          r: "Write the percentage as a decimal and divide the part by it to find the whole.",
          w: "$84\\div0.12=700$",
          c: "M",
        },
        { r: "State the number.", w: "700", c: "A" },
      ],
      finalAnswer: "700",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q12",
      difficulty: "foundation",
      stem: "Find the number whose 2.5% is 45.",
      steps: [
        {
          r: "Divide the part by the decimal form of the percentage.",
          w: "$45\\div0.025=1800$",
          c: "M",
        },
        { r: "State the number.", w: "1800", c: "A" },
      ],
      finalAnswer: "1800",
      commonErrors: PCT_ERRS,
    }),

    /* ---------------- Core: percentage increase and decrease ---------------- */
    ev({
      id: "bank-u8-u8-percent-q13",
      difficulty: "core",
      stem: "Increase 450 by 12%.",
      steps: [
        {
          r: "An increase of 12% means multiplying by $1+0.12=1.12$.",
          w: "$450\\times1.12=504$",
          c: "M",
        },
        { r: "State the new value.", w: "504", c: "A" },
      ],
      finalAnswer: "504",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q14",
      difficulty: "core",
      stem: "Increase 1,250 by 18%.",
      steps: [
        {
          r: "An increase of 18% means multiplying by $1+0.18=1.18$.",
          w: "$1250\\times1.18=1475$",
          c: "M",
        },
        { r: "State the new value.", w: "1475", c: "A" },
      ],
      finalAnswer: "1475",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q15",
      difficulty: "core",
      stem: "Decrease 800 by 15%.",
      steps: [
        {
          r: "A decrease of 15% means multiplying by $1-0.15=0.85$.",
          w: "$800\\times0.85=680$",
          c: "M",
        },
        { r: "State the new value.", w: "680", c: "A" },
      ],
      finalAnswer: "680",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q16",
      difficulty: "core",
      stem: "Decrease 1,600 by 22.5%.",
      steps: [
        {
          r: "A decrease of 22.5% means multiplying by $1-0.225=0.775$.",
          w: "$1600\\times0.775=1240$",
          c: "M",
        },
        { r: "State the new value.", w: "1240", c: "A" },
      ],
      finalAnswer: "1240",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q17",
      difficulty: "core",
      stem: "A student's marks increase from 64 to 80. Calculate the percentage increase.",
      steps: [
        {
          r: "Percentage increase $=\\frac{\\text{increase}}{\\text{original}}\\times100$.",
          w: "$\\frac{80-64}{64}\\times100=\\frac{16}{64}\\times100=25\\%$",
          c: "M",
        },
        { r: "State the percentage increase.", w: "$25\\%$", c: "A" },
      ],
      finalAnswer: "$25\\%$",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q18",
      difficulty: "core",
      stem: "The price of a commodity falls from KSh 240 to KSh 198. Find the percentage decrease.",
      steps: [
        {
          r: "Percentage decrease $=\\frac{\\text{decrease}}{\\text{original}}\\times100$.",
          w: "$\\frac{240-198}{240}\\times100=\\frac{42}{240}\\times100=17.5\\%$",
          c: "M",
        },
        { r: "State the percentage decrease.", w: "$17.5\\%$", c: "A" },
      ],
      finalAnswer: "$17.5\\%$",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q19",
      difficulty: "core",
      stem: "A worker's salary increases from KSh 48,000 to KSh 54,000. Calculate the percentage increase.",
      steps: [
        {
          r: "Percentage increase $=\\frac{\\text{increase}}{\\text{original}}\\times100$.",
          w: "$\\frac{54000-48000}{48000}\\times100=\\frac{6000}{48000}\\times100=12.5\\%$",
          c: "M",
        },
        { r: "State the percentage increase.", w: "$12.5\\%$", c: "A" },
      ],
      finalAnswer: "$12.5\\%$",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q20",
      difficulty: "core",
      stem: "A machine depreciates from KSh 500,000 to KSh 425,000. Calculate its percentage depreciation.",
      steps: [
        {
          r: "Depreciation is a percentage decrease from the original value.",
          w: "$\\frac{500000-425000}{500000}\\times100=\\frac{75000}{500000}\\times100=15\\%$",
          c: "M",
        },
        { r: "State the percentage depreciation.", w: "$15\\%$", c: "A" },
      ],
      finalAnswer: "$15\\%$",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q21",
      difficulty: "core",
      stem: "A number is increased by 25% to become 875. Find the original number.",
      steps: [
        {
          r: "The final value is $1.25$ times the original, so divide by 1.25.",
          w: "$875\\div1.25=700$",
          c: "M",
        },
        { r: "State the original number.", w: "700", c: "A" },
      ],
      finalAnswer: "700",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q22",
      difficulty: "core",
      stem: "A number decreases by 20% to become 640. Find the original number.",
      steps: [
        {
          r: "The final value is $0.8$ times the original, so divide by 0.8.",
          w: "$640\\div0.8=800$",
          c: "M",
        },
        { r: "State the original number.", w: "800", c: "A" },
      ],
      finalAnswer: "800",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q23",
      difficulty: "core",
      stem: "After a 15% discount, a television costs KSh 42,500. Find its original marked price.",
      steps: [
        {
          r: "A 15% discount leaves $85\\%$ of the original price; divide by 0.85.",
          w: "$42500\\div0.85=50000$",
          c: "M",
        },
        { r: "State the original price.", w: "KSh 50,000", c: "A" },
      ],
      finalAnswer: "KSh 50,000",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q24",
      difficulty: "core",
      stem: "A shirt is sold for KSh 2,720 after a 15% discount. Find its original price.",
      steps: [
        {
          r: "The sale price is $85\\%$ of the original; divide by 0.85.",
          w: "$2720\\div0.85=3200$",
          c: "M",
        },
        { r: "State the original price.", w: "KSh 3,200", c: "A" },
      ],
      finalAnswer: "KSh 3,200",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q25",
      difficulty: "core",
      stem: "A price increases by 10% and then by 20%. Find the overall percentage increase.",
      steps: [
        {
          r: "Apply the successive multipliers $1.10$ and $1.20$.",
          w: "$1.10\\times1.20=1.32$",
          c: "M",
        },
        {
          r: "Subtract 1 to express the net change as a percentage.",
          w: "$1.32-1=0.32=32\\%$ increase",
          c: "A",
        },
      ],
      finalAnswer: "$32\\%$ increase",
      commonErrors: [
        "Adding the percentages to get $30\\%$ — successive changes compound.",
      ],
    }),
    ev({
      id: "bank-u8-u8-percent-q26",
      difficulty: "core",
      stem: "A commodity decreases in price by 15%, followed by another decrease of 10%. Find the overall percentage decrease.",
      steps: [
        {
          r: "Apply the successive multipliers $0.85$ and $0.90$.",
          w: "$0.85\\times0.90=0.765$",
          c: "M",
        },
        {
          r: "Subtract from 1 to express the net change as a percentage.",
          w: "$1-0.765=0.235=23.5\\%$ decrease",
          c: "A",
        },
      ],
      finalAnswer: "$23.5\\%$ decrease",
      commonErrors: [
        "Adding the percentages to get $25\\%$ — successive changes compound.",
      ],
    }),
    ev({
      id: "bank-u8-u8-percent-q27",
      difficulty: "core",
      stem: "A salary of KSh 60,000 increases by 12% and then by 8%. Find the final salary.",
      steps: [
        {
          r: "Apply the successive multipliers $1.12$ and $1.08$.",
          w: "$1.12\\times1.08=1.2096$",
          c: "M",
        },
        {
          r: "Multiply the original salary by the combined factor.",
          w: "$60000\\times1.2096=72\\,576$",
          c: "A",
        },
      ],
      finalAnswer: "KSh 72,576",
    }),
    ev({
      id: "bank-u8-u8-percent-q28",
      difficulty: "core",
      stem: "A population increases by 20% and subsequently decreases by 20%. Find the overall percentage change.",
      steps: [
        {
          r: "Apply the successive multipliers $1.20$ and $0.80$.",
          w: "$1.20\\times0.80=0.96$",
          c: "M",
        },
        {
          r: "Subtract from 1 to express the net change as a percentage.",
          w: "$1-0.96=0.04=4\\%$ decrease",
          c: "A",
        },
      ],
      finalAnswer: "$4\\%$ decrease",
      commonErrors: ["Assuming the changes cancel to 0% — they do not."],
    }),

    /* ---------------- Challenge: applied and multi-step problems ---------------- */
    ev({
      id: "bank-u8-u8-percent-q29",
      difficulty: "challenge",
      stem: "A television costing KSh 65,000 is discounted by 18%. Find its new price.",
      steps: [
        {
          r: "An 18% discount means paying $82\\%$ of the original price.",
          w: "$65000\\times0.82=53300$",
          c: "M",
        },
        { r: "State the new price.", w: "KSh 53,300", c: "A" },
      ],
      finalAnswer: "KSh 53,300",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q30",
      difficulty: "challenge",
      stem: "A population of 80,000 decreases by 6%. Find the remaining population.",
      steps: [
        {
          r: "A 6% decrease means multiplying by $0.94$.",
          w: "$80000\\times0.94=75200$",
          c: "M",
        },
        { r: "State the remaining population.", w: "75,200", c: "A" },
      ],
      finalAnswer: "75,200",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q31",
      difficulty: "challenge",
      stem: "A tank is 80% full. After 120 litres are removed, it becomes 50% full. Find its capacity.",
      steps: [
        {
          r: "Let $C$ be the capacity. The removed water equals $80\\%-50\\%=30\\%$ of $C$.",
          w: "$0.30C=120$",
          c: "M",
        },
        {
          r: "Solve for $C$.",
          w: "$C=120\\div0.30=400$ litres",
          c: "A",
        },
      ],
      finalAnswer: "400 litres",
      commonErrors: ["Using 120 as 50% of the capacity instead of 30%."],
    }),
    ev({
      id: "bank-u8-u8-percent-q32",
      difficulty: "challenge",
      stem: "A mixture contains 30% alcohol. If 20 litres of water are added to 80 litres of the mixture, find the new alcohol percentage.",
      steps: [
        {
          r: "The amount of alcohol stays fixed; only the total volume changes.",
          w: "Alcohol $=0.30\\times80=24$ litres; new total $=80+20=100$ litres",
          c: "M",
        },
        {
          r: "Compute the new percentage.",
          w: "$\\frac{24}{100}\\times100=24\\%$",
          c: "A",
        },
      ],
      finalAnswer: "$24\\%$",
      commonErrors: [
        "Applying 30% to the new total instead of keeping the alcohol amount fixed.",
      ],
    }),
    ev({
      id: "bank-u8-u8-percent-q33",
      difficulty: "challenge",
      stem: "A school increases its enrolment by 20%. Subsequently, 10% of the new students transfer out. Find the net percentage change in enrolment.",
      steps: [
        {
          r: "Apply the successive multipliers $1.20$ and $0.90$.",
          w: "$1.20\\times0.90=1.08$",
          c: "M",
        },
        {
          r: "Express the net change as a percentage.",
          w: "$1.08-1=0.08=8\\%$ increase",
          c: "A",
        },
      ],
      finalAnswer: "$8\\%$ increase",
      commonErrors: [
        "Computing $20\\%-10\\%=10\\%$ — the second change acts on the new enrolment.",
      ],
    }),
    ev({
      id: "bank-u8-u8-percent-q34",
      difficulty: "challenge",
      stem: "A shopkeeper sells two items for KSh 6,000 each. On one item the shopkeeper makes a 20% profit, while on the other a 20% loss. Determine the overall percentage profit or loss.",
      steps: [
        {
          r: "Find each cost price from its selling price and percentage change.",
          w: "Profit item: $6000\\div1.20=5000$; loss item: $6000\\div0.80=7500$",
          c: "M",
        },
        {
          r: "Compare total revenue with total cost.",
          w: "Revenue $=12000$, cost $=12500$, loss $=500$; $\\frac{500}{12500}\\times100=4\\%$ loss",
          c: "A",
        },
      ],
      finalAnswer: "$4\\%$ loss",
      commonErrors: [
        "Assuming equal profit and loss percentages cancel — the loss is calculated on a larger cost price.",
      ],
    }),
    ev({
      id: "bank-u8-u8-percent-q35",
      difficulty: "challenge",
      stem: "A student scores 72% in an examination. If the student had scored 18 additional marks, the score would have been 78%. Find the total possible marks.",
      steps: [
        {
          r: "Let $T$ be the total marks; 18 marks is $6\\%$ of $T$.",
          w: "$0.06T=18$",
          c: "M",
        },
        {
          r: "Solve for $T$.",
          w: "$T=18\\div0.06=300$",
          c: "A",
        },
      ],
      finalAnswer: "300 marks",
      commonErrors: [
        "Dividing 18 by 0.72 or 0.78 instead of the percentage-point difference.",
      ],
    }),
    ev({
      id: "bank-u8-u8-percent-q36",
      difficulty: "challenge",
      stem: "The population of a town increases by 10% in the first year and 15% in the second year. If the final population is 25,300, find the original population.",
      steps: [
        {
          r: "The combined multiplier is $1.10\\times1.15=1.265$.",
          w: "$1.10\\times1.15=1.265$",
          c: "M",
        },
        {
          r: "Divide the final population by the combined factor.",
          w: "$25300\\div1.265=20000$",
          c: "A",
        },
      ],
      finalAnswer: "20,000",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q37",
      difficulty: "challenge",
      stem: "A person's income increases by 20% while expenditure increases by 15%. If the original income was KSh 80,000 and expenditure was KSh 60,000, find the percentage increase in savings.",
      steps: [
        {
          r: "Find the original and new savings.",
          w: "Original savings $=80000-60000=20000$; new income $=96000$, new expenditure $=69000$, new savings $=27000$",
          c: "M",
        },
        {
          r: "Compute the percentage increase in savings.",
          w: "$\\frac{27000-20000}{20000}\\times100=35\\%$",
          c: "A",
        },
      ],
      finalAnswer: "$35\\%$",
      commonErrors: [
        "Comparing the new savings with the original income or expenditure instead of the original savings.",
      ],
    }),
    ev({
      id: "bank-u8-u8-percent-q38",
      difficulty: "challenge",
      stem: "A trader marks an item 50% above its cost price and gives a discount of 20%. Find the profit percentage.",
      steps: [
        {
          r: "Take cost price as 100; marked price is 150 and the selling price is $80\\%$ of that.",
          w: "Selling price $=150\\times0.80=120$",
          c: "M",
        },
        {
          r: "Express the profit as a percentage of cost.",
          w: "$\\frac{120-100}{100}\\times100=20\\%$ profit",
          c: "A",
        },
      ],
      finalAnswer: "$20\\%$ profit",
      commonErrors: [
        "Reporting $50\\%-20\\%=30\\%$ — percentages act on different bases.",
      ],
    }),
    ev({
      id: "bank-u8-u8-percent-q39",
      difficulty: "challenge",
      stem: "A trader sells an item at a 20% profit for KSh 15,000. Find its cost price.",
      steps: [
        {
          r: "The selling price is $120\\%$ of the cost price; divide by 1.20.",
          w: "$15000\\div1.20=12500$",
          c: "M",
        },
        { r: "State the cost price.", w: "KSh 12,500", c: "A" },
      ],
      finalAnswer: "KSh 12,500",
      commonErrors: PCT_ERRS,
    }),
    ev({
      id: "bank-u8-u8-percent-q40",
      difficulty: "challenge",
      stem: "An article is sold at a 16% loss for KSh 10,500. Find its original cost.",
      steps: [
        {
          r: "A 16% loss means the selling price is $84\\%$ of the cost; divide by 0.84.",
          w: "$10500\\div0.84=12500$",
          c: "M",
        },
        { r: "State the original cost.", w: "KSh 12,500", c: "A" },
      ],
      finalAnswer: "KSh 12,500",
      commonErrors: PCT_ERRS,
    }),
  ],
};
