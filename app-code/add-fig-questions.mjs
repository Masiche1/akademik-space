// Temporary script: appends one figure-based question to each exam-practice
// lesson (lesson-N-xM.ts) in edx-primary-maths-y5 / edx-primary-maths-y6.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("src/content/courses");

// ---------- helpers to emit question objects (8-space base indent) ----------
const ind = (n, s) => " ".repeat(n) + s;

function tableFig(title, columns, rows) {
  return `figure: {\n${ind(12, `kind: "table",`)}\n${ind(12, `panels: [`)}\n${ind(14, `{`)}\n${ind(16, `title: ${JSON.stringify(title)},`)}\n${ind(16, `columns: [${columns.map((c) => JSON.stringify(c)).join(", ")}],`)}\n${ind(16, `rows: [`)}\n${rows.map((r) => ind(18, `[${r.map((c) => JSON.stringify(c)).join(", ")}]`)).join(",\n")}\n${ind(16, `],`)}\n${ind(14, `},`)}\n${ind(12, `],`)}\n${ind(10, `},`)}\n${ind(8, `},`)}`;
}

function mcqResponse(choices, correctId) {
  return `response: {\n${ind(12, `type: "mcq",`)}\n${ind(12, `choices: [`)}\n${choices.map((c) => ind(14, `{ id: ${JSON.stringify(c.id)}, text: ${JSON.stringify(c.text)} }`)).join(",\n")}\n${ind(12, `],`)}\n${ind(12, `correctChoiceId: ${JSON.stringify(correctId)},`)}\n${ind(10, `},`)}`;
}

function numericResponse(parts) {
  return `response: {\n${ind(12, `type: "numeric",`)}\n${ind(12, `parts: [`)}\n${parts.map((p) => ind(14, `{ label: ${JSON.stringify(p.label)}, answer: ${p.answer}${p.unit ? `, unit: ${JSON.stringify(p.unit)}` : ""}${p.tolerance !== undefined ? `, tolerance: ${p.tolerance}` : ""} }`)).join(",\n")}\n${ind(12, `],`)}\n${ind(10, `},`)}`;
}

function markscheme(principles, steps, finalAnswer, commonErrors) {
  const lines = [ind(10, `markscheme: {`), ind(12, `principles: [`),
    ...principles.map((p) => ind(14, `{ kind: ${JSON.stringify(p.kind)}, name: ${JSON.stringify(p.name)}, statement: ${JSON.stringify(p.statement)} },`)),
    ind(12, `],`), ind(12, `steps: [`),
    ...steps.map((s) => ind(14, `{ reasoning: ${JSON.stringify(s.reasoning)}${s.working ? `, working: ${JSON.stringify(s.working)}` : ""}, marks: ${s.marks}, markCode: ${JSON.stringify(s.markCode)} },`)),
    ind(12, `],`),
    ind(12, `finalAnswer: ${JSON.stringify(finalAnswer)},`),
  ];
  if (commonErrors) lines.push(ind(12, `commonErrors: [${commonErrors.map((e) => JSON.stringify(e)).join(", ")}],`));
  lines.push(ind(10, `},`));
  return lines.join("\n");
}

function question(id, difficulty, totalMarks, stem, figure, response, ms) {
  return [
    ind(8, `{`),
    ind(10, `id: ${JSON.stringify(id)},`),
    ind(10, `difficulty: ${JSON.stringify(difficulty)},`),
    ind(10, `totalMarks: ${totalMarks},`),
    ind(10, `stem: ${JSON.stringify(stem)},`),
    figure,
    response,
    ms,
    ind(8, `},`),
  ].join("\n");
}

