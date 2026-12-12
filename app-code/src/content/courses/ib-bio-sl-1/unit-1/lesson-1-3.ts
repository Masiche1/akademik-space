import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  enzymeFigure,
  graphFigure,
  ibBioSlMitosisFigure,
  processFigure,
} from "../figures.ts";

export const lesson13: Lesson = {
  id: "biosl-u1-lesson-1-3",
  code: "1-3",
  title: "Enzymes and Cell Division",
  goal: "I CAN explain enzyme action and the factors affecting enzyme activity, and describe the cell cycle, mitosis and its role in growth and repair.",
  standards: ["Paper 1", "Paper 2", "Topic A.3"],
  vocabulary: [
    {
      term: "Active site",
      definition:
        "The region of an enzyme where the substrate binds; its shape is complementary to the substrate.",
    },
    {
      term: "Substrate",
      definition:
        "The molecule that an enzyme acts upon, fitting into the active site to form an enzyme-substrate complex.",
    },
    {
      term: "Enzyme-substrate complex",
      definition:
        "The temporary structure formed when a substrate binds to an enzyme's active site before products are released.",
    },
    {
      term: "Denaturation",
      definition:
        "The permanent loss of an enzyme's shape and function when bonds holding its tertiary structure break, usually by high temperature or extreme pH.",
    },
    {
      term: "Cell cycle",
      definition:
        "The sequence of events in a cell's life: interphase (growth and DNA replication) followed by division.",
    },
    {
      term: "Mitosis",
      definition:
        "Nuclear division producing two genetically identical daughter nuclei, used in growth and repair.",
    },
  ],
  concepts: [
    {
      id: "biosl-u1-enzyme",
      title: "Enzyme action",
      skill:
        "Explain how enzymes catalyse reactions, the induced-fit model, and the effect of temperature and pH.",
      lesson: {
        sections: [
          {
            heading: "How enzymes work",
            figure: enzymeFigure(
              "Enzyme-substrate complex — induced fit at the active site",
            ),
            body: "Enzymes are globular proteins that act as **biological catalysts**, lowering the **activation energy** needed for a reaction. In the **induced-fit model**, the substrate binds to the enzyme's **active site**, forming an enzyme-substrate complex; the enzyme then changes shape slightly to fit the substrate. The products are released and the enzyme is unchanged and reusable.",
          },
          {
            heading: "Factors affecting enzyme activity",
            figure: graphFigure({
              x: [0, 90],
              y: [0, 110],
              series: [
                {
                  kind: "points",
                  points: [
                    [10, 20],
                    [30, 55],
                    [40, 95],
                    [50, 90],
                    [60, 55],
                    [80, 8],
                  ],
                  label: "Rate of reaction",
                },
              ],
              points: [
                { at: [40, 95], label: "Optimum", labelOffset: [0, 14] },
                { at: [80, 8], label: "Denatured", labelOffset: [0, -14] },
              ],
              caption: "Effect of temperature on enzyme activity — optimum then denaturation",
            }),
            body: "Each enzyme has an **optimum temperature** and **optimum pH**. As temperature rises towards the optimum, kinetic energy increases and more enzyme-substrate collisions occur per second, so the rate increases. Beyond the optimum, the enzyme **denatures**: the bonds maintaining its tertiary structure break, the active site loses its shape, and the enzyme cannot bind substrate. Similarly, pH far from the optimum changes the charges on amino acids and distorts the active site.",
          },
          {
            heading: "Practical importance",
            figure: acctTable(
              ["Enzyme", "Natural role", "Industrial use"],
              [
                ["Amylase", "Starch digestion in saliva/pancreas", "Brewing, baking, detergent" ],
                ["Protease", "Protein digestion in gut", "Biological washing powders"],
                ["Lipase", "Lipid digestion", "Digestive aids"],
                ["Catalase", "Breaks down hydrogen peroxide", "Food preservation, rubber"],
              ],
              { caption: "Examples of enzymes and their uses" },
            ),
            body: "Digestive enzymes such as amylase and protease work best near body temperature and neutral pH. Industrial enzymes are used in washing powders, food production and biotechnology. Understanding denaturation explains why cooking destroys enzymes in food and why fevers can disrupt metabolism.",
          },
        ],
        keyFormulas: [
          {
            name: "Enzyme function",
            statement:
              "Enzyme lowers activation energy; unchanged after reaction",
          },
          {
            name: "Induced fit",
            statement: "Substrate binds active site; enzyme shape adjusts",
          },
          {
            name: "Denaturation",
            statement:
              "Loss of tertiary structure and active site shape; permanent",
          },
        ],
        workedExample: {
          problem:
            "Explain why an enzyme's activity falls sharply when the temperature rises from $40$ °C to $80$ °C.",
          figure: graphFigure({
            x: [0, 90],
            y: [0, 110],
            series: [
              {
                kind: "points",
                points: [
                  [20, 40],
                  [35, 85],
                  [45, 100],
                  [55, 70],
                  [70, 25],
                  [85, 3],
                ],
                label: "Rate",
              },
            ],
            caption: "Rate peaks near the optimum then falls as the enzyme denatures",
          }),
          solution:
            "At high temperature the bonds maintaining the enzyme's tertiary structure break. The active site changes shape permanently (denaturation), so the substrate can no longer bind and the rate of reaction falls to zero.",
        },
      },
      questions: [
        {
          id: "biosl-u1-enzyme-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the role of the active site of an enzyme?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is the region where the substrate binds" },
              { id: "b", text: "It releases energy for the reaction" },
              {
                id: "c",
                text: "It is the part of the enzyme that is denatured",
              },
              {
                id: "d",
                text: "It is the product released after the reaction",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Active site",
                statement:
                  "The active site is the part of the enzyme where the substrate binds to form the enzyme-substrate complex.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The active site is complementary in shape to the substrate.",
                working: "\\text{substrate binding}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Enzymes do not supply energy and are not consumed.",
                working: "\\text{not a fuel}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It is the region where the substrate binds",
            commonErrors: [
              "Thinking the active site is the product or the energy source.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the effect of increasing temperature on the rate of an enzyme-controlled reaction, up to the optimum temperature?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The rate increases because collisions between enzyme and substrate become more frequent",
              },
              { id: "b", text: "The rate decreases because enzymes denature" },
              { id: "c", text: "The rate stays constant" },
              {
                id: "d",
                text: "The rate increases because the enzyme is used up more quickly",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature and enzyme rate",
                statement:
                  "Raising temperature increases kinetic energy and collision frequency, so the rate rises until the optimum, then denaturation causes a fall.",
              },
            ],
            steps: [
              {
                reasoning:
                  "More kinetic energy means more frequent successful collisions.",
                working: "\\text{more collisions}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Enzymes are reusable and are not 'used up'.",
                working: "\\text{reusable}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Rate increases — more frequent enzyme-substrate collisions",
            commonErrors: [
              "Ignoring that the enzyme is unchanged and can be reused repeatedly.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "A student adds a few drops of concentrated acid to a solution containing the enzyme amylase. Explain what happens to the amylase and why this is irreversible.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The amylase is converted into its product starch",
              },
              {
                id: "b",
                text: "The amylase temporarily stops working but recovers when the pH is restored",
              },
              {
                id: "c",
                text: "The amylase is denatured because extreme pH breaks the bonds maintaining its tertiary structure",
              },
              {
                id: "d",
                text: "The amylase works faster because acid increases the rate of reaction",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Denaturation by pH",
                statement:
                  "Extreme pH alters charges on amino acids, breaking bonds that maintain tertiary structure; the active site permanently loses its shape.",
              },
            ],
            steps: [
              {
                reasoning: "Acid is far from the optimum pH for amylase.",
                working: "\\text{pH far from optimum}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bonds maintaining the tertiary structure break and the active site changes shape.",
                working: "\\text{tertiary structure lost}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The change is permanent (denaturation), so the enzyme cannot be reused.",
                working: "\\text{irreversible}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** Denatured — extreme pH breaks bonds maintaining tertiary structure",
            commonErrors: [
              "Saying the enzyme 'recovers' — denaturation is permanent.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A class investigates how temperature affects the rate of starch digestion by amylase. They add amylase to starch suspension, heat each tube to a different temperature for 5 minutes, then add iodine.",
          parts: [
            {
              label: "a",
              prompt:
                "State the independent and dependent variables in this investigation.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how the student should measure the rate of reaction using the iodine test.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why the rate is very low at $5$ °C and at $70$ °C, and why these low rates occur for different reasons.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the investigation — identify one weakness and suggest an improvement.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enzyme factors",
                statement:
                  "Rate rises with temperature to the optimum, then falls as enzymes denature; low temperature slows molecules without denaturing them.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Independent variable: temperature.",
                working: "\\text{temperature}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Dependent variable: rate of starch digestion / time for iodine colour to change.",
                working: "\\text{rate of reaction}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Iodine turns blue-black with starch and stays orange/brown without it.",
                working: "\\text{blue-black to orange}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Time until the colour change indicates all starch has been digested — shorter time = faster rate.",
                working: "\\text{time to colour change}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "At $5$ °C molecules move slowly, so fewer collisions; enzyme is not denatured.",
                working: "\\text{low kinetic energy}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "At $70$ °C the enzyme is denatured — active site permanently lost.",
                working: "\\text{denatured}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Weakness such as subjective colour judgement or only one repeat.",
                working: "\\text{subjective / no repeats}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Improvement such as colourimeter, more repeats, or controlling pH.",
                working: "\\text{colourimeter / repeats / pH}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) IV temperature, DV rate (b) iodine colour change timing (c) 5 °C slow molecules not denatured; 70 °C denatured (d) e.g. subjective colour — use colourimeter and repeats",
            commonErrors: [
              "In (c), saying low temperature also denatures the enzyme — it does not.",
              "In (d), identifying a weakness without a matching improvement.",
            ],
            examinerNote: "A1 A1 for (a); M1 A1 for (b), (c), (d).",
          },
        },
        {
          id: "biosl-u1-enzyme-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the induced-fit model, what happens when the substrate enters the active site?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The enzyme is broken down into products" },
              {
                id: "b",
                text: "The enzyme changes shape slightly to fit the substrate",
              },
              { id: "c", text: "The active site disappears" },
              {
                id: "d",
                text: "The substrate permanently binds to the enzyme",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Induced fit",
                statement:
                  "The substrate binds the active site and the enzyme changes shape slightly to fit it.",
              },
            ],
            steps: [
              {
                reasoning: "The enzyme-substrate complex forms temporarily.",
                working: "\\text{enzyme-substrate complex}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "The enzyme is not consumed or destroyed.",
                working: "\\text{enzyme unchanged}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** The enzyme changes shape slightly to fit the substrate",
            commonErrors: [
              "Thinking the substrate remains permanently attached.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A reaction has an activation energy of $80$ kJ mol$^{-1}$ without an enzyme and $45$ kJ mol$^{-1}$ with the enzyme. Calculate the reduction in activation energy.",
          figure: acctTable(
            ["Condition", "Activation energy"],
            [
              ["Without enzyme", "$80$ kJ mol$^{-1}$"],
              ["With enzyme", "$45$ kJ mol$^{-1}$"],
              ["Reduction", "$80-45=35$ kJ mol$^{-1}$"],
            ],
            { caption: "Activation energy with and without the enzyme" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Reduction", answer: 35, unit: "kJ mol$^{-1}$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Activation energy",
                statement:
                  "Enzymes lower the activation energy needed for a reaction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Subtract the enzyme value from the non-enzyme value.",
                working: "80-45=35",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The reduction is $35$ kJ mol$^{-1}$.",
                working: "35\\text{ kJ mol}^{-1}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The enzyme does not supply energy; it lowers the energy barrier.",
                working: "\\text{lower barrier}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$35$ kJ mol$^{-1}$",
            commonErrors: [
              "Adding the two values instead of subtracting them.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The rate of an enzyme reaction is $8$ units at $30$ °C and $12$ units at $40$ °C. Calculate the increase in rate as a percentage of the rate at $30$ °C.",
          figure: acctTable(
            ["Temperature", "Rate (units)"],
            [
              ["$30$ °C", "$8$"],
              ["$40$ °C", "$12$"],
              ["Increase", "$12-8=4$ units"],
            ],
            { caption: "Reaction rate at two temperatures" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Percentage increase", answer: 50, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "Percentage increase equals increase divided by original value multiplied by $100$.",
              },
            ],
            steps: [
              {
                reasoning: "Increase is $12-8=4$ units.",
                working: "12-8=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage increase is $\\frac{4}{8}\\times100=50\\%$.",
                working: "\\frac{4}{8}\\times100=50",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$50\\%$ increase",
            commonErrors: [
              "Dividing by $12$ instead of the original rate $8$.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What happens to an enzyme after it has catalysed a reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is converted into the product" },
              { id: "b", text: "It moves into the nucleus" },
              { id: "c", text: "It permanently loses its active site" },
              {
                id: "d",
                text: "It is unchanged and can catalyse another reaction",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enzyme reuse",
                statement:
                  "Enzymes are biological catalysts and are unchanged at the end of the reaction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Products are released and the enzyme remains intact.",
                working: "\\text{enzyme unchanged}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The same enzyme can therefore catalyse many reactions.",
                working: "\\text{reusable}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** It is unchanged and can catalyse another reaction",
            commonErrors: ["Thinking enzymes are used up like reactants."],
          },
        },
        {
          id: "biosl-u1-enzyme-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A solution contains $60$ enzyme molecules. Each enzyme can form at most one enzyme-substrate complex at a time. If all enzymes are occupied, calculate the number of complexes and the percentage of enzymes occupied. If only $45$ enzymes are occupied, calculate the percentage occupied.",
          figure: acctTable(
            ["Scenario", "Enzymes occupied", "Percentage occupied"],
            [
              ["All occupied", "$60$ of $60$", "$100\\%$"],
              ["Partially occupied", "$45$ of $60$", "$\\frac{45}{60}\\times100=75\\%$"],
            ],
            { caption: "Enzyme-substrate complex formation" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Maximum complexes", answer: 60 },
              { label: "Percentage occupied", answer: 75, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enzyme saturation",
                statement:
                  "Each enzyme has one active site and can bind one substrate at a time.",
              },
            ],
            steps: [
              {
                reasoning: "Maximum complexes equals the number of enzymes.",
                working: "60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate $\\frac{45}{60}\\times100$.",
                working: "\\frac{45}{60}\\times100=75",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The percentage occupied is $75\\%$.",
                working: "75\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Maximum $=60$ complexes; occupied $=75\\%$",
            commonErrors: [
              "Assuming one enzyme can bind many substrates at once.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Amylase has an optimum pH of about $7$. Calculate the difference between the optimum pH and a solution at pH $3$.",
          response: {
            type: "numeric",
            parts: [{ label: "pH difference", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH difference",
                statement:
                  "Subtract the two pH values to find how far the solution is from the optimum.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate $7-3$.",
                working: "7-3=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The solution is $4$ pH units below the optimum.",
                working: "4\\text{ pH units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$ pH units",
            commonErrors: [
              "Treating pH as a linear concentration rather than a scale.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "At $20$ °C an enzyme solution produces $10$ units of product per minute. At $30$ °C it produces $15$ units and at $40$ °C it produces $22$ units, still below the optimum temperature. Calculate the increase in rate from $20$ °C to $30$ °C, the increase from $30$ °C to $40$ °C, the total increase from $20$ °C to $40$ °C, and the percentage increase from $20$ °C to $40$ °C.",
          figure: acctTable(
            ["Temperature", "Product per minute (units)"],
            [
              ["$20$ °C", "$10$"],
              ["$30$ °C", "$15$"],
              ["$40$ °C", "$22$"],
            ],
            { caption: "Product formation at three temperatures" },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Increase 20 to 30 °C",
                answer: 5,
                unit: "units min$^{-1}$",
              },
              {
                label: "Increase 30 to 40 °C",
                answer: 7,
                unit: "units min$^{-1}$",
              },
              { label: "Total increase", answer: 12, unit: "units min$^{-1}$" },
              { label: "Percentage increase", answer: 120, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate change",
                statement:
                  "Rate increase is the difference in rates; percentage increase uses the original rate as denominator.",
              },
            ],
            steps: [
              {
                reasoning: "Increase from $20$ to $30$ °C is $15-10=5$ units.",
                working: "15-10=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Increase from $30$ to $40$ °C is $22-15=7$ units.",
                working: "22-15=7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total increase is $22-10=12$ units.",
                working: "22-10=12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage increase is $\\frac{12}{10}\\times100=120\\%$.",
                working: "\\frac{12}{10}\\times100=120",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Increases $=5$, $7$ and $12$ units min$^{-1}$; percentage increase $=120\\%$",
            commonErrors: [
              "Using $22$ as the denominator for percentage increase instead of $10$.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A student measures product formation at five temperatures: $10$, $20$, $30$, $40$ and $50$ °C. The rates are $4$, $8$, $12$, $16$ and $14$ units respectively. Calculate the percentage of maximum rate at $50$ °C.",
          figure: graphFigure({
            x: [0, 55],
            y: [0, 18],
            series: [
              {
                kind: "points",
                points: [
                  [10, 4],
                  [20, 8],
                  [30, 12],
                  [40, 16],
                  [50, 14],
                ],
                label: "Rate (units)",
              },
            ],
            points: [
              { at: [40, 16], label: "Maximum", labelOffset: [0, 12] },
              { at: [50, 14], label: "At $50$ °C", labelOffset: [10, -10] },
            ],
            caption: "Rate of product formation versus temperature",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage of maximum", answer: 87.5, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of maximum",
                statement:
                  "Percentage equals value at temperature divided by maximum rate multiplied by $100$.",
              },
            ],
            steps: [
              {
                reasoning: "Identify maximum rate as $16$ units at $40$ °C.",
                working: "\\max=16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate $\\frac{14}{16}\\times100$.",
                working: "\\frac{14}{16}\\times100=87.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The percentage is $87.5\\%$.",
                working: "87.5\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$87.5\\%$",
            commonErrors: [
              "Using $14$ as the maximum instead of identifying $16$ as the maximum.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "An enzyme-catalysed reaction is studied at different temperatures and pH values.",
          parts: [
            {
              label: "a",
              prompt:
                "Explain how temperature affects enzyme activity below and above the optimum.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how pH affects enzyme activity.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe what is meant by denaturation.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Give one example of where denaturation is useful in everyday life.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enzyme factors",
                statement:
                  "Temperature and pH affect enzyme shape and therefore activity; extreme conditions can denature enzymes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Below optimum, increased temperature raises kinetic energy and collision frequency.",
                working: "\\text{more collisions}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Above optimum, denaturation reduces active-site availability.",
                working: "\\text{denaturation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Each enzyme has an optimum pH where active-site charges are correct.",
                working: "\\text{optimum pH}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Extreme pH alters charges and distorts the active site.",
                working: "\\text{active site distorted}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Denaturation is the permanent loss of tertiary structure.",
                working: "\\text{tertiary structure lost}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The active site changes shape and the enzyme cannot bind substrate.",
                working: "\\text{active site lost}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Cooking food denatures enzymes and microbes.",
                working: "\\text{cooking}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "This can make food safer and alter texture.",
                working: "\\text{food safety/texture}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) below optimum more collisions; above optimum denaturation (b) optimum pH maintains active-site shape; extremes distort it (c) permanent loss of tertiary structure/active site (d) cooking denatures enzymes in food",
            commonErrors: [
              "Saying denaturation is reversible.",
              "Confusing low temperature with denaturation.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u1-enzyme-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement about denaturation is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It is a temporary change that reverses when conditions return to normal",
              },
              {
                id: "b",
                text: "It permanently changes the enzyme shape because bonds maintaining tertiary structure break",
              },
              { id: "c", text: "It only occurs in substrate molecules" },
              { id: "d", text: "It increases the rate of reaction" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Denaturation",
                statement:
                  "Denaturation is the permanent loss of an enzyme's tertiary structure and active-site shape.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Bonds maintaining tertiary structure break under extreme conditions.",
                working: "\\text{bonds break}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The change is permanent and the enzyme cannot recover function.",
                working: "\\text{permanent}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** It permanently changes the enzyme shape because bonds maintaining tertiary structure break",
            commonErrors: [
              "Assuming the enzyme refolds when pH or temperature returns to normal.",
            ],
          },
        },
        {
          id: "biosl-u1-enzyme-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A class investigates the effect of pH on the activity of lipase, which has an optimum pH of about $8$.",
          parts: [
            {
              label: "a",
              prompt: "State the independent and dependent variables.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how the student could measure lipase activity using a pH indicator.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why activity is low at pH $3$ and pH $12$.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Suggest two controls needed for a valid comparison.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Evaluate one limitation of using a single indicator colour change as the dependent variable.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enzyme pH investigation",
                statement:
                  "Lipase activity depends on pH; extreme pH distorts the active site and may denature the enzyme.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Independent variable is pH.",
                working: "\\text{pH}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Dependent variable is the rate of lipid digestion or colour-change time.",
                working: "\\text{rate of digestion}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use a lipid suspension with an indicator and record the time for colour change.",
                working: "\\text{colour change timing}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "A shorter time indicates faster lipase activity.",
                working: "\\text{shorter time = faster}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "pH $3$ is far below optimum and changes charges on amino acids.",
                working: "\\text{pH below optimum}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "pH $12$ is far above optimum and may denature the enzyme.",
                working: "\\text{pH above optimum}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Controls include temperature, substrate concentration and enzyme concentration.",
                working: "\\text{temperature, substrate, enzyme}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Give two valid controls.",
                working: "\\text{2 controls}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Colour judgement is subjective and may vary between observers.",
                working: "\\text{subjective}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "A colorimeter or repeats would improve reliability.",
                working: "\\text{colorimeter/repeats}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) IV pH, DV rate of digestion (b) time colour change; shorter = faster (c) pH 3 and 12 distort/denature enzyme (d) control temperature, substrate and enzyme concentration (e) subjective colour; use colorimeter and repeats",
            commonErrors: [
              "Using temperature as the independent variable.",
              "Failing to state controls in (d).",
            ],
            examinerNote:
              "Award marks for variables, method, explanation and evaluation.",
          },
        },
        {
          id: "biosl-u1-enzyme-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement best describes an enzyme?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A lipid that forms membranes" },
              { id: "b", text: "A protein that acts as a biological catalyst" },
              { id: "c", text: "A carbohydrate that provides energy" },
              {
                id: "d",
                text: "A nucleic acid that stores genetic information",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Enzyme",
                statement:
                  "Enzymes are globular proteins that catalyse reactions by lowering activation energy.",
              },
            ],
            steps: [
              {
                reasoning: "Enzymes are proteins.",
                working: "\\text{protein}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "They catalyse reactions without being consumed.",
                working: "\\text{catalyst}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** A protein that acts as a biological catalyst",
            commonErrors: ["Confusing enzymes with substrates or products."],
          },
        },
      ],
    },
    {
      id: "biosl-u1-mitosis",
      title: "The cell cycle and mitosis",
      skill:
        "Describe interphase and the stages of mitosis, and explain the roles of mitosis in growth, repair and asexual reproduction.",
      lesson: {
        sections: [
          {
            heading: "Interphase and the cell cycle",
            figure: processFigure(
              [
                { title: "G1", subtitle: "Growth and normal metabolism", icon: "clock" },
                { title: "S", subtitle: "DNA replication", icon: "dna" },
                { title: "G2", subtitle: "Growth and preparation", icon: "check-circle" },
                { title: "Mitosis + cytokinesis", subtitle: "Nuclear and cell division", icon: "repeat" },
              ],
              { layout: "cycle", loop: true, caption: "The cell cycle — interphase then division" },
            ),
            body: "Before division a cell spends most of its life in **interphase**: **G1** (growth and normal metabolism), **S** (DNA replication — each chromosome becomes two sister chromatids), and **G2** (further growth and preparation for division). Mitosis is nuclear division; **cytokinesis** then divides the cytoplasm to form two daughter cells.",
          },
          {
            heading: "Stages of mitosis",
            figure: processFigure(
              [
                { title: "Prophase", subtitle: "Chromosomes condense; spindle forms", icon: "repeat" },
                { title: "Metaphase", subtitle: "Chromosomes align at the equator", icon: "circle-dot" },
                { title: "Anaphase", subtitle: "Sister chromatids pulled apart", icon: "arrow-right" },
                { title: "Telophase", subtitle: "Nuclei reform; cytokinesis begins", icon: "check-circle" },
              ],
              { caption: "The four stages of mitosis" },
            ),
            body: "**Prophase**: chromosomes condense, the nuclear envelope breaks down, spindle fibres form. **Metaphase**: chromosomes line up at the cell's equator (metaphase plate), attached to spindle fibres at their centromeres. **Anaphase**: sister chromatids are pulled apart to opposite poles. **Telophase**: chromosomes decondense, nuclear envelopes reform, and cytokinesis begins. The result is two genetically identical daughter nuclei.",
          },
          {
            heading: "Why mitosis matters",
            figure: compareTables(
              {
                title: "Correct mitosis",
                columns: ["Feature", "Outcome"],
                rows: [
                  ["Genetic material", "Two identical daughter nuclei"],
                  ["Chromosome number", "Diploid maintained"],
                  ["Uses", "Growth, repair, asexual reproduction"],
                ],
              },
              {
                title: "If control is lost",
                columns: ["Feature", "Outcome"],
                rows: [
                  ["Cell division", "Uncontrolled division"],
                  ["DNA damage", "May not be repaired at checkpoints"],
                  ["Result", "Tumour / cancer"],
                ],
              },
              { caption: "Roles of mitosis and consequences of losing control" },
            ),
            body: "Mitosis produces genetically identical cells, essential for **growth**, **repair** of damaged tissue and **asexual reproduction**. Errors in mitosis can produce cells with the wrong chromosome number, which is one cause of cancer. Cell division is controlled by checkpoints; loss of control leads to uncontrolled division.",
          },
        ],
        keyFormulas: [
          {
            name: "Interphase",
            statement: "G1 (growth) → S (DNA replication) → G2 (preparation)",
          },
          {
            name: "Mitosis order",
            statement: "Prophase → metaphase → anaphase → telophase",
          },
          {
            name: "Result",
            statement: "Two genetically identical diploid daughter cells",
          },
        ],
        workedExample: {
          problem:
            "State the stage of mitosis in which sister chromatids are separated and pulled to opposite poles of the cell.",
          figure: ibBioSlMitosisFigure(
            "Chromosomes aligned at the metaphase plate before anaphase",
          ),
          solution:
            "Anaphase — the spindle fibres shorten and pull the sister chromatids apart towards opposite poles.",
        },
      },
      questions: [
        {
          id: "biosl-u1-mitosis-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "During which stage of the cell cycle is DNA replicated?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "G2 phase" },
              { id: "b", text: "S phase" },
              { id: "c", text: "G1 phase" },
              { id: "d", text: "Mitosis" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interphase",
                statement:
                  "Interphase has three parts: G1 growth, S DNA synthesis/replication, G2 preparation for division.",
              },
            ],
            steps: [
              {
                reasoning: "DNA replication occurs in the S phase.",
                working: "\\text{S phase}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "G1 and G2 are growth and preparation phases.",
                working: "\\text{not G1 or G2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** S phase",
            commonErrors: [
              "Confusing S phase with mitosis — replication happens before division, in interphase.",
            ],
          },
        },
        {
          id: "biosl-u1-mitosis-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What is the main purpose of mitosis in a multicellular organism?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To halve the chromosome number in each cell" },
              { id: "b", text: "To create genetic variation between cells" },
              {
                id: "c",
                text: "To produce gametes with half the chromosome number",
              },
              {
                id: "d",
                text: "To produce genetically identical cells for growth and repair",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mitosis function",
                statement:
                  "Mitosis produces two genetically identical daughter cells, used for growth, repair and asexual reproduction; meiosis produces gametes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mitosis gives identical cells for growth and repair.",
                working: "\\text{identical cells}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gametes and variation come from meiosis, not mitosis.",
                working: "\\text{not meiosis}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** To produce genetically identical cells for growth and repair",
            commonErrors: [
              "Confusing mitosis with meiosis — meiosis makes gametes and introduces variation.",
            ],
          },
        },
        {
          id: "biosl-u1-mitosis-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "During which stage of mitosis do sister chromatids separate and move to opposite poles?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Anaphase" },
              { id: "b", text: "Telophase" },
              { id: "c", text: "Metaphase" },
              { id: "d", text: "Prophase" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stages of mitosis",
                statement:
                  "Prophase: chromosomes condense. Metaphase: line up at equator. Anaphase: chromatids separate to poles. Telophase: nuclei reform.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Metaphase is when chromosomes align at the equator.",
                working: "\\text{metaphase = equator}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Anaphase is when sister chromatids are pulled apart.",
                working: "\\text{anaphase = separation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Telophase is when nuclear envelopes reform.",
                working: "\\text{telophase = reform}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Anaphase",
            commonErrors: [
              "Choosing metaphase — chromosomes are aligned but not yet separated.",
            ],
          },
        },
        {
          id: "biosl-u1-mitosis-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A student is investigating how a culture of human cells behaves over time and observes that some cells divide uncontrollably, forming a tumour.",
          parts: [
            {
              label: "a",
              prompt:
                "State the stage of the cell cycle during which the cell's DNA is replicated.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe the key events of mitosis in correct order.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain how uncontrolled mitosis can lead to a tumour.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Distinguish between mitosis and meiosis, giving one function of each.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cell division",
                statement:
                  "Mitosis produces identical diploid cells for growth and repair; meiosis produces varied haploid gametes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "DNA replication occurs during the S phase of interphase.",
                working: "\\text{S phase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Interphase precedes division.",
                working: "\\text{interphase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Order: prophase, metaphase, anaphase, telophase.",
                working: "\\text{PMAT}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Give a correct key event for at least two stages.",
                working: "\\text{condense, align, separate, reform}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Normally checkpoints control division; loss of control removes the limits on cell numbers.",
                working: "\\text{checkpoints lost}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Rapid, uncontrolled mitosis produces a mass of abnormal cells — a tumour.",
                working: "\\text{tumour}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Mitosis: one division, identical diploid cells, growth/repair.",
                working: "\\text{mitosis: identical, diploid}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Meiosis: two divisions, varied haploid gametes, sexual reproduction.",
                working: "\\text{meiosis: varied, haploid}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) S phase of interphase (b) prophase→metaphase→anaphase→telophase (c) loss of cell-cycle control → uncontrolled division (d) mitosis identical diploid for growth; meiosis varied haploid gametes",
            commonErrors: [
              "In (b), giving stages without key events or wrong order.",
              "In (d), forgetting meiosis involves two divisions.",
            ],
            examinerNote:
              "A1 A1 for (a); M1 A1 for (b); M1 A1 for (c) and (d).",
          },
        },
        {
          id: "biosl-u1-mitosis-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "During which stage of mitosis do chromosomes line up at the equator of the cell?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Anaphase" },
              { id: "b", text: "Telophase" },
              { id: "c", text: "Metaphase" },
              { id: "d", text: "Prophase" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metaphase",
                statement:
                  "In metaphase chromosomes align at the equator and attach to spindle fibres.",
              },
            ],
            steps: [
              {
                reasoning: "The metaphase plate is the equatorial plane.",
                working: "\\text{equator}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Sister chromatids have not yet separated.",
                working: "\\text{not separated}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Metaphase",
            commonErrors: [
              "Choosing anaphase — separation occurs after alignment.",
            ],
          },
        },
        {
          id: "biosl-u1-mitosis-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A cell spends $18$ hours in interphase and $6$ hours in mitosis and cytokinesis. The total cell cycle lasts $24$ hours. Calculate the percentage of the cycle spent in interphase.",
          figure: acctTable(
            ["Phase", "Duration (h)"],
            [
              ["Interphase", "$18$"],
              ["Mitosis + cytokinesis", "$6$"],
              ["Total cycle", "$24$"],
            ],
            { caption: "Time spent in each part of the cell cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Percentage in interphase", answer: 75, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage of cycle",
                statement:
                  "Percentage equals time in phase divided by total cycle time multiplied by $100$.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate $\\frac{18}{24}\\times100$.",
                working: "\\frac{18}{24}\\times100=75",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The cell spends $75\\%$ of its cycle in interphase.",
                working: "75\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$75\\%$",
            commonErrors: ["Using $6/24$ instead of $18/24$."],
          },
        },
        {
          id: "biosl-u1-mitosis-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A human cell has $46$ chromosomes. During S phase each chromosome is replicated to form two sister chromatids. Calculate the number of chromosomes before replication, the number of chromatids after replication, and the number of chromosomes in each daughter cell after mitosis.",
          figure: acctTable(
            ["Stage", "Chromosomes", "Chromatids"],
            [
              ["Before S phase", "$46$", "$46$"],
              ["After S phase", "$46$", "$92$"],
              ["Each daughter cell", "$46$", "$46$"],
            ],
            { caption: "Chromosome and chromatid numbers through the cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Chromosomes before replication", answer: 46 },
              { label: "Chromatids after replication", answer: 92 },
              { label: "Chromosomes per daughter cell", answer: 46 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Chromosome replication",
                statement:
                  "After S phase each chromosome consists of two sister chromatids, but the chromosome number remains unchanged until division.",
              },
            ],
            steps: [
              {
                reasoning: "Before replication there are $46$ chromosomes.",
                working: "46",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "After replication there are $46\\times2=92$ chromatids.",
                working: "46\\times2=92",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each daughter cell receives $46$ chromosomes.",
                working: "46",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Before $=46$; chromatids $=92$; daughter cells $=46$ each",
            commonErrors: [
              "Saying there are $92$ chromosomes after replication — chromatids are not yet separate chromosomes.",
            ],
          },
        },
        {
          id: "biosl-u1-mitosis-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which event occurs during prophase of mitosis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chromosomes line up at the equator" },
              {
                id: "b",
                text: "Sister chromatids are pulled to opposite poles",
              },
              { id: "c", text: "The cytoplasm divides to form two cells" },
              {
                id: "d",
                text: "Chromosomes condense and the nuclear envelope breaks down",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Prophase",
                statement:
                  "In prophase chromosomes condense, the nuclear envelope breaks down and spindle fibres form.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Chromosome condensation and envelope breakdown are prophase events.",
                working: "\\text{condense + envelope}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Alignment occurs in metaphase and separation in anaphase.",
                working: "\\text{not metaphase/anaphase}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Chromosomes condense and the nuclear envelope breaks down",
            commonErrors: [
              "Choosing metaphase — that is when chromosomes align.",
            ],
          },
        },
        {
          id: "biosl-u1-mitosis-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The four stages of mitosis take $1$, $2$, $2$ and $1$ minutes respectively. Calculate the total time spent in mitosis.",
          figure: acctTable(
            ["Stage", "Duration (min)"],
            [
              ["Prophase", "$1$"],
              ["Metaphase", "$2$"],
              ["Anaphase", "$2$"],
              ["Telophase", "$1$"],
              ["Total", "$1+2+2+1=6$"],
            ],
            { caption: "Duration of each stage of mitosis" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total mitosis time", answer: 6, unit: "minutes" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Total time",
                statement: "Add the durations of all stages.",
              },
            ],
            steps: [
              {
                reasoning: "Add $1+2+2+1$.",
                working: "1+2+2+1=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The total time is $6$ minutes.",
                working: "6\\text{ min}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$ minutes",
            commonErrors: ["Forgetting to include all four stages."],
          },
        },
        {
          id: "biosl-u1-mitosis-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A diploid cell has $8$ chromosomes. After mitosis, two daughter cells are formed. Calculate the number of chromosomes in each daughter cell and the total number of chromosomes in both daughter cells.",
          figure: acctTable(
            ["Cell", "Chromosomes"],
            [
              ["Parent cell", "$8$"],
              ["Each daughter cell", "$8$"],
              ["Both daughter cells", "$16$"],
            ],
            { caption: "Chromosome number before and after mitosis" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Chromosomes per daughter cell", answer: 8 },
              { label: "Total chromosomes in daughters", answer: 16 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mitosis chromosome number",
                statement:
                  "Mitosis produces daughter cells with the same chromosome number as the parent.",
              },
            ],
            steps: [
              {
                reasoning: "Each daughter cell has $8$ chromosomes.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Two cells give $8\\times2=16$ chromosomes in total.",
                working: "8\\times2=16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The chromosome number is conserved overall.",
                working: "16\\text{ total}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Each daughter $=8$; total $=16$",
            commonErrors: ["Halving the chromosome number as in meiosis."],
          },
        },
        {
          id: "biosl-u1-mitosis-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "In a cell population, mitosis occupies $10\\%$ of the cell cycle. If $5000$ cells are in the population, calculate how many are expected to be in mitosis at any one time.",
          response: {
            type: "numeric",
            parts: [{ label: "Cells in mitosis", answer: 500 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage population",
                statement:
                  "Number in phase equals percentage divided by $100$ multiplied by total population.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate $0.10\\times5000$.",
                working: "0.10\\times5000=500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Approximately $500$ cells are in mitosis.",
                working: "500",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$500$ cells",
            commonErrors: [
              "Calculating $10\\%$ of $5000$ as $50$ instead of $500$.",
            ],
          },
        },
        {
          id: "biosl-u1-mitosis-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "One parent cell has $10$ chromosomes and undergoes four successive rounds of mitosis with cytokinesis after each division. Calculate the number of cells after the first division, after two divisions, after four divisions, and the total number of chromosomes in all cells after four divisions.",
          figure: acctTable(
            ["Divisions completed", "Number of cells", "Chromosomes per cell", "Total chromosomes"],
            [
              ["$1$", "$2$", "$10$", "$20$"],
              ["$2$", "$4$", "$10$", "$40$"],
              ["$4$", "$16$", "$10$", "$160$"],
            ],
            { caption: "Cell number doubling each round of mitosis" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Cells after first division", answer: 2 },
              { label: "Cells after two divisions", answer: 4 },
              { label: "Cells after four divisions", answer: 16 },
              { label: "Total chromosomes", answer: 160 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mitosis and cell number",
                statement:
                  "Each mitotic division doubles the number of cells while each daughter cell keeps the parent chromosome number.",
              },
            ],
            steps: [
              {
                reasoning: "One division produces $2$ cells.",
                working: "2^1=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two divisions produce $2^2=4$ cells.",
                working: "2^2=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Four divisions produce $2^4=16$ cells.",
                working: "2^4=16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total chromosomes are $16\\times10=160$.",
                working: "16\\times10=160",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cells $=2$, $4$ and $16$; total chromosomes $=160$",
            commonErrors: [
              "Adding $2$ cells per division instead of multiplying by $2$.",
              "Halving chromosome numbers as in meiosis.",
            ],
          },
        },
        {
          id: "biosl-u1-mitosis-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "A student observes onion root tip cells under a microscope and identifies cells in different stages of division.",
          parts: [
            {
              label: "a",
              prompt: "Describe the key events of prophase and metaphase.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe the key events of anaphase and telophase.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why root tip cells are a useful source for observing mitosis.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest why only a small fraction of cells may be observed in mitosis at one time.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mitosis",
                statement:
                  "Mitosis is nuclear division producing two genetically identical daughter nuclei.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Prophase: chromosomes condense, nuclear envelope breaks down, spindle forms.",
                working: "\\text{prophase events}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Metaphase: chromosomes align at the equator.",
                working: "\\text{metaphase alignment}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Anaphase: sister chromatids separate and move to opposite poles.",
                working: "\\text{anaphase separation}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Telophase: chromosomes decondense and nuclear envelopes reform.",
                working: "\\text{telophase reform}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Root tips contain actively dividing meristem cells.",
                working: "\\text{meristem}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "This makes mitotic stages easier to find.",
                working: "\\text{many dividing cells}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Most cells are in interphase, which lasts much longer than mitosis.",
                working: "\\text{interphase longer}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Therefore few cells are caught in mitosis at any instant.",
                working: "\\text{snapshot}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) prophase condensation/envelope breakdown; metaphase alignment (b) anaphase chromatid separation; telophase reform (c) root tips have many dividing meristem cells (d) most cells are in interphase",
            commonErrors: [
              "Giving only stage names without key events.",
              "Saying all cells are constantly dividing.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u1-mitosis-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "What is cytokinesis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The separation of homologous chromosomes" },
              {
                id: "b",
                text: "The division of the cytoplasm to form two daughter cells",
              },
              { id: "c", text: "The replication of DNA in S phase" },
              { id: "d", text: "The division of the nucleus during mitosis" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cytokinesis",
                statement:
                  "Cytokinesis is the division of the cytoplasm after nuclear division to produce two daughter cells.",
              },
            ],
            steps: [
              {
                reasoning: "Cytokinesis divides the cytoplasm.",
                working: "\\text{cytoplasm division}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Nuclear division is mitosis, not cytokinesis.",
                working: "\\text{not mitosis}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** The division of the cytoplasm to form two daughter cells",
            commonErrors: ["Confusing cytokinesis with mitosis."],
          },
        },
        {
          id: "biosl-u1-mitosis-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A tissue culture experiment shows that cells with damaged DNA continue to divide and form a tumour.",
          parts: [
            {
              label: "a",
              prompt:
                "State the stage of the cell cycle when DNA is replicated.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe the order of mitosis and name one key event in each stage.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain how errors in mitosis can produce cells with abnormal chromosome numbers.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain why uncontrolled mitosis can form a tumour.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Suggest one normal control mechanism that may fail in cancer cells.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cell cycle control",
                statement:
                  "Normal checkpoints control cell division; loss of control can cause uncontrolled mitosis and tumours.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "DNA replication occurs in S phase of interphase.",
                working: "\\text{S phase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Interphase precedes mitosis.",
                working: "\\text{interphase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Correct order: prophase, metaphase, anaphase, telophase.",
                working: "\\text{PMAT}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Give key events such as condensation, alignment, separation and reform.",
                working: "\\text{key events}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Cytokinesis follows to divide the cytoplasm.",
                working: "\\text{cytokinesis}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Errors such as non-disjunction can move wrong numbers of chromatids.",
                working: "\\text{non-disjunction}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This produces daughter cells with abnormal chromosome numbers.",
                working: "\\text{abnormal number}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Checkpoints normally stop damaged cells from dividing.",
                working: "\\text{checkpoints}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "If control is lost, cells divide rapidly and form a mass called a tumour.",
                working: "\\text{tumour}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "For example, the cell-cycle checkpoint that detects DNA damage may fail.",
                working: "\\text{checkpoint failure}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) S phase (b) prophase/metaphase/anaphase/telophase with key events; cytokinesis follows (c) errors such as non-disjunction cause abnormal chromosome numbers (d) loss of cell-cycle control causes rapid division (e) DNA-damage checkpoint fails",
            commonErrors: [
              "Calling cytokinesis part of mitosis.",
              "Saying mitosis itself causes cancer — loss of control does.",
            ],
            examinerNote:
              "Award marks for correct order, mechanism and control explanation.",
          },
        },
        {
          id: "biosl-u1-mitosis-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A parent cell has $10$ chromosomes and undergoes three successive rounds of mitosis with cytokinesis after each round. Calculate the number of cells produced and the total number of chromosomes in all the daughter cells.",
          response: {
            type: "numeric",
            parts: [
              { label: "Number of cells", answer: 8 },
              { label: "Total chromosomes", answer: 80 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mitosis result",
                statement:
                  "Each round of mitosis doubles the cell number while each daughter cell keeps the parent chromosome number.",
              },
            ],
            steps: [
              {
                reasoning: "Three divisions give $2^3=8$ cells.",
                working: "2^3=8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each cell has $10$ chromosomes.",
                working: "10\\text{ per cell}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Total chromosomes $=8\\times10=80$.",
                working: "8\\times10=80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cells $=8$; total chromosomes $=80$",
            commonErrors: ["Halving chromosome numbers as in meiosis."],
          },
        },
        {
          id: "biosl-u1-mitosis-q17",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The figure shows a cell during mitosis. The chromosomes are aligned at the equator and each consists of two sister chromatids joined at the centromere.",
          figure: ibBioSlMitosisFigure(
            "Cell in mitosis — use the figure to identify the stage",
          ),
          parts: [
            {
              label: "a",
              prompt:
                "Identify the stage of mitosis shown and justify your answer using evidence from the figure.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe what happens to the chromosomes in the next stage of mitosis.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metaphase",
                statement:
                  "In metaphase the chromosomes line up at the equator (metaphase plate), attached to spindle fibres at their centromeres.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The stage is metaphase — chromosomes are aligned at the equator/metaphase plate.",
                working: "\\text{metaphase}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "Justification: the figure shows all chromosomes at the cell's centre attached to spindle fibres.",
                working: "\\text{equator + spindle attachment}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "In anaphase the centromeres divide and sister chromatids are pulled to opposite poles by the spindle fibres.",
                working: "\\text{chromatids to opposite poles}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each chromatid is now an individual chromosome moving to a daughter nucleus.",
                working: "\\text{daughter nuclei forming}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) metaphase — chromosomes aligned at the equator attached to spindle fibres (b) anaphase — sister chromatids separate and move to opposite poles",
            commonErrors: [
              "Calling it anaphase because chromatids are visible — alignment at the equator is the key evidence for metaphase.",
              "Saying chromosomes 'duplicate' in anaphase — they were already replicated in S phase.",
            ],
            examinerNote: "M1 A1 for (a); M1 A1 for (b).",
          },
        },
      ],
    },
  ],
};
