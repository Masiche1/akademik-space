import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "m8-u6-lesson-6-1",
  code: "6-1",
  title: "Integer Exponents and Scientific Notation",
  goal: "I CAN apply exponent rules, convert between standard and scientific notation, and perform operations with scientific notation.",
  standards: ["8.EE.A.1", "8.EE.A.3", "8.EE.A.4"],
  vocabulary: [
    {
      term: "Exponent",
      definition:
        "The number that indicates how many times a base is used as a factor.",
    },
    { term: "Base", definition: "The number being raised to a power." },
    {
      term: "Scientific notation",
      definition:
        "A way of writing very large or very small numbers as $a \\times 10^n$ where $1 \\leq |a| < 10$.",
    },
    {
      term: "Order of magnitude",
      definition: "The power of 10 in scientific notation.",
    },
    {
      term: "Exponent rules",
      definition: "Laws governing operations on exponents.",
    },
    { term: "Standard form", definition: "Regular decimal notation." },
  ],
  concepts: [
    {
      id: "m8-u6-exponent-rules",
      title: "Exponent rules",
      skill:
        "Apply rules for multiplying, dividing, and raising powers with exponents.",
      lesson: {
        sections: [
          {
            heading: "Product and quotient rules",
            body: "When multiplying powers with the same base: add exponents. $2^3 \\times 2^4 = 2^{3+4} = 2^7$. When dividing: subtract exponents. $\\frac{5^6}{5^2} = 5^{6-2} = 5^4$.",
          },
          {
            heading: "Power of a power",
            body: "When raising a power to a power: multiply exponents. $(3^2)^4 = 3^{2 \\times 4} = 3^8$. For products: $(2x)^3 = 8x^3$.",
          },
          {
            heading: "Negative exponents",
            body: "$a^{-n} = \\frac{1}{a^n}$: $2^{-3} = \\frac{1}{8}$. For fractions: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.",
          },
        ],
        keyFormulas: [
          { name: "Product", statement: "$a^m \\times a^n = a^{m+n}$" },
          { name: "Quotient", statement: "$\\frac{a^m}{a^n} = a^{m-n}$" },
          { name: "Power", statement: "$(a^m)^n = a^{mn}$" },
          { name: "Negative", statement: "$a^{-n} = \\frac{1}{a^n}$" },
        ],
        workedExample: {
          problem: "Simplify $\\frac{(2^3)^2}{2^4}$.",
          solution: "$(2^3)^2 = 2^6$; $\\frac{2^6}{2^4} = 2^{6-4} = 2^2 = 4$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Apply the rules in turn",
                columns: ["Step", "Rule", "Result"],
                rows: [
                  ["$(2^3)^2$", "Multiply exponents", "$2^6$"],
                  ["$\\frac{2^6}{2^4}$", "Subtract exponents", "$2^2$"],
                  ["Value", "", "$4$"],
                ],
              },
            ],
            caption: "Power of a power first, then the quotient rule.",
          },
        },
      },
      questions: [
        {
          id: "m8-u6-exponent-rules-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is $2^3 \\times 2^4$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2^7$" },
              { id: "b", text: "$2^{12}$" },
              { id: "c", text: "$4^7$" },
              { id: "d", text: "$2^1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product rule",
                statement: "$a^m \\times a^n = a^{m+n}$",
              },
            ],
            steps: [
              {
                reasoning: "$2^3 \\times 2^4 = 2^{3+4} = 2^7$.",
                evidence: "2^7",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $2^7$",
            commonErrors: ["Multiplying exponents instead of adding."],
          },
        },
        {
          id: "m8-u6-exponent-rules-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Simplify $\\frac{5^8}{5^3}$.",
          response: {
            type: "numeric",
            parts: [{ label: "Exponent", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Quotient rule",
                statement: "$\\frac{a^m}{a^n} = a^{m-n}$",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{5^8}{5^3} = 5^{8-3} = 5^5$.",
                working: "5^5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State answer.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5^5$",
            commonErrors: ["Subtracting bases instead of exponents."],
          },
        },
        {
          id: "m8-u6-exponent-rules-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Simplify each expression.",
          parts: [
            { label: "a", prompt: "$(3^2)^4$", marks: 1 },
            { label: "b", prompt: "$2^{-3}$", marks: 1 },
            { label: "c", prompt: "$\\frac{x^7}{x^2}$", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power rule",
                statement: "$(a^m)^n = a^{mn}$",
              },
              {
                kind: "formula",
                name: "Negative exponent",
                statement: "$a^{-n} = \\frac{1}{a^n}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$(3^2)^4 = 3^{2 \\times 4} = 3^8$.",
                evidence: "3^8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$.",
                evidence: "1/8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$\\frac{x^7}{x^2} = x^{7-2} = x^5$.",
                evidence: "x^5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $3^8$ (b) $\\frac{1}{8}$ (c) $x^5$",
            commonErrors: [
              "In (b), thinking negative exponent makes negative result.",
            ],
          },
        },
        {
          id: "m8-u6-exponent-rules-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Simplify each expression.",
          parts: [
            { label: "a", prompt: "$4^3 \\times 4^2 \\div 4^4$", marks: 2 },
            { label: "b", prompt: "$(2^5)^3 \\div 2^7$", marks: 2 },
            { label: "c", prompt: "$\\frac{(3^4)^2}{3^6}$", marks: 2 },
            { label: "d", prompt: "$5^{-2} \\times 5^5$", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product rule",
                statement: "$a^m \\times a^n = a^{m+n}$",
              },
              {
                kind: "formula",
                name: "Quotient rule",
                statement: "$\\frac{a^m}{a^n} = a^{m-n}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$4^{3+2-4} = 4^1 = 4$.",
                evidence: "4",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$2^{15-7} = 2^8 = 256$.",
                evidence: "256",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$3^{8-6} = 3^2 = 9$.",
                evidence: "9",
                marks: 2,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$5^{-2+5} = 5^3 = 125$.",
                evidence: "125",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $4$ (b) $256$ (c) $9$ (d) $125$",
            commonErrors: ["In (d), mishandling negative exponents."],
          },
        },
        {
          id: "m8-u6-exponent-rules-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the exponent rules. Following the same rules, simplify $6^4 \\times 6^2 \\div 6^3$ and give its value.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Exponent rules",
                columns: ["Operation", "Rule"],
                rows: [
                  ["Product", "$a^m \\times a^n = a^{m+n}$"],
                  ["Quotient", "$\\frac{a^m}{a^n} = a^{m-n}$"],
                ],
              },
            ],
            caption: "Add exponents when multiplying, subtract when dividing.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 216 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Product and quotient rules",
                statement: "$a^m \\times a^n = a^{m+n}$; $\\frac{a^m}{a^n} = a^{m-n}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$6^{4+2-3} = 6^3 = 216$.",
                working: "6^3 = 216",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                working: "216",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$216$",
            commonErrors: [
              "Multiplying exponents: $6^{24}$ or similar.",
              "Forgetting to evaluate $6^3$.",
            ],
          },
        },
        {
          id: "m8-u6-exponent-rules-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The table shows four expressions and their claimed simplifications. Which row is WRONG?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Claimed simplifications",
                columns: ["Expression", "Claimed result"],
                rows: [
                  ["(a) $3^2 \\times 3^3$", "$3^5$"],
                  ["(b) $\\frac{2^8}{2^3}$", "$2^5$"],
                  ["(c) $(4^2)^3$", "$4^6$"],
                  ["(d) $5^{-1}$", "$-5$"],
                ],
              },
            ],
            caption: "Check each row against the exponent rules.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Row (a)" },
              { id: "b", text: "Row (b)" },
              { id: "c", text: "Row (c)" },
              { id: "d", text: "Row (d)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Negative exponent",
                statement: "$a^{-n} = \\frac{1}{a^n}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$5^{-1} = \\frac{1}{5}$, not $-5$. Rows (a), (b), (c) are correct.",
                working: "5^{-1} = 1/5",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Row (d)",
            commonErrors: [
              "Thinking a negative exponent makes a negative number.",
              "Checking only one row instead of all four.",
            ],
          },
        },
      ],
    },
    {
      id: "m8-u6-scientific-notation",
      title: "Scientific notation",
      skill:
        "Convert between standard and scientific notation and perform operations.",
      lesson: {
        sections: [
          {
            heading: "Converting to scientific notation",
            body: "To write $45,000$ in scientific notation: move decimal left until one nonzero digit before it: $4.5 \\times 10^4$. For small numbers: $0.00032 = 3.2 \\times 10^{-4}$.",
          },
          {
            heading: "Converting from scientific notation",
            body: "$3.7 \\times 10^5 = 370,000$; $2.1 \\times 10^{-3} = 0.0021$. Positive exponent → move decimal right; negative → move left.",
          },
          {
            heading: "Operations with scientific notation",
            body: "Multiply: $(2 \\times 10^3)(3 \\times 10^4) = 6 \\times 10^7$. Divide: $\\frac{8 \\times 10^6}{2 \\times 10^2} = 4 \\times 10^4$. Add/subtract: convert to same exponent first.",
          },
        ],
        keyFormulas: [
          {
            name: "To scientific",
            statement: "$a \\times 10^n$ where $1 \\leq |a| < 10$",
          },
          {
            name: "Multiply",
            statement: "Multiply coefficients, add exponents",
          },
          {
            name: "Divide",
            statement: "Divide coefficients, subtract exponents",
          },
        ],
        workedExample: {
          problem: "Write $0.00045$ in scientific notation.",
          solution: "Move decimal right 4 places: $4.5 \\times 10^{-4}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Count the decimal moves",
                columns: ["Form", "Decimal position", "Exponent"],
                rows: [
                  ["$0.00045$", "Move right $4$ places", "$-4$"],
                  ["$4.5 \\times 10^{-4}$", "One digit before decimal", "Negative for small numbers"],
                ],
              },
            ],
            caption: "Small numbers (< 1) get negative exponents.",
          },
        },
      },
      questions: [
        {
          id: "m8-u6-scientific-notation-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Write $56,000$ in scientific notation.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5.6 \\times 10^4$" },
              { id: "b", text: "$5.6 \\times 10^5$" },
              { id: "c", text: "$56 \\times 10^3$" },
              { id: "d", text: "$5.6 \\times 10^3$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scientific notation",
                statement: "$1 \\leq |a| < 10$.",
              },
            ],
            steps: [
              {
                reasoning: "Move decimal 4 places left: $5.6 \\times 10^4$.",
                evidence: "5.6e4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $5.6 \\times 10^4$",
            commonErrors: ["Wrong exponent sign or value."],
          },
        },
        {
          id: "m8-u6-scientific-notation-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write $0.00078$ in scientific notation.",
          response: {
            type: "numeric",
            parts: [{ label: "Exponent", answer: -4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scientific notation",
                statement: "Small numbers get negative exponents.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Move decimal right 4 places: $7.8 \\times 10^{-4}$.",
                working: "7.8 \\times 10^{-4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State answer.",
                working: "-4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7.8 \\times 10^{-4}$",
            commonErrors: ["Positive exponent for small number."],
          },
        },
        {
          id: "m8-u6-scientific-notation-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Convert each to scientific notation.",
          parts: [
            { label: "a", prompt: "$3,200,000$", marks: 1 },
            { label: "b", prompt: "$0.000065$", marks: 1 },
            { label: "c", prompt: "$89,000,000$", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scientific notation",
                statement: "$1 \\leq |a| < 10$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$3.2 \\times 10^6$.",
                evidence: "3.2e6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$6.5 \\times 10^{-5}$.",
                evidence: "6.5e-5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$8.9 \\times 10^7$.",
                evidence: "8.9e7",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $3.2 \\times 10^6$ (b) $6.5 \\times 10^{-5}$ (c) $8.9 \\times 10^7$",
            commonErrors: ["Wrong exponent for small number."],
          },
        },
        {
          id: "m8-u6-scientific-notation-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Compute each expression.",
          parts: [
            {
              label: "a",
              prompt: "$(2 \\times 10^3)(3 \\times 10^4)$",
              marks: 2,
            },
            {
              label: "b",
              prompt: "$\\frac{8 \\times 10^6}{2 \\times 10^2}$",
              marks: 2,
            },
            {
              label: "c",
              prompt: "$(4 \\times 10^{-2})(5 \\times 10^5)$",
              marks: 2,
            },
            {
              label: "d",
              prompt: "$\\frac{6 \\times 10^8}{3 \\times 10^{-3}}$",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scientific notation operations",
                statement: "Multiply/divide coefficients and exponents.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$6 \\times 10^{3+4} = 6 \\times 10^7$.",
                evidence: "6e7",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$4 \\times 10^{6-2} = 4 \\times 10^4$.",
                evidence: "4e4",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$20 \\times 10^{3} = 2 \\times 10^4$ (normalize coefficient).",
                evidence: "2e4",
                marks: 2,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$2 \\times 10^{8-(-3)} = 2 \\times 10^{11}$.",
                evidence: "2e11",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $6 \\times 10^7$ (b) $4 \\times 10^4$ (c) $2 \\times 10^4$ (d) $2 \\times 10^{11}$",
            commonErrors: ["In (c), not normalizing coefficient."],
          },
        },
        {
          id: "m8-u6-scientific-notation-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows numbers written in scientific notation. Write $2,700,000$ in scientific notation and give its exponent.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Standard to scientific",
                columns: ["Standard form", "Scientific notation"],
                rows: [
                  ["$45,000$", "$4.5 \\times 10^4$"],
                  ["$0.00032$", "$3.2 \\times 10^{-4}$"],
                  ["$3,200,000$", "$3.2 \\times 10^6$"],
                ],
              },
            ],
            caption: "Move the decimal until one nonzero digit is before it; count the moves.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Exponent", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scientific notation",
                statement: "$1 \\leq |a| < 10$, exponent counts decimal moves.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2,700,000 = 2.7 \\times 10^6$; the decimal moved $6$ places.",
                working: "2.7 \\times 10^6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the exponent.",
                working: "6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.7 \\times 10^6$ (exponent $6$)",
            commonErrors: [
              "Writing $27 \\times 10^5$; the coefficient must be less than $10$.",
              "Counting the zeros after $27$ instead of the total decimal moves.",
            ],
          },
        },
        {
          id: "m8-u6-scientific-notation-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows products in scientific notation. Following the same pattern, what is $(3 \\times 10^5)(4 \\times 10^2)$?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Multiplying in scientific notation",
                columns: ["Expression", "Multiply coefficients", "Add exponents", "Result"],
                rows: [
                  ["$(2 \\times 10^3)(3 \\times 10^4)$", "$2 \\times 3 = 6$", "$3 + 4 = 7$", "$6 \\times 10^7$"],
                  ["$(4 \\times 10^2)(5 \\times 10^1)$", "$4 \\times 5 = 20$", "$2 + 1 = 3$", "$2 \\times 10^4$"],
                ],
              },
            ],
            caption: "If the coefficient is $\\geq 10$, normalize it.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12 \\times 10^7$" },
              { id: "b", text: "$1.2 \\times 10^7$" },
              { id: "c", text: "$1.2 \\times 10^8$" },
              { id: "d", text: "$7 \\times 10^7$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scientific notation operations",
                statement: "Multiply coefficients, add exponents, normalize.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$3 \\times 4 = 12$ and $10^5 \\times 10^2 = 10^7$, giving $12 \\times 10^7 = 1.2 \\times 10^8$.",
                working: "1.2 \\times 10^8",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $1.2 \\times 10^8$",
            commonErrors: [
              "Adding coefficients: $7 \\times 10^7$.",
              "Forgetting to normalize $12 \\times 10^7$ to $1.2 \\times 10^8$.",
            ],
          },
        },
      ],
    },
    {
      id: "m8-u6-scientific-applications",
      title: "Scientific notation applications",
      skill:
        "Apply scientific notation to real-world problems and comparisons.",
      lesson: {
        sections: [
          {
            heading: "Real-world examples",
            body: "Scientific notation is used for very large numbers (distance to stars: $4.2 \\times 10^{16}$ m) and very small numbers (size of atoms: $1 \\times 10^{-10}$ m). It makes calculations manageable.",
          },
          {
            heading: "Comparing magnitudes",
            body: "To compare numbers in scientific notation, compare exponents first, then coefficients. $3 \\times 10^8 > 9 \\times 10^7$ because $10^8 > 10^7$. For same exponent, compare coefficients: $5 \\times 10^6 > 2 \\times 10^6$.",
          },
          {
            heading: "Problem solving",
            body: "Population growth: if population is $7 \\times 10^9$ and grows $1\\%$ per year, increase = $7 \\times 10^7$. Distance: if light travels $3 \\times 10^8$ m/s, in one year it travels $9.5 \\times 10^{15}$ m.",
          },
        ],
        keyFormulas: [
          {
            name: "Compare",
            statement: "Compare exponents, then coefficients",
          },
          {
            name: "Order of magnitude",
            statement: "Power of 10 in scientific notation",
          },
          {
            name: "Application",
            statement: "Use for very large/small numbers",
          },
        ],
        workedExample: {
          problem: "Which is larger: $4.5 \\times 10^7$ or $8.2 \\times 10^6$?",
          solution: "$10^7 > 10^6$, so $4.5 \\times 10^7 > 8.2 \\times 10^6$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Compare exponent first",
                columns: ["Number", "Coefficient", "Exponent (power of 10)"],
                rows: [
                  ["$4.5 \\times 10^7$", "$4.5$", "$7$"],
                  ["$8.2 \\times 10^6$", "$8.2$", "$6$"],
                ],
              },
            ],
            caption: "Larger exponent wins, even with a smaller coefficient.",
          },
        },
      },
      questions: [
        {
          id: "m8-u6-scientific-applications-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is larger: $3 \\times 10^6$ or $7 \\times 10^5$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3 \\times 10^6$" },
              { id: "b", text: "$7 \\times 10^5$" },
              { id: "c", text: "They are equal" },
              { id: "d", text: "Cannot determine" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Comparing",
                statement: "Compare exponents first.",
              },
            ],
            steps: [
              {
                reasoning: "$10^6 > 10^5$ → $3 \\times 10^6 > 7 \\times 10^5$.",
                evidence: "3e6",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $3 \\times 10^6$",
            commonErrors: ["Comparing coefficients instead of exponents."],
          },
        },
        {
          id: "m8-u6-scientific-applications-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "The distance to the Sun is approximately $1.5 \\times 10^8$ km. How many times greater is this than Earth's distance to the Moon ($3.8 \\times 10^5$ km)?",
          response: {
            type: "numeric",
            parts: [{ label: "Times greater", answer: 395 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Division",
                statement: "Divide coefficients and exponents.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{1.5 \\times 10^8}{3.8 \\times 10^5} = \\frac{1.5}{3.8} \\times 10^{8-5} = 0.395 \\times 10^3 \\approx 395$.",
                working: "395",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State answer.",
                working: "395",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\approx 395$ times",
            commonErrors: ["Not adjusting exponent correctly."],
          },
        },
        {
          id: "m8-u6-scientific-applications-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Order these from least to greatest: $2 \\times 10^4, 9 \\times 10^3, 5 \\times 10^4, 1 \\times 10^5$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ordering",
                statement: "Compare exponents then coefficients.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Convert: $9 \\times 10^3 = 0.9 \\times 10^4$; compare: $0.9 < 2 < 5 < 10$ (for $10^4$ coefficient).",
                working: "9e3, 2e4, 5e4, 1e5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Order: $9 \\times 10^3 < 2 \\times 10^4 < 5 \\times 10^4 < 1 \\times 10^5$.",
                working: "9e3 < 2e4 < 5e4 < 1e5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State answer.",
                working:
                  "9 \\times 10^3, 2 \\times 10^4, 5 \\times 10^4, 1 \\times 10^5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$9 \\times 10^3 < 2 \\times 10^4 < 5 \\times 10^4 < 1 \\times 10^5$",
            commonErrors: ["Not normalizing exponents."],
          },
        },
        {
          id: "m8-u6-scientific-applications-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Solve each problem.",
          parts: [
            {
              label: "a",
              prompt:
                "A virus is $2 \\times 10^{-7}$ m wide. How many fit across a $1$ mm ($1 \\times 10^{-3}$ m) line?",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Population is $7.5 \\times 10^9$. If it grows by $2\\%$, what is the increase?",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Light travels $3 \\times 10^8$ m/s. How far in one hour?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Which is larger: $6.7 \\times 10^{22}$ kg or $5.97 \\times 10^{24}$ kg?",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Number", answer: 5000 },
              { label: "(b) Increase", answer: 150000000 },
              { label: "(c) Distance (m)", answer: 1080000000000 },
              { label: "(d) Larger", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scientific notation applications",
                statement: "Use for real-world problems.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$\\frac{1 \\times 10^{-3}}{2 \\times 10^{-7}} = 0.5 \\times 10^4 = 5000$.",
                working: "5000",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "$7.5 \\times 10^9 \\times 0.02 = 0.15 \\times 10^9 = 1.5 \\times 10^8 = 150,000,000$.",
                working: "1.5e8",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$3 \\times 10^8 \\times 3600 = 1080 \\times 10^8 = 1.08 \\times 10^{11}$ m.",
                working: "1.08e11",
                marks: 2,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "$10^{24} > 10^{22}$ → $5.97 \\times 10^{24}$ is larger (Earth's mass).",
                working: "5.97e24",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) $5000$ (b) $1.5 \\times 10^8$ (c) $1.08 \\times 10^{11}$ m (d) $5.97 \\times 10^{24}$ kg",
            commonErrors: ["In (c), not converting hours to seconds."],
          },
        },
        {
          id: "m8-u6-scientific-applications-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the average distance of planets from the Sun. How many times farther is Mars from the Sun than Mercury is? Round to the nearest whole number.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Distance from the Sun",
                columns: ["Planet", "Distance (km)"],
                rows: [
                  ["Mercury", "$5.8 \\times 10^7$"],
                  ["Venus", "$1.1 \\times 10^8$"],
                  ["Earth", "$1.5 \\times 10^8$"],
                  ["Mars", "$2.3 \\times 10^8$"],
                ],
              },
            ],
            caption: "Divide the distances; the powers of 10 partly cancel.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Times farther", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scientific notation applications",
                statement: "Divide coefficients and subtract exponents.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{2.3 \\times 10^8}{5.8 \\times 10^7} = \\frac{2.3}{5.8} \\times 10 = 0.397 \\times 10 \\approx 4$.",
                working: "\\approx 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the rounded answer.",
                working: "4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\approx 4$ times",
            commonErrors: [
              "Subtracting exponents incorrectly: $10^{8-7} = 10^1$ must be kept.",
              "Dividing $8 - 7 = 1$ but forgetting to include it.",
            ],
          },
        },
        {
          id: "m8-u6-scientific-applications-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The table lists four quantities in scientific notation. Which is the SMALLEST?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Quantities",
                columns: ["Label", "Value"],
                rows: [
                  ["(a)", "$8 \\times 10^6$"],
                  ["(b)", "$3 \\times 10^7$"],
                  ["(c)", "$5 \\times 10^5$"],
                  ["(d)", "$9 \\times 10^6$"],
                ],
              },
            ],
            caption: "Compare exponents first, then coefficients.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8 \\times 10^6$" },
              { id: "b", text: "$3 \\times 10^7$" },
              { id: "c", text: "$5 \\times 10^5$" },
              { id: "d", text: "$9 \\times 10^6$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Comparing magnitudes",
                statement: "Compare exponents first, then coefficients.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$5 \\times 10^5$ has the smallest exponent ($5$), so it is smallest regardless of coefficient.",
                working: "5e5",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $5 \\times 10^5$",
            commonErrors: [
              "Comparing coefficients ($3 < 5 < 8 < 9$) instead of exponents first.",
            ],
          },
        },
      ],
    },
  ],
};
