// Per-lesson figure + new figure-based questions for us-math-g1.
import {
  C, objScene, tenFig, numFig, barSeg, barCompare, rulerFig, clockFig,
  balanceFig, pvFig, pvPairFig, shapeMix, polyFig, splitSquareFig, tableFig,
  barChartFig, solidFig,
} from "./us-fig-helpers.mjs";
import { num, numParts, mcq, MS } from "./us-fig-q.mjs";

const q = (stem, fig, resp, ms, d = "core", marks = 1) => ({ d, marks, stem, fig, resp, ms });

export const G1 = {
  // ---------------- Unit 1: Counting and Place Value ----------------
  "unit-1/lesson-1-1": {
    we: numFig({ min: 0, max: 100, step: 10, caption: "Counting by tens to 100" }),
    qs: [
      q(
        "The number line counts by tens but skips a number. What number is missing?",
        numFig({ min: 10, max: 60, step: 10, skip: [40], points: [{ v: 40, label: "?" }] }),
        num("Missing number", 40),
        MS("Count by tens: 10, 20, 30, ?, 50, 60 — the missing number is 40.", ["Read the line: 10, 20, 30, ?, 50, 60.", "Each step is ten more, so the missing number is 40."]),
        "foundation",
      ),
      q(
        "The number line counts by tens but skips a number. What number is missing?",
        numFig({ min: 20, max: 70, step: 10, skip: [50], points: [{ v: 50, label: "?" }] }),
        num("Missing number", 50),
        MS("Count by tens: 20, 30, 40, ?, 60, 70 — the missing number is 50.", ["Read the line: 20, 30, 40, ?, 60, 70.", "Ten more than 40 is 50."]),
      ),
    ],
  },
  "unit-1/lesson-1-2": {
    we: numFig({ min: 40, max: 60, ticks: false, points: [{ v: 45, label: "45" }, { v: 54, label: "54" }], caption: "45 and 54" }),
    qs: [
      q(
        "The number line shows two numbers. Which number is greater?",
        numFig({ min: 30, max: 70, ticks: false, points: [{ v: 36, label: "36" }, { v: 63, label: "63" }] }),
        mcq([["a", "36"], ["b", "63"], ["c", "They are equal"], ["d", "You cannot tell"]], "b"),
        MS("63 is farther to the right on the number line, so 63 is greater.", ["Numbers get bigger to the right.", "63 is to the right of 36, so 63 > 36."]),
      ),
      q(
        "The picture shows tens and ones. What number is shown?",
        pvFig(6, 3, { caption: "tens and ones" }),
        num("Number", 63),
        MS("6 tens and 3 ones make 63.", ["6 tens = 60.", "60 + 3 = 63."]),
        "foundation",
      ),
    ],
  },
  "unit-1/lesson-1-3": {
    we: pvFig(5, 7, { caption: "57 = 5 tens + 7 ones" }),
    qs: [
      q(
        "The picture shows tens and ones. What number is shown?",
        pvFig(6, 2, { caption: "tens and ones" }),
        num("Number", 62),
        MS("6 tens and 2 ones make 62.", ["6 tens = 60.", "60 + 2 = 62."]),
        "foundation",
      ),
      q(
        "The picture shows tens and ones. How many tens and how many ones are there?",
        pvFig(3, 9, { caption: "tens and ones" }),
        numParts([["Tens", 3], ["Ones", 9]], true),
        MS("3 tens and 9 ones make 39.", ["Count the tens bundles: 3.", "Count the ones: 9."]),
        "core",
        2,
      ),
    ],
  },
  "unit-1/lesson-1-4": {
    we: numFig({ min: 70, max: 90, ticks: false, points: [{ v: 79, label: "79" }, { v: 82, label: "82" }], caption: "79 and 82" }),
    qs: [
      q(
        "The number line shows two numbers. Which number is greater?",
        numFig({ min: 40, max: 70, ticks: false, points: [{ v: 46, label: "46" }, { v: 64, label: "64" }] }),
        mcq([["a", "46"], ["b", "64"], ["c", "They are equal"], ["d", "You cannot tell"]], "b"),
        MS("64 is farther to the right, so 64 is greater than 46.", ["Numbers get bigger to the right.", "64 > 46."]),
      ),
      q(
        "The table shows two numbers broken into tens and ones. Which number has more tens?",
        tableFig("Comparing numbers", ["Number", "Tens", "Ones"], [["95", "9", "5"], ["59", "5", "9"]]),
        mcq([["a", "95"], ["b", "59"], ["c", "They have the same tens"], ["d", "You cannot tell"]], "a"),
        MS("95 has 9 tens and 59 has 5 tens; 9 > 5 so 95 has more tens.", ["Read the Tens column: 9 and 5.", "9 tens is more than 5 tens."]),
      ),
    ],
  },
  "unit-1/lesson-1-5": {
    we: numFig({ min: 80, max: 120, step: 10, caption: "Counting by tens" }),
    qs: [
      q(
        "The number line counts by tens but skips a number. What number is missing?",
        numFig({ min: 80, max: 120, step: 10, skip: [100], points: [{ v: 100, label: "?" }] }),
        num("Missing number", 100),
        MS("Count by tens: 80, 90, ?, 110, 120 — the missing number is 100.", ["Read the line: 80, 90, ?, 110, 120.", "Ten more than 90 is 100."]),
      ),
      q(
        "The number line shows two numbers. Which number is greater?",
        numFig({ min: 70, max: 90, ticks: false, points: [{ v: 78, label: "78" }, { v: 87, label: "87" }] }),
        mcq([["a", "78"], ["b", "87"], ["c", "They are equal"], ["d", "You cannot tell"]], "b"),
        MS("87 is farther to the right, so 87 is greater than 78.", ["87 has 8 tens, 78 has 7 tens.", "8 tens > 7 tens, so 87 > 78."]),
        "foundation",
      ),
    ],
  },

  // ---------------- Unit 2: Addition within 20 ----------------
  "unit-2/lesson-2-1": {
    we: numFig({ min: 9, max: 14, ticks: false, points: [{ v: 9, label: "9" }, { v: 13, label: "13" }], jumps: [{ from: 9, to: 13 }], caption: "9 + 4 = 13" }),
    qs: [
      q(
        "The frog jumps forward on the number line. How many did it jump?",
        numFig({ min: 8, max: 15, ticks: false, points: [{ v: 8, label: "8" }, { v: 12, label: "12" }], jumps: [{ from: 8, to: 12 }] }),
        num("Jumped", 4),
        MS("From 8 to 12 is 4 jumps: 9, 10, 11, 12.", ["Count on from 8 to 12.", "8 + 4 = 12, so the jump is 4."]),
        "foundation",
      ),
      q(
        "The picture shows two groups of counters to join. How many are there in all?",
        objScene([{ n: 7, fill: C.red }, { n: 6, fill: C.blue }]),
        num("In all", 13),
        MS("Join the groups: 7 + 6 = 13.", ["Count each group: 7 and 6.", "7 + 6 = 13."]),
      ),
    ],
  },
  "unit-2/lesson-2-2": {
    we: tenFig([{ n: 9, fill: C.blue }, { n: 1, fill: C.green }], { caption: "9 + 1 = 10" }),
    qs: [
      q(
        "The ten frame shows 8 blue counters and 2 green counters. Mia has 8 counters and gets 4 more. How many counters will she have in all?",
        tenFig([{ n: 8, fill: C.blue }, { n: 2, fill: C.green }]),
        num("In all", 12),
        MS("8 + 4 = 12. Using make ten: 8 + 2 = 10, then 10 + 2 = 12.", ["8 + 4 = 12.", "Or make ten first: 8 + 2 = 10, then 2 left over gives 12."]),
      ),
      q(
        "The ten frame shows two colors of counters. What is 7 + 3?",
        tenFig([{ n: 7, fill: C.blue }, { n: 3, fill: C.green }]),
        num("Sum", 10),
        MS("7 + 3 fills the ten frame: the answer is 10.", ["Count all the counters in the frame: 10.", "7 + 3 = 10."]),
        "foundation",
      ),
    ],
  },
  "unit-2/lesson-2-3": {
    we: tableFig("Fact family", ["Addition", "Subtraction"], [["5 + 7 = 12", "12 - 7 = 5"], ["7 + 5 = 12", "12 - 5 = 7"]], { caption: "The fact family for 5, 7 and 12" }),
    qs: [
      q(
        "The table shows a fact family. What is 12 - 8?",
        tableFig("Fact family", ["Addition", "Subtraction"], [["4 + 8 = 12", "12 - 4 = 8"], ["8 + 4 = 12", "12 - 8 = 4"]]),
        num("Answer", 4),
        MS("From the fact family of 4, 8, 12: 12 - 8 = 4.", ["The numbers are 4, 8 and 12.", "12 - 8 = 4."]),
        "foundation",
      ),
      q(
        "The table shows the fact family for 6, 9 and 15. Which is NOT in this fact family?",
        tableFig("Fact family", ["Addition", "Subtraction"], [["6 + 9 = 15", "15 - 9 = 6"], ["9 + 6 = 15", "15 - 6 = 9"]]),
        mcq([["a", "15 - 9 = 6"], ["b", "9 + 6 = 15"], ["c", "15 - 6 = 9"], ["d", "6 + 9 = 16"]], "d"),
        MS("6 + 9 = 16 is false (6 + 9 = 15), so it is not in the family.", ["Check each: 15 - 9 = 6 ✓, 9 + 6 = 15 ✓, 15 - 6 = 9 ✓.", "6 + 9 = 16 is wrong — the sum is 15."]),
      ),
    ],
  },
  "unit-2/lesson-2-4": {
    we: objScene([{ n: 6, fill: C.red }, { n: 4, fill: C.blue }], { caption: "6 + 4 = 10" }),
    qs: [
      q(
        "The picture shows red and blue balloons. How many balloons are there in all?",
        objScene([{ n: 9, fill: C.red }, { n: 5, fill: C.blue }]),
        num("In all", 14),
        MS("Join the groups: 9 + 5 = 14.", ["Count each group: 9 and 5.", "9 + 5 = 14."]),
      ),
      q(
        "Mia has 8 shells. She gets 7 more. The picture shows her shells. How many does she have now?",
        objScene([{ n: 8, fill: C.yellow }, { n: 7, fill: C.purple }]),
        num("Now", 15),
        MS("8 + 7 = 15 shells.", ["Count the shells she had: 8.", "Count the shells she got: 7.", "8 + 7 = 15."]),
      ),
    ],
  },
  "unit-2/lesson-2-5": {
    we: numFig({ min: 9, max: 16, ticks: false, points: [{ v: 9, label: "9" }, { v: 15, label: "15" }], jumps: [{ from: 9, to: 15 }], caption: "9 + 6 = 15" }),
    qs: [
      q(
        "The frog jumps forward on the number line. How many did it jump?",
        numFig({ min: 9, max: 16, ticks: false, points: [{ v: 9, label: "9" }, { v: 14, label: "14" }], jumps: [{ from: 9, to: 14 }] }),
        num("Jumped", 5),
        MS("From 9 to 14 is 5 jumps.", ["Count on from 9 to 14: 10, 11, 12, 13, 14.", "9 + 5 = 14, so the jump is 5."]),
      ),
      q(
        "The picture shows two groups of counters. What is 10 + 6?",
        objScene([{ n: 10, fill: C.green, label: "ten" }, { n: 6, fill: C.orange, label: "six" }]),
        num("Sum", 16),
        MS("10 + 6 = 16.", ["A ten and 6 ones make 16.", "10 + 6 = 16."]),
        "foundation",
      ),
    ],
  },

  // ---------------- Unit 3: Subtraction within 20 ----------------
  "unit-3/lesson-3-1": {
    we: numFig({ min: 8, max: 16, ticks: false, points: [{ v: 16, label: "16" }, { v: 8, label: "8" }], jumps: [{ from: 16, to: 8 }], caption: "16 - 8 = 8" }),
    qs: [
      q(
        "The frog jumps backward on the number line. How many did it jump back?",
        numFig({ min: 6, max: 16, ticks: false, points: [{ v: 15, label: "15" }, { v: 7, label: "7" }], jumps: [{ from: 15, to: 7 }] }),
        num("Jumped back", 8),
        MS("From 15 back to 7 is 8 jumps.", ["Count back from 15 to 7: 14, 13, 12, 11, 10, 9, 8, 7.", "15 - 7 = 8."]),
        "foundation",
      ),
      q(
        "The bar shows birds split into a part that flew away and a part left. How many birds are left?",
        barSeg(17, [{ n: 9, label: "flew away", fill: C.orange }, { n: 8, label: "left", fill: C.green }], { unit: 22 }),
        num("Left", 8),
        MS("17 - 9 = 8 birds left.", ["The whole is 17 and 9 flew away.", "17 - 9 = 8."]),
      ),
    ],
  },
  "unit-3/lesson-3-2": {
    we: tableFig("Fact family", ["Addition", "Subtraction"], [["6 + 9 = 15", "15 - 9 = 6"], ["9 + 6 = 15", "15 - 6 = 9"]], { caption: "The fact family for 6, 9 and 15" }),
    qs: [
      q(
        "The table shows a fact family. What is 13 - 8?",
        tableFig("Fact family", ["Addition", "Subtraction"], [["5 + 8 = 13", "13 - 8 = 5"], ["8 + 5 = 13", "13 - 5 = 8"]]),
        num("Answer", 5),
        MS("From the fact family of 5, 8, 13: 13 - 8 = 5.", ["The numbers are 5, 8 and 13.", "13 - 8 = 5."]),
        "foundation",
      ),
      q(
        "If 7 + 6 = 13, what is 13 - 7? Use the same fact family.",
        tableFig("Fact family", ["Addition", "Subtraction"], [["6 + 7 = 13", "13 - 7 = 6"], ["7 + 6 = 13", "13 - 6 = 7"]]),
        mcq([["a", "6"], ["b", "7"], ["c", "13"], ["d", "-6"]], "a"),
        MS("13 - 7 = 6 because 7 + 6 = 13.", ["Think: what plus 7 makes 13?", "6 + 7 = 13, so 13 - 7 = 6."]),
      ),
    ],
  },
  "unit-3/lesson-3-3": {
    we: barSeg(15, [{ n: 6, label: "flew away", fill: C.orange }, { n: 9, label: "left", fill: C.green }], { unit: 26, caption: "15 - 6 = 9" }),
    qs: [
      q(
        "The bar shows stickers split into a part that was sold and a part left. How many stickers are left?",
        barSeg(18, [{ n: 7, label: "sold", fill: C.red }, { n: 11, label: "left", fill: C.blue }], { unit: 20 }),
        num("Left", 11),
        MS("18 - 7 = 11 stickers left.", ["The whole is 18 and 7 were sold.", "18 - 7 = 11."]),
      ),
      q(
        "There were 20 crayons in the box. 8 were used. The bar shows the crayons. How many are left?",
        barSeg(20, [{ n: 8, label: "used", fill: C.orange }, { n: 12, label: "left", fill: C.green }], { unit: 18 }),
        num("Left", 12),
        MS("20 - 8 = 12 crayons left.", ["Start with 20 and take away 8.", "20 - 8 = 12."]),
      ),
    ],
  },
  "unit-3/lesson-3-4": {
    we: numFig({ min: 7, max: 16, ticks: false, points: [{ v: 15, label: "15" }, { v: 8, label: "8" }], jumps: [{ from: 15, to: 8 }], caption: "15 - 7 = 8" }),
    qs: [
      q(
        "The frog jumps backward on the number line. How many did it jump back?",
        numFig({ min: 7, max: 17, ticks: false, points: [{ v: 16, label: "16" }, { v: 9, label: "9" }], jumps: [{ from: 16, to: 9 }] }),
        num("Jumped back", 7),
        MS("From 16 back to 9 is 7 jumps.", ["Count back from 16 to 9.", "16 - 9 = 7."]),
      ),
      q(
        "The table shows a fact family. What is 11 - 4?",
        tableFig("Fact family", ["Addition", "Subtraction"], [["4 + 7 = 11", "11 - 4 = 7"], ["7 + 4 = 11", "11 - 7 = 4"]]),
        num("Answer", 7),
        MS("From the fact family of 4, 7, 11: 11 - 4 = 7.", ["The numbers are 4, 7 and 11.", "11 - 4 = 7."]),
        "foundation",
      ),
    ],
  },
  "unit-3/lesson-3-5": {
    we: numFig({ min: 5, max: 18, ticks: false, points: [{ v: 8, label: "?" }, { v: 15, label: "15" }], jumps: [{ from: 8, to: 15 }], caption: "? - 7 = 8 means 8 + 7 = 15" }),
    qs: [
      q(
        "The frog jumped forward to 17, jumping 8. The picture shows where it landed. Where did the frog start?",
        numFig({ min: 5, max: 18, ticks: false, points: [{ v: 9, label: "?" }, { v: 17, label: "17" }], jumps: [{ from: 9, to: 17 }] }),
        num("Start", 9),
        MS("17 - 8 = 9, so the frog started at 9.", ["Think: start + 8 = 17.", "17 - 8 = 9."]),
      ),
      q(
        "The bar shows 16 split into a mystery part and 9 left. How many are in the mystery part?",
        barSeg(16, [{ n: 7, label: "?", fill: C.red, hideTicks: true }, { n: 9, label: "9 left", fill: C.blue }], { unit: 24, caption: "16 - ? = 9" }),
        num("Mystery part", 7),
        MS("16 - 9 = 7, so the mystery part is 7.", ["The whole is 16 and 9 are left.", "16 - 9 = 7."]),
      ),
    ],
  },

  // ---------------- Unit 4: Mixed Addition and Subtraction ----------------
  "unit-4/lesson-4-1": {
    we: numFig({ min: 5, max: 15, ticks: false, points: [{ v: 8, label: "8" }, { v: 13, label: "13" }, { v: 10, label: "10" }], jumps: [{ from: 8, to: 13 }, { from: 13, to: 10 }], caption: "8 + 5 - 3 = 10" }),
    qs: [
      q(
        "The frog starts at 6, jumps forward 5, then jumps back 3. Where does it land?",
        numFig({ min: 4, max: 14, ticks: false, points: [{ v: 6, label: "6" }, { v: 11, label: "11" }, { v: 8, label: "8" }], jumps: [{ from: 6, to: 11 }, { from: 11, to: 8 }] }),
        num("Lands on", 8),
        MS("6 + 5 = 11, then 11 - 3 = 8.", ["First jump: 6 + 5 = 11.", "Second jump: 11 - 3 = 8."]),
      ),
      q(
        "The picture shows 9 counters, 4 more added, then 2 taken away. How many counters are left?",
        objScene([{ n: 9, fill: C.red, label: "start" }, { n: 4, fill: C.blue, label: "add" }, { n: 2, fill: C.orange, label: "take away" }]),
        num("Left", 11),
        MS("9 + 4 - 2 = 11.", ["Add the blue counters: 9 + 4 = 13.", "Take away 2: 13 - 2 = 11."]),
      ),
    ],
  },
  "unit-4/lesson-4-2": {
    we: tableFig("Missing number", ["Equation", "Think"], [["? - 6 = 8", "8 + 6 = 14"]], { caption: "Use the opposite operation" }),
    qs: [
      q(
        "The table shows an equation with a missing number. What is the missing number?",
        tableFig("Missing number", ["Equation", "Think"], [["? - 8 = 9", "9 + 8 = 17"]]),
        num("Missing number", 17),
        MS("? - 8 = 9 means 9 + 8 = 17.", ["Use the opposite operation: add.", "9 + 8 = 17."]),
        "foundation",
      ),
      q(
        "The frog jumped from a mystery number to 11, jumping 6. What number did it start from?",
        numFig({ min: 5, max: 13, ticks: false, points: [{ v: 5, label: "?" }, { v: 11, label: "11" }], jumps: [{ from: 5, to: 11 }] }),
        num("Start", 5),
        MS("11 - 6 = 5, so the frog started at 5.", ["Think: start + 6 = 11.", "11 - 6 = 5."]),
      ),
    ],
  },
  "unit-4/lesson-4-3": {
    we: objScene([{ n: 8, fill: C.blue }, { n: 5, fill: C.red }], { caption: "8 + 5" }),
    qs: [
      q(
        "The picture shows two groups of counters: 6 and 7. Is 6 + 7 = 13 true or false?",
        objScene([{ n: 6, fill: C.red }, { n: 7, fill: C.blue }]),
        mcq([["a", "True"], ["b", "False"]], "a"),
        MS("6 + 7 = 13, so the equation is true.", ["Count all the counters: 6 + 7 = 13.", "The equation matches, so it is true."]),
        "foundation",
      ),
      q(
        "The picture shows two groups of counters: 9 and 4. Is 9 + 4 = 12 true or false?",
        objScene([{ n: 9, fill: C.green }, { n: 4, fill: C.yellow }]),
        mcq([["a", "True"], ["b", "False"]], "b"),
        MS("9 + 4 = 13, not 12, so the equation is false.", ["Count all the counters: 9 + 4 = 13.", "13 is not 12, so the equation is false."]),
      ),
    ],
  },
  "unit-4/lesson-4-4": {
    we: tableFig("Comparing calculations", ["Calculation", "Answer"], [["9 + 6", "15"], ["18 - 4", "14"]], { caption: "Which is greater?" }),
    qs: [
      q(
        "The table shows two calculations. Which answer is greater?",
        tableFig("Comparing calculations", ["Calculation", "Answer"], [["7 + 5", "12"], ["13 - 4", "9"]]),
        mcq([["a", "12"], ["b", "9"], ["c", "They are equal"], ["d", "You cannot tell"]], "a"),
        MS("12 > 9, so the answer 12 is greater.", ["Compare the two answers: 12 and 9.", "12 is greater than 9."]),
        "foundation",
      ),
      q(
        "The table shows three calculations. Which calculation has the greatest answer?",
        tableFig("Comparing calculations", ["Calculation", "Answer"], [["20 - 8", "12"], ["6 + 9", "15"], ["30 - 20", "10"]]),
        mcq([["a", "20 - 8"], ["b", "6 + 9"], ["c", "30 - 20"], ["d", "They are all equal"]], "b"),
        MS("The answers are 12, 15 and 10; 15 is greatest, which is 6 + 9.", ["Compare the answers: 12, 15, 10.", "15 is the greatest, so 6 + 9 has the greatest answer."]),
      ),
    ],
  },
  "unit-4/lesson-4-5": {
    we: numFig({ min: 5, max: 16, ticks: false, points: [{ v: 15, label: "15" }, { v: 9, label: "9" }, { v: 13, label: "13" }], jumps: [{ from: 15, to: 9 }, { from: 9, to: 13 }], caption: "15 - 6 + 4 = 13" }),
    qs: [
      q(
        "The frog starts at 12, jumps back 6, then jumps forward 4. Where does it land?",
        numFig({ min: 5, max: 16, ticks: false, points: [{ v: 12, label: "12" }, { v: 6, label: "6" }, { v: 10, label: "10" }], jumps: [{ from: 12, to: 6 }, { from: 6, to: 10 }] }),
        num("Lands on", 10),
        MS("12 - 6 = 6, then 6 + 4 = 10.", ["First jump: 12 - 6 = 6.", "Second jump: 6 + 4 = 10."]),
      ),
      q(
        "The table shows four equations. Which row shows a TRUE equation?",
        tableFig("True or false", ["Equation", "Claimed answer"], [["8 + 7", "14"], ["8 + 7", "15"], ["13 - 5", "9"], ["13 - 5", "7"]]),
        mcq([["a", "8 + 7 = 14"], ["b", "8 + 7 = 15"], ["c", "13 - 5 = 9"], ["d", "13 - 5 = 7"]], "b"),
        MS("8 + 7 = 15 is true; the others are false.", ["Check each: 8 + 7 = 15 (not 14); 13 - 5 = 8 (not 9 or 7).", "Only 8 + 7 = 15 is true."]),
        "core",
      ),
    ],
  },

  // ---------------- Unit 5: Operations within 100 ----------------
  "unit-5/lesson-5-1": {
    we: pvPairFig({ t: 4, o: 5 }, { t: 3, o: 2 }, { caption: "45 + 32" }),
    qs: [
      q(
        "The picture shows two numbers as base-ten blocks. What is 24 + 31?",
        pvPairFig({ t: 2, o: 4 }, { t: 3, o: 1 }),
        num("Sum", 55),
        MS("Tens: 20 + 30 = 50. Ones: 4 + 1 = 5. Total: 55.", ["Add the tens: 20 + 30 = 50.", "Add the ones: 4 + 1 = 5.", "50 + 5 = 55."]),
      ),
      q(
        "The picture shows two numbers as base-ten blocks. What is 46 + 23?",
        pvPairFig({ t: 4, o: 6 }, { t: 2, o: 3 }),
        num("Sum", 69),
        MS("Tens: 40 + 20 = 60. Ones: 6 + 3 = 9. Total: 69.", ["Add the tens: 40 + 20 = 60.", "Add the ones: 6 + 3 = 9.", "60 + 9 = 69."]),
      ),
    ],
  },
  "unit-5/lesson-5-2": {
    we: tableFig("64 - 38", ["Step", "Working"], [["Ones", "14 - 8 = 6"], ["Tens", "5 - 3 = 2"], ["Answer", "26"]], { caption: "Subtracting with regrouping" }),
    qs: [
      q(
        "The table shows the steps for a subtraction. What is the answer?",
        tableFig("52 - 27", ["Calculation", "Ones step", "Tens step", "Answer"], [["52 - 27", "12 - 7 = 5", "4 - 2 = 2", "?"]]),
        num("Answer", 25),
        MS("Ones give 5 and tens give 2, so the answer is 25.", ["12 - 7 = 5 ones.", "4 - 2 = 2 tens.", "2 tens and 5 ones = 25."]),
        "foundation",
      ),
      q(
        "The table shows the steps for a subtraction. What is the answer?",
        tableFig("81 - 46", ["Calculation", "Ones step", "Tens step", "Answer"], [["81 - 46", "11 - 6 = 5", "7 - 4 = 3", "?"]]),
        num("Answer", 35),
        MS("Ones give 5 and tens give 3, so the answer is 35.", ["11 - 6 = 5 ones.", "7 - 4 = 3 tens.", "3 tens and 5 ones = 35."]),
      ),
    ],
  },
  "unit-5/lesson-5-3": {
    we: tableFig("Store", ["Item", "Number"], [["Had", "68"], ["Sold", "35"], ["Left", "33"]], { strongRows: [2], caption: "68 - 35 = 33" }),
    qs: [
      q(
        "The table shows how many apples a store had and sold. How many apples are left?",
        tableFig("Store", ["Item", "Number"], [["Had", "42"], ["Sold", "19"], ["Left", "?"]]),
        num("Left", 23),
        MS("42 - 19 = 23 apples left.", ["Subtract: 42 - 19.", "42 - 19 = 23."]),
      ),
      q(
        "The table shows how many stickers Sam had and got. How many does he have now?",
        tableFig("Sam's stickers", ["Item", "Number"], [["Had", "56"], ["Got", "27"], ["Now", "?"]]),
        num("Now", 83),
        MS("56 + 27 = 83 stickers.", ["Add: 56 + 27.", "56 + 27 = 83."]),
      ),
    ],
  },
  "unit-5/lesson-5-4": {
    we: numFig({ min: 50, max: 70, ticks: false, points: [{ v: 60, label: "60" }, { v: 63, label: "63" }, { v: 70, label: "70" }], caption: "Which ten is 63 closest to?" }),
    qs: [
      q(
        "The number line shows 27 between two tens. What does 27 round to?",
        numFig({ min: 20, max: 40, ticks: false, points: [{ v: 20, label: "20" }, { v: 27, label: "27" }, { v: 30, label: "30" }] }),
        num("Rounded", 30),
        MS("27 is closer to 30 than to 20, so it rounds to 30.", ["27 is 7 from 20 and 3 from 30.", "The nearer ten is 30."]),
        "foundation",
      ),
      q(
        "The number line shows 84 between two tens. What does 84 round to?",
        numFig({ min: 80, max: 100, ticks: false, points: [{ v: 80, label: "80" }, { v: 84, label: "84" }, { v: 90, label: "90" }] }),
        num("Rounded", 80),
        MS("84 is closer to 80 than to 90, so it rounds to 80.", ["84 is 4 from 80 and 6 from 90.", "The nearer ten is 80."]),
      ),
    ],
  },
  "unit-5/lesson-5-5": {
    we: tableFig("Calculations", ["Calculation", "Answer"], [["76 - 48", "28"], ["35 + 47", "82"]], { caption: "Mixed operations within 100" }),
    qs: [
      q(
        "The table shows two calculations. What is 52 + 39?",
        tableFig("Calculations", ["Calculation", "Answer"], [["52 + 39", "?"], ["68 - 25", "43"]]),
        num("Answer", 91),
        MS("52 + 39 = 91.", ["Add the tens: 50 + 30 = 80.", "Add the ones: 2 + 9 = 11, so 80 + 11 = 91."]),
        "foundation",
      ),
      q(
        "The table shows three calculations. Which answer is the greatest?",
        tableFig("Calculations", ["Calculation", "Answer"], [["45 + 38", "83"], ["72 - 35", "37"], ["56 + 27", "83"]]),
        mcq([["a", "37"], ["b", "83"], ["c", "80"], ["d", "They are all different"]], "b"),
        MS("The answers are 83, 37 and 83; the greatest is 83.", ["Compare the answers: 83, 37, 83.", "83 is the greatest."]),
      ),
    ],
  },

  // ---------------- Unit 6: Measurement ----------------
  "unit-6/lesson-6-1": {
    we: barCompare([{ label: "pencil", len: 6, fill: C.yellow }, { label: "crayon", len: 4, fill: C.pink }], { caption: "Measured in paper clips" }),
    qs: [
      q(
        "The picture shows two pencils measured in paper clips. How many clips longer is pencil A than pencil B?",
        barCompare([{ label: "A", len: 8, fill: C.red }, { label: "B", len: 5, fill: C.blue }], { caption: "Pencil lengths" }),
        num("Longer by", 3, "clips"),
        MS("8 - 5 = 3, so pencil A is 3 clips longer.", ["Read the lengths: A = 8, B = 5.", "8 - 5 = 3."]),
        "foundation",
      ),
      q(
        "The picture shows two ribbons measured in paper clips. Which ribbon is longer?",
        barCompare([{ label: "A", len: 6, fill: C.green }, { label: "B", len: 9, fill: C.orange }], { caption: "Ribbon lengths" }),
        mcq([["a", "Ribbon A"], ["b", "Ribbon B"], ["c", "They are the same"], ["d", "You cannot tell"]], "b"),
        MS("Ribbon B is 9 clips and ribbon A is 6 clips; 9 > 6 so B is longer.", ["Read the lengths: A = 6, B = 9.", "9 > 6, so ribbon B is longer."]),
      ),
    ],
  },
  "unit-6/lesson-6-2": {
    we: clockFig(3, 30, { caption: "Half past 3" }),
    qs: [
      q(
        "The clock shows a time. What time is it?",
        clockFig(5, 30),
        mcq([["a", "5 o'clock"], ["b", "Half past 5"], ["c", "Quarter past 5"], ["d", "Half past 6"]], "b"),
        MS("The minute hand points to 6 (30 minutes) and the hour hand is between 5 and 6: half past 5.", ["Minute hand on 6 means 30 minutes.", "Hour hand between 5 and 6 means half past 5."]),
        "foundation",
      ),
      q(
        "The clock shows a time. What time is it?",
        clockFig(2, 15),
        mcq([["a", "Quarter past 2"], ["b", "Half past 2"], ["c", "2 o'clock"], ["d", "Quarter to 3"]], "a"),
        MS("The minute hand points to 3 (15 minutes) and the hour hand is just past 2: quarter past 2.", ["Minute hand on 3 means 15 minutes.", "15 minutes past 2 is quarter past 2."]),
      ),
    ],
  },
  "unit-6/lesson-6-3": {
    we: barChartFig([{ label: "Apple", value: 5 }, { label: "Banana", value: 3 }, { label: "Orange", value: 7 }], { caption: "Favorite fruit" }),
    qs: [
      q(
        "The graph shows favorite pets. Which pet is the most popular?",
        barChartFig([{ label: "Dog", value: 6 }, { label: "Cat", value: 4 }, { label: "Fish", value: 8 }]),
        mcq([["a", "Dog"], ["b", "Cat"], ["c", "Fish"], ["d", "They are all equal"]], "c"),
        MS("The fish bar is the tallest at 8, so fish is the most popular.", ["Compare the bar heights: 6, 4, 8.", "8 is the greatest, so fish wins."]),
        "foundation",
      ),
      q(
        "The graph shows favorite fruit. How many more children chose orange than banana?",
        barChartFig([{ label: "Apple", value: 5 }, { label: "Banana", value: 3 }, { label: "Orange", value: 7 }]),
        num("More", 4, "children"),
        MS("Orange has 7 and banana has 3; 7 - 3 = 4 more.", ["Read the values: 7 and 3.", "7 - 3 = 4."]),
      ),
    ],
  },
  "unit-6/lesson-6-4": {
    we: barCompare([{ label: "A", len: 9, fill: C.red }, { label: "B", len: 7, fill: C.blue }, { label: "C", len: 9, fill: C.green }], { caption: "Rope lengths" }),
    qs: [
      q(
        "The picture shows three ropes. Which rope is the shortest?",
        barCompare([{ label: "A", len: 4, fill: C.red }, { label: "B", len: 7, fill: C.blue }, { label: "C", len: 5, fill: C.green }]),
        mcq([["a", "Rope A"], ["b", "Rope B"], ["c", "Rope C"], ["d", "They are all the same"]], "a"),
        MS("Rope A is 4 units, the smallest, so it is the shortest.", ["Read the lengths: 4, 7, 5.", "4 is the smallest."]),
        "foundation",
      ),
      q(
        "The picture shows three ribbons. How much longer is the longest ribbon than the shortest ribbon?",
        barCompare([{ label: "A", len: 9, fill: C.red }, { label: "B", len: 6, fill: C.blue }, { label: "C", len: 4, fill: C.green }]),
        num("Longer by", 5, "units"),
        MS("Longest is 9 and shortest is 4; 9 - 4 = 5.", ["Find the longest (9) and shortest (4).", "9 - 4 = 5."]),
      ),
    ],
  },
  "unit-6/lesson-6-5": {
    we: barCompare([{ label: "pencil", len: 6, fill: C.yellow }, { label: "crayon", len: 4, fill: C.pink }], { caption: "Measured in inches" }),
    qs: [
      q(
        "The clock shows a time. What time is it?",
        clockFig(7, 30),
        mcq([["a", "7 o'clock"], ["b", "Half past 7"], ["c", "Quarter past 7"], ["d", "Half past 8"]], "b"),
        MS("Minute hand on 6 = 30 minutes; hour hand between 7 and 8 = half past 7.", ["Minute hand on 6 means half past.", "The hour is 7, so half past 7."]),
        "foundation",
      ),
      q(
        "The picture shows two ribbons. How many units longer is ribbon A than ribbon B?",
        barCompare([{ label: "A", len: 8, fill: C.red }, { label: "B", len: 5, fill: C.blue }]),
        num("Longer by", 3, "units"),
        MS("8 - 5 = 3, so ribbon A is 3 units longer.", ["Read the lengths: 8 and 5.", "8 - 5 = 3."]),
      ),
    ],
  },

  // ---------------- Unit 7: Geometry ----------------
  "unit-7/lesson-7-1": {
    we: polyFig("tri", { label: "triangle", caption: "A triangle has 3 sides" }),
    qs: [
      q(
        "The picture shows different shapes. How many triangles are there?",
        shapeMix(["sq", "tri", "circle", "tri", "sq"]),
        num("Triangles", 2),
        MS("Count the three-sided shapes: there are 2 triangles.", ["A triangle has 3 sides.", "Find the shapes with 3 sides: 2 triangles."], ["Counting squares or circles as triangles."]),
        "foundation",
      ),
      q(
        "The picture shows different shapes. Which shape has no corners?",
        shapeMix(["circle", "sq", "tri"]),
        mcq([["a", "The circle"], ["b", "The square"], ["c", "The triangle"], ["d", "All of them"]], "a"),
        MS("A circle is round with no corners.", ["Look for the round shape.", "The circle has no corners."]),
      ),
    ],
  },
  "unit-7/lesson-7-2": {
    we: solidFig("cube", { caption: "A cube has 6 faces" }),
    qs: [
      q(
        "The picture shows a 3-D shape. What is the name of this shape?",
        solidFig("cylinder", { caption: "A cylinder" }),
        mcq([["a", "Cylinder"], ["b", "Sphere"], ["c", "Cube"], ["d", "Cone"]], "a"),
        MS("A shape with two circular ends and a curved side is a cylinder.", ["Look for the two round ends.", "That is a cylinder."]),
        "foundation",
      ),
      q(
        "The picture shows a 3-D shape. How many flat faces does it have?",
        solidFig("sphere", { caption: "A sphere" }),
        num("Flat faces", 0),
        MS("A sphere is perfectly round with no flat faces.", ["A sphere has no flat sides.", "It has 0 flat faces."]),
      ),
    ],
  },
  "unit-7/lesson-7-3": {
    we: splitSquareFig({ caption: "Two triangles make a square" }),
    qs: [
      q(
        "The picture shows two triangles joined together. What shape do they make?",
        splitSquareFig(),
        mcq([["a", "A square"], ["b", "A circle"], ["c", "A triangle"], ["d", "A pentagon"]], "a"),
        MS("Two matching triangles joined along their longest sides make a square.", ["The two triangles fit into a 4-sided shape.", "The shape shown is a square."]),
        "foundation",
      ),
      q(
        "The picture shows a square split into two triangles. How many sides does each triangle have?",
        splitSquareFig(),
        num("Sides", 3),
        MS("Each triangle has 3 sides.", ["A triangle always has 3 sides.", "Each half of the square is a triangle with 3 sides."]),
      ),
    ],
  },
  "unit-7/lesson-7-4": {
    we: polyFig("tri", { label: "triangle", caption: "3 sides, 3 corners" }),
    qs: [
      q(
        "The picture shows a square. How many sides and how many corners does it have?",
        polyFig("sq", { caption: "A square" }),
        numParts([["Sides", 4], ["Corners", 4]]),
        MS("A square has 4 sides and 4 corners.", ["Count the sides: 4.", "Count the corners: 4."]),
        "foundation",
        2,
      ),
      q(
        "The picture shows a rectangle. How many corners does it have?",
        polyFig("rect", { caption: "A rectangle" }),
        num("Corners", 4),
        MS("A rectangle has 4 corners (vertices).", ["Count the corners of the rectangle.", "There are 4 corners."]),
      ),
    ],
  },
  "unit-7/lesson-7-5": {
    we: shapeMix(["sq", "tri", "circle", "rect"], { caption: "Review shapes" }),
    qs: [
      q(
        "The picture shows different shapes. How many shapes have 4 sides?",
        shapeMix(["tri", "sq", "rect", "circle", "sq"]),
        num("With 4 sides", 3),
        MS("Two squares and one rectangle have 4 sides: 3 shapes.", ["Find the 4-sided shapes.", "There are 3."]),
      ),
      q(
        "The picture shows a 3-D shape. What is its name?",
        solidFig("cone", { caption: "A cone" }),
        mcq([["a", "Cone"], ["b", "Sphere"], ["c", "Cube"], ["d", "Cylinder"]], "a"),
        MS("A shape with a round base and a point on top is a cone.", ["Look for the pointy top.", "That is a cone."]),
        "foundation",
      ),
    ],
  },

  // ---------------- Unit 8: Grade 1 Review ----------------
  "unit-8/lesson-8-1": {
    we: pvFig(5, 7, { caption: "57 = 5 tens + 7 ones" }),
    qs: [
      q(
        "The number line counts by tens but skips a number. What number is missing?",
        numFig({ min: 60, max: 80, step: 10, skip: [70], points: [{ v: 70, label: "?" }] }),
        num("Missing number", 70),
        MS("Count by tens: 60, ?, 80 — the missing number is 70.", ["Read the line: 60, ?, 80.", "Ten more than 60 is 70."]),
        "foundation",
      ),
      q(
        "The number line shows two numbers. Which number is greater?",
        numFig({ min: 30, max: 70, ticks: false, points: [{ v: 36, label: "36" }, { v: 63, label: "63" }] }),
        mcq([["a", "36"], ["b", "63"], ["c", "They are equal"], ["d", "You cannot tell"]], "b"),
        MS("63 is to the right of 36, so 63 is greater.", ["63 has 6 tens and 3 ones; 36 has 3 tens and 6 ones.", "6 tens > 3 tens, so 63 > 36."]),
      ),
    ],
  },
  "unit-8/lesson-8-2": {
    we: tableFig("Calculations", ["Calculation", "Answer"], [["9 + 7", "16"], ["16 - 8", "8"], ["45 + 38", "83"], ["72 - 35", "37"]], { caption: "Mixed operations" }),
    qs: [
      q(
        "The table shows two calculations. What is 45 + 38?",
        tableFig("Calculations", ["Calculation", "Answer"], [["45 + 38", "?"], ["72 - 35", "37"], ["9 + 7", "16"]]),
        num("Answer", 83),
        MS("45 + 38 = 83.", ["Add the tens: 40 + 30 = 70.", "Add the ones: 5 + 8 = 13, so 70 + 13 = 83."]),
        "foundation",
      ),
      q(
        "The table shows three calculations. Which answer is the greatest?",
        tableFig("Calculations", ["Calculation", "Answer"], [["56 + 27", "83"], ["68 - 30", "38"], ["40 + 45", "85"]]),
        mcq([["a", "83"], ["b", "38"], ["c", "85"], ["d", "They are all equal"]], "c"),
        MS("The answers are 83, 38 and 85; 85 is the greatest.", ["Compare the answers: 83, 38, 85.", "85 is the greatest."]),
      ),
    ],
  },
  "unit-8/lesson-8-3": {
    we: barCompare([{ label: "ribbon A", len: 8, fill: C.red }, { label: "ribbon B", len: 5, fill: C.blue }], { caption: "Ribbon lengths" }),
    qs: [
      q(
        "The clock shows a time. What time is it?",
        clockFig(8, 15),
        mcq([["a", "8 o'clock"], ["b", "Quarter past 8"], ["c", "Half past 8"], ["d", "Quarter to 9"]], "b"),
        MS("Minute hand on 3 = 15 minutes; hour hand just past 8 = quarter past 8.", ["Minute hand on 3 means 15 minutes.", "15 minutes past 8 is quarter past 8."]),
        "foundation",
      ),
      q(
        "The picture shows two ribbons. How many units longer is ribbon A than ribbon B?",
        barCompare([{ label: "A", len: 9, fill: C.green }, { label: "B", len: 6, fill: C.orange }]),
        num("Longer by", 3, "units"),
        MS("9 - 6 = 3, so ribbon A is 3 units longer.", ["Read the lengths: 9 and 6.", "9 - 6 = 3."]),
      ),
    ],
  },
  "unit-8/lesson-8-4": {
    we: shapeMix(["tri", "sq", "circle", "rect"], { caption: "Review shapes" }),
    qs: [
      q(
        "The picture shows different shapes. How many shapes have 4 sides?",
        shapeMix(["tri", "sq", "rect", "circle", "sq"]),
        num("With 4 sides", 3),
        MS("Two squares and one rectangle have 4 sides: 3 shapes.", ["Find the 4-sided shapes.", "There are 3."]),
        "foundation",
      ),
      q(
        "The picture shows a 3-D shape. What is its name?",
        solidFig("cone", { caption: "A cone" }),
        mcq([["a", "Cone"], ["b", "Sphere"], ["c", "Cube"], ["d", "Cylinder"]], "a"),
        MS("A round base with a point on top is a cone.", ["Look for the pointy top and round base.", "That is a cone."]),
      ),
    ],
  },
  "unit-8/lesson-8-5": {
    we: tableFig("Class survey", ["Shape", "How many"], [["Triangle", "3"], ["Square", "2"], ["Circle", "4"], ["All", "9"]], { strongRows: [3], caption: "Shapes in the class" }),
    qs: [
      q(
        "The frog starts at 8, jumps forward 5, then jumps back 3. Where does it land?",
        numFig({ min: 5, max: 15, ticks: false, points: [{ v: 8, label: "8" }, { v: 13, label: "13" }, { v: 10, label: "10" }], jumps: [{ from: 8, to: 13 }, { from: 13, to: 10 }] }),
        num("Lands on", 10),
        MS("8 + 5 = 13, then 13 - 3 = 10.", ["First jump: 8 + 5 = 13.", "Second jump: 13 - 3 = 10."]),
        "foundation",
      ),
      q(
        "The graph shows favorite fruits. How many more children chose the most popular fruit than the least popular fruit?",
        barChartFig([{ label: "Apple", value: 4 }, { label: "Banana", value: 7 }, { label: "Grape", value: 2 }]),
        num("More", 5, "children"),
        MS("Most popular is banana (7) and least is grape (2); 7 - 2 = 5.", ["Find the tallest bar (7) and shortest bar (2).", "7 - 2 = 5."]),
      ),
    ],
  },
};
