import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson513: Lesson = {
  id: "cial-c-u5-lesson-5-3",
  code: "5-3",
  title: "Solubility product and qualitative analysis",
  goal: "I CAN use $K_{sp}$ to predict precipitation and identify ions by qualitative tests.",
  standards: ["9701 5.3: solubility and analysis"],
  vocabulary: [
    {
      term: "$K_{sp}$",
      definition:
        "Solubility product: $K_{sp}=[A^{x+}]^x[B^{y-}]^y$ for $A_xB_y(s)\\rightleftharpoons xA^{y+}+yB^{x-}$.",
    },
    {
      term: "Precipitate",
      definition: "Insoluble solid formed when $Q>K_{sp}$.",
    },
    {
      term: "Qualitative analysis",
      definition: "Identifying ions by characteristic reactions/tests.",
    },
    {
      term: "Flame test",
      definition: "Characteristic flame colour for metal cations.",
    },
    {
      term: "Complexometric",
      definition: "Titration using EDTA for metal ions.",
    },
  ],
  concepts: [
    {
      id: "cial-c-u5-ksp",
      title: "Solubility product $K_{sp}$",
      skill: "Write $K_{sp}$ expressions and predict precipitation.",
      lesson: {
        sections: [
          {
            heading: "$K_{sp}$ expression",
            figure: acctTable(
              ["Salt", "Dissociation", "$K_{sp}$ expression"],
              [
                [
                  "AgCl",
                  "$AgCl(s) \\rightleftharpoons Ag^+ + Cl^-$",
                  "$[Ag^+][Cl^-]$",
                ],
                [
                  "Mg(OH)₂",
                  "$Mg(OH)_2(s) \\rightleftharpoons Mg^{2+} + 2OH^-$",
                  "$[Mg^{2+}][OH^-]^2$",
                ],
                [
                  "CaF₂",
                  "$CaF_2(s) \\rightleftharpoons Ca^{2+} + 2F^-$",
                  "$[Ca^{2+}][F^-]^2$",
                ],
                [
                  "PbCl₂",
                  "$PbCl_2(s) \\rightleftharpoons Pb^{2+} + 2Cl^-$",
                  "$[Pb^{2+}][Cl^-]^2$",
                ],
              ],
              {
                title: "Ksp expressions",
                caption:
                  "Powers = stoichiometric coefficients; the solid itself is omitted.",
              },
            ),
            body: "For $AgCl(s)\\rightleftharpoons Ag^+ + Cl^-$: $K_{sp}=[Ag^+][Cl^-]$. For $Mg(OH)_2$: $K_{sp}=[Mg^{2+}][OH^-]^2$ — powers = stoichiometric coefficients. Only aqueous ions appear; solid omitted.",
          },
          {
            heading: "Predicting precipitation",
            figure: compareTables(
              {
                title: "Q < Ksp",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Ionic product", "below Ksp"],
                  ["Result", "unsaturated — dissolves"],
                ],
              },
              {
                title: "Q ≥ Ksp",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Ionic product", "at or above Ksp"],
                  ["Result", "precipitate forms (Q = Ksp: saturated)"],
                ],
              },
              {
                caption:
                  "Common ion effect: adding a shared ion (e.g. extra Cl⁻ to AgCl) raises Q and shifts equilibrium left — less solid dissolves.",
              },
            ),
            body: "Calculate ionic product $Q$ with actual concentrations. $Q>K_{sp}$: precipitate forms. $Q=K_{sp}$: saturated, equilibrium. $Q<K_{sp}$: unsaturated, dissolves. Common ion effect: adding shared ion shifts equilibrium left.",
          },
          {
            heading: "Uses",
            figure: processFigure(
              [
                { title: "Add group reagent", icon: "droplets" },
                { title: "Target ion precipitates", icon: "flask-conical" },
                { title: "Other ions stay dissolved", icon: "flask" },
                { title: "Confirm with specific test", icon: "check-circle" },
              ],
              {
                layout: "row",
                caption:
                  "Selective precipitation: choose a reagent that removes one ion while the rest stay in solution.",
              },
            ),
            body: "Separating ions: add reagent to precipitate one ion while others stay dissolved. Group 2 analysis: $BaSO_4$ precipitate test for sulfate; $AgCl$ test for chloride.",
          },
        ],
        keyFormulas: [
          { name: "$K_{sp}$", statement: "$K_{sp}=\\prod[ions]^{powers}$" },
          {
            name: "Precipitation",
            statement: "$Q>K_{sp}$ $\\Rightarrow$ precipitate forms",
          },
        ],
        workedExample: {
          problem:
            "$K_{sp}(AgCl)=1.8\\times10^{-10}$. Will AgCl precipitate if $[Ag^+]=0.001$ and $[Cl^-]=0.001$?",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Ksp(AgCl)", "$1.8 \\times 10^{-10}$"],
              ["[Ag⁺]", "0.001 mol dm⁻³"],
              ["[Cl⁻]", "0.001 mol dm⁻³"],
              ["Q = [Ag⁺][Cl⁻]", "$10^{-6}$"],
            ],
            {
              title: "Ionic product vs Ksp",
              strongRows: [3],
              caption: "Q = 10⁻⁶ ≫ Ksp = 1.8×10⁻¹⁰ → precipitate forms.",
            },
          ),
          solution:
            "$Q=[Ag^+][Cl^-]=10^{-6} > K_{sp}=1.8\\times10^{-10}$ — yes, precipitate forms.",
        },
      },
      questions: [
        {
          id: "cial-c-u5-ksp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is $K_{sp}$ for $Mg(OH)_2(s) \\rightleftharpoons Mg^{2+} + 2OH^-$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$[Mg^{2+}][OH^-]^2$" },
              { id: "b", text: "$[Mg^{2+}]^2[OH^-]$" },
              { id: "c", text: "$[Mg(OH)_2]$" },
              { id: "d", text: "$[Mg^{2+}][OH^-]$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "$K_{sp}$",
                statement: "Powers = stoichiometric coefficients.",
              },
            ],
            steps: [
              {
                reasoning: "$[OH^-]$ is squared (coefficient 2).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$[Mg^{2+}][OH^-]^2$",
          },
        },
        {
          id: "cial-c-u5-ksp-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "For $CaF_2$, $K_{sp}=4.0\\times10^{-11}$. Calculate $[Ca^{2+}]$ in saturated solution if $[F^-]=0.010$ mol dm$^{-3}$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Ksp(CaF₂)", "$4.0 \\times 10^{-11}$"],
              ["[F⁻]", "0.010 mol dm⁻³"],
              ["Ksp = [Ca²⁺][F⁻]²", "—"],
            ],
            {
              title: "CaF₂ solubility data",
              caption: "Rearrange: [Ca²⁺] = Ksp / [F⁻]².",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "[Ca2+]", answer: 0.0000004, unit: "mol dm-3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "$K_{sp}$",
                statement: "$K_{sp}=[Ca^{2+}][F^-]^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$[Ca^{2+}] = \\frac{K_{sp}}{[F^-]^2} = \\frac{4.0\\times10^{-11}}{(0.010)^2}$.",
                working: "\\frac{4.0 \\times 10^{-11}}{10^{-4}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=4.0\\times10^{-7}$ mol dm$^{-3}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct value.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$4.0\\times10^{-7}$ mol dm$^{-3}$",
          },
        },
        {
          id: "cial-c-u5-ksp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "$K_{sp}(BaSO_4)=1.1\\times10^{-10}$. If $[Ba^{2+}]=0.001$ and $[SO_4^{2-}]=0.001$, does BaSO$_4$ precipitate? Show working.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Ksp(BaSO₄)", "$1.1 \\times 10^{-10}$"],
              ["[Ba²⁺]", "0.001 mol dm⁻³"],
              ["[SO₄²⁻]", "0.001 mol dm⁻³"],
            ],
            {
              title: "BaSO₄ precipitation check",
              caption: "Compare Q = [Ba²⁺][SO₄²⁻] with Ksp.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ionic product",
                statement: "$Q>K_{sp}$ precipitates.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$Q=[Ba^{2+}][SO_4^{2-}]=10^{-3}\\times10^{-3}=10^{-6}$.",
                working: "10^{-6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Compare $Q=10^{-6}$ with $K_{sp}=1.1\\times10^{-10}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$Q>K_{sp}$ so precipitation occurs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Yes, BaSO$_4$ precipitates.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Yes, $Q>K_{sp}$",
          },
        },
        {
          id: "cial-c-u5-ksp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "$K_{sp}$ and precipitation.",
          parts: [
            {
              label: "a",
              prompt:
                "Write $K_{sp}$ for $Ag_2CrO_4(s) \\rightleftharpoons 2Ag^+ + CrO_4^{2-}$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "For $K_{sp}(CaF_2)=4.0\\times10^{-11}$, find $[Ca^{2+}]$ when $[F^-]=0.010$.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain the common ion effect on solubility.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "How is BaSO$_4$ used to test for sulfate ions?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "$K_{sp}$",
                statement:
                  "$K_{sp}=[Ag^+]^2[CrO_4^{2-}]$; common ion shifts equilibrium.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$K_{sp}=[Ag^+]^2[CrO_4^{2-}]$ (Ag+ coefficient 2).",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$[Ca^{2+}]=\\frac{4.0\\times10^{-11}}{(0.010)^2}$.",
                working: "\\frac{4.0\\times10^{-11}}{10^{-4}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$=4.0\\times10^{-7}$ mol dm$^{-3}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct value.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Added shared ion increases its concentration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Equilibrium shifts left — less solid dissolves.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Add $Ba^{2+}$ solution — white BaSO$_4$ precipitate confirms sulfate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Insoluble salt forms visibly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) [Ag+]2[CrO4--] (b) 4.0e-7 (c) common ion↓solubility (d) white ppt",
          },
        },
        {
          id: "cial-c-u5-ksp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the $K_{sp}$ expression for $PbCl_2(s) \\rightleftharpoons Pb^{2+} + 2Cl^-$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$[Pb^{2+}][Cl^-]^2$" },
              { id: "b", text: "$[Pb^{2+}]^2[Cl^-]$" },
              { id: "c", text: "$[Pb^{2+}][Cl^-]$" },
              { id: "d", text: "$[PbCl_2]$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ksp",
                statement: "Powers equal coefficients.",
              },
            ],
            steps: [
              {
                reasoning: "Cl- coefficient is 2, so [Cl-] is squared.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$[Pb^{2+}][Cl^-]^2$",
          },
        },
        {
          id: "cial-c-u5-ksp-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "For $AgCl$, $K_{sp}=1.8\\times10^{-10}$. If $[Ag^+]=1.0\\times10^{-5}$ mol dm$^{-3}$, calculate $[Cl^-]$ in the saturated solution.",
          response: {
            type: "numeric",
            parts: [{ label: "[Cl-]", answer: 0.000018, unit: "mol dm-3" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Ksp", statement: "Ksp=[Ag+][Cl-]." },
            ],
            steps: [
              {
                reasoning: "[Cl-] = Ksp/[Ag+].",
                working: "Ksp/[Ag+]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "[Cl-] = 1.8e-10/1.0e-5.",
                working: "1.8e-10/1.0e-5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "[Cl-] = 1.8e-5 mol dm-3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.8\\times10^{-5}$ mol dm$^{-3}$",
          },
        },
        {
          id: "cial-c-u5-ksp-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "How do $Q$ and $K_{sp}$ predict precipitation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$Q$ has no effect on precipitation" },
              { id: "b", text: "Precipitation occurs when $Q>K_{sp}$" },
              { id: "c", text: "Precipitation occurs when $Q<K_{sp}$" },
              { id: "d", text: "Precipitation occurs only when $Q=K_{sp}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ionic product",
                statement: "Compare Q with Ksp.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$Q>K_{sp}$ means the solution is supersaturated and a precipitate forms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Q>Ksp precipitates; Q<Ksp dissolves.",
          },
        },
        {
          id: "cial-c-u5-ksp-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For $CaF_2$, $K_{sp}=4.0\\times10^{-11}$. If $[Ca^{2+}]=0.020$ mol dm$^{-3}$ in a saturated solution, calculate $[F^-]$.",
          response: {
            type: "numeric",
            parts: [{ label: "[F-]", answer: 0.000045, unit: "mol dm-3" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Ksp", statement: "Ksp=[Ca2+][F-]^2." },
            ],
            steps: [
              {
                reasoning: "[F-]^2 = Ksp/[Ca2+].",
                working: "4.0e-11/0.020",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "[F-]^2 = 2.0e-9.",
                working: "2.0e-9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "[F-] = sqrt(2.0e-9).",
                working: "sqrt(2.0e-9)",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "[F-] ≈ 4.5e-5 mol dm-3.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$4.5\\times10^{-5}$ mol dm$^{-3}$",
          },
        },
        {
          id: "cial-c-u5-ksp-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the common ion effect?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Adding water increases Ksp" },
              { id: "b", text: "Adding a shared ion decreases solubility" },
              { id: "c", text: "Ions become charged" },
              { id: "d", text: "Heating always increases solubility" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Common ion",
                statement: "Shared ion shifts equilibrium left.",
              },
            ],
            steps: [
              {
                reasoning: "Added shared ion reduces solubility.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Shared ion decreases solubility",
          },
        },
        {
          id: "cial-c-u5-ksp-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the correct $K_{sp}$ expression for $MgF_2$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$[Mg^{2+}][F^-]^2$" },
              { id: "b", text: "$[MgF_2]$" },
              { id: "c", text: "$[Mg^{2+}][F^-]$" },
              { id: "d", text: "$[Mg^{2+}]^2[F^-]$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ksp",
                statement: "Powers equal coefficients.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The coefficient of $F^-$ is 2, so $[F^-]$ is squared.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$[Mg^{2+}][F^-]^2$",
          },
        },
        {
          id: "cial-c-u5-ksp-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For $AgCl$, $K_{sp}=1.8\\times10^{-10}$. Calculate the solubility $s$ in mol dm$^{-3}$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Ksp(AgCl)", "$1.8 \\times 10^{-10}$"],
              ["Dissociation", "$AgCl(s) \\rightleftharpoons Ag^+ + Cl^-$"],
              ["[Ag⁺] = [Cl⁻]", "$s$"],
            ],
            {
              title: "AgCl solubility",
              caption: "Ksp = s² for a 1:1 salt.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "s", answer: 0.0000134, unit: "mol dm-3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Solubility",
                statement: "For 1:1 salt, s = sqrt(Ksp).",
              },
            ],
            steps: [
              {
                reasoning: "s = sqrt(1.8e-10).",
                working: "sqrt(1.8e-10)",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "s ≈ 1.34e-5 mol dm-3.", marks: 1, markCode: "M" },
              { reasoning: "Correct value stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$1.34\\times10^{-5}$ mol dm$^{-3}$",
          },
        },
        {
          id: "cial-c-u5-ksp-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How is BaSO4 used to test for sulfate ions?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It forms a white precipitate with $Ba^{2+}$ ions",
              },
              { id: "b", text: "It turns limewater milky" },
              { id: "c", text: "It dissolves to give an acidic solution" },
              { id: "d", text: "It gives a lilac flame colour" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Precipitation test",
                statement: "BaSO4 is insoluble.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Adding $Ba^{2+}$ gives a white insoluble $BaSO_4$ precipitate with sulfate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "White BaSO4 precipitate confirms sulfate.",
          },
        },
        {
          id: "cial-c-u5-ksp-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the correct $K_{sp}$ expression for $CaF_2$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$[Ca^{2+}][F^-]^2$" },
              { id: "b", text: "$[Ca^{2+}]^2[F^-]$" },
              { id: "c", text: "$[Ca^{2+}][F^-]$" },
              { id: "d", text: "$[CaF_2]$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Ksp", statement: "F- coefficient 2." },
            ],
            steps: [{ reasoning: "[F-] is squared.", marks: 1, markCode: "A" }],
            finalAnswer: "$[Ca^{2+}][F^-]^2$",
          },
        },
        {
          id: "cial-c-u5-ksp-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "$K_{sp}(Ag_2CrO_4)=1.1\\times10^{-12}$. For a saturated solution, express $[CrO_4^{2-}]$ in terms of $[Ag^+]$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ksp",
                statement: "Ksp=[Ag+]^2[CrO4--].",
              },
            ],
            steps: [
              {
                reasoning: "$K_{sp}=[Ag^+]^2[CrO_4^{2-}]$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange: [CrO4--] = Ksp/[Ag+]^2.",
                working: "Ksp/[Ag+]^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$[CrO_4^{2-}]=1.1\\times10^{-12}/[Ag^+]^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct expression stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$[CrO_4^{2-}]=K_{sp}/[Ag^+]^2$",
          },
        },
        {
          id: "cial-c-u5-ksp-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why adding NaCl decreases the solubility of AgCl.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Common ion",
                statement: "Cl- is a shared ion.",
              },
            ],
            steps: [
              {
                reasoning: "NaCl provides extra Cl- ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The equilibrium AgCl(s) ⇌ Ag+ + Cl- shifts left.",
                working: "shift left",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less AgCl dissolves, so solubility decreases.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Common Cl- shifts equilibrium left.",
          },
        },
        {
          id: "cial-c-u5-ksp-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "$K_{sp}$ problem.",
          parts: [
            {
              label: "a",
              prompt: "Write the $K_{sp}$ expression for $CaF_2$.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "For $K_{sp}=4.0\\times10^{-11}$ and $[Ca^{2+}]=0.010$, find $[F^-]$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "If $[F^-]=0.020$ and $[Ca^{2+}]=0.001$, will CaF2 precipitate? Justify.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "State the effect of adding NaF on CaF2 solubility.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ksp",
                statement: "Ksp=[Ca2+][F-]^2; Q>Ksp precipitates.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$K_{sp}=[Ca^{2+}][F^-]^2$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "[F-]^2=4.0e-11/0.010=4.0e-9.",
                working: "4.0e-9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "[F-]=sqrt(4.0e-9)=6.3e-5.",
                working: "6.3e-5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct value stated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Q=[Ca2+][F-]^2=0.001*(0.020)^2=4.0e-7.",
                working: "4.0e-7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Q > Ksp=4.0e-11.",
                working: "4.0e-7>4.0e-11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Yes, CaF2 precipitates.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "NaF adds F-, common ion, so solubility decreases.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) [Ca2+][F-]2 (b) 6.3e-5 (c) yes Q>Ksp (d) decreases",
          },
        },
      ],
    },
    {
      id: "cial-c-u5-qualitative",
      title: "Qualitative analysis",
      skill: "Identify cations and anions by characteristic tests.",
      lesson: {
        sections: [
          {
            heading: "Cation tests",
            figure: acctTable(
              ["Ion", "Test", "Observation"],
              [
                ["Na⁺", "flame test", "yellow flame"],
                ["K⁺", "flame test", "lilac flame"],
                ["Ca²⁺", "flame test", "brick-red flame"],
                ["Sr²⁺", "flame test", "crimson flame"],
                ["Ba²⁺", "flame test", "green flame"],
                [
                  "NH₄⁺",
                  "warm with NaOH",
                  "NH₃ gas — damp red litmus turns blue",
                ],
                [
                  "Fe²⁺ / Fe³⁺",
                  "NaOH or KSCN",
                  "green→brown / blood-red with KSCN",
                ],
              ],
              {
                title: "Cation identification",
                caption:
                  "Flame colours identify Group 1/2 metals; NH₄⁺ and Fe ions need solution tests.",
              },
            ),
            body: "Na$^+$: yellow flame. K$^+$: lilac flame. Ca$^+$: brick-red. Sr$^+$: crimson. Ba$^+$: green. $NH_4^+$: warm with NaOH → NH$_3$ (turns damp red litmus blue). $Fe^{2+}$: green solution, $Fe^{3+}$: yellow/brown — distinguish with NaOH ($Fe(OH)_2$ green→brown, $Fe(OH)_3$ brown) or KSCN (Fe³⁺ blood red).",
          },
          {
            heading: "Anion tests",
            figure: acctTable(
              ["Anion", "Reagent", "Observation"],
              [
                ["Cl⁻", "AgNO₃(aq)", "white ppt, soluble in dilute NH₃"],
                ["Br⁻", "AgNO₃(aq)", "cream ppt, partially soluble in NH₃"],
                ["I⁻", "AgNO₃(aq)", "yellow ppt, insoluble in NH₃"],
                [
                  "SO₄²⁻",
                  "BaCl₂ or Ba(NO₃)₂",
                  "white BaSO₄, insoluble in acid",
                ],
                ["CO₃²⁻", "dilute acid", "CO₂ evolved — limewater milky"],
                ["NO₃⁻", "FeSO₄ + conc H₂SO₄", "brown ring at interface"],
              ],
              {
                title: "Anion identification",
                caption:
                  "Precipitate colour plus solubility in NH₃ distinguishes the halides.",
              },
            ),
            body: "Cl$^-$: AgNO$_3$ → white ppt, soluble in NH$_3$. Br$^-$: cream ppt, partially soluble. I$^-$: yellow ppt, insoluble in NH$_3$. SO$_4^{2-}$: BaCl$_2$/Ba(NO$_3$)$_2$ → white BaSO$_4$ insoluble in acid. CO$_3^{2-}$: acid → CO$_2$ (limewater milky). NO$_3^-$: brown ring with FeSO$_4$ + conc H$_2$SO$_4$.",
          },
          {
            heading: "Systematic approach",
            figure: processFigure(
              [
                {
                  title: "Test for gases first",
                  subtitle: "NH₃, CO₂",
                  icon: "flask",
                },
                {
                  title: "Precipitates with group reagents",
                  subtitle: "AgNO₃, Ba²⁺",
                  icon: "flask-conical",
                },
                {
                  title: "Confirm with specific tests",
                  subtitle: "solubility, colour",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Always report observation AND inference for each test.",
              },
            ),
            body: "Test for gases first (NH$_3$, CO$_2$), then precipitates with group reagents, then confirm with specific tests. Always state observation + inference.",
          },
        ],
        keyFormulas: [
          {
            name: "Halide test",
            statement: "AgNO$_3$: Cl⁻ white, Br⁻ cream, I⁻ yellow ppt.",
          },
          {
            name: "Sulfate test",
            statement:
              "Ba$^{2+}$ + SO$_4^{2-}$ → white BaSO$_4$ insoluble in HCl.",
          },
        ],
        workedExample: {
          problem:
            "A white precipitate forms with AgNO$_3$ and dissolves in dilute NH$_3$. Identify the anion.",
          figure: acctTable(
            ["Halide", "AgNO₃ precipitate", "In dilute NH₃"],
            [
              ["Cl⁻", "white (AgCl)", "soluble"],
              ["Br⁻", "cream (AgBr)", "partially soluble"],
              ["I⁻", "yellow (AgI)", "insoluble"],
            ],
            {
              title: "Halide test with AgNO₃ + NH₃",
              strongRows: [0],
              caption: "White ppt that dissolves in NH₃ matches only chloride.",
            },
          ),
          solution:
            "White ppt = chloride (AgCl); dissolves in NH$_3$ confirms Cl⁻ — AgCl soluble in NH$_3$, AgBr/AgI are not.",
        },
      },
      questions: [
        {
          id: "cial-c-u5-qa-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What colour is the flame for sodium ions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lilac" },
              { id: "b", text: "Green" },
              { id: "c", text: "Brick red" },
              { id: "d", text: "Yellow" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame test",
                statement: "Na⁺ = yellow flame.",
              },
            ],
            steps: [
              {
                reasoning: "Sodium gives a yellow flame.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Yellow",
          },
        },
        {
          id: "cial-c-u5-qa-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is observed when AgNO$_3$ is added to a chloride solution?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A yellow precipitate that does not dissolve in NH$_3$",
              },
              {
                id: "b",
                text: "A white precipitate of AgCl that dissolves in dilute NH$_3$",
              },
              { id: "c", text: "A lilac flame colour" },
              { id: "d", text: "No change" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Halide test",
                statement: "AgCl = white precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "White AgCl forms and dissolves in dilute ammonia.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "White ppt, soluble in NH3",
          },
        },
        {
          id: "cial-c-u5-qa-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How would you distinguish between $Fe^{2+}$ and $Fe^{3+}$ solutions? Give two methods.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Iron tests",
                statement:
                  "Fe²⁺ green, Fe³⁺ yellow/brown; different reactions.",
              },
            ],
            steps: [
              {
                reasoning: "Colour: Fe²⁺ pale green, Fe³⁺ yellow/brown.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "NaOH: Fe²⁺ gives green ppt turning brown; Fe³⁺ gives red-brown ppt directly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "KSCN: Fe³⁺ gives blood-red colour; Fe²⁺ does not.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two valid distinguishing tests given.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Colour + NaOH or KSCN",
          },
        },
        {
          id: "cial-c-u5-qa-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Qualitative analysis.",
          parts: [
            {
              label: "a",
              prompt: "State the flame colours for Na⁺, K⁺ and Ca²⁺.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "What is observed when acid is added to a carbonate?",
              marks: 2,
            },
            {
              label: "c",
              prompt: "How is sulfate confirmed? Give reagent and observation.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Why does AgCl dissolve in NH₃ but AgI does not?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Qualitative tests",
                statement:
                  "Flame colours; CO2 from carbonates; BaSO4 for sulfate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Na⁺ yellow, K⁺ lilac, Ca²⁺ brick red.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "All three correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Bonus: Sr crimson or Ba green.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Effervescence — CO₂ gas evolved.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Limewater turns milky (confirms CO₂).",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "BaCl₂ or Ba(NO₃)₂ added → white BaSO₄ ppt, insoluble in acid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct reagent and observation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "AgCl forms soluble [Ag(NH₃)₂]⁺ complex.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "AgI is too insoluble to complex.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) yellow/lilac/brick-red (b) CO2 effervescence (c) Ba2+ white ppt (d) AgCl complexes",
          },
        },
        {
          id: "cial-c-u5-qa-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the flame colour of potassium ions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Brick red" },
              { id: "b", text: "Yellow" },
              { id: "c", text: "Green" },
              { id: "d", text: "Lilac" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame test",
                statement: "K+ = lilac.",
              },
            ],
            steps: [
              {
                reasoning: "Potassium gives a lilac flame.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Lilac",
          },
        },
        {
          id: "cial-c-u5-qa-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "For $Ag^+ + Cl^- \\rightarrow AgCl$, how many moles of AgNO3 are needed to precipitate $0.20$ mol of Cl-?",
          response: {
            type: "numeric",
            parts: [{ label: "n(AgNO3)", answer: 0.2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Precipitation ratio",
                statement: "1:1 mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Ag+ and Cl- react in a 1:1 ratio.",
                working: "1:1",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "n(AgNO3)=0.20 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.20$ mol",
          },
        },
        {
          id: "cial-c-u5-qa-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is observed when dilute acid is added to a carbonate and the gas is passed through limewater?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A white precipitate forms in the limewater" },
              { id: "b", text: "The limewater turns blue" },
              { id: "c", text: "Effervescence and limewater turns milky" },
              { id: "d", text: "No gas is produced" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Carbonate test",
                statement: "CO2 turns limewater milky.",
              },
            ],
            steps: [
              {
                reasoning:
                  "CO2 effervescence turns limewater milky, confirming carbonate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Effervescence; limewater milky.",
          },
        },
        {
          id: "cial-c-u5-qa-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How many moles of AgCl precipitate when $0.30$ mol of AgNO3 reacts with excess NaCl?",
          response: {
            type: "numeric",
            parts: [{ label: "n(AgCl)", answer: 0.3, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Precipitation",
                statement: "1 Ag+ gives 1 AgCl.",
              },
            ],
            steps: [
              {
                reasoning: "n(AgNO3)=0.30 mol gives 0.30 mol Ag+.",
                working: "0.30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ratio Ag+:Cl- = 1:1.",
                working: "1:1",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "n(AgCl)=0.30 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.30$ mol",
          },
        },
        {
          id: "cial-c-u5-qa-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which reagent is used to test for sulfate ions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "BaCl2" },
              { id: "b", text: "AgNO3" },
              { id: "c", text: "KSCN" },
              { id: "d", text: "NaOH" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sulfate test",
                statement: "Ba2+ gives BaSO4 precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "Barium chloride tests for sulfate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$BaCl_2$",
          },
        },
        {
          id: "cial-c-u5-qa-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how AgNO3 and dilute NH3 can distinguish chloride, bromide and iodide ions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Halide tests",
                statement:
                  "AgCl white soluble in NH3; AgBr cream partial; AgI yellow insoluble.",
              },
            ],
            steps: [
              {
                reasoning: "AgNO3 gives white AgCl, cream AgBr or yellow AgI.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "AgCl dissolves in dilute NH3; AgBr only partially dissolves.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "AgI does not dissolve in NH3.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solubility in NH3 distinguishes the halides.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "AgNO3 colour + NH3 solubility distinguishes halides.",
          },
        },
        {
          id: "cial-c-u5-qa-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many moles of halide ions are precipitated by $0.50$ mol of Ag+?",
          response: {
            type: "numeric",
            parts: [{ label: "moles halide", answer: 0.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Precipitation",
                statement: "1 Ag+ binds 1 halide.",
              },
            ],
            steps: [
              {
                reasoning: "Ag+ reacts 1:1 with halide ions.",
                working: "1:1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles halide = 0.50 mol.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.50$ mol",
          },
        },
        {
          id: "cial-c-u5-qa-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is observed when KSCN is added to a solution containing $Fe^{3+}$ ions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A white precipitate forms" },
              { id: "b", text: "A blood-red colour appears" },
              { id: "c", text: "A lilac flame colour appears" },
              { id: "d", text: "No visible change" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fe3+ test",
                statement: "Blood-red complex forms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$[Fe(SCN)]^{2+}$ gives a blood-red colour, confirming $Fe^{3+}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Blood-red colour.",
          },
        },
        {
          id: "cial-c-u5-qa-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "How is an ammonium ion tested?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Warm with NaOH; ammonia turns damp red litmus blue",
              },
              { id: "b", text: "Add BaCl2; white precipitate" },
              { id: "c", text: "Add AgNO3; white precipitate" },
              { id: "d", text: "Flame test gives yellow colour" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ammonium test",
                statement: "NaOH releases NH3.",
              },
            ],
            steps: [
              {
                reasoning: "NH4+ + OH- -> NH3 + H2O; NH3 turns litmus blue.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "NaOH gives ammonia gas.",
          },
        },
        {
          id: "cial-c-u5-qa-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For $CO_3^{2-} + 2H^+ \\rightarrow CO_2 + H_2O$, how many moles of CO2 form from $0.20$ mol carbonate with excess acid?",
          response: {
            type: "numeric",
            parts: [{ label: "n(CO2)", answer: 0.2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Mole ratio",
                statement: "1 carbonate gives 1 CO2.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio carbonate:CO2 = 1:1.",
                working: "1:1",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "n(CO2)=0.20 mol.", marks: 1, markCode: "M" },
              { reasoning: "Correct amount stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$0.20$ mol",
          },
        },
        {
          id: "cial-c-u5-qa-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the first step in a systematic approach to identifying an unknown salt?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Weigh the sample precisely" },
              { id: "b", text: "Test for gases such as NH$_3$ or CO$_2$" },
              { id: "c", text: "Heat the sample strongly" },
              { id: "d", text: "Add all reagents at once" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Qualitative analysis",
                statement: "Test gases, then precipitates, then confirm.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gaseous ions/products are tested first before precipitation tests.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gases, precipitates, confirmation tests.",
          },
        },
        {
          id: "cial-c-u5-qa-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Qualitative analysis problem.",
          figure: processFigure(
            [
              { title: "Flame tests", subtitle: "Na⁺, K⁺", icon: "zap" },
              {
                title: "AgNO₃ test",
                subtitle: "halides",
                icon: "flask-conical",
              },
              { title: "Ba²⁺ test", subtitle: "sulfate", icon: "flask" },
              {
                title: "KSCN / NaOH",
                subtitle: "Fe³⁺, Fe²⁺",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption:
                "Order of tests: gases → precipitates → confirmatory tests.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "State the flame colours of Na+ and K+.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "What is observed when AgNO3 is added to a chloride solution?",
              marks: 2,
            },
            {
              label: "c",
              prompt: "How is sulfate confirmed? Give reagent and observation.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "How are Fe2+ and Fe3+ distinguished?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Qualitative tests",
                statement: "Flame, precipitation and complex tests.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Na+ yellow; K+ lilac.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "White AgCl precipitate forms.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Dissolves in dilute NH3.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "BaCl2 or Ba(NO3)2 added gives white BaSO4 ppt.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Insoluble in acid confirms sulfate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Colour and NaOH/KSCN distinguish them.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Fe3+ gives blood-red with KSCN; Fe2+ does not.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) yellow/lilac (b) white AgCl (c) BaSO4 (d) KSCN/NaOH",
          },
        },
        {
          id: "ciealc-u5-qa-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The results of tests on an unknown salt are given in the table. (i) Identify the cation and the anion present. (ii) Justify each identification with the observation that supports it.",
          figure: acctTable(
            ["Test", "Observation"],
            [
              ["Flame test", "lilac flame"],
              [
                "AgNO₃(aq), then dilute NH₃",
                "cream precipitate, partially soluble in NH₃",
              ],
              ["Ba(NO₃)₂(aq) + dilute HNO₃", "no precipitate"],
            ],
            {
              title: "Test results for unknown salt",
              caption: "Match each observation to a specific ion test.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Qualitative tests",
                statement:
                  "Lilac = K⁺; cream AgBr partially soluble in NH₃ = Br⁻.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Lilac flame identifies the cation as K⁺ (potassium).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cream precipitate with AgNO₃ = AgBr; partial solubility in dilute NH₃ distinguishes Br⁻ from Cl⁻ (soluble) and I⁻ (insoluble).",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning:
                  "No BaSO₄ precipitate rules out sulfate; anion is bromide, so salt is KBr.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "K⁺ and Br⁻ (potassium bromide)",
            commonErrors: [
              "Saying 'white precipitate' — AgBr is cream, not white.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-c-u5-ksp-qualitative-notes",
      title: "$K_{sp}$ and qualitative analysis — revision notes",
      summary: "Solubility product calculations and ion identification tests.",
      sections: [
        {
          heading: "$K_{sp}$",
          body: "$K_{sp}=\\prod[ion]^{power}$ — powers from coefficients, solid omitted. Ionic product $Q>K_{sp}$ $\\to$ precipitate; $Q<K_{sp}$ $\\to$ dissolves. Common ion (e.g. extra Cl⁻ in AgCl) reduces solubility.",
        },
        {
          heading: "Key tests",
          body: "Flames: Na⁺ yellow, K⁺ lilac, Ca²⁺ brick-red, Sr²⁺ crimson, Ba²⁺ green. Halides: AgNO₃ white/cream/yellow ppt for Cl⁻/Br⁻/I⁻. Sulfate: Ba²⁺ white ppt insoluble in acid. Carbonate: acid → CO₂. Fe³⁺: KSCN blood-red.",
        },
        {
          heading: "Exam checklist",
          body: "Always write Q and compare with Ksp before concluding. For qualitative answers give BOTH observation and inference — marks split between them.",
        },
      ],
    },
  ],
};