// ---------- per-unit question templates ----------
// Each returns {stem, figure, response, markscheme, difficulty, totalMarks}
const T = {
  "5-1-a": () => ({
    difficulty: "core", totalMarks: 1,
    stem: "The table shows four calculations. One answer is wrong. Which calculation is incorrect?",
    figure: tableFig("Calculations", ["Calculation", "Answer"], [
      ["$348 + 275$", "623"],
      ["$512 - 189$", "333"],
      ["$36 \\times 14$", "504"],
      ["$846 \\div 6$", "141"],
    ]),
    response: mcqResponse([
      { id: "a", text: "$348 + 275$" },
      { id: "b", text: "$512 - 189$" },
      { id: "c", text: "$36 \\times 14$" },
      { id: "d", text: "$846 \\div 6$" },
    ], "b"),
    markscheme: markscheme(
      [{ kind: "method", name: "Checking calculations", statement: "Check each answer by reversing the operation." }],
      [
        { reasoning: "348 + 275 = 623 ✓; 36 × 14 = 504 ✓; 846 ÷ 6 = 141 ✓.", marks: 1, markCode: "M" },
        { reasoning: "512 − 189 = 323, not 333 — this answer is wrong.", marks: 1, markCode: "B" },
      ],
      "**(b)** $512 - 189$",
      ["Assuming the first row is wrong without checking all rows."],
    ),
  }),
  "5-1-b": () => ({
    difficulty: "foundation", totalMarks: 1,
    stem: "The table shows four numbers. Which number is the smallest?",
    figure: tableFig("Numbers", ["Number"], [["72 405"], ["27 450"], ["70 245"], ["72 045"]]),
    response: mcqResponse([
      { id: "a", text: "72 405" },
      { id: "b", text: "27 450" },
      { id: "c", text: "70 245" },
      { id: "d", text: "72 045" },
    ], "b"),
    markscheme: markscheme(
      [{ kind: "principle", name: "Comparing numbers", statement: "Compare from the highest place value." }],
      [
        { reasoning: "27 450 has 2 ten-thousands, fewer than the others which all have 7 ten-thousands.", marks: 1, markCode: "B" },
      ],
      "**(b)** 27 450",
      ["Comparing the last digits instead of the highest place."],
    ),
  }),
  "5-2-a": () => ({
    difficulty: "core", totalMarks: 1,
    stem: "The table shows equivalent fractions, decimals and percentages. One row contains a mistake. Which row is incorrect?",
    figure: tableFig("Equivalent values", ["Fraction", "Decimal", "Percentage"], [
      ["$\\frac{1}{2}$", "0.5", "50%"],
      ["$\\frac{1}{4}$", "0.25", "25%"],
      ["$\\frac{3}{4}$", "0.75", "70%"],
      ["$\\frac{1}{5}$", "0.2", "20%"],
    ]),
    response: mcqResponse([
      { id: "a", text: "$\\frac{1}{2}$ row" },
      { id: "b", text: "$\\frac{1}{4}$ row" },
      { id: "c", text: "$\\frac{3}{4}$ row" },
      { id: "d", text: "$\\frac{1}{5}$ row" },
    ], "c"),
    markscheme: markscheme(
      [{ kind: "principle", name: "Equivalent values", statement: "$\\frac{3}{4} = 0.75 = 75\\%$, not 70%.$" }],
      [
        { reasoning: "Check each row: 1/2 = 0.5 = 50% ✓, 1/4 = 0.25 = 25% ✓, 1/5 = 0.2 = 20% ✓.", marks: 1, markCode: "M" },
        { reasoning: "3/4 = 0.75 = 75%, so the 70% in that row is wrong.", marks: 1, markCode: "B" },
      ],
      "**(c)** The $\\frac{3}{4}$ row",
      ["Thinking 0.75 = 70% — confusing decimal places with tens."],
    ),
  }),
  "5-2-b": () => ({
    difficulty: "foundation", totalMarks: 1,
    stem: "The table shows values of fractions of 80. What is three quarters of 80?",
    figure: tableFig("Fractions of 80", ["Fraction of 80", "Value"], [
      ["$\\frac{1}{2}$", "40"],
      ["$\\frac{1}{4}$", "20"],
      ["$\\frac{3}{4}$", "60"],
      ["$\\frac{1}{10}$", "8"],
    ]),
    response: numericResponse([{ label: "Answer", answer: 60, unit: "" }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Fractions of amounts", statement: "Find the fraction row in the table and read off the value." }],
      [
        { reasoning: "Three quarters of 80 is in the third row of the table.", marks: 1, markCode: "B" },
      ],
      "60",
      ["Dividing 80 by 4 and forgetting to multiply by 3."],
    ),
  }),
  "5-3-a": () => ({
    difficulty: "core", totalMarks: 2,
    stem: "The table shows the lengths of five pencils. What is the difference between the longest and the shortest pencil?",
    figure: tableFig("Pencil lengths (cm)", ["Pencil", "Length (cm)"], [
      ["A", "14.2"], ["B", "13.8"], ["C", "14.0"], ["D", "15.1"], ["E", "13.9"],
    ]),
    response: numericResponse([{ label: "Difference", answer: 1.3, tolerance: 0.001, unit: "cm" }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Range", statement: "Difference = longest − shortest = 15.1 − 13.8." }],
      [
        { reasoning: "Identify the longest (15.1 cm, pencil D) and shortest (13.8 cm, pencil B).", marks: 1, markCode: "M" },
        { reasoning: "15.1 − 13.8 = 1.3 cm.", working: "15.1 - 13.8 = 1.3", marks: 1, markCode: "A" },
      ],
      "1.3 cm",
      ["Subtracting 15.1 − 13.9 (second shortest) instead of the shortest."],
    ),
  }),
  "5-3-b": () => ({
    difficulty: "core", totalMarks: 1,
    stem: "The table shows the perimeter of three rectangles. Which two rectangles have the same perimeter?",
    figure: tableFig("Rectangles", ["Rectangle", "Length (cm)", "Width (cm)", "Perimeter (cm)"], [
      ["A", "8", "3", "22"],
      ["B", "6", "4", "20"],
      ["C", "9", "2", "22"],
    ]),
    response: mcqResponse([
      { id: "a", text: "A and B" },
      { id: "b", text: "A and C" },
      { id: "c", text: "B and C" },
      { id: "d", text: "None of them" },
    ], "b"),
    markscheme: markscheme(
      [{ kind: "principle", name: "Perimeter", statement: "Read the perimeter column: A = 22 cm, B = 20 cm, C = 22 cm." }],
      [
        { reasoning: "Rectangles A and C both have perimeter 22 cm.", marks: 1, markCode: "B" },
      ],
      "**(b)** A and C",
      ["Comparing areas instead of reading the perimeter column."],
    ),
  }),
  "5-4-a": () => ({
    difficulty: "core", totalMarks: 2,
    stem: "The table shows values of y for different values of x. What is the value of y when x = 5?",
    figure: tableFig("y values", ["x", "y"], [["1", "2"], ["2", "5"], ["3", "8"], ["4", "11"]]),
    response: numericResponse([{ label: "y", answer: 14 }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Number sequences", statement: "y increases by 3 each time x increases by 1, so y = 3x − 1." }],
      [
        { reasoning: "Find the rule: 2, 5, 8, 11 is +3 each step, so y = 3x − 1.", marks: 1, markCode: "M" },
        { reasoning: "When x = 5: y = 3 × 5 − 1 = 14.", working: "y = 3(5) - 1 = 14", marks: 1, markCode: "A" },
      ],
      "14",
      ["Adding 3 to 11 without checking it matches x = 5 (gives 14 by luck but wrong reasoning for x = 6)."],
    ),
  }),
  "5-4-b": () => ({
    difficulty: "challenge", totalMarks: 2,
    stem: "The table shows the number of tiles in square patterns. How many tiles are there in pattern number 6?",
    figure: tableFig("Square patterns", ["Pattern number", "Number of tiles"], [
      ["1", "4"], ["2", "7"], ["3", "10"], ["4", "13"],
    ]),
    response: numericResponse([{ label: "Tiles", answer: 19 }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Linear sequences", statement: "The number of tiles increases by 3 each pattern: 4, 7, 10, 13, ..." }],
      [
        { reasoning: "Each pattern adds 3 tiles: pattern n has 3n + 1 tiles.", marks: 1, markCode: "M" },
        { reasoning: "Pattern 6: 3 × 6 + 1 = 19 tiles.", working: "3 × 6 + 1 = 19", marks: 1, markCode: "A" },
      ],
      "19",
      ["Adding 3 five times from 13 (landing on 28) instead of continuing the pattern correctly."],
    ),
  }),
  "5-5-a": () => ({
    difficulty: "core", totalMarks: 1,
    stem: "The table shows squares and cubes of numbers. What is the cube of the number whose square is 25?",
    figure: tableFig("Squares and cubes", ["Number", "Square", "Cube"], [
      ["2", "4", "8"], ["3", "9", "27"], ["4", "16", "64"], ["5", "25", "125"],
    ]),
    response: numericResponse([{ label: "Answer", answer: 125 }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Powers", statement: "Find the row where square = 25, then read the cube." }],
      [
        { reasoning: "The number whose square is 25 is 5 (row 4). Its cube is 125.", marks: 1, markCode: "B" },
      ],
      "125",
      ["Answering 25 (the square) or 5 (the number itself)."],
    ),
  }),
  "5-5-b": () => ({
    difficulty: "foundation", totalMarks: 1,
    stem: "The table shows powers of 2. What is $2^7$?",
    figure: tableFig("Powers of 2", ["Power", "Value"], [
      ["$2^1$", "2"], ["$2^2$", "4"], ["$2^3$", "8"], ["$2^4$", "16"],
      ["$2^5$", "32"], ["$2^6$", "64"], ["$2^7$", "128"], ["$2^8$", "256"],
      ["$2^9$", "512"], ["$2^{10}$", "1024"],
    ]),
    response: numericResponse([{ label: "Answer", answer: 128 }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Index notation", statement: "$2^7$ means 2 multiplied by itself 7 times = 128." }],
      [
        { reasoning: "Read the value of $2^7$ from the table: 128.", marks: 1, markCode: "B" },
      ],
      "128",
      ["Answering 14 (adding 2 seven times) — confusion between powers and multiplication."],
    ),
  }),
  "5-6-a": () => ({
    difficulty: "core", totalMarks: 2,
    stem: "The table shows a recipe for 4 people. How much flour is needed to make the recipe for 6 people?",
    figure: tableFig("Recipe for 4 people", ["Ingredient", "Amount"], [
      ["Flour", "300 g"], ["Sugar", "200 g"], ["Butter", "150 g"], ["Eggs", "4"],
    ]),
    response: numericResponse([{ label: "Flour", answer: 450, unit: "g" }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Proportion", statement: "Scale factor = 6 ÷ 4 = 1.5; flour = 300 × 1.5." }],
      [
        { reasoning: "Going from 4 to 6 people is a scale factor of 6/4 = 1.5.", marks: 1, markCode: "M" },
        { reasoning: "Flour needed: 300 × 1.5 = 450 g.", working: "300 × 1.5 = 450", marks: 1, markCode: "A" },
      ],
      "450 g",
      ["Adding 2 people worth (150 g) instead of scaling by 1.5."],
    ),
  }),
  "5-6-b": () => ({
    difficulty: "challenge", totalMarks: 1,
    stem: "The table shows red and blue counters in three bags. Which bag has red and blue counters in the ratio 2 : 3?",
    figure: tableFig("Counters", ["Bag", "Red counters", "Blue counters"], [
      ["A", "12", "18"], ["B", "9", "12"], ["C", "15", "25"],
    ]),
    response: mcqResponse([
      { id: "a", text: "Bag A" },
      { id: "b", text: "Bag B" },
      { id: "c", text: "Bag C" },
      { id: "d", text: "None of them" },
    ], "a"),
    markscheme: markscheme(
      [{ kind: "principle", name: "Ratio", statement: "Simplify each ratio: A = 12:18 = 2:3; B = 9:12 = 3:4; C = 15:25 = 3:5." }],
      [
        { reasoning: "Bag A simplifies to 2:3 (divide by 6); B is 3:4 and C is 3:5.", marks: 1, markCode: "B" },
      ],
      "**(a)** Bag A",
      ["Comparing 12:18 directly without simplifying."],
    ),
  }),
  "6-1-a": () => ({
    difficulty: "core", totalMarks: 1,
    stem: "The table shows the values of four expressions. One answer is wrong. Which expression has the incorrect answer?",
    figure: tableFig("Expressions", ["Expression", "Value"], [
      ["$6 + 3 \\times 4$", "18"],
      ["$20 - 2 \\times 5$", "10"],
      ["$8 + 12 \\div 3$", "12"],
      ["$5 \\times (7 - 3)$", "15"],
    ]),
    response: mcqResponse([
      { id: "a", text: "$6 + 3 \\times 4$" },
      { id: "b", text: "$20 - 2 \\times 5$" },
      { id: "c", text: "$8 + 12 \\div 3$" },
      { id: "d", text: "$5 \\times (7 - 3)$" },
    ], "d"),
    markscheme: markscheme(
      [{ kind: "principle", name: "BIDMAS", statement: "Brackets first, then multiplication/division, then addition/subtraction." }],
      [
        { reasoning: "6 + 12 = 18 ✓; 20 − 10 = 10 ✓; 8 + 4 = 12 ✓.", marks: 1, markCode: "M" },
        { reasoning: "5 × (7 − 3) = 5 × 4 = 20, not 15 — this answer is wrong.", marks: 1, markCode: "B" },
      ],
      "**(d)** $5 \\times (7 - 3)$",
      ["Computing 7 − 3 = 4 then 5 × 4 = 20 but not noticing the table says 15."],
    ),
  }),
  "6-1-b": () => ({
    difficulty: "core", totalMarks: 1,
    stem: "The table shows four numbers and their ten-thousands digits. In which number is the ten-thousands digit equal to 7?",
    figure: tableFig("Numbers", ["Number", "Ten-thousands digit"], [
      ["486 215", "8"], ["502 736", "0"], ["319 804", "1"], ["675 042", "7"],
    ]),
    response: mcqResponse([
      { id: "a", text: "486 215" },
      { id: "b", text: "502 736" },
      { id: "c", text: "319 804" },
      { id: "d", text: "675 042" },
    ], "d"),
    markscheme: markscheme(
      [{ kind: "principle", name: "Place value", statement: "The ten-thousands digit is the 5th digit from the right." }],
      [
        { reasoning: "Only 675 042 has 7 in the ten-thousands column of the table.", marks: 1, markCode: "B" },
      ],
      "**(d)** 675 042",
      ["Picking 486 215 because it contains a 7 — but that 7 is not in the number at all; check place columns."],
    ),
  }),
  "6-2-a": () => ({
    difficulty: "core", totalMarks: 2,
    stem: "The table shows percentages of £80. What is $\\frac{3}{5}$ of £80?",
    figure: tableFig("Percentages of £80", ["Percentage of £80", "Value"], [
      ["10%", "£8"], ["25%", "£20"], ["50%", "£40"], ["60%", "£48"], ["75%", "£60"],
    ]),
    response: numericResponse([{ label: "Answer", answer: 48, unit: "£" }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Percentages", statement: "$\\frac{3}{5} = 60\\%$; read the 60% row of the table." }],
      [
        { reasoning: "Convert the fraction to a percentage: 3/5 = 60%.", marks: 1, markCode: "M" },
        { reasoning: "60% of £80 = £48 (from the table).", marks: 1, markCode: "A" },
      ],
      "£48",
      ["Computing 3/5 of 80 directly as 48 without checking the table, or reading the 50% row (£40)."],
    ),
  }),
  "6-2-b": () => ({
    difficulty: "core", totalMarks: 2,
    stem: "The table shows distances on a map and the real distances they represent. A town is 5 cm from the city on the map. What is the real distance?",
    figure: tableFig("Map scale", ["Map distance (cm)", "Real distance (km)"], [
      ["1", "4"], ["2", "8"], ["3", "12"], ["4", "16"],
    ]),
    response: numericResponse([{ label: "Distance", answer: 20, unit: "km" }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Scale", statement: "Real distance = map distance × 4 km per cm." }],
      [
        { reasoning: "From the table, each cm on the map represents 4 km.", marks: 1, markCode: "M" },
        { reasoning: "5 cm × 4 km = 20 km.", working: "5 × 4 = 20", marks: 1, markCode: "A" },
      ],
      "20 km",
      ["Multiplying 5 × 5 (using the map distance as the scale) — the scale is 4 km per cm."],
    ),
  }),
  "6-3-a": () => ({
    difficulty: "core", totalMarks: 2,
    stem: "The table shows the heights of five plants. What is the mean height?",
    figure: tableFig("Plant heights (cm)", ["Plant", "Height (cm)"], [
      ["A", "12"], ["B", "18"], ["C", "9"], ["D", "15"], ["E", "21"],
    ]),
    response: numericResponse([{ label: "Mean", answer: 15, unit: "cm" }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Mean", statement: "Mean = total ÷ number of values = 75 ÷ 5." }],
      [
        { reasoning: "Add the heights: 12 + 18 + 9 + 15 + 21 = 75.", marks: 1, markCode: "M" },
        { reasoning: "75 ÷ 5 = 15 cm.", working: "75 ÷ 5 = 15", marks: 1, markCode: "A" },
      ],
      "15 cm",
      ["Dividing by 4 or forgetting to add all five heights."],
    ),
  }),
  "6-3-b": () => ({
    difficulty: "foundation", totalMarks: 1,
    stem: "The table shows journey times for six trips. What is the range of the journey times?",
    figure: tableFig("Journey times (minutes)", ["Trip", "Time (minutes)"], [
      ["1", "25"], ["2", "40"], ["3", "35"], ["4", "30"], ["5", "45"], ["6", "50"],
    ]),
    response: numericResponse([{ label: "Range", answer: 25, unit: "minutes" }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Range", statement: "Range = largest − smallest = 50 − 25." }],
      [
        { reasoning: "Largest = 50, smallest = 25; range = 50 − 25 = 25 minutes.", marks: 1, markCode: "B" },
      ],
      "25 minutes",
      ["Answering 50 (the largest value) instead of the difference."],
    ),
  }),
  "6-4-a": () => ({
    difficulty: "challenge", totalMarks: 1,
    stem: "The table shows the factors of four numbers. Which number has exactly 8 factors?",
    figure: tableFig("Factors", ["Number", "Factors"], [
      ["16", "1, 2, 4, 8, 16"],
      ["20", "1, 2, 4, 5, 10, 20"],
      ["24", "1, 2, 3, 4, 6, 8, 12, 24"],
      ["36", "1, 2, 3, 4, 6, 9, 12, 18, 36"],
    ]),
    response: mcqResponse([
      { id: "a", text: "16" },
      { id: "b", text: "20" },
      { id: "c", text: "24" },
      { id: "d", text: "36" },
    ], "c"),
    markscheme: markscheme(
      [{ kind: "principle", name: "Factors", statement: "Count the factors listed for each number." }],
      [
        { reasoning: "16 has 5 factors, 20 has 6, 24 has 8, 36 has 9.", marks: 1, markCode: "B" },
      ],
      "**(c)** 24",
      ["Counting 1 and the number itself incorrectly, or miscounting the list."],
    ),
  }),
  "6-4-b": () => ({
    difficulty: "core", totalMarks: 2,
    stem: "The table shows values of y for different values of x. What is the value of y when x = 10?",
    figure: tableFig("y values", ["x", "y"], [["1", "5"], ["2", "7"], ["3", "9"], ["4", "11"]]),
    response: numericResponse([{ label: "y", answer: 23 }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Linear rule", statement: "y increases by 2 when x increases by 1, so y = 2x + 3." }],
      [
        { reasoning: "Find the rule from the table: y = 2x + 3.", marks: 1, markCode: "M" },
        { reasoning: "When x = 10: y = 2 × 10 + 3 = 23.", working: "y = 2(10) + 3 = 23", marks: 1, markCode: "A" },
      ],
      "23",
      ["Answering 20 or 13 — using the wrong rule or stopping at 2x."],
    ),
  }),
  "6-5-a": () => ({
    difficulty: "core", totalMarks: 1,
    stem: "The table shows whether each number is prime and whether it is a square number. How many of the numbers in the table are prime?",
    figure: tableFig("Number properties", ["Number", "Prime?", "Square number?"], [
      ["2", "Yes", "No"], ["3", "Yes", "No"], ["4", "No", "Yes"],
      ["5", "Yes", "No"], ["9", "No", "Yes"],
    ]),
    response: numericResponse([{ label: "Prime numbers", answer: 3 }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Prime numbers", statement: "Count the rows where the Prime column says Yes." }],
      [
        { reasoning: "2, 3 and 5 are prime — that is 3 prime numbers.", marks: 1, markCode: "B" },
      ],
      "3",
      ["Counting 4 and 9 because they are square numbers, not noticing the Prime column."],
    ),
  }),
  "6-5-b": () => ({
    difficulty: "core", totalMarks: 1,
    stem: "The table shows the values of four expressions. One answer is wrong. Which expression has the incorrect answer?",
    figure: tableFig("Expressions", ["Expression", "Value"], [
      ["$4 + 6 \\div 2$", "5"],
      ["$3 \\times (5 + 2)$", "21"],
      ["$18 - 3 \\times 4$", "6"],
      ["$2 + 3 \\times 3$", "11"],
    ]),
    response: mcqResponse([
      { id: "a", text: "$4 + 6 \\div 2$" },
      { id: "b", text: "$3 \\times (5 + 2)$" },
      { id: "c", text: "$18 - 3 \\times 4$" },
      { id: "d", text: "$2 + 3 \\times 3$" },
    ], "a"),
    markscheme: markscheme(
      [{ kind: "principle", name: "BIDMAS", statement: "Division before addition: $4 + 6 \\div 2 = 4 + 3 = 7.$" }],
      [
        { reasoning: "3 × 7 = 21 ✓; 18 − 12 = 6 ✓; 2 + 9 = 11 ✓.", marks: 1, markCode: "M" },
        { reasoning: "$4 + 6 \\div 2 = 7$, not 5 — the table value is wrong.", marks: 1, markCode: "B" },
      ],
      "**(a)** $4 + 6 \\div 2$",
      ["Computing (4 + 6) ÷ 2 = 5 and thinking the answer is right — brackets are not there."],
    ),
  }),
  "6-6-a": () => ({
    difficulty: "core", totalMarks: 2,
    stem: "The table shows amounts shared in different ratios. £120 is shared between two people in the ratio 1 : 3. What is the larger share?",
    figure: tableFig("Sharing amounts", ["Total", "Ratio", "Smaller share", "Larger share"], [
      ["£60", "1 : 2", "£20", "£40"],
      ["£90", "2 : 3", "£36", "£54"],
      ["£100", "1 : 4", "£20", "£80"],
      ["£80", "3 : 5", "£30", "£50"],
    ]),
    response: numericResponse([{ label: "Larger share", answer: 90, unit: "£" }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Sharing in a ratio", statement: "Total parts = 1 + 3 = 4; larger share = 3/4 of £120." }],
      [
        { reasoning: "Ratio 1:3 has 4 parts in total; one part = £120 ÷ 4 = £30.", marks: 1, markCode: "M" },
        { reasoning: "Larger share = 3 × £30 = £90.", working: "3 × 30 = 90", marks: 1, markCode: "A" },
      ],
      "£90",
      ["Answering £30 (one part) or £60 (half of £120)."],
    ),
  }),
  "6-6-b": () => ({
    difficulty: "foundation", totalMarks: 1,
    stem: "The table shows the first four terms of a number sequence. What is the 10th term?",
    figure: tableFig("Number sequence", ["Term number", "Value"], [
      ["1st", "5"], ["2nd", "9"], ["3rd", "13"], ["4th", "17"],
    ]),
    response: numericResponse([{ label: "10th term", answer: 41 }]),
    markscheme: markscheme(
      [{ kind: "principle", name: "Linear sequences", statement: "The sequence increases by 4 each term: 5, 9, 13, 17, ..." }],
      [
        { reasoning: "Each term is 4 more than the previous: term n = 4n + 1.", marks: 1, markCode: "M" },
        { reasoning: "10th term = 4 × 10 + 1 = 41.", working: "4 × 10 + 1 = 41", marks: 1, markCode: "A" },
      ],
      "41",
      ["Adding 4 ten times to 5 incorrectly, or using 4 × 10 = 40 without +1."],
    ),
  }),
};

const UNIT_KEYS = {
  "edx-primary-maths-y5": {
    1: ["5-1-a", "5-1-b"], 2: ["5-2-a", "5-2-b"], 3: ["5-3-a", "5-3-b"],
    4: ["5-4-a", "5-4-b"], 5: ["5-5-a", "5-5-b"], 6: ["5-6-a", "5-6-b"],
  },
  "edx-primary-maths-y6": {
    1: ["6-1-a", "6-1-b"], 2: ["6-2-a", "6-2-b"], 3: ["6-3-a", "6-3-b"],
    4: ["6-4-a", "6-4-b"], 5: ["6-5-a", "6-5-b"], 6: ["6-6-a", "6-6-b"],
  },
};

let done = 0;
const skipped = [];
for (const [course, units] of Object.entries(UNIT_KEYS)) {
  for (const [unitStr, keys] of Object.entries(units)) {
    const unit = Number(unitStr);
    const dir = path.join(ROOT, course, `unit-${unit}`);
    for (let x = 1; x <= 5; x++) {
      const file = path.join(dir, `lesson-${unit}-x${x}.ts`);
      if (!fs.existsSync(file)) { skipped.push(file + " (missing)"); continue; }
      let src = fs.readFileSync(file, "utf8");
      if (src.includes('kind: "table"') || src.includes('kind: "graph"')) { skipped.push(file + " (already has figure)"); continue; }
      // max existing question number
      const re = new RegExp(`-x${x}-q(\\d+)`, "g");
      let max = 0, m;
      while ((m = re.exec(src))) max = Math.max(max, Number(m[1]));
      const qnum = max + 1;
      const idMatch = src.match(new RegExp(`id: "(edpm\\d-u${unit}-x${x}-)[^"]*"`));
      const prefix = idMatch ? idMatch[1] : `edpm${course.endsWith("y5") ? "5" : "6"}-u${unit}-x${x}-`;
      const key = keys[(x - 1) % 2];
      const spec = T[key]();
      const id = `${prefix}q${qnum}`;
      const qText = question(id, spec.difficulty, spec.totalMarks, spec.stem, spec.figure, spec.response, spec.markscheme);
      // insert before the final questions-array close: pattern "\n<ws>],\n<ws>},\n<ws>],\n};"
      const tail = /\n( +)\],\n( +)\},\n( +)\],\n\};\s*$/;
      const mt = src.match(tail);
      if (!mt) { skipped.push(file + " (tail not found)"); continue; }
      const insertAt = src.length - mt[0].length;
      src = src.slice(0, insertAt) + "\n" + qText + src.slice(insertAt);
      fs.writeFileSync(file, src);
      done++;
      console.log("updated", path.relative(ROOT, file), "->", id);
    }
  }
}
console.log("done:", done);
if (skipped.length) console.log("skipped:", skipped);
