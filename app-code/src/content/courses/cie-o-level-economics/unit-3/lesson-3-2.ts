import type { Lesson } from "../../../types.ts";

export const lesson32: Lesson = {
  id: "olec-u3-lesson-3-2",
  code: "3-2",
  title: "Revenue and Profit",
  goal: "I CAN calculate total revenue, average revenue and profit.",
  standards: ["2281 3.2"],
  vocabulary: [
    { term: "Total revenue (TR)", definition: "Total income from sales." },
    { term: "Average revenue (AR)", definition: "Revenue per unit sold." },
    {
      term: "Marginal revenue (MR)",
      definition: "Additional revenue from one more unit.",
    },
    { term: "Profit", definition: "Total revenue minus total cost." },
    {
      term: "Normal profit",
      definition: "Minimum profit needed to keep resources in current use.",
    },
    { term: "Supernormal profit", definition: "Profit above normal profit." },
    { term: "Loss", definition: "When total cost exceeds total revenue." },
  ],
  concepts: [
    {
      id: "olec-u3-revenue",
      title: "Revenue and profit",
      skill: "Calculate TR, AR, MR and profit for a firm.",
      lesson: {
        sections: [
          {
            heading: "Revenue types",
            body: "- **Total revenue** = price × quantity.\n- **Average revenue** = TR / quantity (= price).\n- **Marginal revenue** = change in TR / change in quantity.",
          },
          {
            heading: "Profit",
            body: "Profit = TR - TC. Normal profit = minimum to keep resources employed. Supernormal = above normal. Loss = TC > TR.",
          },
          {
            heading: "Maximising profit",
            body: "Firms maximise profit where marginal revenue = marginal cost (MR = MC).",
          },
        ],
        keyFormulas: [
          { name: "TR", statement: "Price × Quantity" },
          { name: "Profit", statement: "TR - TC" },
          { name: "MR=MC", statement: "Profit maximisation condition" },
        ],
        workedExample: {
          problem: "Price $10, sell 500 units. TR? Profit if TC = $4000?",
          solution: "TR = 10×500 = $5000. Profit = 5000-4000 = $1000.",
        },
      },
      questions: [
        {
          id: "olec-u3-rv-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Total revenue equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Profit × quantity" },
              { id: "b", text: "Cost × quantity" },
              { id: "c", text: "Price × quantity" },
              { id: "d", text: "Price + quantity" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [{ kind: "definition", name: "TR", statement: "P×Q." }],
            steps: [
              { reasoning: "Correct formula.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-rv-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Price $20, sell 300 units, TC $5000. Profit?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "principle", name: "Profit", statement: "TR - TC." },
            ],
            steps: [
              {
                reasoning: "TR = 6000; profit = 6000-5000 = $1000.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "$1,000",
          },
        },
        {
          id: "olec-u3-rv-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why firms maximise profit where MR = MC.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "principle", name: "Profit max", statement: "MR=MC." },
            ],
            steps: [
              {
                reasoning: "If MR > MC, produce more (adds profit).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "If MR < MC, produce less (saves money).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "MR = MC is optimal point.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "MR=MC maximises profit — produce until marginal benefit equals marginal cost.",
          },
        },
        {
          id: "olec-u3-rv-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Revenue and profit review.",
          parts: [
            { label: "a", prompt: "TR formula?", marks: 1 },
            { label: "b", prompt: "AR vs MR?", marks: 2 },
            { label: "c", prompt: "Profit formula?", marks: 1 },
            {
              label: "d",
              prompt: "P=$15, Q=400, TC=$4500. TR & profit?",
              marks: 2,
            },
            { label: "e", prompt: "Normal vs supernormal profit?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Revenue/profit",
                statement: "Concepts and calculation.",
              },
            ],
            steps: [
              { part: "a", reasoning: "P × Q.", marks: 1, markCode: "AO1" },
              {
                part: "b",
                reasoning: "AR=price; MR=change in TR.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct distinction.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "TR - TC.", marks: 1, markCode: "AO1" },
              {
                part: "d",
                reasoning: "TR=6000, profit=1500.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "e",
                reasoning: "Normal=minimum to stay; supernormal=above normal.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "Both defined.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Clear distinction.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) TR=P×Q (b) AR vs MR (c) TR-TC (d) 6000/1500 (e) normal vs supernormal",
          },
        },
        {
          id: "olec-u3-rv-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Total revenue is calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Price + quantity" },
              { id: "b", text: "Quantity / price" },
              { id: "c", text: "Price × quantity sold" },
              { id: "d", text: "Total cost - total revenue" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Total revenue",
                statement: "P × Q.",
              },
            ],
            steps: [
              {
                reasoning: "Total revenue = price times quantity.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-rv-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Average revenue is calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total cost / quantity" },
              { id: "b", text: "Total revenue / quantity sold" },
              { id: "c", text: "Price + cost" },
              { id: "d", text: "Total revenue × quantity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Average revenue",
                statement: "TR / Q.",
              },
            ],
            steps: [
              {
                reasoning:
                  "AR equals revenue per unit sold — the same as price.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-rv-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Normal profit is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Profit above normal levels" },
              { id: "b", text: "Zero profit" },
              { id: "c", text: "Total revenue minus wages" },
              {
                id: "d",
                text: "The minimum profit needed to keep resources in their current use",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Normal profit",
                statement: "Minimum to stay in business.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Normal profit keeps resources employed in their current use.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u3-rv-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Supernormal profit is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total revenue minus fixed costs only" },
              { id: "b", text: "Profit earned above normal profit" },
              { id: "c", text: "The same as normal profit" },
              { id: "d", text: "Profit below normal levels" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Supernormal profit",
                statement: "Above normal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Supernormal profit exceeds the minimum needed to keep resources.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-rv-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A firm is making a loss when…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Output is at maximum capacity" },
              { id: "b", text: "Total cost exceeds total revenue" },
              { id: "c", text: "Total revenue exceeds total cost" },
              { id: "d", text: "Profit equals normal profit" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Loss", statement: "TC > TR." },
            ],
            steps: [
              {
                reasoning: "When costs exceed revenue the firm makes a loss.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-rv-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A firm sells 200 units at a price of $25 each. Calculate total revenue.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Total revenue",
                statement: "TR = P × Q.",
              },
            ],
            steps: [
              {
                reasoning: "TR = 25 × 200 = $5,000.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "$5,000",
          },
        },
        {
          id: "olec-u3-rv-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A firm has total revenue of $12,000 from selling 600 units. (a) Calculate average revenue per unit. (b) What is the price of each unit?",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20, unit: "$" },
              { label: "b", answer: 20, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Average revenue",
                statement: "AR = TR / Q.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "AR = 12000/600 = $20.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "AR equals the price, so price = $20.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $20 (b) $20",
          },
        },
        {
          id: "olec-u3-rv-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "When output rises by 40 units, total revenue rises by $800. (a) Calculate marginal revenue per unit. (b) State the formula used.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 20, unit: "$ per unit" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Marginal revenue",
                statement: "MR = ΔTR / ΔQ.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "MR = 800/40 = $20 per unit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Formula MR = ΔTR/ΔQ stated or applied.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "$20 per unit",
          },
        },
        {
          id: "olec-u3-rv-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A firm sells at a price of $20 with total cost of $4,000 (assumed constant). (a) Calculate the break-even output. (b) Calculate profit at an output of 250 units.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 200, unit: "units" },
              { label: "b", answer: 1000, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Break-even", statement: "TR = TC." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Break-even Q = 4000/20 = 200 units.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Profit = (20 × 250) - 4000 = $1,000.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 200 units (b) $1,000",
          },
        },
        {
          id: "olec-u3-rv-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the difference between average revenue and marginal revenue.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "AR vs MR",
                statement: "Per-unit vs extra-unit revenue.",
              },
            ],
            steps: [
              {
                reasoning: "AR = TR/Q — revenue per unit sold (= price).",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "MR = ΔTR/ΔQ — revenue from selling one more unit.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "AR is average revenue per unit; MR is the extra revenue from one more unit.",
          },
        },
        {
          id: "olec-u3-rv-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a firm might continue producing even when it is making a loss.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Loss-making",
                statement: "Covering fixed costs.",
              },
            ],
            steps: [
              {
                reasoning: "Shutting down means still paying fixed costs.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Producing covers part of fixed costs through revenue.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Loss is smaller than the loss from closing down.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Operating covers fixed costs, reducing the overall loss.",
          },
        },
        {
          id: "olec-u3-rv-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Revenue and profit extended review.",
          parts: [
            {
              label: "a",
              prompt: "Give the formula for total revenue.",
              marks: 1,
            },
            { label: "b", prompt: "Define average revenue.", marks: 1 },
            { label: "c", prompt: "Define marginal revenue.", marks: 1 },
            { label: "d", prompt: "Give the formula for profit.", marks: 1 },
            {
              label: "e",
              prompt: "P = $30, Q = 300, TC = $7,000. Calculate TR and profit.",
              marks: 2,
            },
            {
              label: "f",
              prompt:
                "Distinguish normal profit, supernormal profit and a loss.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Revenue/profit",
                statement: "Concepts and calculation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "TR = P × Q.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "AR = TR/Q — revenue per unit.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "MR = ΔTR/ΔQ — revenue from extra unit.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Profit = TR - TC.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "TR = 9000; profit = 9000 - 7000 = $2,000.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "f",
                reasoning:
                  "Normal = minimum to stay; supernormal = above normal; loss = TC > TR.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "f",
                reasoning: "All three distinguished.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Clear distinction.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a)-(f) formulas, calculation, profit types",
          },
        },
      ],
    },
    {
      id: "olec-u3-mc",
      title: "Marginal Cost and Revenue",
      skill: "Understand marginal concepts and their role in decision-making.",
      lesson: {
        sections: [
          {
            heading: "Marginal cost",
            body: "MC = change in total cost / change in quantity. The cost of producing one more unit.",
          },
          {
            heading: "Marginal revenue",
            body: "MR = change in total revenue / change in quantity. The revenue from selling one more unit.",
          },
          {
            heading: "Decision rule",
            body: "Produce more while MR > MC. Stop when MR = MC. This maximises profit.",
          },
        ],
        keyFormulas: [
          { name: "MC", statement: "ΔTC / ΔQ" },
          { name: "MR", statement: "ΔTR / ΔQ" },
        ],
        workedExample: {
          problem:
            "TC rises from $5000 to $5500 when output increases 100→110. MC? If MR = $60, should output increase?",
          solution:
            "MC = 500/10 = $50. MR ($60) > MC ($50) → yes, produce more.",
        },
      },
      questions: [
        {
          id: "olec-u3-mcr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Marginal cost is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total cost" },
              { id: "b", text: "Cost of producing one more unit" },
              { id: "c", text: "Average cost" },
              { id: "d", text: "Fixed cost" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "MC", statement: "Extra unit cost." },
            ],
            steps: [
              { reasoning: "Marginal = extra.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-mcr-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "TC rises $200 when output increases 20 units. MC?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "principle", name: "MC calc", statement: "ΔTC/ΔQ." },
            ],
            steps: [
              { reasoning: "MC = 200/20 = $10.", marks: 1, markCode: "AO2" },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "$10",
          },
        },
        {
          id: "olec-u3-mcr-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the decision rule MR = MC.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "principle", name: "MR=MC", statement: "Profit max." },
            ],
            steps: [
              {
                reasoning: "Produce while MR > MC (adds profit).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Stop when MR = MC (optimal).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "If MR < MC, reduce output.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Produce until marginal revenue equals marginal cost — maximises profit.",
          },
        },
        {
          id: "olec-u3-mcr-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Marginal concepts review.",
          parts: [
            { label: "a", prompt: "Define MC.", marks: 1 },
            { label: "b", prompt: "Define MR.", marks: 1 },
            { label: "c", prompt: "MC formula?", marks: 1 },
            { label: "d", prompt: "MR formula?", marks: 1 },
            { label: "e", prompt: "TC +$300, Q +30. MC?", marks: 1 },
            {
              label: "f",
              prompt: "If MR=$15, MC=$10, produce more?",
              marks: 2,
            },
            { label: "g", prompt: "Why MR=MC maximises profit?", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Marginal",
                statement: "MC, MR, decision rule.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Cost of extra unit.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Revenue from extra unit.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "c", reasoning: "ΔTC/ΔQ.", marks: 1, markCode: "AO1" },
              { part: "d", reasoning: "ΔTR/ΔQ.", marks: 1, markCode: "AO1" },
              { part: "e", reasoning: "$10.", marks: 1, markCode: "AO2" },
              {
                part: "f",
                reasoning: "Yes — MR>MC adds profit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Correct decision.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "g",
                reasoning: "Produce until marginal benefit = marginal cost.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "g",
                reasoning: "Clear reasoning.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) MC def (b) MR def (c) ΔTC/ΔQ (d) ΔTR/ΔQ (e) 10 (f) yes (g) optimal",
          },
        },
        {
          id: "olec-u3-mcr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Marginal revenue is calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Change in total revenue / change in quantity" },
              { id: "b", text: "Price × quantity" },
              { id: "c", text: "Change in total cost / change in quantity" },
              { id: "d", text: "Total revenue / quantity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Marginal revenue",
                statement: "ΔTR / ΔQ.",
              },
            ],
            steps: [
              {
                reasoning: "MR measures the revenue from one more unit.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u3-mcr-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Marginal cost is calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Change in revenue / change in quantity" },
              { id: "b", text: "Change in total cost / change in quantity" },
              { id: "c", text: "Total cost / quantity" },
              { id: "d", text: "Total cost + quantity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Marginal cost",
                statement: "ΔTC / ΔQ.",
              },
            ],
            steps: [
              {
                reasoning: "MC measures the cost of one more unit.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-mcr-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A firm should increase output while…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Average cost is rising" },
              { id: "b", text: "Total cost exceeds total revenue" },
              { id: "c", text: "Marginal revenue exceeds marginal cost" },
              { id: "d", text: "Marginal revenue is below marginal cost" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "MR > MC",
                statement: "Produce more.",
              },
            ],
            steps: [
              {
                reasoning: "Each extra unit adds to profit when MR > MC.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-mcr-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A firm maximises profit where…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total revenue equals total cost" },
              { id: "b", text: "Average revenue equals average cost" },
              { id: "c", text: "Marginal revenue equals marginal cost" },
              { id: "d", text: "Price equals marginal cost" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "MR = MC",
                statement: "Profit maximisation.",
              },
            ],
            steps: [
              {
                reasoning: "MR = MC is the optimal output level.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-mcr-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "If marginal revenue falls below marginal cost, the firm should…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Keep output unchanged" },
              { id: "b", text: "Increase output" },
              { id: "c", text: "Reduce output" },
              { id: "d", text: "Raise prices always" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "MR < MC",
                statement: "Reduce output.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Extra units would reduce profit, so output should fall.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-mcr-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Total revenue rises by $300 when output increases by 25 units. Calculate marginal revenue per unit.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 12, unit: "$ per unit" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Marginal revenue",
                statement: "MR = ΔTR / ΔQ.",
              },
            ],
            steps: [
              {
                reasoning: "MR = 300/25 = $12 per unit.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "$12 per unit",
          },
        },
        {
          id: "olec-u3-mcr-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Total cost rises by $450 when output increases by 50 units. (a) Calculate marginal cost per unit. (b) State the formula used.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 9, unit: "$ per unit" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Marginal cost",
                statement: "MC = ΔTC / ΔQ.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "MC = 450/50 = $9 per unit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Formula MC = ΔTC/ΔQ applied correctly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "$9 per unit",
          },
        },
        {
          id: "olec-u3-mcr-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "At output of 100, TR = $2,000 and TC = $1,500. At output of 110, TR = $2,200 and TC = $1,650. (a) Calculate marginal revenue. (b) Calculate marginal cost.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20, unit: "$ per unit" },
              { label: "b", answer: 15, unit: "$ per unit" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Marginal values",
                statement: "MR and MC.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "MR = (2200 - 2000)/10 = $20.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "MC = (1650 - 1500)/10 = $15.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $20 (b) $15",
          },
        },
        {
          id: "olec-u3-mcr-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A firm has marginal revenue of $25 and marginal cost of $15 per unit. (a) Calculate the extra profit from producing one more unit. (b) Should the firm produce more or less?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 10, unit: "$ per unit" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "MR - MC",
                statement: "Marginal profit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Extra profit = 25 - 15 = $10 per unit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "MR > MC so output should increase.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "$10 — produce more",
          },
        },
        {
          id: "olec-u3-mcr-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why firms use marginal analysis to make production decisions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Marginal analysis",
                statement: "Decision-making.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Marginal values show whether the next unit adds to or reduces profit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "This guides output decisions more precisely than totals alone.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Marginal analysis identifies the profit-maximising output level.",
          },
        },
        {
          id: "olec-u3-mcr-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain what happens to profit when marginal revenue is greater than, equal to, and less than marginal cost.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "MR vs MC",
                statement: "Profit effects.",
              },
            ],
            steps: [
              {
                reasoning:
                  "MR > MC: each extra unit adds profit — increase output.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "MR = MC: profit is maximised — optimal output.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "MR < MC: extra units reduce profit — decrease output.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Produce until MR = MC; beyond that profit falls.",
          },
        },
        {
          id: "olec-u3-mcr-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Marginal concepts extended review.",
          parts: [
            { label: "a", prompt: "Define marginal cost.", marks: 1 },
            { label: "b", prompt: "Define marginal revenue.", marks: 1 },
            { label: "c", prompt: "Give the formula for MC.", marks: 1 },
            { label: "d", prompt: "Give the formula for MR.", marks: 1 },
            {
              label: "e",
              prompt: "TC rises $500, Q rises 50. Calculate MC.",
              marks: 1,
            },
            {
              label: "f",
              prompt:
                "If MR = $20 and MC = $14, should output rise or fall? Explain.",
              marks: 2,
            },
            {
              label: "g",
              prompt: "Why does MR = MC maximise profit?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Marginal",
                statement: "MC, MR, decision rule.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Cost of producing one more unit.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Revenue from selling one more unit.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "MC = ΔTC / ΔQ.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "MR = ΔTR / ΔQ.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "MC = 500/50 = $10.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Rise — MR > MC so extra units add $6 profit each.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Correct decision explained.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "g",
                reasoning:
                  "Produce until marginal benefit equals marginal cost.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "g",
                reasoning: "Clear reasoning.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a)-(g) definitions, formulas, calculation, decision rule",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olec-u3-3-2-notes",
      title: "Revenue and profit — notes",
      summary: "TR, AR, MR and profit maximisation.",
      sections: [
        {
          heading: "Revenue",
          body: "TR=P×Q; AR=price; MR=ΔTR/ΔQ. Profit=TR-TC.",
        },
        {
          heading: "Decision",
          body: "Produce while MR>MC; stop at MR=MC — maximises profit.",
        },
      ],
    },
  ],
};
