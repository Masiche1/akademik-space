// Per-lesson figure + new figure-based questions for us-math-g0.
// Key = "unit-N/lesson-N-M". Each entry: { we: <figure>, qs: [ {d, marks, stem, fig, resp, ms} ] }.
import {
  C, objScene, tenFig, numFig, barSeg, barCompare, rulerFig, clockFig,
  balanceFig, pvFig, pvPairFig, shapeMix, polyFig, splitSquareFig, tableFig,
  barChartFig, solidFig,
} from "./us-fig-helpers.mjs";
import { num, numParts, mcq, MS } from "./us-fig-q.mjs";

const q = (stem, fig, resp, ms, d = "core", marks = 1) => ({ d, marks, stem, fig, resp, ms });

export const G0 = {
  // ---------------- Unit 1: Counting to 100 ----------------
  "unit-1/lesson-1-1": {
    we: objScene([{ n: 4, fill: C.orange, label: "stars" }], { caption: "4 stars" }),
    qs: [
      q(
        "The ten frame shows counters. How many more counters are needed to fill all 10 spaces?",
        tenFig(7, { caption: "7 counters in a ten frame" }),
        num("More needed", 3),
        MS("Count on from 7 to 10: 8, 9, 10 — that is 3 more.", ["Count the empty spaces in the ten frame.", "There are 3 empty spaces, so 3 more counters are needed."]),
        "core",
      ),
      q(
        "The picture shows red and blue counters. How many counters are there in all?",
        objScene([{ n: 5, fill: C.red }, { n: 3, fill: C.blue }], { caption: "red and blue counters" }),
        num("In all", 8),
        MS("Count all the counters: 5 red and 3 blue makes 8.", ["Count the red counters: 5.", "Count the blue counters: 3.", "5 + 3 = 8 counters in all."]),
      ),
    ],
  },
  "unit-1/lesson-1-2": {
    we: numFig({ min: 8, max: 12, skip: [10], points: [{ v: 10, label: "10" }], caption: "Counting in order" }),
    qs: [
      q(
        "The number line skips a number. What number is missing?",
        numFig({ min: 13, max: 17, skip: [15], points: [{ v: 15, label: "?" }] }),
        num("Missing number", 15),
        MS("Count in order: 13, 14, then 16, 17 — the missing number is 15.", ["Read the numbers on the line: 13, 14, ?, 16, 17.", "The number between 14 and 16 is 15."]),
      ),
      q(
        "The number line skips a number. What number is missing?",
        numFig({ min: 27, max: 31, skip: [30], points: [{ v: 30, label: "?" }] }),
        num("Missing number", 30),
        MS("The numbers go 27, 28, 29, ?, 31 — the missing number is 30.", ["Read the line: 27, 28, 29, ?, 31.", "The number between 29 and 31 is 30."]),
      ),
    ],
  },
  "unit-1/lesson-1-3": {
    we: objScene([{ n: 10, fill: C.blue, label: "ten" }, { n: 3, fill: C.red, label: "three" }], { caption: "13 = ten and three" }),
    qs: [
      q(
        "The picture shows a group of ten and some more counters. How many counters are there in all?",
        objScene([{ n: 10, fill: C.green, label: "ten" }, { n: 6, fill: C.yellow, label: "ones" }]),
        num("In all", 16),
        MS("Ten and six makes sixteen: 10 + 6 = 16.", ["Count the big group: 10.", "Count the small group: 6.", "10 + 6 = 16."]),
      ),
      q(
        "The picture shows one ten and some ones. How many ones are there?",
        objScene([{ n: 10, fill: C.blue, label: "ten" }, { n: 4, fill: C.purple, label: "ones" }]),
        num("Ones", 4),
        MS("Count only the counters in the small group: there are 4 ones.", ["The ten is the big group of 10.", "Count the remaining counters: 4."]),
      ),
    ],
  },
  "unit-1/lesson-1-4": {
    we: numFig({ min: 10, max: 50, step: 10, caption: "Counting by tens" }),
    qs: [
      q(
        "The number line counts by tens but skips a number. What number is missing?",
        numFig({ min: 10, max: 60, step: 10, skip: [40], points: [{ v: 40, label: "?" }] }),
        num("Missing number", 40),
        MS("Count by tens: 10, 20, 30, ?, 50, 60 — the missing number is 40.", ["Read the line: 10, 20, 30, ?, 50, 60.", "Each step is ten more, so the missing number is 40."]),
      ),
      q(
        "The number line counts by tens but skips a number. What number is missing?",
        numFig({ min: 50, max: 90, step: 10, skip: [80], points: [{ v: 80, label: "?" }] }),
        num("Missing number", 80),
        MS("Count by tens: 50, 60, 70, ?, 90 — the missing number is 80.", ["Read the line: 50, 60, 70, ?, 90.", "Ten more than 70 is 80."]),
      ),
    ],
  },
  "unit-1/lesson-1-5": {
    we: objScene([{ n: 8, fill: C.purple, label: "eight objects" }], { caption: "eight" }),
    qs: [
      q(
        "Count the objects in the picture. What numeral shows how many there are?",
        objScene([{ n: 9, fill: C.teal }]),
        num("Numeral", 9),
        MS("Count the objects once: 1 to 9. The numeral is 9.", ["Touch each object once and count to 9.", "Write the numeral 9."]),
        "foundation",
      ),
      q(
        "The picture shows counters. Which numeral is twelve?",
        objScene([{ n: 10, fill: C.blue, label: "ten" }, { n: 2, fill: C.red, label: "two" }]),
        mcq([["a", "12"], ["b", "21"], ["c", "112"], ["d", "20"]], "a"),
        MS("Ten and two is twelve, written 12.", ["Count the counters: 10 + 2 = 12.", "The numeral for twelve is 12, not 21."]),
        "core",
      ),
    ],
  },

  // ---------------- Unit 2: Comparing ----------------
  "unit-2/lesson-2-1": {
    we: objScene([{ n: 5, fill: C.red, label: "A" }, { n: 3, fill: C.blue, label: "B" }], { caption: "Group A and Group B" }),
    qs: [
      q(
        "The picture shows two groups of counters. How many more counters are in the group that has more?",
        objScene([{ n: 6, fill: C.green }, { n: 4, fill: C.yellow }]),
        num("More", 2),
        MS("The first group has 6 and the second has 4; 6 - 4 = 2 more.", ["Count each group: 6 and 4.", "6 - 4 = 2 more counters."]),
      ),
      q(
        "The picture shows two groups of counters. Do the groups have the same number?",
        objScene([{ n: 5, fill: C.purple }, { n: 5, fill: C.orange }]),
        mcq([["a", "Yes, they have the same number"], ["b", "The first group has more"], ["c", "The second group has more"], ["d", "You cannot tell"]], "a"),
        MS("Both groups have 5 counters, so they have the same number.", ["Count each group: 5 and 5.", "5 = 5, so the groups are the same."]),
        "foundation",
      ),
    ],
  },
  "unit-2/lesson-2-2": {
    we: numFig({ min: 0, max: 10, ticks: false, points: [{ v: 4, label: "4" }, { v: 9, label: "9" }], caption: "4 and 9 on a number line" }),
    qs: [
      q(
        "The number line shows two numbers. Which number is greater?",
        numFig({ min: 0, max: 10, ticks: false, points: [{ v: 6, label: "6" }, { v: 8, label: "8" }] }),
        mcq([["a", "6"], ["b", "8"], ["c", "They are equal"], ["d", "You cannot tell"]], "b"),
        MS("8 is farther to the right on the number line, so 8 is greater than 6.", ["On a number line, numbers get bigger to the right.", "8 is to the right of 6, so 8 > 6."]),
      ),
      q(
        "The picture shows two groups of counters. Which group has more counters?",
        objScene([{ n: 7, fill: C.red, label: "red" }, { n: 5, fill: C.blue, label: "blue" }]),
        mcq([["a", "The red group"], ["b", "The blue group"], ["c", "They are the same"], ["d", "You cannot tell"]], "a"),
        MS("The red group has 7 counters and the blue group has 5, so red has more.", ["Count the red counters: 7.", "Count the blue counters: 5.", "7 > 5, so the red group has more."]),
      ),
    ],
  },
  "unit-2/lesson-2-3": {
    we: objScene([{ n: 8, fill: C.red }, { n: 6, fill: C.blue }], { caption: "Two groups that look close in size" }),
    qs: [
      q(
        "The two groups look almost the same size. How many more counters are in the larger group?",
        objScene([{ n: 9, fill: C.red }, { n: 7, fill: C.blue }]),
        num("More", 2),
        MS("Count both groups carefully: 9 and 7. The larger group has 9 - 7 = 2 more.", ["Count the first group: 9.", "Count the second group: 7.", "9 - 7 = 2 more counters."]),
        "core",
      ),
      q(
        "The picture shows three groups labeled A, B and C. Which group has the fewest counters?",
        objScene([{ n: 4, fill: C.green, label: "A" }, { n: 6, fill: C.yellow, label: "B" }, { n: 5, fill: C.purple, label: "C" }]),
        mcq([["a", "Group A"], ["b", "Group B"], ["c", "Group C"], ["d", "They are all the same"]], "a"),
        MS("Group A has 4, B has 6 and C has 5 — the smallest is 4, so Group A has the fewest.", ["Count each group: A = 4, B = 6, C = 5.", "The fewest is 4, which is Group A."]),
      ),
    ],
  },
  "unit-2/lesson-2-4": {
    we: objScene([{ n: 6, fill: C.red, label: "A" }, { n: 4, fill: C.blue, label: "B" }], { caption: "Group A and Group B" }),
    qs: [
      q(
        "The picture shows two groups of counters. How many fewer counters are in the smaller group?",
        objScene([{ n: 3, fill: C.red }, { n: 8, fill: C.blue }]),
        num("Fewer", 5),
        MS("The smaller group has 3 and the larger has 8; 8 - 3 = 5 fewer.", ["Count each group: 3 and 8.", "8 - 3 = 5 fewer counters."]),
      ),
      q(
        "The picture shows two groups of counters. Which statement is true?",
        objScene([{ n: 7, fill: C.green }, { n: 7, fill: C.yellow }]),
        mcq([["a", "They have the same number of counters"], ["b", "The first group has more"], ["c", "The second group has more"], ["d", "You cannot tell"]], "a"),
        MS("Both groups have 7 counters, so they are equal.", ["Count each group: 7 and 7.", "7 = 7, so the groups are the same."]),
        "foundation",
      ),
    ],
  },
  "unit-2/lesson-2-5": {
    we: numFig({ min: 0, max: 10, skip: [7], points: [{ v: 7, label: "7" }], caption: "7 on the number line" }),
    qs: [
      q(
        "The number line skips a number. What number is missing?",
        numFig({ min: 0, max: 10, skip: [4], points: [{ v: 4, label: "?" }] }),
        num("Missing number", 4),
        MS("Count along the line: 0, 1, 2, 3, ?, 5 ... the missing number is 4.", ["Read the numbers: 0, 1, 2, 3, ?, 5.", "The number between 3 and 5 is 4."]),
        "foundation",
      ),
      q(
        "A frog jumps on the number line from start to end. How many jumps of 1 does it make?",
        numFig({ min: 0, max: 8, ticks: false, points: [{ v: 2, label: "start" }, { v: 6, label: "end" }], jumps: [{ from: 2, to: 6 }] }),
        num("Jumps", 4),
        MS("From 2 to 6 is 4 jumps: 3, 4, 5, 6.", ["Count on from 2 to 6: 3, 4, 5, 6.", "That is 4 jumps of 1."]),
      ),
    ],
  },

  // ---------------- Unit 3: Addition within 10 ----------------
  "unit-3/lesson-3-1": {
    we: objScene([{ n: 4, fill: C.red }, { n: 3, fill: C.blue }], { caption: "4 + 3" }),
    qs: [
      q(
        "The picture shows two groups of counters to join. How many counters are there in all?",
        objScene([{ n: 5, fill: C.green }, { n: 2, fill: C.yellow }]),
        num("In all", 7),
        MS("Join the groups: 5 + 2 = 7.", ["Count the first group: 5.", "Count the second group: 2.", "5 + 2 = 7."]),
        "foundation",
      ),
      q(
        "The picture shows two groups of counters. Which addition sentence matches the picture?",
        objScene([{ n: 6, fill: C.red }, { n: 3, fill: C.blue }]),
        mcq([["a", "6 + 3 = 9"], ["b", "6 - 3 = 3"], ["c", "9 + 6 = 15"], ["d", "3 + 6 = 8"]], "a"),
        MS("The picture shows 6 and 3 joined: 6 + 3 = 9.", ["Count the groups: 6 and 3.", "6 + 3 = 9."]),
      ),
    ],
  },
  "unit-3/lesson-3-2": {
    we: tenFig([{ n: 6, fill: C.red }, { n: 4, fill: C.blue }], { caption: "6 + 4 = 10" }),
    qs: [
      q(
        "The ten frame is full. What is 5 + 5?",
        tenFig([{ n: 5, fill: C.red }, { n: 5, fill: C.blue }]),
        num("Sum", 10),
        MS("5 + 5 fills the ten frame: the answer is 10.", ["Count all the counters in the ten frame: 10.", "5 + 5 = 10."]),
        "foundation",
      ),
      q(
        "The ten frame shows some counters. How many empty spaces are there?",
        tenFig(8, { caption: "8 counters in a ten frame" }),
        num("Empty spaces", 2),
        MS("The ten frame has 10 spaces; 8 are filled, so 10 - 8 = 2 are empty.", ["Count the empty spaces: 2.", "8 + 2 = 10."]),
      ),
    ],
  },
  "unit-3/lesson-3-3": {
    we: objScene([{ n: 4, fill: C.red }, { n: 3, fill: C.blue }], { caption: "Tom's marbles" }),
    qs: [
      q(
        "Sam has 5 shells. He finds 4 more. The picture shows his shells. How many does he have in all?",
        objScene([{ n: 5, fill: C.yellow }, { n: 4, fill: C.purple }]),
        num("In all", 9),
        MS("Join the groups: 5 + 4 = 9 shells.", ["Count the shells he had: 5.", "Count the shells he found: 4.", "5 + 4 = 9."]),
      ),
      q(
        "The picture shows two groups of counters. Which addition sentence matches the picture?",
        objScene([{ n: 3, fill: C.green }, { n: 2, fill: C.orange }]),
        mcq([["a", "3 + 2 = 5"], ["b", "3 - 2 = 1"], ["c", "5 + 3 = 8"], ["d", "2 + 3 = 6"]], "a"),
        MS("The picture shows 3 and 2 joined: 3 + 2 = 5.", ["Count the groups: 3 and 2.", "3 + 2 = 5."]),
      ),
    ],
  },
  "unit-3/lesson-3-4": {
    we: objScene([{ n: 6, fill: C.red }, { n: 3, fill: C.blue }], { caption: "6 + 3 = 9" }),
    qs: [
      q(
        "The picture shows two groups of counters to join. How many are there in all?",
        objScene([{ n: 2, fill: C.red }, { n: 7, fill: C.blue }]),
        num("In all", 9),
        MS("Join the groups: 2 + 7 = 9.", ["Count each group: 2 and 7.", "2 + 7 = 9."]),
      ),
      q(
        "The ten frame is full. Which addition sentence matches the picture?",
        tenFig([{ n: 4, fill: C.red }, { n: 6, fill: C.blue }]),
        mcq([["a", "4 + 6 = 10"], ["b", "4 + 6 = 9"], ["c", "10 + 4 = 14"], ["d", "6 - 4 = 2"]], "a"),
        MS("The ten frame has 4 red and 6 blue counters: 4 + 6 = 10.", ["Count the colors: 4 and 6.", "4 + 6 = 10."]),
      ),
    ],
  },
  "unit-3/lesson-3-5": {
    we: barSeg(9, [{ n: 5, label: "5", fill: C.red }, { n: 4, label: "4", fill: C.blue }], { caption: "5 + 4 = 9" }),
    qs: [
      q(
        "The bar shows 10 split into a known part and a mystery part (marked ?). How many are in the mystery part?",
        barSeg(10, [{ n: 5, label: "5", fill: C.red }, { n: 5, label: "?", fill: C.blue, hideTicks: true }], { caption: "5 + ? = 10" }),
        num("Missing addend", 5),
        MS("10 - 5 = 5, so the missing addend is 5.", ["The whole is 10 and one part is 5.", "10 - 5 = 5."]),
      ),
      q(
        "The bar shows 9 split into a known part and a mystery part (marked ?). How many are in the mystery part?",
        barSeg(9, [{ n: 6, label: "6", fill: C.green }, { n: 3, label: "?", fill: C.yellow, hideTicks: true }], { caption: "6 + ? = 9" }),
        num("Missing addend", 3),
        MS("9 - 6 = 3, so the missing addend is 3.", ["The whole is 9 and one part is 6.", "9 - 6 = 3."]),
      ),
    ],
  },

  // ---------------- Unit 4: Subtraction within 10 ----------------
  "unit-4/lesson-4-1": {
    we: objScene([{ n: 8, fill: C.blue, take: 5, label: "8 counters, 5 faded" }], { caption: "8 - 5 = 3" }),
    qs: [
      q(
        "The picture shows 7 counters; the faded ones are taken away. How many counters are left?",
        objScene([{ n: 7, fill: C.green, take: 4, label: "7 counters, 4 faded" }]),
        num("Left", 3),
        MS("7 - 4 = 3 counters left.", ["Count the solid (not faded) counters: 3.", "7 - 4 = 3."]),
        "foundation",
      ),
      q(
        "The picture shows 9 counters; the faded ones are taken away. How many counters are left?",
        objScene([{ n: 9, fill: C.purple, take: 6 }]),
        num("Left", 3),
        MS("Count the solid counters: 3. Check: 9 - 6 = 3.", ["Count the counters that are not faded: 3.", "9 - 6 = 3."]),
      ),
    ],
  },
  "unit-4/lesson-4-2": {
    we: tableFig("Fact family", ["Addition", "Subtraction"], [["2 + 5 = 7", "7 - 5 = 2"], ["5 + 2 = 7", "7 - 2 = 5"]], { caption: "The fact family for 2, 5 and 7" }),
    qs: [
      q(
        "The table shows a fact family. What is 7 - 3?",
        tableFig("Fact family", ["Addition", "Subtraction"], [["3 + 4 = 7", "7 - 3 = 4"], ["4 + 3 = 7", "7 - 4 = 3"]]),
        num("Answer", 4),
        MS("From the fact family of 3, 4, 7: 7 - 3 = 4.", ["The numbers are 3, 4 and 7.", "7 - 3 = 4."]),
        "foundation",
      ),
      q(
        "The picture shows 4 and 5 joined. Which subtraction fact belongs to the same fact family?",
        tableFig("Fact family", ["Addition", "Subtraction"], [["4 + 5 = 9", "9 - 5 = 4"], ["5 + 4 = 9", "9 - 4 = 5"]]),
        mcq([["a", "9 - 5 = 4"], ["b", "5 - 9 = 4"], ["c", "9 + 5 = 14"], ["d", "4 - 9 = 5"]], "a"),
        MS("The family of 4, 5, 9 includes 9 - 5 = 4.", ["The three numbers are 4, 5 and 9.", "9 - 5 = 4 uses all three numbers correctly."]),
      ),
    ],
  },
  "unit-4/lesson-4-3": {
    we: objScene([{ n: 9, fill: C.yellow, label: "balloons" }], { caption: "9 balloons" }),
    qs: [
      q(
        "There are 8 cookies on the table. The picture shows the cookies that are left after some were eaten. How many cookies were eaten?",
        barSeg(8, [{ n: 3, label: "eaten?", fill: C.red, hideTicks: true }, { n: 5, label: "left", fill: C.green }], { caption: "8 cookies in all" }),
        num("Eaten", 3),
        MS("8 - 5 = 3 cookies were eaten.", ["The whole is 8 and 5 are left.", "8 - 5 = 3."]),
      ),
      q(
        "There are 7 birds in a tree. 2 fly away. The picture shows the birds. How many birds are left?",
        barSeg(7, [{ n: 2, label: "flew away", fill: C.orange }, { n: 5, label: "left", fill: C.green }], { caption: "7 birds in all" }),
        num("Left", 5),
        MS("7 - 2 = 5 birds left.", ["Start with 7 and take away 2.", "7 - 2 = 5."]),
        "foundation",
      ),
    ],
  },
  "unit-4/lesson-4-4": {
    we: objScene([{ n: 5, fill: C.red }, { n: 4, fill: C.blue }], { caption: "5 + 4 = 9 and 9 - 4 = 5" }),
    qs: [
      q(
        "The picture shows two groups of counters: 6 and 2. What is the sum and what is the difference?",
        objScene([{ n: 6, fill: C.red }, { n: 2, fill: C.blue }]),
        numParts([["Sum", 8], ["Difference", 4]]),
        MS("6 + 2 = 8 and 6 - 2 = 4.", ["Add the groups: 6 + 2 = 8.", "Subtract the smaller from the larger: 6 - 2 = 4."]),
        "core",
        2,
      ),
      q(
        "The picture shows 9 counters; the faded ones are taken away. How many counters are left?",
        objScene([{ n: 9, fill: C.teal, take: 4 }]),
        num("Left", 5),
        MS("9 - 4 = 5 counters left.", ["Count the solid counters: 5.", "9 - 4 = 5."]),
      ),
    ],
  },
  "unit-4/lesson-4-5": {
    we: barSeg(10, [{ n: 4, label: "taken away?", fill: C.red, hideTicks: true }, { n: 6, label: "6 left", fill: C.blue }], { caption: "10 - ? = 6" }),
    qs: [
      q(
        "The bar shows 10 counters split into a taken-away part and 6 left. How many were taken away?",
        barSeg(10, [{ n: 4, label: "?", fill: C.red, hideTicks: true }, { n: 6, label: "6 left", fill: C.blue }], { caption: "10 - ? = 6" }),
        num("Taken away", 4),
        MS("10 - 6 = 4, so 4 counters were taken away.", ["The whole is 10 and 6 are left.", "10 - 6 = 4."]),
      ),
      q(
        "The bar shows 9 counters split into a taken-away part and 4 left. How many were taken away?",
        barSeg(9, [{ n: 5, label: "?", fill: C.green, hideTicks: true }, { n: 4, label: "4 left", fill: C.yellow }], { caption: "9 - ? = 4" }),
        num("Taken away", 5),
        MS("9 - 4 = 5, so 5 counters were taken away.", ["The whole is 9 and 4 are left.", "9 - 4 = 5."]),
      ),
    ],
  },

  // ---------------- Unit 5: Numbers to 20 ----------------
  "unit-5/lesson-5-1": {
    we: pvFig(1, 7, { caption: "17 = 1 ten + 7 ones" }),
    qs: [
      q(
        "The picture shows base-ten blocks. What number is shown?",
        pvFig(1, 4, { caption: "tens and ones" }),
        num("Number", 14),
        MS("1 ten and 4 ones make 14.", ["Count the tens: 1 (that is 10).", "Count the ones: 4.", "10 + 4 = 14."]),
        "foundation",
      ),
      q(
        "The picture shows base-ten blocks. How many tens and how many ones make the number?",
        pvFig(1, 9, { caption: "tens and ones" }),
        numParts([["Tens", 1], ["Ones", 9]], true),
        MS("1 ten and 9 ones make 19.", ["Count the tens bundles: 1.", "Count the ones: 9."]),
      ),
    ],
  },
  "unit-5/lesson-5-2": {
    we: numFig({ min: 8, max: 16, ticks: false, points: [{ v: 8, label: "8" }, { v: 14, label: "14" }], jumps: [{ from: 8, to: 14 }], caption: "8 + 6 = 14" }),
    qs: [
      q(
        "The frog jumps forward on the number line. How many did it jump?",
        numFig({ min: 9, max: 16, ticks: false, points: [{ v: 9, label: "9" }, { v: 14, label: "14" }], jumps: [{ from: 9, to: 14 }] }),
        num("Jumped", 5),
        MS("From 9 to 14 is 5 jumps: 10, 11, 12, 13, 14.", ["Count on from 9 to 14.", "9 + 5 = 14, so the jump is 5."]),
      ),
      q(
        "The picture shows two groups of counters to join. How many are there in all?",
        objScene([{ n: 9, fill: C.red }, { n: 5, fill: C.blue }]),
        num("In all", 14),
        MS("Join the groups: 9 + 5 = 14.", ["Count each group: 9 and 5.", "9 + 5 = 14."]),
      ),
    ],
  },
  "unit-5/lesson-5-3": {
    we: numFig({ min: 5, max: 15, ticks: false, points: [{ v: 14, label: "14" }, { v: 8, label: "8" }], jumps: [{ from: 14, to: 8 }], caption: "14 - 6 = 8" }),
    qs: [
      q(
        "The frog jumps backward on the number line. How many did it jump back?",
        numFig({ min: 6, max: 17, ticks: false, points: [{ v: 17, label: "17" }, { v: 9, label: "9" }], jumps: [{ from: 17, to: 9 }] }),
        num("Jumped back", 8),
        MS("From 17 back to 9 is 8 jumps: 16, 15, 14, 13, 12, 11, 10, 9.", ["Count back from 17 to 9.", "17 - 9 = 8."]),
      ),
      q(
        "The bar shows 15 counters split into a part that flew away and a part left. How many counters are left?",
        barSeg(15, [{ n: 7, label: "flew away", fill: C.orange }, { n: 8, label: "left", fill: C.green }], { caption: "15 birds in all" }),
        num("Left", 8),
        MS("15 - 7 = 8 counters left.", ["The whole is 15 and 7 flew away.", "15 - 7 = 8."]),
      ),
    ],
  },
  "unit-5/lesson-5-4": {
    we: numFig({ min: 10, max: 20, ticks: false, points: [{ v: 12, label: "12" }, { v: 19, label: "19" }], jumps: [{ from: 12, to: 19 }], caption: "12 + 7 = 19" }),
    qs: [
      q(
        "The frog jumps forward on the number line. How many did it jump?",
        numFig({ min: 10, max: 20, ticks: false, points: [{ v: 11, label: "11" }, { v: 16, label: "16" }], jumps: [{ from: 11, to: 16 }] }),
        num("Jumped", 5),
        MS("From 11 to 16 is 5 jumps.", ["Count on from 11 to 16: 12, 13, 14, 15, 16.", "11 + 5 = 16, so the jump is 5."]),
      ),
      q(
        "The picture shows base-ten blocks. What number is shown?",
        pvFig(1, 8, { caption: "tens and ones" }),
        num("Number", 18),
        MS("1 ten and 8 ones make 18.", ["1 ten = 10, plus 8 ones.", "10 + 8 = 18."]),
        "foundation",
      ),
    ],
  },
  "unit-5/lesson-5-5": {
    we: barSeg(17, [{ n: 12, label: "birds", fill: C.blue }, { n: 5, label: "more came", fill: C.green }], { unit: 22, caption: "12 + 5 = 17" }),
    qs: [
      q(
        "The bar shows counters split into two parts. How many are there in all?",
        barSeg(20, [{ n: 13, label: "had", fill: C.red }, { n: 7, label: "got", fill: C.blue }], { unit: 20, caption: "13 + 7" }),
        num("In all", 20),
        MS("13 + 7 = 20 counters in all.", ["Count the two parts: 13 and 7.", "13 + 7 = 20."]),
      ),
      q(
        "A baker had some cookies. 6 were eaten and 12 are left. The bar shows the cookies. How many cookies did the baker have at first?",
        barSeg(18, [{ n: 6, label: "eaten", fill: C.orange }, { n: 12, label: "left", fill: C.green }], { unit: 20, caption: "6 eaten + 12 left" }),
        num("At first", 18),
        MS("6 + 12 = 18 cookies at first.", ["Add the two parts of the bar.", "6 + 12 = 18."]),
      ),
    ],
  },

  // ---------------- Unit 6: Measurement and Data ----------------
  "unit-6/lesson-6-1": {
    we: barCompare([{ label: "pencil", len: 9, fill: C.yellow }, { label: "crayon", len: 5, fill: C.pink }], { caption: "Lengths in paper clips" }),
    qs: [
      q(
        "The picture shows two ribbons measured in paper clips. How many clips longer is ribbon A than ribbon B?",
        barCompare([{ label: "A", len: 8, fill: C.red }, { label: "B", len: 5, fill: C.blue }], { caption: "Ribbon lengths" }),
        num("Longer by", 3, "clips"),
        MS("8 - 5 = 3, so ribbon A is 3 clips longer.", ["Read the lengths: A = 8, B = 5.", "8 - 5 = 3."]),
      ),
      q(
        "The picture shows two ribbons measured in paper clips. Which ribbon is longer?",
        barCompare([{ label: "A", len: 6, fill: C.green }, { label: "B", len: 9, fill: C.orange }], { caption: "Ribbon lengths" }),
        mcq([["a", "Ribbon A"], ["b", "Ribbon B"], ["c", "They are the same length"], ["d", "You cannot tell"]], "b"),
        MS("Ribbon B is 9 clips and ribbon A is 6 clips; 9 > 6 so B is longer.", ["Read the lengths: A = 6, B = 9.", "9 > 6, so ribbon B is longer."]),
      ),
    ],
  },
  "unit-6/lesson-6-2": {
    we: balanceFig("left", { a: "rock", b: "feather", caption: "The rock side goes down" }),
    qs: [
      q(
        "The picture shows a balance. Which side is heavier?",
        balanceFig("right", { a: "book", b: "feather", caption: "A balance scale" }),
        mcq([["a", "Side A"], ["b", "Side B"], ["c", "They weigh the same"], ["d", "You cannot tell"]], "b"),
        MS("The right side went down, and the heavier side of a balance goes down — so side B is heavier.", ["Look at which side of the beam is lower.", "The right side is lower, so side B is heavier."]),
        "foundation",
      ),
      q(
        "The picture shows a balance that is level. What does that tell us about the two objects?",
        balanceFig("level", { a: "apple", b: "orange", caption: "A level balance" }),
        mcq([["a", "They weigh the same"], ["b", "Side A is heavier"], ["c", "Side B is heavier"], ["d", "You cannot tell"]], "a"),
        MS("A level balance means both sides weigh the same.", ["The beam is level (horizontal).", "Both pans are at the same height, so the objects weigh the same."]),
      ),
    ],
  },
  "unit-6/lesson-6-3": {
    we: shapeMix(["tri", "sq", "tri", "circle"], { caption: "Shapes to sort" }),
    qs: [
      q(
        "The picture shows different shapes. How many shapes have 4 sides?",
        shapeMix(["tri", "sq", "circle", "sq", "rect"]),
        num("With 4 sides", 3),
        MS("The square, square and rectangle each have 4 sides: 3 shapes.", ["Find the shapes with 4 sides: two squares and one rectangle.", "That is 3 shapes."]),
      ),
      q(
        "The picture shows different shapes. How many circles are there?",
        shapeMix(["tri", "circle", "sq", "circle", "tri"]),
        num("Circles", 2),
        MS("Count the round shapes with no sides: there are 2 circles.", ["Look for the round shapes.", "There are 2 circles."]),
        "foundation",
      ),
    ],
  },
  "unit-6/lesson-6-4": {
    we: tableFig("Buttons", ["Color", "How many"], [["Red", "3"], ["Blue", "5"], ["Green", "2"], ["All", "10"]], { strongRows: [3], caption: "Sorted buttons" }),
    qs: [
      q(
        "The table shows favorite pets. How many pets are there in all?",
        tableFig("Favorite pets", ["Pet", "How many"], [["Dog", "4"], ["Cat", "6"], ["Bird", "2"], ["All", "?"]]),
        num("In all", 12),
        MS("Add all the pets: 4 + 6 + 2 = 12.", ["Add the three groups: 4 + 6 + 2.", "4 + 6 + 2 = 12 pets."]),
      ),
      q(
        "The table shows favorite fruits. How many more children chose orange than banana?",
        tableFig("Favorite fruit", ["Fruit", "How many"], [["Apple", "5"], ["Banana", "3"], ["Orange", "7"]]),
        num("More", 4),
        MS("Orange has 7 and banana has 3; 7 - 3 = 4 more.", ["Find the two numbers: 7 and 3.", "7 - 3 = 4."]),
      ),
    ],
  },
  "unit-6/lesson-6-5": {
    we: tableFig("Ribbons", ["Ribbon", "Length (clips)"], [["Red", "8"], ["Blue", "5"]], { caption: "Ribbon lengths" }),
    qs: [
      q(
        "The table shows how long two ribbons are. How many clips longer is the red ribbon?",
        tableFig("Ribbons", ["Ribbon", "Length (clips)"], [["Red", "8"], ["Blue", "5"]]),
        num("Longer by", 3, "clips"),
        MS("8 - 5 = 3, so the red ribbon is 3 clips longer.", ["Subtract the lengths: 8 - 5.", "8 - 5 = 3."]),
        "foundation",
      ),
      q(
        "The table shows buttons sorted by color. How many buttons are there in all?",
        tableFig("Buttons", ["Color", "How many"], [["Red", "4"], ["Blue", "3"], ["Green", "2"]]),
        num("In all", 9),
        MS("Add all the buttons: 4 + 3 + 2 = 9.", ["Add the three groups.", "4 + 3 + 2 = 9."]),
      ),
    ],
  },

  // ---------------- Unit 7: Geometry ----------------
  "unit-7/lesson-7-1": {
    we: polyFig("tri", { label: "triangle", caption: "A triangle has 3 sides" }),
    qs: [
      q(
        "The picture shows different shapes. How many triangles are there?",
        shapeMix(["tri", "sq", "tri", "circle", "sq"]),
        num("Triangles", 2),
        MS("Count the three-sided shapes: there are 2 triangles.", ["A triangle has 3 sides.", "Find the shapes with 3 sides: 2 triangles."]),
        "foundation",
      ),
      q(
        "The picture shows different shapes. Which shape has no sides or corners?",
        shapeMix(["sq", "circle", "tri"]),
        mcq([["a", "The circle"], ["b", "The square"], ["c", "The triangle"], ["d", "All of them"]], "a"),
        MS("A circle is round with no straight sides and no corners.", ["Look for the round shape.", "The circle has no sides or corners."]),
      ),
    ],
  },
  "unit-7/lesson-7-2": {
    we: solidFig("cylinder", { caption: "A cylinder has two circular ends" }),
    qs: [
      q(
        "The picture shows a 3-D shape. What is the name of this shape?",
        solidFig("sphere", { caption: "A round 3-D shape" }),
        mcq([["a", "Sphere"], ["b", "Cube"], ["c", "Cylinder"], ["d", "Cone"]], "a"),
        MS("A ball-shaped object with no flat faces is a sphere.", ["The shape is perfectly round like a ball.", "That is a sphere."]),
        "foundation",
      ),
      q(
        "The picture shows a 3-D shape. How many flat faces does it have?",
        solidFig("cube", { caption: "A cube" }),
        num("Faces", 6),
        MS("A cube has 6 square faces.", ["Count the flat sides of the cube.", "A cube has 6 faces."]),
      ),
    ],
  },
  "unit-7/lesson-7-3": {
    we: polyFig("rect", { label: "rectangle", caption: "A rectangle has 4 sides" }),
    qs: [
      q(
        "The picture shows a rectangle. How many sides and how many corners does it have?",
        polyFig("rect", { caption: "A rectangle" }),
        numParts([["Sides", 4], ["Corners", 4]]),
        MS("A rectangle has 4 sides and 4 corners.", ["Count the sides: 4.", "Count the corners: 4."]),
        "foundation",
      ),
      q(
        "The picture shows a triangle. How many sides does it have?",
        polyFig("tri", { caption: "A triangle" }),
        num("Sides", 3),
        MS("A triangle has 3 sides and 3 corners.", ["Count the sides of the triangle: 3.", "'Tri' means three."]),
      ),
    ],
  },
  "unit-7/lesson-7-4": {
    we: splitSquareFig({ caption: "A square made from two triangles" }),
    qs: [
      q(
        "The picture shows a square split into two triangles. How many triangles are there?",
        splitSquareFig(),
        num("Triangles", 2),
        MS("The dashed line splits the square into 2 triangles.", ["Look at the dashed line.", "It makes 2 triangles."]),
        "foundation",
      ),
      q(
        "The picture shows two triangles joined together. What shape do they make?",
        polyFig("sq", { label: "made from two triangles", caption: "Two triangles can make a square" }),
        mcq([["a", "A square"], ["b", "A circle"], ["c", "A triangle"], ["d", "A rectangle only"]], "a"),
        MS("Two matching triangles joined along their longest sides make a square.", ["The two triangles fit together to make a 4-sided shape.", "The shape shown is a square."]),
      ),
    ],
  },
  "unit-7/lesson-7-5": {
    we: shapeMix(["sq", "tri", "circle"], { caption: "Review shapes" }),
    qs: [
      q(
        "The picture shows a 3-D shape. What is its name?",
        solidFig("cone", { caption: "A cone" }),
        mcq([["a", "Cone"], ["b", "Sphere"], ["c", "Cube"], ["d", "Cylinder"]], "a"),
        MS("A shape with a round base and a point on top is a cone.", ["Look for the pointy top and round base.", "That is a cone."]),
        "foundation",
      ),
      q(
        "The picture shows different shapes. How many shapes have 4 sides?",
        shapeMix(["tri", "sq", "rect", "circle", "sq"]),
        num("With 4 sides", 3),
        MS("Two squares and one rectangle have 4 sides: 3 shapes.", ["Find the 4-sided shapes: sq, rect, sq.", "That is 3 shapes."]),
      ),
    ],
  },

  // ---------------- Unit 8: Integrated Review ----------------
  "unit-8/lesson-8-1": {
    we: objScene([{ n: 7, fill: C.red, label: "A" }, { n: 5, fill: C.blue, label: "B" }], { caption: "7 and 5" }),
    qs: [
      q(
        "The picture shows two groups of counters. Which group has more, and by how many?",
        objScene([{ n: 8, fill: C.green }, { n: 6, fill: C.yellow }]),
        num("More by", 2),
        MS("8 - 6 = 2, so the first group has 2 more.", ["Count each group: 8 and 6.", "8 - 6 = 2."]),
      ),
      q(
        "The number line skips a number. What number is missing?",
        numFig({ min: 20, max: 30, step: 2, skip: [26], points: [{ v: 26, label: "?" }] }),
        num("Missing number", 26),
        MS("Count by twos: 20, 22, 24, ?, 28, 30 — the missing number is 26.", ["Read the line: 20, 22, 24, ?, 28, 30.", "Two more than 24 is 26."]),
      ),
    ],
  },
  "unit-8/lesson-8-2": {
    we: objScene([{ n: 9, fill: C.red }, { n: 7, fill: C.blue }], { caption: "9 + 7 and 16 - 9" }),
    qs: [
      q(
        "The frog jumps forward on the number line. How many did it jump?",
        numFig({ min: 8, max: 18, ticks: false, points: [{ v: 8, label: "8" }, { v: 16, label: "16" }], jumps: [{ from: 8, to: 16 }] }),
        num("Jumped", 8),
        MS("From 8 to 16 is 8 jumps: 9, 10, 11, 12, 13, 14, 15, 16.", ["Count on from 8 to 16.", "8 + 8 = 16, so the jump is 8."]),
      ),
      q(
        "The bar shows counters split into two parts. How many are there in all?",
        barSeg(16, [{ n: 9, label: "had", fill: C.purple }, { n: 7, label: "got", fill: C.teal }], { unit: 24, caption: "9 + 7" }),
        num("In all", 16),
        MS("9 + 7 = 16 counters in all.", ["Add the two parts: 9 + 7.", "9 + 7 = 16."]),
      ),
    ],
  },
  "unit-8/lesson-8-3": {
    we: pvFig(1, 6, { caption: "16 = 10 + 6" }),
    qs: [
      q(
        "The picture shows base-ten blocks. What number is shown?",
        pvFig(1, 3, { caption: "tens and ones" }),
        num("Number", 13),
        MS("1 ten and 3 ones make 13.", ["1 ten = 10, plus 3 ones.", "10 + 3 = 13."]),
        "foundation",
      ),
      q(
        "The picture shows base-ten blocks. How many ones are there?",
        pvFig(1, 5, { caption: "tens and ones" }),
        num("Ones", 5),
        MS("Count the single counters: there are 5 ones.", ["The ten is the bundle.", "Count the loose counters: 5."]),
      ),
    ],
  },
  "unit-8/lesson-8-4": {
    we: shapeMix(["tri", "sq", "circle"], { caption: "Review shapes" }),
    qs: [
      q(
        "The picture shows two ribbons measured in paper clips. How many clips longer is ribbon A?",
        barCompare([{ label: "A", len: 9, fill: C.red }, { label: "B", len: 6, fill: C.blue }], { caption: "Ribbon lengths" }),
        num("Longer by", 3, "clips"),
        MS("9 - 6 = 3, so ribbon A is 3 clips longer.", ["Read the lengths: 9 and 6.", "9 - 6 = 3."]),
      ),
      q(
        "The picture shows different shapes. How many shapes have 3 sides?",
        shapeMix(["tri", "sq", "tri", "circle", "tri"]),
        num("With 3 sides", 3),
        MS("Three triangles each have 3 sides.", ["Find the triangles.", "There are 3 triangles."]),
      ),
    ],
  },
  "unit-8/lesson-8-5": {
    we: tableFig("Class survey", ["Shape", "How many"], [["Triangle", "3"], ["Square", "2"], ["Circle", "4"], ["All", "9"]], { strongRows: [3], caption: "Shapes in the class" }),
    qs: [
      q(
        "The picture shows counters. How many counters are there in all?",
        objScene([{ n: 8, fill: C.red }, { n: 5, fill: C.blue }]),
        num("In all", 13),
        MS("Count all the counters: 8 + 5 = 13.", ["Count each group: 8 and 5.", "8 + 5 = 13."]),
        "foundation",
      ),
      q(
        "The table shows shapes counted in class. How many more circles than squares are there?",
        tableFig("Class survey", ["Shape", "How many"], [["Triangle", "3"], ["Square", "2"], ["Circle", "4"]]),
        num("More", 2),
        MS("4 - 2 = 2, so there are 2 more circles than squares.", ["Find the two numbers: 4 and 2.", "4 - 2 = 2."]),
      ),
    ],
  },
};
