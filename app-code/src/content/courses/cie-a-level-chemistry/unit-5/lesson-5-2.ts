import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  bufferFigure,
  compareTables,
  phScaleFigure,
} from "../figures.ts";

export const lesson512: Lesson = {
  id: "cial-c-u5-lesson-5-2",
  code: "5-2",
  title: "Acids, bases and pH",
  goal: "I CAN apply Brønsted–Lowry theory, calculate pH and explain buffer action.",
  standards: ["9701 5.2: acids and bases"],
  vocabulary: [
    { term: "Brønsted–Lowry acid", definition: "Proton donor." },
    { term: "Brønsted–Lowry base", definition: "Proton acceptor." },
    {
      term: "pH",
      definition:
        "$-\\log_{10}[H^+]$; pOH $=-\\log_{10}[OH^-]$; $pH+pOH=14$ at 25 °C.",
    },
    {
      term: "Ka",
      definition: "Acid dissociation constant: $K_a=\\frac{[H^+][A^-]}{[HA]}$.",
    },
    {
      term: "Buffer",
      definition:
        "Resists pH change: weak acid + its salt (or weak base + salt).",
    },
    {
      term: "Strong vs weak acid",
      definition: "Strong: fully ionised (HCl); weak: partial (ethanoic acid).",
    },
  ],
  concepts: [
    {
      id: "cial-c-u5-acid-base",
      title: "Acids, bases and pH",
      skill: "Distinguish strong/weak acids and calculate pH and Ka.",
      lesson: {
        sections: [
          {
            heading: "Brønsted–Lowry",
            figure: compareTables(
              {
                title: "Strong acid",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Ionisation", "complete in water"],
                  ["[H⁺]", "$= c$"],
                  ["pH", "$-\\log c$"],
                  ["Examples", "HCl, H₂SO₄, HNO₃"],
                ],
              },
              {
                title: "Weak acid",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Ionisation", "partial equilibrium"],
                  ["[H⁺]", "$\\approx \\sqrt{K_a c}$"],
                  ["Measure", "$K_a = \\frac{[H^+][A^-]}{[HA]}$"],
                  ["Examples", "CH₃COOH, NH₄⁺"],
                ],
              },
              {
                caption:
                  "Conjugate pairs differ by one proton: CH₃COOH/CH₃COO⁻, NH₄⁺/NH₃, H₂O/OH⁻.",
              },
            ),
            body: "Acid donates $H^+$; base accepts $H^+$. Conjugate pairs differ by one proton: $CH_3COOH/CH_3COO^-$, $NH_4^+/NH_3$. Strong acids ionise completely; weak acids partially — measure of weakness is $K_a$.",
          },
          {
            heading: "pH calculations",
            figure: phScaleFigure({
              caption:
                "pH = −log₁₀[H⁺]: each unit is a tenfold change in [H⁺].",
            }),
            body: "Strong acid: $[H^+]=c$, $pH=-\\log c$. Weak acid: $[H^+]\\approx\\sqrt{K_a c}$ (if $K_a\\ll c$). $pH+pOH=14$. For bases use $K_b$ or $K_w/K_a$ of conjugate acid.",
          },
          {
            heading: "Indicators and titration",
            figure: compareTables(
              {
                title: "Strong acid – strong base",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Equivalence pH", "7 (neutral)"],
                  ["Jump", "very steep, wide range"],
                  ["Indicator", "many indicators work"],
                ],
              },
              {
                title: "Weak acid – strong base",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Equivalence pH", "alkaline (>7)"],
                  ["Jump", "less steep"],
                  ["Indicator", "choose near alkaline point"],
                ],
              },
              {
                caption:
                  "Pick the indicator whose colour change falls inside the steep part of the curve.",
              },
            ),
            body: "Indicator chosen so colour change near equivalence point pH. Strong acid–strong base: pH jumps steeply near 7; weak acid–strong base: equivalence point alkaline.",
          },
        ],
        keyFormulas: [
          { name: "pH", statement: "$pH=-\\log_{10}[H^+]$; $pH+pOH=14$" },
          {
            name: "Weak acid",
            statement:
              "$[H^+]\\approx\\sqrt{K_a \\cdot c}$; $K_a=\\frac{[H^+][A^-]}{[HA]}$",
          },
        ],
        workedExample: {
          problem: "Find the pH of $0.010$ mol dm$^{-3}$ HCl.",
          figure: phScaleFigure({
            caption:
              "Strong acid: [H⁺] = c = 0.010, so pH = −log(0.010) = 2.0.",
          }),
          solution: "$[H^+]=0.010$, $pH=-\\log(0.010)=2.0$.",
        },
      },
      questions: [
        {
          id: "cial-c-u5-ab-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In Brønsted–Lowry theory, an acid is a...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Proton acceptor" },
              { id: "b", text: "Proton donor" },
              { id: "c", text: "Electron donor" },
              { id: "d", text: "Electron acceptor" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Brønsted–Lowry acid",
                statement: "Acid donates $H^+$.",
              },
            ],
            steps: [
              { reasoning: "Acid = proton donor.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Proton donor",
          },
        },
        {
          id: "cial-c-u5-ab-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the pH of $0.0010$ mol dm$^{-3}$ HCl.",
          response: { type: "numeric", parts: [{ label: "pH", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH",
                statement: "$pH=-\\log[H^+]$; strong acid $[H^+]=c$.",
              },
            ],
            steps: [
              {
                reasoning: "$[H^+]=0.0010$ mol dm$^{-3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$pH=-\\log(0.0010)=3.0$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$pH=3.0$",
          },
        },
        {
          id: "cial-c-u5-ab-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A weak acid HA has $K_a=1.8\\times10^{-5}$ and concentration $0.10$ mol dm$^{-3}$. Estimate $[H^+]$ and pH.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Ka", "$1.8 \\times 10^{-5}$ mol dm⁻³"],
              ["c (HA)", "0.10 mol dm⁻³"],
              ["[H⁺] ≈ √(Ka·c)", "? mol dm⁻³"],
              ["pH = −log[H⁺]", "?"],
            ],
            {
              title: "Weak acid data",
              caption: "Ka ≪ c so [H⁺] ≈ √(Ka·c) = √(1.8×10⁻⁶).",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "[H+]", answer: 0.0013, unit: "mol dm-3" },
              { label: "pH", answer: 2.87 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Weak acid",
                statement: "$[H^+]\\approx\\sqrt{K_a c}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$[H^+]\\approx\\sqrt{1.8\\times10^{-5}\\times0.10}$.",
                working: "\\sqrt{1.8 \\times 10^{-6}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$[H^+]\\approx1.34\\times10^{-3}$ mol dm$^{-3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$pH=-\\log(1.34\\times10^{-3})$.",
                working: "-\\log(1.34 \\times 10^{-3})",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$pH\\approx2.87$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$[H^+]\\approx1.3\\times10^{-3}$, $pH\\approx2.9$",
            commonErrors: ["Using $[H^+]=c$ for a weak acid."],
          },
        },
        {
          id: "cial-c-u5-ab-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Acids and pH.",
          parts: [
            {
              label: "a",
              prompt: "Define a Brønsted–Lowry acid and base.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the pH of $0.010$ mol dm$^{-3}$ HCl.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Why is the pH of $0.010$ mol dm$^{-3}$ ethanoic acid higher than that of HCl?",
              marks: 3,
            },
            {
              label: "d",
              prompt: "What is the pH of $0.0010$ mol dm$^{-3}$ NaOH?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH",
                statement: "$pH=-\\log[H^+]$; weak acids partially ionise.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Acid donates $H^+$; base accepts $H^+$.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$[H^+]=0.010$, $pH=-\\log(0.010)=2.0$.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ethanoic acid is weak — only partially ionised.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$[H^+] < 0.010$ so $-\\log[H^+]$ is larger.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Higher pH = less acidic.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "$[OH^-]=0.0010$, $pOH=3.0$, $pH=14-3=11$.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) donor/acceptor (b) pH 2 (c) partial ionisation (d) pH 11",
          },
        },
        {
          id: "cial-c-u5-ab-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which statement describes a strong acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It ionises only slightly" },
              { id: "b", text: "It has a very small Ka" },
              { id: "c", text: "It cannot donate protons" },
              { id: "d", text: "It ionises completely in water" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Strong acid",
                statement: "Fully ionised.",
              },
            ],
            steps: [
              {
                reasoning: "Strong acids ionise completely.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Fully ionised",
          },
        },
        {
          id: "cial-c-u5-ab-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the pH of $0.10$ mol dm$^{-3}$ HCl.",
          response: { type: "numeric", parts: [{ label: "pH", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH",
                statement: "pH = -log[H+]; strong acid [H+]=c.",
              },
            ],
            steps: [
              {
                reasoning: "[H+] = 0.10 mol dm-3.",
                working: "0.10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "pH = -log(0.10) = 1.0.",
                working: "-log(0.10)=1.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$pH=1.0$",
          },
        },
        {
          id: "cial-c-u5-ab-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the relationship between pH and pOH at 25 °C.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "pH/pOH", statement: "pH + pOH = 14." },
            ],
            steps: [
              {
                reasoning: "Kw = [H+][OH-] = 1e-14 at 25 °C.",
                working: "1e-14",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Taking -log gives pH + pOH = 14.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$pH+pOH=14$",
          },
        },
        {
          id: "cial-c-u5-ab-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A solution has pH $3.0$. Calculate $[H^+]$ in mol dm$^{-3}$.",
          response: {
            type: "numeric",
            parts: [{ label: "[H+]", answer: 0.001, unit: "mol dm-3" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "pH", statement: "[H+] = 10^-pH." },
            ],
            steps: [
              {
                reasoning: "[H+] = 10^-3.",
                working: "10^-3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "[H+] = 0.0010 mol dm-3.", marks: 1, markCode: "M" },
              {
                reasoning: "Correct concentration stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.0\\times10^{-3}$ mol dm$^{-3}$",
          },
        },
        {
          id: "cial-c-u5-ab-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the conjugate base of HCl?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$HCl$" },
              { id: "b", text: "$Cl^-$" },
              { id: "c", text: "$H^+$" },
              { id: "d", text: "$ClO^-$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conjugate pair",
                statement: "Differ by one proton.",
              },
            ],
            steps: [
              {
                reasoning: "HCl loses H+ to form Cl-.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$Cl^-$",
          },
        },
        {
          id: "cial-c-u5-ab-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does $0.10$ mol dm$^{-3}$ ethanoic acid have a higher pH than $0.10$ mol dm$^{-3}$ HCl?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ethanoic acid has no $H^+$ ions" },
              { id: "b", text: "HCl is alkaline in solution" },
              {
                id: "c",
                text: "Ethanoic acid is weak and only partially ionised, giving lower $[H^+]$",
              },
              { id: "d", text: "HCl is weak and only partially ionised" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Strong vs weak",
                statement: "Weak acids partially ionise.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Partial ionisation gives lower $[H^+]$ and therefore a higher pH.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Partial ionisation gives lower [H+].",
          },
        },
        {
          id: "cial-c-u5-ab-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the pH of $0.010$ mol dm$^{-3}$ NaOH at 25 °C.",
          response: { type: "numeric", parts: [{ label: "pH", answer: 12 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH/pOH",
                statement: "pOH=-log[OH-]; pH=14-pOH.",
              },
            ],
            steps: [
              {
                reasoning: "pOH = -log(0.010) = 2.0.",
                working: "-log(0.010)=2.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "pH = 14 - 2.0 = 12.0.",
                working: "14-2=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$pH=12.0$",
          },
        },
        {
          id: "cial-c-u5-ab-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the correct expression for $K_a$ of a weak acid HA?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$K_a=[HA]/([H^+][A^-])$" },
              { id: "b", text: "$K_a=[A^-]/[HA]$" },
              { id: "c", text: "$K_a=[H^+][A^-]/[HA]$" },
              { id: "d", text: "$K_a=[H^+][HA]/[A^-]$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Ka", statement: "Ka = [H+][A-]/[HA]." },
            ],
            steps: [
              {
                reasoning:
                  "Products over reactant, all as equilibrium concentrations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$K_a=[H^+][A^-]/[HA]$",
          },
        },
        {
          id: "cial-c-u5-ab-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a weak acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CH3COOH" },
              { id: "b", text: "H2SO4" },
              { id: "c", text: "HNO3" },
              { id: "d", text: "HCl" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Weak acid",
                statement: "Partial ionisation.",
              },
            ],
            steps: [
              { reasoning: "Ethanoic acid is weak.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$CH_3COOH$",
          },
        },
        {
          id: "cial-c-u5-ab-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A solution has pH $9.0$. Calculate $[OH^-]$ in mol dm$^{-3}$.",
          response: {
            type: "numeric",
            parts: [{ label: "[OH-]", answer: 0.00001, unit: "mol dm-3" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "pH/pOH", statement: "pOH = 14 - pH." },
            ],
            steps: [
              {
                reasoning: "pOH = 14 - 9.0 = 5.0.",
                working: "14-9=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "[OH-] = 10^-5.",
                working: "10^-5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "[OH-] = 1.0e-5 mol dm-3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.0\\times10^{-5}$ mol dm$^{-3}$",
          },
        },
        {
          id: "cial-c-u5-ab-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is the equivalence point of a weak acid–strong base titration alkaline?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Weak acids always give acidic salts" },
              {
                id: "b",
                text: "The salt contains the weak acid's conjugate base, which hydrolyses water to give $OH^-$",
              },
              { id: "c", text: "The indicator is always alkaline" },
              { id: "d", text: "The strong base is in excess at equivalence" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Salt hydrolysis",
                statement: "Conjugate base of weak acid is basic.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The conjugate base anion hydrolyses water, producing $OH^-$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Conjugate base hydrolyses to give OH-.",
          },
        },
        {
          id: "cial-c-u5-ab-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Acids and pH problem.",
          parts: [
            { label: "a", prompt: "Define a Brønsted–Lowry acid.", marks: 1 },
            {
              label: "b",
              prompt: "Calculate the pH of $0.050$ mol dm$^{-3}$ HCl.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A weak acid has $K_a=1.8\\times10^{-5}$ and $c=0.10$. Estimate pH.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "State the conjugate base of $CH_3COOH$.",
              marks: 1,
            },
            {
              label: "e",
              prompt:
                "Explain why weak acid pH is higher than strong acid at same concentration.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH and Ka",
                statement: "Strong: [H+]=c; weak: [H+]≈sqrt(Ka c).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Acid donates H+.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "[H+]=0.050; pH=-log(0.050).",
                working: "-log(0.050)",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "pH≈1.30.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "[H+]≈sqrt(1.8e-5*0.10)=sqrt(1.8e-6).",
                working: "sqrt(1.8e-6)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "[H+]≈1.34e-3.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "pH≈2.87.", marks: 1, markCode: "A" },
              {
                part: "d",
                reasoning: "Conjugate base is CH3COO-.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Weak acid only partially ionises, so [H+] is lower.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) donor (b) pH≈1.3 (c) pH≈2.9 (d) CH3COO- (e) partial ionisation",
          },
        },
      ],
    },
    {
      id: "cial-c-u5-buffers",
      title: "Buffers and salt hydrolysis",
      skill:
        "Explain buffer action and predict whether salt solutions are acidic or alkaline.",
      lesson: {
        sections: [
          {
            heading: "Acidic buffer",
            figure: bufferFigure({
              caption:
                "A⁻ consumes added H⁺; HA consumes added OH⁻ — both changes are absorbed.",
            }),
            body: "Weak acid HA + its salt (e.g. $CH_3COOH + CH_3COONa$). Added $H^+$: $A^- + H^+ \\to HA$ (consumed). Added $OH^-$: $HA + OH^- \\to A^- + H_2O$. Both reservoir species absorb the change.",
          },
          {
            heading: "Buffer pH",
            figure: acctTable(
              ["Term in pH = pKa + log([A⁻]/[HA])", "Meaning"],
              [
                ["pH", "of the buffer solution"],
                ["pKa", "$-\\log K_a$ of the weak acid"],
                ["[A⁻]/[HA]", "conjugate base / weak acid ratio"],
                ["Special case", "when [A⁻] = [HA], pH = pKa"],
              ],
              {
                title: "Henderson–Hasselbalch equation",
                caption:
                  "The buffer pH depends on the acid's pKa and the ratio of its two forms.",
              },
            ),
            body: "$pH = pK_a + \\log\\frac{[A^-]}{[HA]}$ (Henderson–Hasselbalch). When $[A^-]=[HA]$, $pH=pK_a$. Prepare by mixing weak acid and its salt in known ratio.",
          },
          {
            heading: "Salt hydrolysis",
            figure: acctTable(
              ["Salt", "Strong/weak parents", "Solution pH"],
              [
                ["NaCl", "strong acid + strong base", "neutral (≈7)"],
                ["CH₃COONa", "weak acid + strong base", "alkaline (>7)"],
                ["NH₄Cl", "strong acid + weak base", "acidic (<7)"],
              ],
              {
                title: "Salt hydrolysis — predict the pH",
                caption:
                  "The ion from the weak parent hydrolyses: A⁻ gives OH⁻ (alkaline), NH₄⁺ gives H⁺ (acidic).",
              },
            ),
            body: "Salt of strong acid + strong base ($NaCl$): neutral. Strong base + weak acid ($CH_3COONa$): alkaline ($A^-$ hydrolyses). Strong acid + weak base ($NH_4Cl$): acidic ($NH_4^+$ hydrolyses).",
          },
        ],
        keyFormulas: [
          {
            name: "Henderson–Hasselbalch",
            statement: "$pH=pK_a+\\log\\frac{[A^-]}{[HA]}$",
          },
          {
            name: "Hydrolysis",
            statement:
              "Strong+weak gives non-neutral pH; weak acid salt alkaline, weak base salt acidic.",
          },
        ],
        workedExample: {
          problem:
            "A buffer has $[CH_3COOH]=0.10$ and $[CH_3COO^-]=0.20$ mol dm$^{-3}$, $pK_a=4.76$. Find pH.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["[CH₃COOH] (HA)", "0.10 mol dm⁻³"],
              ["[CH₃COO⁻] (A⁻)", "0.20 mol dm⁻³"],
              ["pKa", "4.76"],
              ["pH = 4.76 + log(0.20/0.10)", "?"],
            ],
            {
              title: "Ethanoate buffer data",
              caption:
                "Ratio [A⁻]/[HA] = 2, so log 2 = 0.30 and pH = 4.76 + 0.30.",
            },
          ),
          solution: "$pH=4.76+\\log(0.20/0.10)=4.76+\\log2=4.76+0.30=5.06$.",
        },
      },
      questions: [
        {
          id: "cial-c-u5-bf-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the two components of an acidic buffer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Strong acid + strong base" },
              { id: "b", text: "Strong acid + weak base" },
              { id: "c", text: "Water + salt only" },
              { id: "d", text: "Weak acid + its salt" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Acidic buffer",
                statement: "Weak acid HA + salt of A⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Buffer = weak acid + its conjugate base (salt).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Weak acid + salt",
          },
        },
        {
          id: "cial-c-u5-bf-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Is a solution of $NH_4Cl$ acidic, alkaline or neutral?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Alkaline, because ammonium is a strong base" },
              {
                id: "b",
                text: "Neutral, because the salt comes from a strong acid and weak base",
              },
              { id: "c", text: "Alkaline, because $Cl^-$ accepts $H^+$" },
              {
                id: "d",
                text: "Acidic, because $NH_4^+$ donates $H^+$ to water",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Salt hydrolysis",
                statement: "Weak base cation hydrolyses → acidic.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$NH_4^+$ hydrolyses to release $H^+$, making the solution acidic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Acidic",
          },
        },
        {
          id: "cial-c-u5-bf-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how an ethanoic acid/ethanoate buffer resists pH change when a small amount of HCl is added.",
          figure: bufferFigure({
            caption:
              "Added H⁺ is consumed by CH₃COO⁻ → CH₃COOH, so [H⁺] barely rises.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Buffer action",
                statement: "$CH_3COO^-$ consumes added $H^+$.",
              },
            ],
            steps: [
              {
                reasoning: "Added $H^+$ would lower pH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$CH_3COO^- + H^+ \\to CH_3COOH$ — H⁺ removed.",
                working: "CH_3COO^-+H^+\\to CH_3COOH",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "pH barely changes because reservoir of A⁻ absorbs the acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct mechanism described.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "A⁻ neutralises added H⁺",
          },
        },
        {
          id: "cial-c-u5-bf-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Buffers and hydrolysis.",
          parts: [
            {
              label: "a",
              prompt: "State the two components of an acidic buffer.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Explain how the buffer responds to added acid.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Predict the pH of a $CH_3COONa$ solution and justify.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "Give the Henderson–Hasselbalch equation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Buffer",
                statement:
                  "$pH=pK_a+\\log\\frac{[A^-]}{[HA]}$; A⁻ hydrolyses → alkaline.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Weak acid + its salt (conjugate base).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Added $H^+$ reacts with $A^-$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$A^-+H^+\\to HA$ removes the acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "pH change is small.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "$CH_3COO^-$ is a weak base.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$CH_3COO^-+H_2O\\rightleftharpoons CH_3COOH+OH^-$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Alkaline solution.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$pH=pK_a+\\log\\frac{[A^-]}{[HA]}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Correct equation stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) HA+salt (b) A-+H+→HA (c) alkaline (d) pH=pKa+log[A-]/[HA]",
          },
        },
        {
          id: "cial-c-u5-bf-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the two components of a basic buffer?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Weak acid + strong base only" },
              { id: "b", text: "Strong base + strong acid" },
              { id: "c", text: "Weak base + its salt" },
              { id: "d", text: "Water + salt only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Basic buffer",
                statement: "Weak base + its salt.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A basic buffer contains weak base and conjugate acid salt.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Weak base + salt",
          },
        },
        {
          id: "cial-c-u5-bf-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A buffer has $[HA]=[A^-]=0.10$ mol dm$^{-3}$ and $pK_a=4.76$. Calculate its pH.",
          response: { type: "numeric", parts: [{ label: "pH", answer: 4.76 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Henderson-Hasselbalch",
                statement: "pH=pKa+log([A-]/[HA]).",
              },
            ],
            steps: [
              {
                reasoning: "Ratio [A-]/[HA]=1, so log(1)=0.",
                working: "log(1)=0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "pH=pKa=4.76.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$pH=4.76$",
          },
        },
        {
          id: "cial-c-u5-bf-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "How does an ethanoate buffer respond when a small amount of NaOH is added?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The pH rises sharply because the buffer has no acid",
              },
              { id: "b", text: "The buffer stops working immediately" },
              {
                id: "c",
                text: "The $OH^-$ reacts with $CH_3COO^-$ to form water",
              },
              {
                id: "d",
                text: "$CH_3COOH$ neutralises the $OH^-$, so pH changes only slightly",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Buffer action",
                statement: "HA neutralises added OH-.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The weak acid component reacts with added $OH^-$, consuming it.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "HA neutralises added OH-.",
          },
        },
        {
          id: "cial-c-u5-bf-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A buffer has $pK_a=4.76$ and $pH=5.76$. Find the ratio $[A^-]/[HA]$.",
          response: {
            type: "numeric",
            parts: [{ label: "ratio", answer: 10 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Henderson-Hasselbalch",
                statement: "pH=pKa+log(ratio).",
              },
            ],
            steps: [
              {
                reasoning: "5.76 = 4.76 + log(ratio).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "log(ratio)=1.00.",
                working: "1.00",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "ratio = 10.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$[A^-]/[HA]=10$",
          },
        },
        {
          id: "cial-c-u5-bf-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which salt solution is acidic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$CH_3COONa$" },
              { id: "b", text: "$NH_4Cl$" },
              { id: "c", text: "$NaNO_3$" },
              { id: "d", text: "$NaCl$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Salt hydrolysis",
                statement: "Weak base cation gives acidic solution.",
              },
            ],
            steps: [
              {
                reasoning: "NH4+ hydrolyses to give acidic solution.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$NH_4Cl$",
          },
        },
        {
          id: "cial-c-u5-bf-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a solution of sodium ethanoate is alkaline.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Salt hydrolysis",
                statement: "CH3COO- is a weak base.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CH3COO- is the conjugate base of weak ethanoic acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It accepts H+ from water: CH3COO- + H2O -> CH3COOH + OH-.",
                working: "CH3COO-+H2O -> CH3COOH+OH-",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "OH- production makes the solution alkaline.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "CH3COO- hydrolyses to produce OH-.",
          },
        },
        {
          id: "cial-c-u5-bf-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "For a buffer with $pK_a=4.76$, what is the pH when $[HA]=[A^-]$?",
          response: { type: "numeric", parts: [{ label: "pH", answer: 4.76 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Henderson-Hasselbalch",
                statement: "Equal concentrations give pH=pKa.",
              },
            ],
            steps: [
              {
                reasoning: "log(1)=0, so pH=pKa.",
                working: "pH=pKa",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "pH = 4.76.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$pH=4.76$",
          },
        },
        {
          id: "cial-c-u5-bf-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how you would prepare an ethanoic acid/ethanoate buffer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Buffer preparation",
                statement: "Mix weak acid with its salt in known ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Choose ethanoic acid and sodium ethanoate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Measure known amounts of both solutions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mix them and dilute to the required volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The buffer pH depends on the HA/A- ratio.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Mix CH3COOH and CH3COONa in known ratio.",
          },
        },
        {
          id: "cial-c-u5-bf-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which solution is alkaline due to salt hydrolysis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$KNO_3$" },
              { id: "b", text: "$CH_3COONa$" },
              { id: "c", text: "$NaCl$" },
              { id: "d", text: "$NH_4Cl$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hydrolysis",
                statement: "Salt of weak acid + strong base is alkaline.",
              },
            ],
            steps: [
              {
                reasoning: "CH3COONa contains weak-acid anion, so alkaline.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$CH_3COONa$",
          },
        },
        {
          id: "cial-c-u5-bf-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A buffer has $[HA]=0.10$ and $[A^-]=0.20$ mol dm$^{-3}$, $pK_a=4.76$. Calculate pH.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["[HA]", "0.10 mol dm⁻³"],
              ["[A⁻]", "0.20 mol dm⁻³"],
              ["pKa", "4.76"],
              ["pH = pKa + log([A⁻]/[HA])", "?"],
            ],
            {
              title: "Buffer calculation data",
              caption:
                "Substitute the ratio [A⁻]/[HA] = 2 into the Henderson–Hasselbalch equation.",
            },
          ),
          response: { type: "numeric", parts: [{ label: "pH", answer: 5.06 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Henderson-Hasselbalch",
                statement: "pH=pKa+log([A-]/[HA]).",
              },
            ],
            steps: [
              {
                reasoning: "pH = 4.76 + log(0.20/0.10).",
                working: "4.76+log(2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "log(2)=0.30, so pH=5.06.",
                working: "4.76+0.30=5.06",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "pH ≈ 5.06.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$pH≈5.06$",
          },
        },
        {
          id: "cial-c-u5-bf-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does adding a small amount of strong acid change the pH of pure water greatly but a buffer only slightly?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The buffer's $A^-$ species consumes the added $H^+$ to form HA",
              },
              { id: "b", text: "Buffers contain no $H^+$ ions" },
              { id: "c", text: "Pure water has a larger pH than a buffer" },
              { id: "d", text: "Strong acids cannot dissolve in buffers" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Buffer capacity",
                statement: "Reservoir species absorb added H+.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The conjugate base reacts with added $H^+$, keeping $[H^+]$ nearly constant.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Buffer consumes added H+ via A-.",
          },
        },
        {
          id: "cial-c-u5-bf-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Buffers and hydrolysis problem.",
          parts: [
            {
              label: "a",
              prompt: "State the two components of an acidic buffer.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Explain how the buffer responds to added acid.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Predict whether $NH_4Cl$ solution is acidic, alkaline or neutral.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Write the Henderson-Hasselbalch equation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Buffer",
                statement: "HA + A- system; pH=pKa+log(A-/HA).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Weak acid + its salt.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Added H+ reacts with A-.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "A- + H+ -> HA removes acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "pH changes only slightly.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "NH4+ is acidic because it donates H+ to water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solution is acidic.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "pH = pKa + log([A-]/[HA]).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Correct equation stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) HA+salt (b) A-+H+→HA (c) acidic (d) pH=pKa+log ratio",
          },
        },
        {
          id: "ciealc-u5-buffers-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An ethanoate buffer is made from ethanoic acid and sodium ethanoate. Using the data in the table, (i) calculate the pH of the buffer, and (ii) explain, with an equation, why the pH changes only slightly when a small amount of dilute HCl is added.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["[CH₃COOH] (HA)", "0.15 mol dm⁻³"],
              ["[CH₃COO⁻] (A⁻)", "0.30 mol dm⁻³"],
              ["pKa (ethanoic acid)", "4.76"],
            ],
            {
              title: "Ethanoate buffer data",
              caption: "pH = pKa + log([A⁻]/[HA]); added H⁺ reacts with A⁻.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Henderson–Hasselbalch",
                statement: "pH = pKa + log([A⁻]/[HA]).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute the ratio: pH = 4.76 + log(0.30/0.15) = 4.76 + log 2.",
                working: "4.76+\\log\\frac{0.30}{0.15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "log 2 = 0.30, so pH = 4.76 + 0.30 = 5.06.",
                working: "4.76+0.30=5.06",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Added H⁺ is consumed by the conjugate base: CH₃COO⁻ + H⁺ → CH₃COOH.",
                working: "CH_3COO^-+H^+\\to CH_3COOH",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only the A⁻/HA ratio changes slightly, so pH stays almost constant.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "pH = 5.06; A⁻ + H⁺ → HA keeps pH stable",
            commonErrors: [
              "Inverting the ratio — [A⁻] is the salt (0.30), [HA] the acid (0.15).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-c-u5-acid-buffer-notes",
      title: "Acids, bases, pH and buffers — revision notes",
      summary: "Brønsted–Lowry theory, pH calculations, Ka and buffer action.",
      sections: [
        {
          heading: "Theory and pH",
          body: "Acid = $H^+$ donor, base = acceptor. Strong acids fully ionise: $[H^+]=c$, $pH=-\\log c$. Weak acid: $[H^+]\\approx\\sqrt{K_ac}$. $pH+pOH=14$ at 25 °C.",
        },
        {
          heading: "Buffers",
          body: "Acidic buffer = weak acid + its salt. Added $H^+$: $A^-+H^+\\to HA$; added $OH^-$: $HA+OH^-\\to A^-+H_2O$. $pH=pK_a+\\log\\frac{[A^-]}{[HA]}$. Salt of strong acid + weak base is acidic; weak acid + strong base is alkaline.",
        },
        {
          heading: "Exam checklist",
          body: "Always check whether acid is strong or weak before using $[H^+]=c$. For buffers show the neutralisation equation — that's where the marks are.",
        },
      ],
    },
  ],
};
