import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "olec-u3-lesson-3-1",
  code: "3-1",
  title: "Production and Productivity",
  goal: "I CAN explain production, productivity and the law of diminishing returns.",
  standards: ["2281 3.1"],
  vocabulary: [
    { term: "Production", definition: "Transforming inputs into outputs." },
    { term: "Productivity", definition: "Output per unit of input." },
    { term: "Total product", definition: "Total output produced." },
    {
      term: "Marginal product",
      definition: "Additional output from one more unit of input.",
    },
    {
      term: "Diminishing returns",
      definition: "Each additional input adds less output.",
    },
    {
      term: "Fixed factor",
      definition: "Input that doesn't change with output (factory size).",
    },
    {
      term: "Variable factor",
      definition: "Input that changes with output (labour, materials).",
    },
  ],
  concepts: [
    {
      id: "olec-u3-production",
      title: "Production and productivity",
      skill: "Explain production, productivity and diminishing returns.",
      lesson: {
        sections: [
          {
            heading: "Production",
            body: "Combining factors of production (land, labour, capital) to create goods/services. Total product = total output.",
          },
          {
            heading: "Productivity",
            body: "Output per unit input. Higher productivity = more efficient. Improved by better technology, training, organisation.",
          },
          {
            heading: "Diminishing returns",
            body: "With fixed factors (e.g. factory size), adding more variable factors (workers) eventually yields smaller increases in output — marginal product declines.",
          },
        ],
        keyFormulas: [
          { name: "Productivity", statement: "Total output / Total input" },
          {
            name: "Marginal product",
            statement: "Change in output / Change in input",
          },
        ],
        workedExample: {
          problem:
            "A factory produces 1000 units with 10 workers. Productivity? If workers increase to 20 but output only reaches 1500, what happens?",
          solution:
            "Initial productivity = 100/unit. New = 75/unit — productivity fell, showing diminishing returns.",
        },
      },
      questions: [
        {
          id: "olec-u3-prod-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Productivity is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total cost" },
              { id: "b", text: "Output per unit of input" },
              { id: "c", text: "Total output" },
              { id: "d", text: "Number of workers" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Productivity",
                statement: "Output/input.",
              },
            ],
            steps: [
              { reasoning: "Efficiency measure.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-prod-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Define diminishing returns.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diminishing returns",
                statement: "Declining marginal product.",
              },
            ],
            steps: [
              {
                reasoning: "Each additional input adds less output.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "Each extra unit of variable input adds less output when fixed factors are constant.",
          },
        },
        {
          id: "olec-u3-prod-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why diminishing returns occurs.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diminishing returns",
                statement: "Fixed factors.",
              },
            ],
            steps: [
              {
                reasoning: "Fixed factors (space, machinery) become crowded.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Extra workers have less to work with.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Each additional worker adds less output.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Fixed factors become crowded — extra inputs yield less additional output.",
          },
        },
        {
          id: "olec-u3-prod-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Production review.",
          parts: [
            { label: "a", prompt: "Define production.", marks: 1 },
            { label: "b", prompt: "Define productivity.", marks: 1 },
            { label: "c", prompt: "Formula for productivity?", marks: 1 },
            { label: "d", prompt: "Fixed vs variable factors?", marks: 2 },
            { label: "e", prompt: "Explain diminishing returns.", marks: 2 },
            { label: "f", prompt: "How to improve productivity?", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Production",
                statement: "Concepts and applications.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Transforming inputs to outputs.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Output per input.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Output / Input.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Fixed=constant; variable=changes.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Correct distinction.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Extra inputs add less output.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Clear explanation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "f",
                reasoning: "Training, technology, better organisation.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "f",
                reasoning: "Clear methods.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "(a) def (b) def (c) formula (d) fixed/var (e) dim returns (f) methods",
          },
        },
        {
          id: "olec-u3-prod-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a fixed factor of production?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Raw materials" },
              { id: "b", text: "Hourly-paid workers" },
              { id: "c", text: "Packaging materials" },
              { id: "d", text: "The size of the factory" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fixed factor",
                statement: "Does not change with output.",
              },
            ],
            steps: [
              {
                reasoning: "Factory size stays constant regardless of output.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u3-prod-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a variable factor of production?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Land" },
              { id: "b", text: "Long-term machinery" },
              { id: "c", text: "Factory buildings" },
              { id: "d", text: "Labour" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Variable factor",
                statement: "Changes with output.",
              },
            ],
            steps: [
              {
                reasoning: "Labour can be increased or decreased with output.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u3-prod-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Labour productivity is measured as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Output per worker" },
              { id: "b", text: "Number of workers employed" },
              { id: "c", text: "Total output" },
              { id: "d", text: "Total cost of labour" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Productivity",
                statement: "Output per input.",
              },
            ],
            steps: [
              {
                reasoning: "Productivity = output divided by input.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u3-prod-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which of the following would most likely improve labour productivity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Better training for workers" },
              { id: "b", text: "Buying fewer machines" },
              { id: "c", text: "Reducing wages below market rate" },
              { id: "d", text: "Hiring more managers without training" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Productivity",
                statement: "Improvement methods.",
              },
            ],
            steps: [
              {
                reasoning: "Training raises output per worker.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u3-prod-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The law of diminishing returns occurs because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Workers become less motivated over time" },
              {
                id: "b",
                text: "Fixed factors become relatively scarce as variable inputs rise",
              },
              { id: "c", text: "Technology always deteriorates" },
              { id: "d", text: "Demand for the product always falls" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diminishing returns",
                statement: "Fixed factor constraint.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Extra variable inputs have fewer fixed resources to work with.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-prod-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A factory produces 500 units using 10 workers. Calculate labour productivity.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 50, unit: "units per worker" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Productivity",
                statement: "Output / input.",
              },
            ],
            steps: [
              {
                reasoning: "Productivity = 500/10 = 50 units per worker.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "50 units per worker",
          },
        },
        {
          id: "olec-u3-prod-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A factory produces 800 units using 20 workers. (a) Calculate labour productivity. (b) If productivity was previously 50 units per worker, calculate the fall in productivity.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 40, unit: "units per worker" },
              { label: "b", answer: 10, unit: "units per worker" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Productivity",
                statement: "Output per worker.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Productivity = 800/20 = 40.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Fall = 50 - 40 = 10 units per worker.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 40 (b) 10",
          },
        },
        {
          id: "olec-u3-prod-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Output rises from 100 to 150 units when workers increase from 10 to 15. Calculate the marginal product of the extra workers.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 10, unit: "units per worker" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Marginal product",
                statement: "ΔOutput / ΔInput.",
              },
            ],
            steps: [
              {
                reasoning: "ΔOutput = 50, ΔWorkers = 5.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "MP = 50/5 = 10 units per worker.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "10 units per worker",
          },
        },
        {
          id: "olec-u3-prod-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain two ways a firm can improve the productivity of its workers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Productivity",
                statement: "Improvement methods.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two: training, better technology, improved organisation, incentives.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Both methods correctly identified.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "Any two: training, technology, organisation, incentives.",
          },
        },
        {
          id: "olec-u3-prod-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the law of diminishing returns with reference to fixed and variable factors.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diminishing returns",
                statement: "Fixed vs variable factors.",
              },
            ],
            steps: [
              {
                reasoning: "Fixed factors (e.g. factory space) stay constant.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning:
                  "As more variable factors (workers) are added, each extra worker has less fixed factor to work with.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "So marginal product eventually declines.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Extra variable inputs yield less additional output when fixed factors are constant.",
          },
        },
        {
          id: "olec-u3-prod-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Production and productivity extended review.",
          parts: [
            { label: "a", prompt: "Define production.", marks: 1 },
            { label: "b", prompt: "Define productivity.", marks: 1 },
            {
              label: "c",
              prompt: "Give the formula for productivity.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Distinguish fixed from variable factors with examples.",
              marks: 2,
            },
            { label: "e", prompt: "Define diminishing returns.", marks: 1 },
            {
              label: "f",
              prompt: "Explain why diminishing returns occurs.",
              marks: 2,
            },
            {
              label: "g",
              prompt: "Suggest two ways to raise productivity.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Production",
                statement: "Concepts and applications.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Transforming inputs into outputs.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Output per unit of input.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Output / input.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning:
                  "Fixed = constant (factory); variable = changes (labour).",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Examples given for both.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "e",
                reasoning: "Each extra input adds less output.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "f",
                reasoning:
                  "Fixed factors become crowded; extra inputs add less.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Clear explanation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "g",
                reasoning: "Any two: training, technology, organisation.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "(a)-(g) definitions, factors, diminishing returns, improvements",
          },
        },
        {
          id: "olec-u3-prod-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Discuss whether a profit-maximising firm should always increase its output.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diminishing returns",
                statement: "Limits to expansion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Initially extra output may raise profit if revenue exceeds cost.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "But diminishing returns raise the cost of extra units.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Beyond a point, extra output reduces profit — so no, not always.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Balanced judgement given.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Only up to the point where extra revenue no longer covers extra cost.",
          },
        },
      ],
    },
    {
      id: "olec-u3-costs",
      title: "Costs of Production",
      skill: "Distinguish between fixed, variable and total costs.",
      lesson: {
        sections: [
          {
            heading: "Fixed costs",
            body: "Don't change with output: rent, insurance, salaried managers. Total fixed cost stays constant regardless of production level.",
          },
          {
            heading: "Variable costs",
            body: "Change with output: raw materials, hourly wages, packaging. Total variable cost increases with production.",
          },
          {
            heading: "Total cost",
            body: "Total cost = fixed costs + variable costs. Average cost = total cost / output.",
          },
        ],
        keyFormulas: [
          { name: "Total cost", statement: "Fixed costs + Variable costs" },
          { name: "Average cost", statement: "Total cost / Quantity produced" },
        ],
        workedExample: {
          problem:
            "Fixed costs $1000, variable cost $5/unit, produce 200 units. Total cost? Average cost?",
          solution: "TC = 1000 + (5×200) = $2000. AC = 2000/200 = $10/unit.",
        },
      },
      questions: [
        {
          id: "olec-u3-co-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Fixed costs are…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Costs that don't change with output" },
              { id: "b", text: "Total costs" },
              { id: "c", text: "Costs per unit" },
              { id: "d", text: "Costs that increase with output" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fixed costs",
                statement: "Constant.",
              },
            ],
            steps: [
              {
                reasoning: "Don't vary with output.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u3-co-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two examples of variable costs.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Variable costs",
                statement: "Output-dependent.",
              },
            ],
            steps: [
              {
                reasoning: "Raw materials, hourly wages, packaging — any two.",
                marks: 1,
                markCode: "AO1",
              },
              { reasoning: "Two named.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "Any two: raw materials, hourly wages, packaging, energy.",
          },
        },
        {
          id: "olec-u3-co-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Fixed costs $5000, variable cost $10/unit, produce 500 units. Calculate total and average cost.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "principle", name: "Cost calc", statement: "TC and AC." },
            ],
            steps: [
              {
                reasoning: "TC = 5000 + (10×500) = $10,000.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "AC = 10000/500 = $20/unit.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct method.", marks: 1, markCode: "AO2" },
              { reasoning: "Both correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "TC $10,000; AC $20/unit",
          },
        },
        {
          id: "olec-u3-co-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Costs review.",
          parts: [
            { label: "a", prompt: "Define fixed costs.", marks: 1 },
            { label: "b", prompt: "Define variable costs.", marks: 1 },
            { label: "c", prompt: "Two examples of each?", marks: 2 },
            { label: "d", prompt: "Total cost formula?", marks: 1 },
            {
              label: "e",
              prompt: "FC $2000, VC $8/unit, 300 units. TC & AC?",
              marks: 2,
            },
            {
              label: "f",
              prompt: "Why does average cost fall with more output?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Costs",
                statement: "Types and calculation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Constant regardless of output.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Change with output.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Fixed: rent/insurance; variable: materials/wages.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Both pairs.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "FC + VC.", marks: 1, markCode: "AO1" },
              {
                part: "e",
                reasoning: "TC=4400, AC=14.67.",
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
                reasoning: "Fixed costs spread over more units.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "f",
                reasoning: "Clear reason.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) fixed (b) variable (c) examples (d) TC=FC+VC (e) 4400/14.67 (f) spread fixed",
          },
        },
        {
          id: "olec-u3-co-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a fixed cost?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hourly wages" },
              { id: "b", text: "Factory rent" },
              { id: "c", text: "Raw materials" },
              { id: "d", text: "Packaging" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fixed costs",
                statement: "Constant with output.",
              },
            ],
            steps: [
              {
                reasoning: "Rent is paid regardless of how much is produced.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-co-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a variable cost?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Raw materials" },
              { id: "b", text: "Annual rent" },
              { id: "c", text: "Salaries of directors" },
              { id: "d", text: "Insurance premium" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Variable costs",
                statement: "Change with output.",
              },
            ],
            steps: [
              {
                reasoning: "Materials used rise directly with output.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Correct",
          },
        },
        {
          id: "olec-u3-co-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Total cost is calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fixed costs - variable costs" },
              { id: "b", text: "Variable costs only" },
              { id: "c", text: "Price × quantity" },
              { id: "d", text: "Fixed costs + variable costs" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Total cost", statement: "FC + VC." },
            ],
            steps: [
              {
                reasoning: "Total cost combines all fixed and variable costs.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Correct",
          },
        },
        {
          id: "olec-u3-co-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Average cost is calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total revenue / total cost" },
              { id: "b", text: "Total cost / quantity produced" },
              { id: "c", text: "Variable cost × quantity" },
              { id: "d", text: "Fixed cost / quantity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Average cost",
                statement: "TC / Q.",
              },
            ],
            steps: [
              {
                reasoning: "Average cost is the cost per unit of output.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Correct",
          },
        },
        {
          id: "olec-u3-co-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "As output increases, average fixed cost will…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stay constant per unit" },
              { id: "b", text: "Become zero" },
              {
                id: "c",
                text: "Fall because fixed costs are spread over more units",
              },
              { id: "d", text: "Rise steadily" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Average fixed cost",
                statement: "Spreading effect.",
              },
            ],
            steps: [
              {
                reasoning: "The same fixed cost is divided across more units.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Correct",
          },
        },
        {
          id: "olec-u3-co-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Fixed costs are $1,000 and variable cost is $5 per unit. Calculate total cost of producing 200 units.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2000, unit: "$" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Total cost",
                statement: "TC = FC + VC.",
              },
            ],
            steps: [
              {
                reasoning: "TC = 1000 + (5 × 200) = $2,000.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "$2,000",
          },
        },
        {
          id: "olec-u3-co-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Fixed costs are $2,000 and variable cost is $10 per unit. (a) Calculate total cost of producing 300 units. (b) Calculate average cost per unit.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5000, unit: "$" },
              { label: "b", answer: 16.7, unit: "$", tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cost calculation",
                statement: "TC and AC.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "TC = 2000 + (10 × 300) = $5,000.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "AC = 5000/300 = $16.67 (≈ $16.7).",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $5,000 (b) ≈ $16.7",
          },
        },
        {
          id: "olec-u3-co-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Total cost is $1,500 at 100 units and $2,500 at 200 units. (a) Calculate marginal cost. (b) Calculate average cost at 200 units.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 10, unit: "$ per unit" },
              { label: "b", answer: 12.5, unit: "$" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Marginal and average cost",
                statement: "MC and AC.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "MC = (2500 - 1500)/(200 - 100) = $10 per unit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "AC = 2500/200 = $12.50.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $10 (b) $12.50",
          },
        },
        {
          id: "olec-u3-co-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Fixed costs are $5,000 and variable cost is $8 per unit. (a) Calculate total cost of producing 750 units. (b) Calculate average cost per unit.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 11000, unit: "$" },
              { label: "b", answer: 14.7, unit: "$", tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cost calculation",
                statement: "TC and AC.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "TC = 5000 + (8 × 750) = $11,000.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "AC = 11000/750 ≈ $14.67 (≈ $14.7).",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) $11,000 (b) ≈ $14.7",
          },
        },
        {
          id: "olec-u3-co-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why fixed costs are called 'fixed' costs.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fixed costs",
                statement: "Constant with output.",
              },
            ],
            steps: [
              {
                reasoning: "They do not change as the level of output changes.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Examples: rent, insurance, salaried managers.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "Fixed costs stay the same regardless of how much is produced.",
          },
        },
        {
          id: "olec-u3-co-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how average cost typically changes as a firm increases output in the short run.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Average cost",
                statement: "Falls then rises.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Initially average fixed cost falls as it is spread over more units.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Average cost falls, reaches a minimum, then rises.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Rising average variable cost and diminishing returns push it up at high output.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "AC falls then rises — U-shaped curve.",
          },
        },
        {
          id: "olec-u3-co-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Costs extended review.",
          parts: [
            {
              label: "a",
              prompt: "Define fixed costs with two examples.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Define variable costs with two examples.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Give the formula for total cost.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Give the formula for average cost.",
              marks: 1,
            },
            {
              label: "e",
              prompt:
                "FC = $3,000, VC = $7/unit, Q = 400. Calculate TC and AC.",
              marks: 2,
            },
            {
              label: "f",
              prompt:
                "Explain why a firm producing zero output still incurs costs.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Costs",
                statement: "Types and calculation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Constant costs, e.g. rent, insurance.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "a",
                reasoning: "Two examples given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning:
                  "Output-dependent costs, e.g. materials, hourly wages.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Two examples given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "TC = FC + VC.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "AC = TC / Q.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "e",
                reasoning: "TC = 3000 + 2800 = $5,800; AC = 5800/400 = $14.50.",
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
                  "Fixed costs must still be paid even with no output.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "(a)-(f) definitions, formulas, calculation, fixed costs",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olec-u3-3-1-notes",
      title: "Production and costs — notes",
      summary: "Productivity, diminishing returns, fixed/variable costs.",
      sections: [
        {
          heading: "Production",
          body: "Output/input = productivity; diminishing returns when fixed factors crowd.",
        },
        {
          heading: "Costs",
          body: "Fixed = constant; variable = per unit; TC = FC + VC; AC = TC/output.",
        },
      ],
    },
  ],
};
